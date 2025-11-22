import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-stone-200 py-12 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-3">Alison Barbosa</h3>
            <p className="text-sm text-stone-600">
              Desenvolvedor Full Stack focado em criar experiências web
              excepcionais.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-3">Links Rápidos</h4>
            <nav>
              <ul className="flex flex-col gap-2">
                <li>
                  <a
                    href="#home"
                    className="text-sm text-stone-600 hover:text-slate-600 transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-sm text-stone-600 hover:text-slate-600 transition-colors"
                  >
                    Sobre
                  </a>
                </li>
                <li>
                  <a
                    href="#skills"
                    className="text-sm text-stone-600 hover:text-slate-600 transition-colors"
                  >
                    Skills
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="text-sm text-stone-600 hover:text-slate-600 transition-colors"
                  >
                    Projetos
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-sm text-stone-600 hover:text-slate-600 transition-colors"
                  >
                    Contato
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="font-bold mb-3">Conecte-se</h4>
            <div className="flex gap-3">
              <a
                href="https://github.com/aalisonbarbosa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-stone-100 text-stone-600 hover:bg-slate-600 hover:text-white transition-all"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/aalisonbarbosa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-stone-100 text-stone-600 hover:bg-slate-600 hover:text-white transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:alisonnbarbosaaa@gmail.com"
                className="p-2 rounded-lg bg-stone-100 text-stone-600 hover:bg-slate-600 hover:text-white transition-all"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
