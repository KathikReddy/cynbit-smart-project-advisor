
"use client";

import { useRef, useState } from "react";
import ProjectResults from "@/components/ProjectResults";
import ProjectRequirements from "@/components/ProjectRequirements";
import type { Recommendation } from "@/lib/recommendation";
import type { Requirements } from "@/components/ProjectRequirements";
import {
  BrainCircuit,
  Globe,
  Smartphone,
  Cloud,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Layers3,
  Database,
  ShieldCheck,
  AlertTriangle,
  Loader2
} from "lucide-react";

const services = [
  {
    name: "AI & Automation",
    description: "Automate workflows and build intelligent solutions.",
    icon: BrainCircuit
  },
  {
    name: "Web Development",
    description: "Build modern, scalable web applications.",
    icon: Globe
  },
  {
    name: "Mobile Development",
    description: "Create engaging mobile experiences.",
    icon: Smartphone
  },
  {
    name: "Cloud Solutions",
    description: "Deploy secure and scalable infrastructure.",
    icon: Cloud
  }
];

type StorageStatus =
  | "saved"
  | "failed"
  | "not_requested"
  | "";

export default function Home() {
  const [selected, setSelected] = useState("");
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<Recommendation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [storageStatus, setStorageStatus] =
    useState<StorageStatus>("");

  const submitting = useRef(false);

  const scrollToSection = (id: string) => {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  };

  const handleRequirements = async (data: Requirements) => {
    if (submitting.current) return;

    submitting.current = true;
    setLoading(true);
    setError("");
    setResult(null);
    setStorageStatus("");

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          service: selected,
          requirements: data
        })
      });

      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(
          payload.message || "Unable to generate roadmap"
        );
      }

      setResult(payload.data);

      if (payload.saved === true) {
        setStorageStatus("saved");
      } else if (data.saveConsent) {
        setStorageStatus("failed");
      } else {
        setStorageStatus("not_requested");
      }

      setStarted(false);
      scrollToSection("project-results");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );

      scrollToSection("project-error");
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  const resetProject = () => {
    setSelected("");
    setStarted(false);
    setResult(null);
    setError("");
    setStorageStatus("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const selectService = (service: string) => {
    if (submitting.current) return;

    setSelected(service);
    setStarted(false);
    setResult(null);
    setError("");
    setStorageStatus("");
  };

  const startProject = () => {
    if (!selected || submitting.current) return;

    setResult(null);
    setError("");
    setStorageStatus("");
    setStarted(true);
    scrollToSection("project-requirements");
  };

  return (
    <main className="min-h-screen bg-[#080c18] text-white">
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <Layers3 className="text-cyan-400" size={30} />

            <span className="text-2xl font-bold tracking-widest">
              CYNBIT
            </span>
          </div>

          <a
            href="https://www.cynbit.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-400"
          >
            Visit Cynbit
            <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <Sparkles size={16} />
            Smart Project Advisor
          </div>

          <h1 className="text-4xl font-bold leading-tight md:text-7xl">
            Turn your ideas into

            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              intelligent solutions.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            Discover the right technology, estimate your project
            requirements and get a personalized development roadmap
            for your business.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-5 text-sm text-slate-300">
            {[
              "Free to explore",
              "Personalized roadmap",
              "Instant insights"
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-2"
              >
                <CheckCircle2
                  size={17}
                  className="text-cyan-400"
                />
                {item}
              </span>
            ))}
          </div>
        </div>

        {!started && !result && (
          <div className="mt-16 rounded-3xl border border-white/10 bg-[#101625] p-6 md:p-10">
            <p className="text-sm font-semibold tracking-widest text-cyan-400">
              STEP 01 / PROJECT DISCOVERY
            </p>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-1/3 rounded-full bg-cyan-400" />
            </div>

            <h2 className="mt-6 text-2xl font-bold md:text-3xl">
              What are you planning to build?
            </h2>

            <p className="mt-2 text-slate-400">
              Select the service that best matches your business needs.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <button
                    key={service.name}
                    type="button"
                    disabled={loading}
                    aria-pressed={selected === service.name}
                    onClick={() => selectService(service.name)}
                    className={`rounded-2xl border p-6 text-left transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
                      selected === service.name
                        ? "border-cyan-400 bg-cyan-400/10"
                        : "border-white/10 bg-white/[0.03] hover:border-cyan-400/50 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon
                        size={32}
                        className="text-cyan-400"
                      />

                      {selected === service.name && (
                        <CheckCircle2 className="text-cyan-400" />
                      )}
                    </div>

                    <h3 className="mt-5 text-xl font-semibold">
                      {service.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {service.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!selected || loading}
              onClick={startProject}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue to Project Requirements
              <ArrowRight size={20} />
            </button>
          </div>
        )}

        {started && !result && (
          <fieldset
            id="project-requirements"
            disabled={loading}
            className="mt-8 min-w-0 scroll-mt-6"
          >
            <ProjectRequirements
              key={selected}
              service={selected}
              onBack={() => {
                setStarted(false);
                setError("");
              }}
              onSubmit={handleRequirements}
            />
          </fieldset>
        )}

        {loading && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex flex-col items-center justify-center gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-6 text-cyan-300"
          >
            <Loader2 size={28} className="animate-spin" />

            <p className="font-semibold">
              Generating your project roadmap...
            </p>

            <p className="text-sm text-slate-400">
              Evaluating technology, estimated cost and timeline.
            </p>
          </div>
        )}

        {error && (
          <div
            id="project-error"
            role="alert"
            className="mt-6 flex items-center gap-3 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-red-300"
          >
            <AlertTriangle size={20} />
            {error}
          </div>
        )}

        {result && (
          <div
            id="project-results"
            className="mt-8 scroll-mt-6"
          >
            {storageStatus === "saved" && (
              <div
                role="status"
                className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-emerald-300"
              >
                <Database size={22} />

                <div>
                  <p className="font-semibold">
                    Project saved successfully
                  </p>

                  <p className="mt-1 text-sm">
                    Your requirements and roadmap have been stored.
                  </p>
                </div>
              </div>
            )}

            {storageStatus === "not_requested" && (
              <div
                role="status"
                className="mb-6 flex items-center gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-cyan-300"
              >
                <ShieldCheck size={22} />

                <div>
                  <p className="font-semibold">
                    Privacy preference respected
                  </p>

                  <p className="mt-1 text-sm">
                    Your roadmap was generated without saving your
                    project details to the database.
                  </p>
                </div>
              </div>
            )}

            {storageStatus === "failed" && (
              <div
                role="alert"
                className="mb-6 flex items-center gap-3 rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-amber-300"
              >
                <AlertTriangle size={22} />

                <div>
                  <p className="font-semibold">
                    Database storage unsuccessful
                  </p>

                  <p className="mt-1 text-sm">
                    Your roadmap is ready, but your project details
                    could not be saved. You can still download the PDF.
                  </p>
                </div>
              </div>
            )}

            <ProjectResults
              result={result}
              onReset={resetProject}
            />
          </div>
        )}
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <p className="text-sm text-slate-400">
          Cynbit Smart Project Advisor
        </p>

        <p className="mt-2 text-xs text-slate-500">
          Independent Full Stack Developer Assessment Prototype
        </p>

        <p className="mt-2 text-xs text-slate-500">
          All estimates are illustrative and not official Cynbit quotations.
        </p>
      </footer>
    </main>
  );
}
