import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import TrustBar from "@/components/landing/TrustBar";
import About from "@/components/landing/About";
import Services from "@/components/landing/Services";
import CaseStudies from "@/components/landing/CaseStudies";
import FullImageSection from "@/components/landing/FullImageSection";
import Testimonials from "@/components/landing/Testimonials";
import Community from "@/components/landing/Community";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <CaseStudies />
        <FullImageSection />
        <Testimonials />
        <Community />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
