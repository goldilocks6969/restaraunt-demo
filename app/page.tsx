import Layout from "@/components/Layout";
import { Hero } from "@/components/ui/animated-hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <About />
      <Menu />
      <Contact />
    </Layout>
  );
}
