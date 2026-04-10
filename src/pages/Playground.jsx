import React, { useMemo, useState } from "react";
import * as Babel from "@babel/standalone";
import { Download, RotateCcw, Copy, Play, AlertCircle } from "lucide-react";
import SideFooter from "../components/SideFooter";
import TopNav from "../components/TopNav";

const templateMap = {
  counter: `function App() {
  const [count, setCount] = React.useState(0);

  return (
    <div className="min-h-full bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-4 text-2xl font-bold">Counter Demo</h1>
        <p className="mb-4 text-slate-600">A simple useState example.</p>
        <button
          className="rounded-xl bg-blue-600 px-4 py-2 text-white"
          onClick={() => setCount(count + 1)}
        >
          Count: {count}
        </button>
      </div>
    </div>
  );
}

render(<App />);`,
  fetch: `function App() {
  const [message, setMessage] = React.useState("Loading...");

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setMessage("Data loaded successfully.");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-full bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-4 text-2xl font-bold">useEffect Fetch</h1>
        <p className="text-slate-600">{message}</p>
      </div>
    </div>
  );
}

render(<App />);`,
  hook: `function useToggle(initialValue = false) {
  const [value, setValue] = React.useState(initialValue);
  const toggle = () => setValue((prev) => !prev);
  return [value, toggle];
}

function App() {
  const [open, toggleOpen] = useToggle(false);

  return (
  
    <div className="min-h-full bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-4 text-2xl font-bold">Custom Hook Demo</h1>
        <button
          className="rounded-xl bg-emerald-600 px-4 py-2 text-white"
          onClick={toggleOpen}
        >
          {open ? "Hide" : "Show"} details
        </button>
        {open && (
          <p className="mt-4 text-slate-600">
            This content is powered by a reusable custom hook.
          </p>
        )}
      </div>
    </div>
  );
}

render(<App />);`,
  context: `const ThemeContext = React.createContext("dark");

function Card() {
  const theme = React.useContext(ThemeContext);

  return (
    <div
      className={
        theme === "dark"
          ? "rounded-2xl bg-slate-900 p-6 text-white shadow-lg"
          : "rounded-2xl bg-white p-6 text-slate-900 shadow-lg"
      }
    >
      <h2 className="mb-2 text-2xl font-bold">Context Demo</h2>
      <p>The active theme is: {theme}</p>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-full bg-slate-50 p-6 text-slate-900">
      <ThemeContext.Provider value="dark">
        <div className="mx-auto max-w-md">
          <Card />
        </div>
      </ThemeContext.Provider>
    </div>
  );
}

render(<App />);`,
};

const quickTemplates = [
  { label: "useState Counter", key: "counter" },
  { label: "useEffect Fetch", key: "fetch" },
  { label: "Custom Hook", key: "hook" },
  { label: "Context Provider", key: "context" },
];

