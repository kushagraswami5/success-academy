import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Statistics from "@/components/Statistics";
import Courses from "@/components/Courses";
import WhyChooseUs from "@/components/WhyChooseUs";
import Timeline from "@/components/Timeline";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Statistics />
        <Courses />
        <WhyChooseUs />
        <Timeline />
        <Testimonials />
        <FAQ />
        <LeadForm />
      </main>
      <Footer />
    </>
  );
}
