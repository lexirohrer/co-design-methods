'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname?.startsWith(path);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-semibold text-black no-underline">
            Design Kit
          </Link>
          <ul className="flex gap-8 list-none m-0 p-0">
            <li>
              <Link
                href="/methods"
                className={`font-medium no-underline transition-colors ${
                  isActive('/methods') ? 'text-black' : 'text-gray-600 hover:text-black'
                }`}
              >
                Methods
              </Link>
            </li>
            <li>
              <Link
                href="/cases"
                className={`font-medium no-underline transition-colors ${
                  isActive('/cases') ? 'text-black' : 'text-gray-600 hover:text-black'
                }`}
              >
                Case Studies
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

