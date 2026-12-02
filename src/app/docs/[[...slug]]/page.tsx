import { findNeighbour } from 'fumadocs-core/page-tree';
import { AnchorProvider } from 'fumadocs-core/toc';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageActions } from '@/components/docs/page-actions';
import { PageNav } from '@/components/docs/page-nav';
import { Toc } from '@/components/docs/toc';
import { getMDXComponents } from '@/components/mdx';
import { getPageImageUrl } from '@/lib/shared';
import { source } from '@/lib/source';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const { previous, next } = findNeighbour(source.getPageTree(), page.url);

  return (
    <AnchorProvider toc={page.data.toc} single>
      <div className="flex gap-x-16">
        <article className="min-w-0 max-w-[720px] flex-1">
          <header className="flex flex-col gap-y-6 border-b border-divider pb-8">
            <div className="flex flex-col gap-y-2">
              <h1 className="type-title-2 text-text-primary">{page.data.title}</h1>
              {page.data.description && <p className="type-feature text-text-secondary">{page.data.description}</p>}
            </div>
            <PageActions markdownUrl={`${page.url}.md`} />
          </header>
          <div className="docs-prose mt-8">
            <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
          </div>
          <PageNav previous={previous} next={next} />
        </article>
        <aside className="hidden w-(--docs-toc-width) shrink-0 min-1280:block">
          <div className="sticky top-[calc(var(--header-height)+32px)]">
            <Toc items={page.data.toc} />
          </div>
        </aside>
      </div>
    </AnchorProvider>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: { images: getPageImageUrl(page).url },
  };
}
