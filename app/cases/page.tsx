import CasesList from '@/components/CasesList';
import casesData from '@/data/cases.json';

export default function CasesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8">
        <h1 className="text-5xl font-bold mb-4 text-black">Case Studies</h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Real-world examples of human-centered design in action.
        </p>
      </header>
      <CasesList cases={casesData} />
    </div>
  );
}

