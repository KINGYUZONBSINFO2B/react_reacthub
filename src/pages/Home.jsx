import { ArrowRight, Zap, Server, Book, Lightbulb } from "lucide-react";
import SideFooter from "../components/SideFooter";
import TopNav from "../components/TopNav";
import blogsData from "../data/reactBlogs.json";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="min-h-screen bg-[#0B1220] flex lg:flex">
      {/* Sidebar */}
      <div className=" h-full ">
        <SideFooter />
      </div>

      {/* Main content */}
      <div className="flex min-h-screen flex-1 flex-col">
        {/* Top Navigation */}
        <TopNav />

        {/* Content Area */}
        <main className="flex-1 pl-20 overflow-auto">
          <div className="mx-auto pt-20 w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10 lg:pt-20 space-y-8">
            {/* Hero Banner */}
            <div className="rounded-2xl bg-linear-to-r from-blue-600 to-blue-800 p-5 sm:p-6 lg:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <div className="mb-4 flex items-center gap-2">
                    <Zap size={20} className="text-yellow-300" />
                    <span className="text-sm text-blue-200">
                      New React 19 Compiler
                    </span>
                  </div>

                  <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                    Master Modern React
                  </h1>

                  <p className="mb-6 text-sm text-blue-100 sm:text-base lg:text-lg">
                    Deep dives into React internals, hooks, patterns, and the
                    ecosystem.
                    <br className="hidden sm:block" />
                    Written by core team members and industry experts.
                  </p>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 font-semibold text-white transition hover:bg-blue-600">
                      Explore Articles
                      <ArrowRight size={18} />
                    </button>

                    <button className="rounded-lg border border-blue-300 px-5 py-3 font-semibold text-white transition hover:bg-blue-700">
                      Try Playground
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {[
                { icon: Book, label: "Articles", value: "50+" },
                { icon: Lightbulb, label: "Authors", value: "12" },
                { icon: Zap, label: "Topics", value: "8" },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={i}
                    className="rounded-xl border border-[#1F2937] bg-[#111827] p-5 text-center transition hover:border-[#2D3748] sm:p-6"
                  >
                    <Icon className="mx-auto mb-2 text-gray-400" size={24} />
                    <p className="mb-2 text-2xl font-bold text-white sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="text-sm text-gray-400 sm:text-base">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Featured Deep Dives */}
            <section>
              <div className="mb-6 flex items-center gap-2">
                <span className="text-xl text-yellow-400">⭐</span>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Featured Deep Dives
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
                {blogsData.slice(0, 2).map((blog) => (
                  <Link to={`/articles/${blog.id}`}
                    key={blog.id}
                    className="group cursor-pointer rounded-2xl border border-[#2D3748] bg-linear-to-br from-[#1a2a4a] to-[#0f1a2a] p-5 transition hover:border-cyan-400 sm:p-6"
                  >
                      <div className="mb-4 flex items-start justify-between gap-4">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br text-white sm:h-16 sm:w-16 ${blog.color}`}
                        >
                          {blog.icon === "Zap" && <Zap size={28} />}
                          {blog.icon === "Server" && <Server size={28} />}
                        </div>

                        <span className="rounded-full bg-blue-900 px-3 py-1 text-xs text-blue-200">
                          {blog.difficulty}
                        </span>
                      </div>

                      <h3 className="mb-3 text-lg font-bold text-white sm:text-xl">
                        {blog.title}
                      </h3>

                      <p className="mb-4 text-sm text-gray-300">
                        {blog.excerpt}
                      </p>

                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {blog.author}
                          </p>
                          <p className="text-xs text-gray-400">{blog.role}</p>
                        </div>

                        <span className="shrink-0 text-xs text-gray-400">
                          {blog.readTime}
                        </span>
                      </div>
                     
                  </Link>
                ))}
              </div>
            </section>
                {/* wrapper */}
                <div className="lg:flex lg:gap-8 justify-between">
            {/* Recently Published */}
            <section>
              <div className="mb-6 flex items-center gap-2">
                <span className="text-xl text-green-400">🌿</span>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Recently Published
                </h2>
              </div>

              <div className="space-y-4 lg:w-[700px]">
                {blogsData.slice(2, 5).map((blog) => (
                  <div
                    key={blog.id}
                    className="group flex flex-col gap-4 rounded-xl border border-[#1F2937] bg-[#111827] p-5 transition hover:border-[#2D3748] sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div className="min-w-0">
                      <h3 className="mb-2 text-base font-semibold text-white transition group-hover:text-cyan-400 sm:text-lg">
                        {blog.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400 sm:gap-4">
                        <span>{blog.author}</span>
                        <span className="hidden sm:inline text-gray-500">
                          •
                        </span>
                        <span>{blog.category}</span>
                        <span className="hidden sm:inline text-gray-500">
                          •
                        </span>
                        <span>{blog.readTime}</span>
                      </div>
                    </div>

                    <ArrowRight
                      className="self-end text-gray-400 transition group-hover:text-cyan-400 sm:self-auto"
                      size={20}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Code Spotlight */}
            <section>
              <h2 className="mb-6 text-xl font-bold text-white sm:text-2xl">
                Code Spotlight
              </h2>

              <div className="grid grid-cols-1    lg:gap-6">
                {/* Code preview card */}
                <div className="rounded-xl border border-[#1F2937] bg-[#1a1a2e] p-5 lg:col-span-2 sm:p-6 ">
                  <div className="mb-4 flex items-center gap-2 lg:w-full ">
                    <span className="h-3 w-3 rounded-full bg-red-500"></span>
                    <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
                    <span className="h-3 w-3 rounded-full bg-green-500"></span>
                    <span className="ml-4 text-xs text-gray-400">jsx</span>
                  </div>

                  <pre className="max-h-64 overflow-auto text-xs font-mono text-gray-300 sm:text-sm">
                    {`// React 19: Automatic memoization
function ExpensiveComponent({ data }) {
  // No useMemo needed!
  const processed = expensiveOperation(data);
  
  return (
    <div className="result">
      {processed}
    </div>
  );
}`}
                  </pre>

                  <div className="mt-4 flex items-center gap-4 border-t border-[#2D3748] pt-4">
                    <button className="text-gray-400 transition hover:text-white">
                      📋
                    </button>
                    <button className="text-gray-400 transition hover:text-white">
                      🔗
                    </button>
                  </div>
                </div>
              </div>
            </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
