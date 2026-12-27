import Link from "next/link";
import { site } from "@/config/site";
import { homeCopy } from "@/content/copy";
import { footerNavigation } from "@/content/nav";

const linkClass = "inline-block py-1.5 text-night-muted transition-colors duration-150 hover:text-paper";

export function Footer() {
  return (
    <footer className="on-night bg-night text-paper">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-[1.4fr_3fr]">
          <div>
            <p className="font-display text-title font-extrabold tracking-[-0.03em]">{site.name}</p>
            <a href={`mailto:${site.email}`} className="mt-3 inline-block underline underline-offset-4 hover:no-underline">
              {site.email}
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {footerNavigation.map((group) => (
              <div key={group.heading}>
                <h2 className="mb-2 font-sans text-body font-semibold tracking-normal">{group.heading}</h2>
                <ul className="text-small">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      {item.href.startsWith("/") ? (
                        <Link href={item.href} className={linkClass}>
                          {item.label}
                        </Link>
                      ) : (
                        <a href={item.href} className={linkClass}>
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="mt-16 text-small text-night-muted">{homeCopy.footer.copyright}</p>
      </div>
    </footer>
  );
}
