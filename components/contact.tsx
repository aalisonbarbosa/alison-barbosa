"use client";

import { motion } from "motion/react";
import { Mail, MessageSquare, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { useState } from "react";

const contactFormSchema = z.object({
  name: z.string().min(1, "Insira seu nome para continuar"),
  email: z.email("Digite um e-mail válido"),
  message: z.string().min(1, "A mensagem não pode estar vazia"),
});

type ContactFormSchema = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
  });

  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);

  async function onSubmit(data: ContactFormSchema) {
    try {
      await emailjs.send(
        "service_6dvn6wu",
        "template_meekl5v",
        data,
        "MFZOe6jvx-yQvMRfy"
      );

      setIsSubmitSuccessful(true);

      reset();
      setTimeout(() => {
        setIsSubmitSuccessful(false);
      }, 5000);
    } catch (err) {
      console.error(err);
      setError("root", { message: "Falha ao enviar email :/" });
    }
  }

  return (
    <section id="contact" className="py-24 px-6 lg:px-8 bg-stone-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold mb-4">Vamos Conversar</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Está interessado em trabalhar juntos ou tem alguma dúvida? Ficarei
              feliz em conversar sobre seu projeto.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Mail className="text-slate-600" size={24} />
                  </div>
                  <div>
                    <h4 className="mb-1">Email</h4>
                    <p className="text-sm text-stone-600 mb-2">
                      Envie um email diretamente
                    </p>
                    <a
                      href="mailto:contato@exemplo.com"
                      className="text-sm text-slate-600 hover:text-slate-700"
                    >
                      alisonnbarbosaaa@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <MessageSquare className="text-slate-600" size={24} />
                  </div>
                  <div>
                    <h4 className="mb-1">Redes Sociais</h4>
                    <p className="text-sm text-stone-600 mb-2">
                      Me siga nas redes sociais
                    </p>
                    <div className="flex gap-3">
                      <a
                        href="https://www.linkedin.com/in/aalisonbarbosa"
                        target="_blank"
                        className="text-sm text-slate-600 hover:text-slate-700"
                      >
                        LinkedIn
                      </a>
                      <span className="text-stone-300">•</span>
                      <a
                        href="https://github.com/aalisonbarbosa"
                        target="_blank"
                        className="text-sm text-slate-600 hover:text-slate-700"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-600 text-white rounded-xl p-6">
                <h4 className="mb-2 text-white">Disponível para projetos</h4>
                <p className="text-sm text-slate-200">
                  Estou aberto a novas oportunidades freelance e colaborações.
                  Vamos criar algo incrível juntos!
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm border border-stone-200">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-sm mb-2 text-stone-700"
                  >
                    Nome
                  </label>
                  <Input
                    id="name"
                    {...register("name")}
                    type="text"
                    placeholder="Seu nome"
                    className="border-stone-300 focus:border-slate-600"
                  />

                  {errors.name && (
                    <p className="text-sm text-slate-600">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-sm mb-2 text-stone-700"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    {...register("email")}
                    type="email"
                    placeholder="seu@email.com"
                    className="border-stone-300 focus:border-slate-600"
                  />
                  {errors.email && (
                    <p className="text-sm text-slate-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-sm mb-2 text-stone-700"
                  >
                    Mensagem
                  </label>
                  <Textarea
                    id="message"
                    {...register("message")}
                    placeholder="Conte-me sobre seu projeto..."
                    rows={4}
                    className="border-stone-300 focus:border-slate-600 resize-none"
                  />
                  {errors.message && (
                    <p className="text-sm text-slate-600">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-slate-600 hover:bg-slate-700 text-white cursor-pointer"
                >
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>

                <div>
                  {errors.root && (
                    <p className="text-slate-600 text-sm text-center">
                      {errors.root.message}
                    </p>
                  )}
                  {isSubmitSuccessful && (
                    <p className="text-slate-600 text-sm text-center">
                      Sua mensagem foi enviada! Obrigado :)
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
