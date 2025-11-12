import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/lib/blog-data";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const getAvatarColor = (color: string) => {
    const colors: Record<string, string> = {
      red: "bg-red-500",
      green: "bg-green-500",
      blue: "bg-blue-500",
    };
    return colors[color] || "bg-gray-500";
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative w-full h-48">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-8 h-8 rounded-full ${getAvatarColor(post.authorAvatar)} flex items-center justify-center text-white text-xs font-semibold`}>
            {post.author.charAt(0)}
          </div>
          <div className="text-sm text-gray-500">
            <span className="font-medium">{post.author}</span>
            <span className="mx-1">•</span>
            <span>{post.date}</span>
          </div>
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
          {post.title}
        </h2>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {post.description}
        </p>
        <Link
          href={`/blog/${post.id}`}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium"
        >
          READ MORE
          <span className="text-gray-600">&gt;</span>
        </Link>
      </div>
    </div>
  );
}


