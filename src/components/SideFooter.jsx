import { LayoutGrid, FileText, Terminal, User, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";

const topItems = [
  { id: "logo", icon: Terminal },
  { id: "apps", icon: LayoutGrid, to: "/home" },
  { id: "docs", icon: FileText, to: "/about" },
  { id: "terminal", icon: Terminal, to: "/articles" },
  { id: "profile", icon: User, to: "/playground" },
];
const SideFooter = () => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-20 bg-[#07132b] py-4 flex flex-col items-center justify-between">
      <div className="flex flex-col items-center gap-3">
        {topItems.map(({ id, icon: Icon, to }) => {
          // 🔥 LOGO special case
          if (id === "logo") {
            return (
              <div
                key={id}
                className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md"
              >
                <Icon size={28} strokeWidth={2} />
              </div>
            );
          }

          // ✅ Normal nav items
          return (
            <NavLink
              key={id}
              to={to}
              className={({ isActive }) =>
                `flex h-11 w-11 items-center justify-center rounded-xl transition ${
                  isActive
                    ? "bg-[#1e3a8a] text-[#8ab4ff]"
                    : "text-slate-400 hover:bg-[#0f1f3d] hover:text-white"
                }`
              }
            >
              <Icon size={18} strokeWidth={1.8} />
            </NavLink>
          );
        })}
      </div>

      {/* Bottom settings */}
      <div className="flex flex-col items-center">
        <button className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 transition hover:bg-[#0f1f3d] hover:text-white">
          <Settings size={18} strokeWidth={1.8} />
        </button>
      </div>
    </aside>
  );
};

export default SideFooter;
