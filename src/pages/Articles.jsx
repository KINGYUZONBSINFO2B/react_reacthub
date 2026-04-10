import React, { useState, useMemo } from "react";
import { Search, X, Settings } from "lucide-react";
import { Link } from "react-router-dom";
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

const Articles = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const categories = useMemo(() => {
    const categoryMap = {};
    blogsData.forEach((blog) => {
      categoryMap[blog.category] = (categoryMap[blog.category] || 0) + 1;
    });

    return Object.entries(categoryMap).map(([name, count]) => ({
      name,
      count,
    }));
  }, []);

  const filteredArticles = useMemo(() => {
    let filtered = blogsData;

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (blog) =>
          blog.title.toLowerCase().includes(term) ||
          blog.author.toLowerCase().includes(term) ||
          blog.excerpt.toLowerCase().includes(term) ||
          blog.tags.some((tag) => tag.toLowerCase().includes(term)),
      );
    }

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((blog) =>
        selectedCategories.includes(blog.category),
      );
    }

    return filtered;
  }, [searchTerm, selectedCategories]);

  const clearSearch = () => setSearchTerm("");

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category],
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSearchTerm("");
  };

  return (
    <div className="flex min-h-screen bg-[#0B1220]">
      <SideFooter />

      <div className="flex-1 flex flex-col">
        <TopNav />

        <main className="flex-1 overflow-auto">
          <div className="px-4 sm:px-6 lg:px-10 py-20 lg:pl-24 max-w-7xl mx-auto space-y-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              All Articles
            </h1>

            <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search articles, authors, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#111827] border border-[#1F2937] text-white pl-10 pr-10 py-3 rounded-xl focus:border-cyan-400 focus:outline-none transition"
                />
                {searchTerm && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition ${
                  showFilters
                    ? "bg-blue-600 text-white"
                    : "bg-[#111827] border border-[#1F2937] text-gray-400 hover:text-white"
                }`}
              >
                <Settings size={20} />
                Filters
              </button>
            </div>

            {showFilters && (
              <div className="bg-[#111827] border border-[#1F2937] rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
                    Filter by Topic
                  </h3>

                  {selectedCategories.length > 0 && (
                    <button
                      onClick={clearFilters}
                      className="text-xs text-blue-400 hover:text-blue-300 transition"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setSelectedCategories([])}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
                      selectedCategories.length === 0
                        ? "bg-blue-600 text-white"
                        : "bg-[#0f1a2a] border border-[#2D3748] text-gray-300 hover:text-white"
                    }`}
                  >
                    All{" "}
                    <span className="ml-1 text-xs opacity-70">
                      {blogsData.length}
                    </span>
                  </button>

                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => toggleCategory(category.name)}
                      className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
                        selectedCategories.includes(category.name)
                          ? "bg-blue-600 text-white"
                          : "bg-[#0f1a2a] border border-[#2D3748] text-gray-300 hover:text-white"
                      }`}
                    >
                      {category.name}
                      <span className="ml-1 text-xs opacity-70">
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="text-gray-400 text-sm">
              Showing {filteredArticles.length} of {blogsData.length} articles
            </div>

            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredArticles.map((blog) => (
                  <Link
                    to={`/articles/${blog.id}`}
                    key={blog.id}
                    className="bg-gradient-to-br from-[#1a2a4a] to-[#0f1a2a] border border-[#2D3748] rounded-2xl p-6 hover:border-cyan-400 transition cursor-pointer group block"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${blog.color} mb-4 flex items-center justify-center text-white font-bold`}
                    >
                      {iconMap[blog.icon] || "📄"}
                    </div>

                    <div className="flex items-start justify-between mb-3 gap-3">
                      <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition flex-1">
                        {blog.title}
                      </h3>

                      <span className="px-2 py-1 bg-blue-900 text-blue-200 text-xs rounded whitespace-nowrap">
                        {blog.difficulty}
                      </span>
                    </div>

                    <p className="text-gray-400 text-sm mb-4">{blog.excerpt}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {blog.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-[#0f1a2a] border border-[#2D3748] text-gray-300 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#2D3748]">
                      <div>
                        <p className="text-white text-xs font-semibold">
                          {blog.author}
                        </p>
                        <p className="text-gray-500 text-xs">{blog.role}</p>
                      </div>

                      <span className="text-gray-400 text-xs">
                        ⏱ {blog.readTime}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-20 h-20 rounded-full bg-[#111827] border border-[#1F2937] flex items-center justify-center mb-6">
                  <Search className="text-gray-400" size={40} />
                </div>

                <h2 className="text-2xl font-bold text-white mb-3">
                  No articles found
                </h2>

                <p className="text-gray-400 text-center mb-6">
                  Try adjusting your search or filters
                </p>

                <button
                  onClick={clearFilters}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Articles;
