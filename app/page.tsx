import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12">
        <h1 className="text-5xl font-bold mb-4 text-black">Design Kit</h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          An online toolkit for co-design methods, tailored to high-context cultures with indirect feedback norms. 
          Based on a Fulbright Research Project conducted in Bangkok, Thailand.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="p-8 bg-gray-50 rounded-lg border-l-4 border-black">
          <h2 className="text-2xl font-semibold mb-4 text-black">Human-Centered Design Mindset</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            The principles and practices that guide human-centered design. Learn how to start with people, 
            embrace ambiguity, learn by making, and iterate continuously.
          </p>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2 text-black">Start with People</h3>
              <p className="text-sm text-gray-600">
                The needs of the people you're designing for should be at the center of your design process.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-black">Embrace Ambiguity</h3>
              <p className="text-sm text-gray-600">
                Design thinking is an iterative process. Embrace the ambiguity and use it as a space for exploration.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-black">Learn by Making</h3>
              <p className="text-sm text-gray-600">
                Prototyping is a way to learn. Build to think, test to learn. The faster you can make your ideas tangible, 
                the faster you can learn what works.
              </p>
            </div>
          </div>
        </div>

        <div className="p-8 bg-gray-50 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-black">Get Started</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Explore our collection of design methods and real-world case studies to help you design with people, not for them.
          </p>
          <div className="space-y-4">
            <Link
              href="/methods"
              className="block p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow no-underline"
            >
              <h3 className="font-semibold mb-2 text-black">Browse Methods</h3>
              <p className="text-sm text-gray-600">
                Filter by design phase and time constraint to find the right method for your project.
              </p>
            </Link>
            <Link
              href="/cases"
              className="block p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow no-underline"
            >
              <h3 className="font-semibold mb-2 text-black">View Case Studies</h3>
              <p className="text-sm text-gray-600">
                Learn from real-world examples of human-centered design in action.
              </p>
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-12 p-8 bg-gray-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4 text-black">About This Toolkit</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          This toolkit is designed specifically for high-context cultures where indirect feedback is the norm. 
          Traditional design methods often assume direct communication styles, but this collection adapts 
          those methods to work effectively in contexts where people express feedback more subtly.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Each method has been tested and refined through research conducted in Bangkok, Thailand, as part 
          of a Fulbright Research Project. The methods respect cultural norms while still enabling effective 
          co-design processes.
        </p>
      </div>
    </div>
  );
}

