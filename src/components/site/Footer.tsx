import { Sparkles } from "lucide-react";
import { isValidFooterLink, site } from "@/content/site";

export function Footer() {
  const columnsWithLinks = site.footer.columns
    .map((col) => ({
      title: col.title,
      links: col.links.filter((link) => isValidFooterLink(link.href)),
    }))
    .filter((col) => col.links.length > 0);

  return (
    <footer
      id="footer"
      className="scroll-mt-20 border-t border-white/5 bg-[#0B0C10] px-6 pt-24 pb-12"
    >
      <div className="relative z-10 mx-auto mb-20 flex max-w-7xl flex-col items-center md:mb-28">
        <div className="absolute -top-32 left-1/2 h-32 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#00F0FF]/50 to-transparent" />

        <h2 className="text-center text-4xl font-bold tracking-tight text-white md:text-6xl md:leading-tight">
          {site.footer.manifestoTitleLines[0]}
          <br />
          {site.footer.manifestoTitleLines[1]}
        </h2>
        <p className="mt-6 max-w-xl text-center text-lg text-slate-400">
          {site.footer.manifestoBody}
        </p>
      </div>

      <div
        className={
          columnsWithLinks.length > 0
            ? "mx-auto mb-12 grid max-w-7xl grid-cols-2 gap-8 border-t border-white/10 pt-16 md:grid-cols-5"
            : "mx-auto mb-12 max-w-7xl border-t border-white/10 pt-16"
        }
      >
        <div
          className={
            columnsWithLinks.length > 0
              ? "col-span-2 space-y-4"
              : "mx-auto max-w-2xl space-y-4 text-center"
          }
        >
          <div
            className={
              "mb-6 flex items-center gap-2 text-white " +
              (columnsWithLinks.length === 0 ? "justify-center" : "")
            }
          >
            <Sparkles className="h-6 w-6 text-[#00F0FF]" aria-hidden />
            <span className="text-xl font-bold tracking-wider">
              {site.brand.name}
            </span>
          </div>
          <p
            className={
              "text-sm leading-relaxed text-slate-400 " +
              (columnsWithLinks.length === 0 ? "mx-auto max-w-lg" : "max-w-sm")
            }
          >
            {site.footer.tagline}
          </p>
        </div>

        {columnsWithLinks.map((col) => (
          <div key={col.title}>
            <h4 className="mb-6 font-semibold text-white">{col.title}</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#00F0FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-7xl border-t border-white/5 pt-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {site.footer.copyright}
      </div>
    </footer>
  );
}
