import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPost } from "@/lib/blog-data";

interface BlogPostPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = await params;
  const post = getBlogPost(id);

  if (!post) {
    notFound();
  }

  const getAvatarColor = (color: string) => {
    const colors: Record<string, string> = {
      red: "bg-red-500",
      green: "bg-green-500",
      blue: "bg-blue-500",
    };
    return colors[color] || "bg-gray-500";
  };

  // Convert markdown-style content to HTML
  const formatContent = (content: string) => {
    const lines = content.split("\n");
    let html = "";
    let inList = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      // Headers
      if (trimmed.startsWith("# ")) {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<h1 class="text-4xl font-bold text-gray-800 mt-8 mb-4">${trimmed.substring(2)}</h1>`;
      } else if (trimmed.startsWith("## ")) {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<h2 class="text-3xl font-bold text-gray-800 mt-6 mb-3">${trimmed.substring(3)}</h2>`;
      } else if (trimmed.startsWith("### ")) {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<h3 class="text-2xl font-semibold text-gray-800 mt-4 mb-2">${trimmed.substring(4)}</h3>`;
      }
      // Lists
      else if (trimmed.startsWith("- ")) {
        if (!inList) {
          html += '<ul class="list-disc list-inside mb-4 space-y-2 text-gray-700">';
          inList = true;
        }
        let listItem = trimmed.substring(2);
        // Process bold text in list items
        listItem = listItem.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>');
        html += `<li>${listItem}</li>`;
      }
      // Empty lines
      else if (trimmed === "") {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += "<br />";
      }
      // Regular paragraphs
      else {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        let paragraph = trimmed;
        // Process bold text
        paragraph = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>');
        html += `<p class="mb-4 text-gray-700 leading-relaxed">${paragraph}</p>`;
      }
    }

    // Close any open list
    if (inList) {
      html += "</ul>";
    }

    return html;
  };

  const formattedContent = formatContent(post.content);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors mb-6"
        >
          <span>&larr;</span>
          <span>Back to Articles</span>
        </Link>
      </div>

      {/* Hero Image */}
      <div className="relative w-full h-64 sm:h-96 mb-8">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Category */}
        {post.category && (
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
              {post.category}
            </span>
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
          {post.title}
        </h1>

        {/* Author and Date */}
        <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-200">
          <div className={`w-10 h-10 rounded-full ${getAvatarColor(post.authorAvatar)} flex items-center justify-center text-white font-semibold`}>
            {post.author.charAt(0)}
          </div>
          <div>
            <div className="font-medium text-gray-800">{post.author}</div>
            <div className="text-sm text-gray-500">{post.date}</div>
          </div>
        </div>

        {/* Description */}
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          {post.description}
        </p>

        {/* Content */}
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: formattedContent }}
        />
      </article>
    </div>
  );
}

