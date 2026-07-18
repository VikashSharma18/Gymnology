import { Diamond, Share2, AtSign } from "lucide-react";

const FOOTER_LINKS = ["Protocol", "Biometrics", "Elite Access", "Privacy"];

export default function Footer() {
  return (
    <footer className="relative border-t border-edge px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2 text-lg font-display font-semibold tracking-tight">
            <Diamond className="h-4 w-4 text-ice" strokeWidth={2.5} />
            GYMNOLOGY
          </a>
          <p className="mt-2 text-xs text-muted">
            &copy; {new Date().getFullYear()} Gymnology. Engineered for peak performance.
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {FOOTER_LINKS.map((l) => (
            <li key={l}>
              <a href="#" className="text-sm text-muted transition-colors hover:text-ink">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 text-muted">
          <a href="#" aria-label="Contact" className="transition-colors hover:text-ice">
            <AtSign className="h-4 w-4" />
          </a>
          <a href="#" aria-label="Share" className="transition-colors hover:text-ice">
            <Share2 className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
