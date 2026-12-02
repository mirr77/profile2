import React from "react";
import {
  TerminalSquare,
  PanelsTopLeft,
  Database,
  BrainCircuit,
  Cloud,
  Workflow,
} from "lucide-react";

const techStacks = [
  {
    title: "Backend",
    subtitle: "Core Services",
    icon: TerminalSquare,
    skills: [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Python",
      "FastAPI",
      "Flask",
      "Servlet / JSP",
      "MyBatis",
      "REST API",
    ],
  },
  {
    title: "Frontend",
    subtitle: "Client & UI",
    icon: PanelsTopLeft,
    skills: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Database",
    subtitle: "Data Persistence",
    icon: Database,
    skills: [
      "PostgreSQL",
      "Oracle",
      "Supabase",
      "H2",
      "Flyway",
    ],
  },
  {
    title: "AI / ML",
    subtitle: "LLM & Applied AI",
    icon: BrainCircuit,
    skills: [
      "LLM",
      "RAG",
      "YOLOv8",
      "Whisper STT",
      "TTS",
      "MediaPipe",
    ],
  },
  {
    title: "Cloud / Infra",
    subtitle: "Infrastructure",
    icon: Cloud,
    skills: [
      "Ncloud Object Storage",
      "Docker",
      "Docker Compose",
      "Nginx",
      "Supabase Auth",
      "JWT",
    ],
  },
  {
    title: "Tools / Workflow",
    subtitle: "Development Tools",
    icon: Workflow,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "OpenAPI",
      "GitHub PR",
    ],
  },
];

export default function TechStack() {
  return (
    <section id="skills" className="w-full border-t border-[#E5E7EB] bg-[#FAFBF8] px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900">
            Tech Stack
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            프로젝트에서 활용한 기술과 개발 도구
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {techStacks.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="
                  rounded-2xl
                  border border-slate-200
                  bg-white
                  p-6
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-md
                "
              >
                <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-3">
                    <Icon
                      size={22}
                      className="shrink-0 text-lime-700"
                    />
                    <h3 className="text-lg font-bold text-slate-900">
                      {category.title}
                    </h3>
                  </div>

                  <span className="text-right font-mono text-[10px] text-slate-400">
                    {category.subtitle}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="
                        rounded-full
                        border border-slate-200
                        bg-[#F5F7F3]
                        px-3 py-1.5
                        font-mono
                        text-xs
                        text-slate-700
                        transition-colors
                        hover:border-lime-300
                        hover:bg-lime-50
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-xs text-slate-400">
          * AI / ML에는 팀 프로젝트에서 활용하거나 연동한 기술이 포함되어 있습니다.
        </p>
      </div>
    </section>
  );
}
