"use client";

import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const projects = [
  {
    title: "Estoque App",
    description:
      "Sistema de gestão de estoque para lojas e empresas. Permite controlar produtos, movimentações e usuários com eficiência operacional e segurança de acesso. Interface responsiva e fluxo de trabalho otimizado para operações do dia a dia.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "Supabase",
      "NextAuth.js",
    ],
    demoUrl: "https://estoque-app-sigma.vercel.app/",
    githubUrl: "https://github.com/aalisonbarbosa/estoque-app",
  },
  {
    title: "Money Flow",
    description:
      "Plataforma de finanças pessoais focada em controle real do orçamento. Permite registrar receitas e despesas, acompanhar o fluxo financeiro e visualizar tudo em gráficos e tabelas interativas. Interface objetiva e responsiva para tomada de decisão rápida.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "Supabase",
      "NextAuth.js",
    ],
    demoUrl: "https://money-flow-kappa.vercel.app/",
    githubUrl: "https://github.com/aalisonbarbosa/money-flow",
  },
  {
    title: "Flix Hub",
    description:
      "Aplicação web para busca e exploração de filmes e séries. Permite visualizar detalhes completos como título, sinopse, elenco e informações ampliadas de cada produção. Também oferece navegação para páginas de atores, exibindo todas as obras em que participaram. Interface rápida, responsiva e orientada à experiência do usuário.",
    stack: ["React", "TypeScript", "Tailwind CSS", "TMDB API"],
    demoUrl: "https://flix-hub-five.vercel.app/",
    githubUrl: "https://github.com/aalisonbarbosa/flix-hub",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-center mb-4">
            Projetos em Destaque
          </h2>
          <p className="text-center text-stone-600 mb-16 max-w-2xl mx-auto">
            Alguns dos meus trabalhos mais recentes, desenvolvidos com atenção
            aos detalhes e foco na experiência do usuário
          </p>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-stone-50 rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg transition-all duration-300">
                  <div className="p-8 md:p-10">
                    <h3 className="mb-3">{project.title}</h3>

                    <p className="mb-6 text-stone-600">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.stack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-white border-stone-300 text-stone-700 hover:bg-stone-100"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        asChild
                        className="bg-slate-600 hover:bg-slate-700 text-white"
                      >
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2"
                        >
                          <ExternalLink size={18} />
                          Ver Demo
                        </a>
                      </Button>

                      <Button
                        variant="outline"
                        asChild
                        className="border-stone-300 text-stone-700 hover:bg-stone-100"
                      >
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2"
                        >
                          <Github size={18} />
                          Ver Código
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
