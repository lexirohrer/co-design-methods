import { notFound } from 'next/navigation';
import casesData from '@/data/cases.json';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CasePage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = casesData.find((c) => c.slug === slug);

  if (!caseStudy) {
    notFound();
  }

  // Convert markdown-like content to HTML (simple version)
  const formatContent = (content: string) => {
    return content
      .split('\n\n')
      .map((paragraph, index) => {
        if (paragraph.startsWith('# ')) {
          return `<h1 class="text-4xl font-bold mb-6 text-black">${paragraph.substring(2)}</h1>`;
        }
        if (paragraph.startsWith('## ')) {
          return `<h2 class="text-2xl font-semibold mt-8 mb-4 text-black">${paragraph.substring(3)}</h2>`;
        }
        if (paragraph.startsWith('### ')) {
          return `<h3 class="text-xl font-semibold mt-6 mb-3 text-black">${paragraph.substring(4)}</h3>`;
        }
        if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
          const items = paragraph.split(/\n(?=\d+\. |[-*] )/).map((item) => {
            const text = item.replace(/^\d+\. |^[-*] /, '');
            return `<li class="mb-2">${text}</li>`;
          });
          return `<ul class="list-disc list-inside mb-4 space-y-2">${items.join('')}</ul>`;
        }
        return `<p class="mb-4 leading-relaxed text-gray-700">${paragraph}</p>`;
      })
      .join('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/cases"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8 no-underline"
      >
        ← Back to Case Studies
      </Link>

      <header className="mb-8">
        <p className="text-xs text-gray-500 mb-3 uppercase tracking-wide">
          {caseStudy.category} • {caseStudy.region}
        </p>
        <h1 className="text-4xl font-bold mb-4 text-black">{caseStudy.title}</h1>
        <p className="text-xl text-gray-600">{caseStudy.description}</p>
      </header>

      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: formatContent(caseStudy.fullContent) }}
      />
    </div>
  );
}

