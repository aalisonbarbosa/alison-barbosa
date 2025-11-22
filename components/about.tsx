"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center mb-16">Sobre Mim</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 bg-slate-200 rounded-2xl"></div>
                <Image
                  src="https://github.com/aalisonbarbosa.png"
                  alt="Alison Barbosa"
                  className="relative z-10 w-full h-full object-cover rounded-2xl shadow-lg"
                  width={200}
                  height={200}
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-600">
                Desenvolvo aplicações claras, rápidas e bem estruturadas
              </h3>
              <p>
                Trabalho com desenvolvimento full stack, criando sistemas
                completos do backend ao frontend. Meu foco é escrever código
                sólido, organizado e fácil de evoluir.
              </p>
              <p>
                Priorizar funcionalidade real é o que guia meu processo.
                Estruturo aplicações pensando em manutenção, desempenho e
                escalabilidade, entregando produtos estáveis e objetivos do
                começo ao fim.
              </p>
              <div className="pt-4">
                <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
                  <div className="text-sm text-stone-600 mb-1">Formação</div>
                  <div className="font-semibold text-stone-900">
                    Bacharelado em Sistemas de Informação (em andamento)
                  </div>
                  <div className="text-sm text-stone-600">UNIFACISA</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
