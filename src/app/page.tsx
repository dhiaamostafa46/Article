import Navbar      from "@/components/Navbar";
import Hero        from "@/components/Hero";
import About       from "@/components/About";
import Services    from "@/components/Services";
import Projects    from "@/components/Projects";
import Stats       from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer      from "@/components/Footer";

export default function Home() {
  return (
    <main className="grain">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Stats />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}