export default function ReactPlaygroundUI() {
  const [code, setCode] = useState(templateMap.counter);
  const [renderedOutput, setRenderedOutput] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const lineCount = useMemo(
    () => Math.max(code.split("\n").length, 12),
    [code],
  );

  const runCode = () => {
    try {
      setError("");
      setRenderedOutput(null);

      const transpiled = Babel.transform(code, {
        presets: ["react"],
      }).code;

      const render = (component) => {
        setRenderedOutput(component);
      };

      const evaluator = new Function("React", "render", transpiled);
      evaluator(React, render);
    } catch (err) {
      setRenderedOutput(null);
      setError(err?.message || "Something went wrong while running the code.");
    }
  };

  const resetCode = () => {
    setCode(templateMap.counter);
    setError("");
    setRenderedOutput(null);
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const exportCode = () => {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "App.jsx";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-white lg:flex">
      {/* Sidebar */}
      <div className="  lg:block">
        <SideFooter />
      </div>

      <div className="flex w-full flex-col pt-20 bg-[#020b2d]">
        <TopNav />
        <div className="min-h-screen  text-white">
          <div className="mx-auto w-full max-w-[1500px] px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  React Playground
                </h1>
                <p className="mt-3 text-base text-slate-300 sm:text-lg">
                  Experiment with React code in real-time
                </p>
              </div>

              <button
                onClick={exportCode}
                className="inline-flex w-fit items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-medium text-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition hover:bg-white/15"
              >
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_1fr]">
              <section className="overflow-hidden rounded-[26px] border border-white/10 bg-[#101d43] shadow-[0_25px_70px_rgba(0,0,0,0.28)]">
                <div className="flex items-center justify-between border-b border-white/8 px-5 py-4 sm:px-6">
                  <span className="text-[18px] font-medium text-slate-300">
                    App.jsx
                  </span>

                  <div className="flex items-center gap-4 text-slate-400">
                    <button
                      onClick={resetCode}
                      className="transition hover:text-white"
                    >
                      <RotateCcw className="h-5 w-5" />
                    </button>
                    <button
                      onClick={copyCode}
                      className="transition hover:text-white"
                    >
                      <Copy className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="border-b border-white/8 bg-[#0a1538] p-0">
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck={false}
                    className="min-h-[300px] w-full resize-none border-0 bg-transparent px-5 py-5 font-mono text-[15px] leading-8 text-slate-200 outline-none sm:px-6"
                    style={{ height: `${Math.max(lineCount * 32, 300)}px` }}
                  />
                </div>

                <div className="flex flex-col gap-3 p-5 sm:p-6">
                  <button
                    onClick={runCode}
                    className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#08b53f] px-6 py-4 text-lg font-semibold text-white transition hover:brightness-110 active:scale-[0.99]"
                  >
                    <Play className="h-5 w-5 fill-current" />
                    Run Code
                  </button>

                  {copied && (
                    <p className="text-sm text-emerald-300">
                      Code copied to clipboard.
                    </p>
                  )}
                </div>
              </section>

              <section className="overflow-hidden rounded-[26px] border border-black/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
                <div className="flex items-center justify-between border-b border-slate-200 bg-[#eef1f5] px-5 py-4 sm:px-6">
                  <span className="text-[18px] font-medium text-slate-600">
                    Preview
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="h-4 w-4 rounded-full bg-[#ff5f57]" />
                    <span className="h-4 w-4 rounded-full bg-[#febc2e]" />
                    <span className="h-4 w-4 rounded-full bg-[#28c840]" />
                  </div>
                </div>

                <div className="min-h-[335px] bg-white">
                  {error ? (
                    <div className="flex min-h-[335px] flex-col items-start justify-start gap-4 bg-[#fff7f7] p-6 text-left">
                      <div className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
                        <AlertCircle className="h-4 w-4" />
                        Runtime Error
                      </div>
                      <pre className="w-full overflow-x-auto rounded-2xl bg-[#2a0f14] p-4 font-mono text-sm leading-6 text-red-200">
                        {error}
                      </pre>
                    </div>
                  ) : renderedOutput ? (
                    <div className="min-h-[335px] text-slate-900">
                      {renderedOutput}
                    </div>
                  ) : (
                    <div className="flex min-h-[335px] items-center justify-center px-6 py-10 text-center text-[20px] text-slate-400">
                      Click "Run Code" to see the output
                    </div>
                  )}
                </div>
              </section>
            </div>

            <div className="mt-8">
              <p className="mb-4 text-[15px] text-slate-400 sm:text-base">
                Quick Templates
              </p>

              <div className="flex flex-wrap gap-4">
                {quickTemplates.map((template) => (
                  <button
                    key={template.key}
                    onClick={() => {
                      setCode(templateMap[template.key]);
                      setError("");
                      setRenderedOutput(null);
                    }}
                    className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-base font-medium text-slate-200 transition hover:bg-white/15"
                  >
                    {template.label}
                  </button>
                ))}
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </div>
  );
}
