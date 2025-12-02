import { notFound } from 'next/navigation';
import methodsData from '@/data/methods.json';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const phaseLabels: Record<string, string> = {
  inspiration: 'Inspiration',
  ideation: 'Ideation',
  implementation: 'Implementation',
};

const questionLabels: Record<string, string> = {
  'what-is': 'What is?',
  'what-if': 'What if?',
  'what-wows': 'What wows?',
  'what-works': 'What works?',
};

const timeLabels: Record<string, string> = {
  short: 'Short (< 1 hour)',
  medium: 'Medium (1-4 hours)',
  long: 'Long (> 4 hours)',
};

const phaseColors: Record<string, string> = {
  inspiration: 'bg-blue-100 text-blue-800',
  ideation: 'bg-purple-100 text-purple-800',
  implementation: 'bg-green-100 text-green-800',
};

export default async function MethodPage({ params }: PageProps) {
  const { slug } = await params;
  const method = methodsData.find((m) => m.slug === slug);

  if (!method) {
    notFound();
  }

  // Convert markdown-like content to HTML (simple version)
  const formatContent = (content: string) => {
    return content
      .split('\n\n')
      .map((paragraph, index) => {
        if (paragraph.startsWith('## ')) {
          return `<h2 class="text-2xl font-semibold mt-8 mb-4 text-black">${paragraph.substring(3)}</h2>`;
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
        href="/methods"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8 no-underline"
      >
        ← Back to Methods
      </Link>

      <header className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${phaseColors[method.phase]}`}>
            {phaseLabels[method.phase]}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800">
            {questionLabels[method.question]}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
            {timeLabels[method.timeConstraint]}
          </span>
        </div>
        <h1 className="text-4xl font-bold mb-4 text-black">{method.title}</h1>
        <p className="text-xl text-gray-600">{method.description}</p>
      </header>

      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: formatContent(method.fullContent) }}
      />
    </div>
  );
}

