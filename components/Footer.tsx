import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="relative w-10 h-10 flex-shrink-0">
                <Image
                  src="/favicon.svg"
                  alt="TheDailyInfoBlogs Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-gray-800 leading-tight">TheDaily</span>
                <span className="text-lg font-bold text-blue-600 leading-tight -mt-1">InfoBlogs</span>
              </div>
            </Link>
            <p className="text-gray-600 mb-4 max-w-md">
              Ideas, trends, and inspiration for a brighter future. Explore our collection of articles covering lifestyle, design, travel, and more.
            </p>
            <p className="text-sm text-gray-500">
              <a href="https://thedailyinfoblogs.com" className="hover:text-gray-700 transition-colors">
                TheDailyInfoBlogs.com
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-gray-800 transition-colors"
                >
                  All Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-gray-800 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
              Categories
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/?category=Lifestyle"
                  className="text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Lifestyle
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=Design"
                  className="text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Design
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=Travel"
                  className="text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Travel
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=Photography"
                  className="text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Photography
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} TheDailyInfoBlogs.com. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}


