import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import TopNav from "../components/TopNav";
import SideFooter from "../components/SideFooter";
import blogsData from "../data/reactBlogs.json";

const iconMap = {
  Zap: "⚡",
  Server: "🖥",
  Anchor: "⚓",
  Sparkles: "✨",
  Accessibility: "♿",
  GitBranch: "🌳",
};

const ArticleDetail = () => {
  const { id } = useParams();

  const article = blogsData.find((blog) => String(blog.id) === id);

  if (!article) {
    return (
      <div className="flex min-h-screen bg-[#0B1220]">
        <SideFooter />
        <div className="flex-1 flex flex-col">
          <TopNav />
          <main className="flex-1 flex items-center justify-center px-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-white mb-3">
                Article not found
              </h1>
              <p className="text-gray-400 mb-6">
                The article you are looking for does not exist.
              </p>
              <Link
                to="/articles"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
              >
                <ArrowLeft size={18} />
                Back to Articles
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0B1220]">
      <SideFooter />

      <div className="flex-1 flex flex-col">
        <TopNav />

        <main className="flex-1 overflow-auto">
          <div className="px-4 sm:px-6 lg:px-10 py-20 lg:pl-24 max-w-4xl mx-auto">
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition mb-8"
            >
              <ArrowLeft size={18} />
              Back to Articles
            </Link>

            <div className="bg-gradient-to-br from-[#1a2a4a] to-[#0f1a2a] border border-[#2D3748] rounded-3xl p-6 sm:p-8">
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${article.color} mb-6 flex items-center justify-center text-white text-2xl`}
              >
                {iconMap[article.icon] || "📄"}
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-blue-900 text-blue-200 text-xs rounded-full">
                  {article.category}
                </span>
                <span className="px-3 py-1 bg-[#0f1a2a] border border-[#2D3748] text-gray-300 text-xs rounded-full">
                  {article.difficulty}
                </span>
                <span className="text-gray-400 text-sm">
                  ⏱ {article.readTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {article.title}
              </h1>

              <p className="text-gray-400 text-base sm:text-lg mb-6">
                {article.excerpt}
              </p>

              <div className="border-t border-[#2D3748] pt-6 mb-6">
                <p className="text-white font-semibold">{article.author}</p>
                <p className="text-gray-500 text-sm">{article.role}</p>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-[#0f1a2a] border border-[#2D3748] text-gray-300 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="prose prose-invert max-w-none">
                <h2 className="text-xl font-semibold text-white mb-3">
                  Article Content
                </h2>

                <p className="text-gray-300 leading-8">
                  {article.content ||
                    "Add a `content` field in your reactBlogs.json if you want full article text to appear here."}
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ArticleDetail;
