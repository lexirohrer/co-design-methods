import MethodsList from '@/components/MethodsList';
import methodsData from '@/data/methods.json';

export default function MethodsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8">
        <h1 className="text-5xl font-bold mb-4 text-black">Methods</h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          A collection of methods to help you design with people, not for them.
        </p>
      </header>
      <MethodsList methods={methodsData} />
    </div>
  );
}

