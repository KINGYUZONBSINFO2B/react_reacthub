import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

const TopNav = () => {

    const location = useLocation();
    const getPageTitle = () => {
        switch (location.pathname) {
            case "/home":
                return "Dashboard";
            case "/about":
                return "About";
            case "/articles":
                return "Articles";
            case "/playground":
                return "Playground";
        }
    };


  return (
    <header className="fixed left-20 right-0 top-0 z-40 flex h-14 items-center justify-between border-b border-white/10 bg-white/5 px-5 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.18)]">
      <div className="flex items-center gap-3">
        <h1 className="text-sm font-semibold text-sky-300">{getPageTitle()}</h1>

        <span className="rounded-full border border-white/10 bg-white/10 px-2 py-0.5 text-[10px] text-slate-300">
          v13.0
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-9 w-45 items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3 backdrop-blur-md">
          <Search size={14} className="text-slate-300" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-transparent text-xs text-white placeholder:text-slate-400 focus:outline-none"
          />
          <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400">
            ⌘K
          </span>
        </div>

        <button className="relative text-slate-300 transition hover:text-white">
          <Bell size={16} />
          <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-sky-400" />
        </button>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-[11px] font-semibold text-white">
          JD
        </div>
      </div>
    </header>
  );
};

export default TopNav;
