import { useState } from "react";
import {
  ActiveBorder,
  Male1,
  Male2,
  Male3,
  Male4,
  Male5,
  Female1,
  Female2,
  Female3,
  Female4,
  Female5,
} from "./components/Avatars";

function App() {
  const [selectedId, setSelectedId] = useState("Male1");

  const avatars = [
    { id: "Male1", Component: Male1, label: "Hipster" },
    { id: "Male2", Component: Male2, label: "Pro" },
    { id: "Male3", Component: Male3, label: "Casual" },
    { id: "Male4", Component: Male4, label: "Mustache" },
    { id: "Male5", Component: Male5, label: "Curly" },
    { id: "Female1", Component: Female1, label: "Flow" },
    { id: "Female2", Component: Female2, label: "Buns" },
    { id: "Female3", Component: Female3, label: "Sporty" },
    { id: "Female4", Component: Female4, label: "Hijab" },
    { id: "Female5", Component: Female5, label: "Chic" },
  ];

  const SelectedComponent =
    avatars.find((a) => a.id === selectedId)?.Component || Male1;

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 font-sans text-slate-800 selection:bg-indigo-100">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h1 className="text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-linear-to-r from-slate-900 to-slate-700 tracking-tight">
            Choose Your Avatar
          </h1>
          <p className="text-slate-500 text-lg leading-relaxed">
            Select a persona that represents you best across the platform.
          </p>
        </div>

        <div className="flex flex-col-reverse lg:flex-row gap-16 items-start">
          <div className="w-full lg:w-2/3 space-y-12">
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-slate-200 flex-1"></div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-4 py-1 bg-white rounded-full border border-slate-100 shadow-sm">
                  Male Avatars
                </h3>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-6">
                {avatars.slice(0, 5).map(({ id, Component, label }) => (
                  <button
                    key={id}
                    onClick={() => setSelectedId(id)}
                    className="group relative flex flex-col items-center gap-3 focus:outline-none"
                  >
                    <div
                      className={`
                      relative p-1 rounded-full transition-all duration-500 ease-out w-full aspect-square
                      ${
                        selectedId === id
                          ? "bg-linear-to-tr from-blue-500 to-indigo-500 shadow-lg shadow-blue-200 scale-100 ring-4 ring-blue-50"
                          : "bg-white hover:shadow-md hover:-translate-y-1 scale-95 opacity-80 group-hover:opacity-100"
                      }
                    `}
                    >
                      <div className="bg-white rounded-full w-full h-full overflow-hidden">
                        <Component className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold transition-colors duration-300 ${
                        selectedId === id
                          ? "text-blue-600"
                          : "text-slate-400 group-hover:text-slate-600"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-slate-200 flex-1"></div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-4 py-1 bg-white rounded-full border border-slate-100 shadow-sm">
                  Female Avatars
                </h3>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-6">
                {avatars.slice(5, 10).map(({ id, Component, label }) => (
                  <button
                    key={id}
                    onClick={() => setSelectedId(id)}
                    className="group relative flex flex-col items-center gap-3 focus:outline-none"
                  >
                    <div
                      className={`
                      relative p-1 rounded-full transition-all duration-500 ease-out w-full aspect-square
                      ${
                        selectedId === id
                          ? "bg-linear-to-tr from-pink-500 to-rose-500 shadow-lg shadow-pink-200 scale-100 ring-4 ring-pink-50"
                          : "bg-white hover:shadow-md hover:-translate-y-1 scale-95 opacity-80 group-hover:opacity-100"
                      }
                    `}
                    >
                      <div className="bg-white rounded-full w-full h-full overflow-hidden">
                        <Component className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold transition-colors duration-300 ${
                        selectedId === id
                          ? "text-pink-600"
                          : "text-slate-400 group-hover:text-slate-600"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          <div className="w-full lg:w-1/3 lg:sticky lg:top-24">
            <div className="relative group">
              <div className="absolute -inset-1 bg-linear-to-r from-blue-100 to-purple-100 rounded-[2.5rem] blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

              <div className="relative bg-white/80 backdrop-blur-xl rounded-4xl shadow-2xl shadow-slate-200/50 p-10 flex flex-col items-center text-center border border-white">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider mb-10">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  Live Preview
                </div>

                <div className="mb-8 relative z-10">
                  <ActiveBorder>
                    <SelectedComponent className="w-48 h-48 drop-shadow-xl" />
                  </ActiveBorder>
                </div>

                <div className="space-y-1 mb-8">
                  <h2 className="text-3xl font-black text-slate-800 tracking-tight">
                    {avatars.find((a) => a.id === selectedId)?.label}
                  </h2>
                  <p className="text-sm font-medium text-slate-400">
                    Standard License
                  </p>
                </div>

                <div className="w-full grid grid-cols-3 gap-2 mb-8 text-center">
                  <div className="bg-slate-50 rounded-xl p-3">
                    <div className="text-xs text-slate-400 uppercase font-bold">
                      Res
                    </div>
                    <div className="font-bold text-slate-700">4K</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3">
                    <div className="text-xs text-slate-400 uppercase font-bold">
                      Type
                    </div>
                    <div className="font-bold text-slate-700">SVG</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3">
                    <div className="text-xs text-slate-400 uppercase font-bold">
                      Size
                    </div>
                    <div className="font-bold text-slate-700">12kb</div>
                  </div>
                </div>

                <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm tracking-wide hover:bg-slate-800 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-indigo-500/20">
                  Confirm Identity
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
