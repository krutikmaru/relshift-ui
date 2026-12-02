import Link from 'next/link';
import { Logo } from '@/components/site/logo';
import { githubUrl } from '@/lib/shared';

const links = [
  { href: '/docs', label: 'Docs' },
  { href: '/docs/components/button', label: 'Components' },
  { href: '/docs/changelog', label: 'Changelog' },
  { href: '/llms.txt', label: 'llms.txt' },
  { href: githubUrl, label: 'GitHub', external: true },
];

export function SiteFooter() {
  return (
    <footer className="px-container mx-auto w-full max-w-(--max-page-width)">
      <div className="flex flex-col gap-y-6 border-t border-divider py-10 min-840:flex-row min-840:items-center min-840:justify-between">
        <div className="flex flex-col gap-y-2">
          <Logo />
          <p className="type-compact text-text-secondary">Open source under the MIT License.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              {...(link.external && { target: '_blank', rel: 'noreferrer' })}
              className="rounded-sm type-compact-bold text-text-secondary transition-colors ease-out outline-none hover:text-text-primary focus-visible:ring-4 focus-visible:ring-focus-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
