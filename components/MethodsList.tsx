'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

interface Method {
  id: number;
  slug: string;
  title: string;
  phase: string;
  question: string;
  timeConstraint: string;
  description: string;
}

interface MethodsListProps {
  methods: Method[];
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

export default function MethodsList({ methods }: MethodsListProps) {
  const [phaseFilter, setPhaseFilter] = useState<string>('all');
  const [timeFilter, setTimeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredMethods = useMemo(() => {
    return methods.filter((method) => {
      const matchesPhase = phaseFilter === 'all' || method.phase === phaseFilter;
      const matchesTime = timeFilter === 'all' || method.timeConstraint === timeFilter;
      const matchesSearch =
        searchQuery === '' ||
        method.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        method.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesPhase && matchesTime && matchesSearch;
    });
  }, [methods, phaseFilter, timeFilter, searchQuery]);

  return (
    <div>
      <div className="flex flex-wrap gap-4 mb-8 items-end">
        <div className="flex flex-col gap-2">
          <label htmlFor="phase-filter" className="text-sm font-medium text-gray-600">
            Filter by Design Phase:
          </label>
          <select
            id="phase-filter"
            value={phaseFilter}
            onChange={(e) => setPhaseFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md bg-white min-w-[200px] focus:outline-none focus:border-black"
          >
            <option value="all">All Phases</option>
            <option value="inspiration">Inspiration</option>
            <option value="ideation">Ideation</option>
            <option value="implementation">Implementation</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="time-filter" className="text-sm font-medium text-gray-600">
            Filter by Time Constraint:
          </label>
          <select
            id="time-filter"
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md bg-white min-w-[200px] focus:outline-none focus:border-black"
          >
            <option value="all">All Time Constraints</option>
            <option value="short">Short (&lt; 1 hour)</option>
            <option value="medium">Medium (1-4 hours)</option>
            <option value="long">Long (&gt; 4 hours)</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="search" className="text-sm font-medium text-gray-600">
            Search:
          </label>
          <input
            id="search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search methods..."
            className="px-4 py-2 border border-gray-300 rounded-md bg-white min-w-[300px] focus:outline-none focus:border-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMethods.map((method) => (
          <Link
            key={method.id}
            href={`/methods/${method.slug}`}
            className="block p-6 bg-white border border-gray-200 rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all no-underline"
          >
            <div className="flex flex-wrap gap-2 mb-3">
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
            <h2 className="text-xl font-semibold mb-2 text-black">{method.title}</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{method.description}</p>
            <span className="inline-flex items-center gap-1 mt-4 text-black font-medium text-sm">
              Learn more →
            </span>
          </Link>
        ))}
      </div>

      {filteredMethods.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No methods found matching your filters.</p>
        </div>
      )}
    </div>
  );
}

