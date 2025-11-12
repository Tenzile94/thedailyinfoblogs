import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            About Us
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto">
            Discover our mission, values, and the story behind our blog
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mission Section */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded"></div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Our Mission</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              At our blog, we are dedicated to providing high-quality, insightful content that inspires,
              educates, and empowers our readers. We believe in the power of knowledge and the importance
              of sharing ideas that can make a positive impact on people's lives.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our mission is to create a platform where readers can discover new perspectives, learn about
              emerging trends, and find inspiration for their personal and professional growth. We strive
              to deliver content that is both engaging and valuable, covering a wide range of topics from
              lifestyle and travel to design, technology, and beyond.
            </p>
          </div>

          {/* Values Section */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded"></div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Our Values</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Quality First</h3>
                <p className="text-gray-600">
                  We are committed to delivering well-researched, accurate, and thoughtfully crafted content
                  that meets the highest standards of quality.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Reader-Centric</h3>
                <p className="text-gray-600">
                  Our readers are at the heart of everything we do. We listen to feedback and continuously
                  strive to improve and adapt to meet their needs.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Innovation</h3>
                <p className="text-gray-600">
                  We embrace new ideas, technologies, and approaches to stay at the forefront of content
                  creation and delivery.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-pink-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Authenticity</h3>
                <p className="text-gray-600">
                  We believe in being genuine, transparent, and authentic in our content and interactions
                  with our community.
                </p>
              </div>
            </div>
          </div>

          {/* What We Cover Section */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded"></div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">What We Cover</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Our blog covers a diverse range of topics designed to inspire and inform:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700 font-medium">Lifestyle & Wellness</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <span className="text-gray-700 font-medium">Travel & Adventure</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-pink-600 rounded-full"></div>
                <span className="text-gray-700 font-medium">Design & Architecture</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-gray-700 font-medium">Photography & Art</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                <span className="text-gray-700 font-medium">Real Estate & Home</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                <span className="text-gray-700 font-medium">Technology & Innovation</span>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="mb-16 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 sm:p-12 border border-gray-200">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Our Commitment</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We are a team of passionate writers, researchers, and content creators dedicated to bringing
                you the best articles and insights. Our commitment is to maintain the highest standards of
                journalism and content quality while staying true to our values and mission.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 sm:p-12 text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Join Our Community</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Stay connected with us and never miss an article. Subscribe to our newsletter for the latest
              updates and exclusive content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="px-8 py-4 bg-white text-gray-800 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
              >
                Explore Articles
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg font-semibold hover:bg-white/20 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors font-medium"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

