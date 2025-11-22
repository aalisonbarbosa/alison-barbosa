"use client";

import { motion } from "motion/react";
import {
  Code2,
  Palette,
  Zap,
  Database,
  GitBranch,
  Layout,
  Terminal,
  Layers,
  Package,
  Server,
  FileJson,
  Lock,
  TestTube,
  Boxes,
  Braces,
} from "lucide-react";

const skills = [
  {
    category: "Front-End Core",
    items: [
      { name: "React", icon: Code2 },
      { name: "Next.js", icon: Layers },
      { name: "TypeScript", icon: Terminal },
      { name: "JavaScript", icon: Braces },
      { name: "HTML", icon: Layout },
      { name: "CSS", icon: Palette },
    ],
  },
  {
    category: "Styling & UI",
    items: [
      { name: "Tailwind CSS", icon: Palette },
      { name: "Sass", icon: Palette },
    ],
  },
  {
    category: "Back-End",
    items: [
      { name: "Node.js", icon: Server },
      { name: "Fastify", icon: Zap },
      { name: "Java", icon: Code2 },
      { name: "Spring Boot", icon: Boxes },
      { name: "Python", icon: Terminal },
    ],
  },
  {
    category: "Database & ORM",
    items: [
      { name: "MySQL", icon: Database },
      { name: "PostgreSQL", icon: Database },
      { name: "Prisma", icon: Layers },
    ],
  },
  {
    category: "State & Auth",
    items: [
      { name: "Zustand", icon: Package },
      { name: "NextAuth", icon: Lock },
    ],
  },
  {
    category: "Tools & Testing",
    items: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitBranch },
      { name: "Jest", icon: TestTube },
      { name: "Swagger", icon: FileJson },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 lg:px-8 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">Skills</h2>
          <p className="text-center text-stone-600 mb-16 max-w-2xl mx-auto">
            Tecnologias e ferramentas que utilizo para criar experiências web
            modernas e eficientes
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skillGroup, groupIndex) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
              >
                <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200 h-full">
                  <h3 className="mb-6 text-slate-600">{skillGroup.category}</h3>

                  <div className="space-y-4">
                    {skillGroup.items.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <div
                          key={skill.name}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-stone-50 transition-colors group"
                        >
                          <div className="p-2 bg-stone-100 rounded-lg group-hover:bg-slate-600 transition-colors">
                            <Icon
                              size={20}
                              className="text-stone-600 group-hover:text-white transition-colors"
                            />
                          </div>
                          <span className="text-stone-700">{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
