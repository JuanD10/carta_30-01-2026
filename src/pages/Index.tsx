import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import LoveLetterSection from "@/components/LoveLetterSection";
import LoveReasonsSection from "@/components/LoveReasonsSection";
import OurSongSection from "@/components/OurSongSection";
import MomentsGallery from "@/components/MomentsGallery";
import FinalMessage from "@/components/FinalMessage";

const Index = () => {
  return (
    <main className="relative overflow-x-hidden">
      <FloatingHearts />
      <HeroSection />
      <LoveLetterSection />
      <LoveReasonsSection />
      <OurSongSection />
      <MomentsGallery />
      <FinalMessage />
    </main>
  );
};

export default Index;
