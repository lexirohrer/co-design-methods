'use client';

import Link from 'next/link';

interface Case {
  id: number;
  slug: string;
  title: string;
  category: string;
  region: string;
  description: string;
}

interface CasesListProps {
  cases: Case[];
}

export default function CasesList({ cases }: CasesListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {cases.map((caseStudy) => (
        <Link
          key={caseStudy.id}
          href={`/cases/${caseStudy.slug}`}
          className="block bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all no-underline"
        >
          <div className="h-48 bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400 text-sm">Image</span>
          </div>
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2 text-black">{caseStudy.title}</h2>
            <p className="text-xs text-gray-500 mb-3 uppercase tracking-wide">
              {caseStudy.category} • {caseStudy.region}
            </p>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{caseStudy.description}</p>
            <span className="inline-flex items-center gap-1 text-black font-medium text-sm">
              Read more →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

