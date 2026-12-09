import { profile } from "@/data/content";
import { StitchBand } from "./ui/StitchBand";

export function Footer() {
  return (
    <>
      <footer className="container site-footer">
        <span>© 2026 {profile.name} | Ramallah, Palestine</span>
      </footer>
      <StitchBand />
    </>
  );
}
