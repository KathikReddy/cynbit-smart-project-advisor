
"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ClipboardList, ShieldCheck } from "lucide-react";

export interface Requirements {
  projectName: string;
  description: string;
  businessSize: string;
  budget: string;
  timeline: string;
  complexity: string;
  saveConsent?: boolean;
}

interface Props {
  service: string;
  onBack: () => void;
  onSubmit: (data: Requirements) => void;
}

export default function ProjectRequirements({
  service,
  onBack,
  onSubmit
}: Props) {
  const [data, setData] = useState<Requirements>({
    projectName: "",
    description: "",
    businessSize: "",
    budget: "",
    timeline: "",
    complexity: "",
    saveConsent: false
  });

  const updateField = (
    field: keyof Requirements,
    value: string | boolean
  ) => {
    setData((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const fields = [
    {
      name: "businessSize",
      label: "Business Size",
      options: [
        "Individual / Freelancer",
        "Startup",
        "Small Business",
        "Medium Business",
        "Enterprise"
      ]
    },
    {
      name: "budget",
      label: "Estimated Budget",
      options: [
        "Below ₹50,000",
        "₹50,000 - ₹1,00,000",
        "₹1,00,000 - ₹5,00,000",
        "₹5,00,000 - ₹10,00,000",
        "Above ₹10,00,000",
        "Not decided yet"
      ]
    },
    {
      name: "timeline",
      label: "Expected Timeline",
      options: [
        "Within 1 month",
        "1 - 3 months",
        "3 - 6 months",
        "More than 6 months",
        "Flexible"
      ]
    },
    {
      name: "complexity",
      label: "Project Complexity",
      options: [
        "Basic - Essential features",
        "Intermediate - Multiple features",
        "Advanced - Complex integrations",
        "Not sure"
      ]
    }
  ] as const;

  const inputClass =
    "w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20";

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-slate-400 transition hover:text-cyan-400"
      >
        <ArrowLeft size={18} />
        Back to Services
      </button>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl md:p-10">
        <div className="mb-8">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
            <ClipboardList size={28} />
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Step 2 of 3
          </p>

          <h2 className="mb-3 text-3xl font-bold text-white">
            Project Requirements
          </h2>

          <p className="text-slate-400">
            Tell us about your project to generate a personalized
            technology roadmap, estimated budget and timeline.
          </p>

          <div className="mt-4 inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
            Selected Service: {service}
          </div>
        </div>

        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(data);
          }}
        >
          <div>
            <label
              htmlFor="projectName"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Project Name *
            </label>

            <input
              id="projectName"
              type="text"
              required
              maxLength={100}
              placeholder="e.g. Smart Retail Platform"
              value={data.projectName}
              onChange={(e) =>
                updateField("projectName", e.target.value)
              }
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Project Description *
            </label>

            <textarea
              id="description"
              required
              minLength={10}
              maxLength={1000}
              rows={5}
              placeholder="Describe your project idea, requirements and expected features..."
              value={data.description}
              onChange={(e) =>
                updateField("description", e.target.value)
              }
              className={inputClass + " resize-y"}
            />

            <p className="mt-2 text-right text-xs text-slate-500">
              {data.description.length}/1000 characters
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  {field.label} *
                </label>

                <select
                  id={field.name}
                  required
                  value={data[field.name]}
                  onChange={(e) =>
                    updateField(field.name, e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Select an option</option>

                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-950/60 p-4">
            <div className="mb-3 flex items-center gap-2 text-cyan-400">
              <ShieldCheck size={20} />
              <span className="text-sm font-semibold">
                Data Privacy
              </span>
            </div>

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={data.saveConsent ?? false}
                onChange={(e) =>
                  updateField("saveConsent", e.target.checked)
                }
                className="mt-1 h-4 w-4 shrink-0 accent-cyan-500"
              />

              <span className="text-sm leading-relaxed text-slate-300">
                I agree to allow this application to store my
                project requirements and generated roadmap.
                This is optional.
              </span>
            </label>

            <p className="mt-3 text-xs text-slate-500">
              You can generate a roadmap without saving your data.
              Please do not include confidential or sensitive
              information in your project description.
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4 font-semibold text-white transition hover:brightness-110"
          >
            Generate Project Roadmap
            <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </section>
  );
}
