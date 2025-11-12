import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex-shrink-0">
              <Image
                src="/favicon.svg"
                alt="TheDailyInfoBlogs Logo"
                fill
                className="object-contain group-hover:scale-110 transition-transform"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-800 group-hover:text-gray-600 transition-colors leading-tight">
                TheDaily
              </span>
              <span className="text-lg font-bold text-blue-600 group-hover:text-purple-600 transition-colors leading-tight -mt-1">
                InfoBlogs
              </span>
            </div>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-600 hover:text-gray-800 transition-colors font-medium"
            >
              Articles
            </Link>
            <Link
              href="/about"
              className="text-gray-600 hover:text-gray-800 transition-colors font-medium"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-gray-600 hover:text-gray-800 transition-colors font-medium"
            >
              Contact
            </Link>
          </div>
          <button className="md:hidden text-gray-600 hover:text-gray-800">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}


