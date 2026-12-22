import { profile } from "@/constant/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap label flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <a href="#top" className="link-line w-fit py-2 text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
