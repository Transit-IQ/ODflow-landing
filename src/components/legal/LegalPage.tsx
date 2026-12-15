import type { ReactNode } from 'react';
import type { LegalBlock, LegalDocument } from '../../types/content';
import { SiteLayout } from '../layout/SiteLayout';
import { Container } from '../ui/Container';

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
/** Only same-site paths, mail links and https URLs are ever turned into links. */
const SAFE_HREF = /^(\/|mailto:|https:\/\/)/;

const linkClass = 'text-teal-400 underline underline-offset-4 transition-opacity hover:opacity-80';

/** Turns `[label](href)` into anchors; everything else stays plain text. */
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    nodes.push(
      SAFE_HREF.test(href) ? (
        <a key={match.index} href={href} className={linkClass}>
          {label}
        </a>
      ) : (
        label
      ),
    );
    cursor = match.index + whole.length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

function Block({ block }: { block: LegalBlock }) {
  if (block.type === 'ul') {
    return (
      <ul className="list-disc space-y-2 pl-6 marker:text-muted-foreground">
        {block.items.map((item) => (
          <li key={item}>{renderInline(item)}</li>
        ))}
      </ul>
    );
  }
  return <p>{renderInline(block.text)}</p>;
}

interface LegalPageProps {
  document: LegalDocument;
}

export function LegalPage({ document }: LegalPageProps) {
  return (
    <SiteLayout>
      <Container>
        <article className="mx-auto max-w-3xl py-20">
          <h1 className="mb-3 text-4xl font-bold text-foreground md:text-5xl">{document.title}</h1>
          <p className="mb-8 text-sm text-muted-foreground">Last updated: {document.updated}</p>
          <p className="leading-relaxed text-foreground/80">{renderInline(document.intro)}</p>

          {document.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="mt-12">
              <h2 id={`${section.id}-heading`} className="mb-4 text-xl font-semibold text-foreground">
                {section.heading}
              </h2>
              <div className="space-y-4 leading-relaxed text-foreground/80">
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </Container>
    </SiteLayout>
  );
}
