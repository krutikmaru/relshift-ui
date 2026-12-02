import Link from 'next/link';
import { buttonVariants } from '@/registry/ui/button';
import { appDescription, appName, githubUrl } from '@/lib/shared';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{appName}</h1>
      <p className="max-w-xl text-balance text-muted-foreground">{appDescription}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/docs" className={buttonVariants({ size: 'lg' })}>
          Read the docs
        </Link>
        <a href={githubUrl} className={buttonVariants({ size: 'lg', variant: 'outline' })}>
          GitHub
        </a>
      </div>
    </main>
  );
}
