/**
 * Kinetic RGB stage: a tiny WebGL1 renderer inspired by rgbKineticSlider.
 * Two textures, a flow-field displacement, per-channel RGB split and a
 * pointer-driven ripple. No Pixi, one draw call, renders only while animating.
 */
import type { gsap as GSAP } from "gsap";

const VERT = `attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;

const FRAG = `precision mediump float;
varying vec2 v;
uniform sampler2D t0,t1;
uniform vec2 res,s0,s1,mouse,split;
uniform float p,dir,time,ripple,amp,marq;
vec2 cover(vec2 uv,vec2 ts){
  float ra=res.x/res.y,ta=ts.x/ts.y;
  vec2 s=ra>ta?vec2(1.,ta/ra):vec2(ra/ta,1.);
  return (uv-.5)*s+.5;
}
vec3 tex(sampler2D t,vec2 uv,vec2 ts,vec2 off){
  vec2 c=cover(uv,ts);
  if(marq>0.){
    float row=floor(clamp(c.y,0.,.999)*4.);
    float sgn=mod(row,2.)<1.?1.:-1.;
    c.x+=sgn*time*marq*(.7+.18*row);
  }
  return vec3(texture2D(t,c+off).r,texture2D(t,c).g,texture2D(t,c-off).b);
}
void main(){
  vec2 uv=v;
  float asp=res.x/res.y;
  float t=clamp(p*1.6-(dir>0.?uv.x:1.-uv.x)*.6,0.,1.);
  t=t*t*(3.-2.*t);
  float k=sin(t*3.14159);
  vec2 flow=vec2(sin(uv.y*7.+time*.8+p*5.),cos(uv.x*5.-time*.6));
  vec2 d=vec2(uv.x-mouse.x,(uv.y-mouse.y)/asp*1.);
  d.x*=asp;
  float r=length(d);
  float push=exp(-r*r*14.)*ripple;
  vec2 rp=(r>.0001?d/r:vec2(0.))*push*.03;
  vec2 off=vec2(dir*k*.022*amp,0.)+split*(1.+push*4.)+rp*.4;
  vec2 u0=uv+flow*.035*k*amp+vec2(dir*t*.14*amp,0.)-rp;
  vec2 u1=uv-flow*.035*k*amp-vec2(dir*(1.-t)*.14*amp,0.)-rp;
  vec3 a=tex(t0,u0,s0,off);
  vec3 b=tex(t1,u1,s1,off);
  gl_FragColor=vec4(mix(a,b,t),1.);
}`;

export type Source = TexImageSource;

export interface KineticOptions {
  canvas: HTMLCanvasElement;
  sources: Source[];
  /** displacement strength multiplier (lower on weak devices) */
  amp?: number;
  maxDpr?: number;
  /** hero marquee: rows scroll sideways forever (texture must tile horizontally, power-of-two) */
  marquee?: number;
  /** cap frame rate while animating continuously */
  fps?: number;
  onFail?: () => void;
}

export class Kinetic {
  private gl: WebGLRenderingContext;
  private prog: WebGLProgram;
  private tex: WebGLTexture[] = [];
  private sizes: [number, number][] = [];
  private u: Record<string, WebGLUniformLocation | null> = {};
  private state = { p: 1, ripple: 0 };
  private cur = 0;
  private from = 0;
  private dir = 1;
  private mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  private split = { x: 0, y: 0 };
  private running = false;
  private visible = true;
  private dead = false;
  private gsap: typeof GSAP | null = null;
  private ro: ResizeObserver;
  private io: IntersectionObserver;
  private t0 = performance.now();
  private idleFrames = 0;
  private last = 0;
  private fps = 0;
  private tween: ReturnType<typeof GSAP.to> | null = null;

  constructor(private o: KineticOptions) {
    const gl = o.canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
      premultipliedAlpha: false,
    });
    if (!gl) throw new Error("webgl-unavailable");
    this.gl = gl;
    this.prog = this.build();
    gl.useProgram(this.prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(this.prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    for (const n of ["t0", "t1", "res", "s0", "s1", "mouse", "split", "p", "dir", "time", "ripple", "amp", "marq"]) {
      this.u[n] = gl.getUniformLocation(this.prog, n);
    }
    gl.uniform1i(this.u.t0, 0);
    gl.uniform1i(this.u.t1, 1);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    o.sources.forEach((s) => this.upload(s));

    o.canvas.addEventListener("webglcontextlost", this.onLost);
    this.fps = o.fps ?? 0;
    this.ro = new ResizeObserver(() => {
      this.resize();
      this.kick();
    });
    this.ro.observe(o.canvas);
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible) this.kick();
    });
    this.io.observe(o.canvas);
    document.addEventListener("visibilitychange", this.onVis);
    this.resize();
    this.draw(0);
  }

  private onLost = (e: Event) => {
    e.preventDefault();
    this.dead = true;
    this.o.onFail?.();
  };
  private onVis = () => {
    if (!document.hidden) this.kick();
  };

  private build() {
    const gl = this.gl;
    const mk = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, mk(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, mk(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("link");
    return p;
  }

  private upload(src: Source) {
    const gl = this.gl;
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, this.o.marquee ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const w = (src as HTMLImageElement).naturalWidth || (src as HTMLCanvasElement).width || 1;
    const h = (src as HTMLImageElement).naturalHeight || (src as HTMLCanvasElement).height || 1;
    this.tex.push(t);
    this.sizes.push([w, h]);
  }

  private resize() {
    const c = this.o.canvas;
    const dpr = Math.min(window.devicePixelRatio || 1, this.o.maxDpr ?? 1.5);
    const w = Math.max(1, Math.round(c.clientWidth * dpr));
    const h = Math.max(1, Math.round(c.clientHeight * dpr));
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
      this.gl.viewport(0, 0, w, h);
    }
  }

  /** pointer position in 0..1 canvas space (y up), plus a velocity kick */
  pointer(clientX: number, clientY: number) {
    const r = this.o.canvas.getBoundingClientRect();
    const x = (clientX - r.left) / r.width;
    const y = 1 - (clientY - r.top) / r.height;
    const dx = x - this.mouse.tx;
    const dy = y - this.mouse.ty;
    this.mouse.tx = x;
    this.mouse.ty = y;
    this.split.x += Math.max(-0.02, Math.min(0.02, dx * 0.12));
    this.split.y += Math.max(-0.012, Math.min(0.012, dy * 0.08));
    this.state.ripple = Math.min(1, this.state.ripple + Math.hypot(dx, dy) * 6);
    this.kick();
  }

  async go(index: number, dir?: number) {
    if (index === this.cur || this.dead) return;
    if (!this.gsap) this.gsap = (await import("gsap")).gsap;
    this.tween?.kill();
    // continue from whatever is on screen if interrupted mid-transition
    this.from = this.state.p > 0.5 ? this.cur : this.from;
    this.dir = dir ?? (index > this.cur ? 1 : -1);
    this.cur = index;
    this.state.p = 0;
    this.kick();
    this.tween = this.gsap.to(this.state, { p: 1, duration: 1.1, ease: "power3.inOut", onUpdate: () => this.kick() });
  }

  setFps(n: number) {
    this.fps = n;
  }

  private kick() {
    this.idleFrames = 0;
    if (this.running || this.dead || !this.visible) return;
    this.running = true;
    requestAnimationFrame(this.loop);
  }

  private loop = () => {
    if (this.dead || !this.visible || document.hidden) {
      this.running = false;
      return;
    }
    if (this.fps) {
      const now = performance.now();
      if (now - this.last < 1000 / this.fps - 2) {
        requestAnimationFrame(this.loop);
        return;
      }
      this.last = now;
    }
    const m = this.mouse;
    m.x += (m.tx - m.x) * 0.12;
    m.y += (m.ty - m.y) * 0.12;
    this.split.x *= 0.92;
    this.split.y *= 0.92;
    this.state.ripple *= 0.95;
    this.draw((performance.now() - this.t0) / 1000);
    const settled =
      this.state.p >= 1 && this.state.ripple < 0.003 && Math.abs(this.split.x) < 0.0003 && Math.abs(this.split.y) < 0.0003;
    if (!this.o.marquee && settled && ++this.idleFrames > 2) {
      this.running = false;
      return;
    }
    requestAnimationFrame(this.loop);
  };

  private draw(time: number) {
    const gl = this.gl;
    const { p } = this.state;
    const a = p >= 1 ? this.cur : this.from;
    const b = this.cur;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex[a]);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.tex[b]);
    gl.uniform2f(this.u.res, this.o.canvas.width, this.o.canvas.height);
    gl.uniform2f(this.u.s0, this.sizes[a][0], this.sizes[a][1]);
    gl.uniform2f(this.u.s1, this.sizes[b][0], this.sizes[b][1]);
    gl.uniform2f(this.u.mouse, this.mouse.x, this.mouse.y);
    gl.uniform2f(this.u.split, this.split.x, this.split.y);
    gl.uniform1f(this.u.p, p);
    gl.uniform1f(this.u.dir, this.dir);
    gl.uniform1f(this.u.time, time);
    gl.uniform1f(this.u.ripple, this.state.ripple);
    gl.uniform1f(this.u.amp, this.o.amp ?? 1);
    gl.uniform1f(this.u.marq, this.o.marquee ?? 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  destroy() {
    this.dead = true;
    this.tween?.kill();
    this.ro.disconnect();
    this.io.disconnect();
    document.removeEventListener("visibilitychange", this.onVis);
    this.o.canvas.removeEventListener("webglcontextlost", this.onLost);
    const gl = this.gl;
    this.tex.forEach((t) => gl.deleteTexture(t));
    gl.deleteProgram(this.prog);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}

/** Heuristic: skip WebGL entirely for reduced motion, data saver or very weak devices. */
export function canRunEffects(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 4) < 2 || (navigator.hardwareConcurrency ?? 4) < 2) return false;
  return true;
}
