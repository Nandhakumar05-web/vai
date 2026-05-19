import BirthdaySequence from "../components/BirthdaySequence";
import IntroOverlay from "../components/IntroOverlay";
import FloatingParticles from "../components/FloatingParticles";
import FinalLetter from "../components/FinalLetter";
import MemoriesSection from "../components/MemoriesSection";
import LoveNotesSection from "../components/LoveNotesSection";
import GallerySection from "../components/GallerySection";
import WishesSection from "../components/WishesSection";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen selection:bg-[#ffb6c1] selection:text-[#2d102f]">
      <IntroOverlay />
      <FloatingParticles />
      
      {/* 
        BirthdaySequence uses a fixed background and creates a 600vh spacer.
        This ensures the sequence stays pinned beautifully while we scroll through the 600vh space.
      */}
      <BirthdaySequence />

      {/* 
        These sections render normally in the document flow *after* the 600vh spacer.
        Because they have a transparent background, they will create a gorgeous glassmorphic blur over the final fixed canvas frame!
      */}
      <div className="relative z-20 bg-black/40 backdrop-blur-[50px] border-t border-white/10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <MemoriesSection />
        <GallerySection />
        <LoveNotesSection />
        <WishesSection />
        <FinalLetter />
      </div>
    </main>
  );
}
