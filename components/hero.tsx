"use client";

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 lg:px-8 pt-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-bold mb-6">
            Olá, sou <span className="text-slate-600">Alison Barbosa</span>
          </h1>

          <h2 className="text-3xl font-bold mb-6 text-stone-600">
            Desenvolvedor Full Stack
          </h2>

          <p className="text-lg text-stone-600 mb-8 max-w-2xl mx-auto">
            Especializado em criar soluções full stack modernas, responsivas e
            performáticas. Transformo ideias em aplicações completas, com
            interfaces elegantes e backends sólidos usando as tecnologias web
            mais atuais.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Button
              onClick={scrollToProjects}
              size="lg"
              className="bg-slate-600 hover:bg-slate-700 text-white px-8 cursor-pointer"
            >
              Ver Projetos
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-stone-300 text-stone-700 hover:bg-stone-50 px-8"
              asChild
            >
              <a href="#contact">Entre em Contato</a>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a
              href="https://github.com/aalisonbarbosa"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-stone-100 text-stone-600 hover:bg-slate-600 hover:text-white transition-all"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/aalisonbarbosa"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-stone-100 text-stone-600 hover:bg-slate-600 hover:text-white transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:alisonnbarbosaaa@gmail.com"
              className="p-3 rounded-full bg-stone-100 text-stone-600 hover:bg-slate-600 hover:text-white transition-all"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowDown className="text-stone-400" size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
