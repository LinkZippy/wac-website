import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import WhoWeAreSection from "@/components/sections/WhoWeAreSection";
import PastWorkSection from "@/components/sections/PastWorkSection";
import MeetTheBoardSection from "@/components/sections/MeetTheBoardSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden bg-white font-sans text-[#1A2E2A]">
      <Navbar />
      <HeroSection />
      <WhoWeAreSection />
      <PastWorkSection />
      <MeetTheBoardSection />
      <ContactSection />
    </main>
  );
}
