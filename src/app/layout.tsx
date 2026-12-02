import type { Metadata } from 'next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { Geist_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import { SearchDialog } from '@/components/site/search-dialog';
import { TooltipProvider } from '@/components/site/tooltip';
import { cn } from '@/lib/utils';
import { appDescription, appName } from '@/lib/shared';
import './global.css';

// Inter 4.1 (SIL OFL 1.1, see ./fonts/Inter-LICENSE.txt), variable weight 100–900.
// Self-hosted rather than next/font/google because Google's build drops the
// stylistic sets, and the theme turns on ss07 (square punctuation).
const inter = localFont({
  src: './fonts/InterVariable.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});

const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

export const metadata: Metadata = {
  title: { default: appName, template: `%s | ${appName}` },
  description: appDescription,
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={cn(inter.variable, geistMono.variable)} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <RootProvider search={{ SearchDialog }}>
          <TooltipProvider>{children}</TooltipProvider>
        </RootProvider>
      </body>
    </html>
  );
}
