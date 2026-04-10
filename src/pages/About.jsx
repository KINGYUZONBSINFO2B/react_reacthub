import { Mail, MapPin, CalendarDays } from "lucide-react";
import SideFooter from "../components/SideFooter";
import TopNav from "../components/TopNav";

const stats = [
  { value: "50+", label: "Articles" },
  { value: "12", label: "Contributors" },
  { value: "10K", label: "Readers" },
  { value: "2024", label: "Since" },
];

const contributors = [
  {
    name: "Dan Abramov",
    role: "React Core",
    initial: "D",
    bg: "from-orange-500 to-orange-600",
  },
  {
    name: "Sophie Alpert",
    role: "Engineering",
    initial: "S",
    bg: "from-fuchsia-500 to-pink-500",
  },
  {
    name: "Sebastian M",
    role: "Architecture",
    initial: "S",
    bg: "from-sky-500 to-cyan-400",
  },
  {
    name: "Andrew Clark",
    role: "Core Team",
    initial: "A",
    bg: "from-emerald-500 to-green-400",
  },
];
const AboutData = [
    {
        About1: "ReactHub is a curated platform for learning advanced React concepts. We collaborate with React core team members and industry experts to bring you in-depth tutorials, real-world patterns, and insider knowledge about the React ecosystem.",
        About2: "Whether you're mastering hooks, exploring concurrent features, or building production applications, our content is designed to accelerate your journey from intermediate to expert React developer."
    }
]

const About = () => {
  return (
    <div className="min-h-screen bg-[#0B1220] text-white lg:flex">
      {/* Sidebar */}
      <div className="  lg:block">
        <SideFooter />
      </div>

      <div className="flex w-full flex-col">
        <TopNav />

        <main className="pt-20 pl-24 flex-1 overflow-y-auto px-4 pb-8  sm:px-6 md:px-8 lg:pt-20">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-[24px] bg-gradient-to-br from-[#7c5cff] via-[#b14dff] to-[#ff4fa3] shadow-[0_20px_60px_rgba(124,92,255,0.25)] sm:h-28 sm:w-28 sm:rounded-[28px]">
                <span className="text-4xl font-bold text-white sm:text-5xl">
                  R
                </span>
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  ReactHub
                </h1>
                <p className="mt-2 text-base text-slate-300 sm:text-lg">
                  Advanced React Learning Platform
                </p>
              </div>
            </div>

            <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-white/10 bg-[#07142e] px-5 py-6 shadow-[0_10px_30px_rgba(0,0,0,0.18)] sm:px-6"
                >
                  <h3 className="text-center text-2xl font-bold sm:text-3xl">
                    {stat.value}
                  </h3>
                  <p className="mt-2 text-center text-sm text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <section className="mb-12 max-w-4xl">
              <h2 className="mb-5 text-2xl font-bold sm:text-3xl">About</h2>

              {AboutData.map((data)=>(
                <div key={data} className="text-lg text-slate-300 sm:text-xl space-y-4">
                    <p>{data.About1}</p>
                    <p>{data.About2}</p>
                </div>
                 
              ))}
            </section>

            <section className="mb-12">
              <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
                Contributors
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {contributors.map((person) => (
                  <article
                    key={person.name}
                    className="rounded-3xl border border-white/10 bg-[#07142e] px-5 py-6 shadow-[0_10px_30px_rgba(0,0,0,0.18)] sm:px-6 sm:py-7"
                  >
                    <div
                      className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${person.bg} sm:h-16 sm:w-16`}
                    >
                      <span className="text-xl font-bold text-white sm:text-2xl">
                        {person.initial}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold sm:text-xl">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{person.role}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] border border-violet-500/30 bg-gradient-to-r from-[#1a1450] to-[#210b43] px-5 py-6 shadow-[0_20px_60px_rgba(60,20,120,0.25)] sm:rounded-[28px] sm:px-8 sm:py-8">
              <h2 className="mb-6 text-2xl font-bold sm:text-3xl">
                Get in Touch
              </h2>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-5">
                  <div className="flex items-center gap-3 text-slate-200">
                    <Mail className="h-5 w-5 shrink-0 text-[#8ea2ff]" />
                    <span className="text-sm sm:text-base">
                      hello@reacthub.dev
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-200">
                    <CalendarDays className="h-5 w-5 shrink-0 text-[#8ea2ff]" />
                    <span className="text-sm sm:text-base">
                      Mon-Fri, 9am-6pm PST
                    </span>
                  </div>
                </div>

                <div className="flex items-start md:justify-start xl:justify-center">
                  <div className="flex items-center gap-3 text-slate-200">
                    <MapPin className="h-5 w-5 shrink-0 text-[#8ea2ff]" />
                    <span className="text-sm sm:text-base">
                      San Francisco, CA
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default About;
