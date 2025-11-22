import Header from "@/components/header";
import About from "@/components/about";
import Hero from "@/components/hero";
import Skills from "@/components/skills";
import { Projects } from "@/components/projects";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
