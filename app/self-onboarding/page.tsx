import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionPlaceholder from "@/components/SectionPlaceholder";

export default function SelfOnboardingPage() {
  return (
    <div>
      <Navbar />
      <SectionPlaceholder
        title="Self-Onboarding"
        description="Day-1 checklist, equipment timeline, and fingerprint enrollment for new hires."
      />
      <Footer />
    </div>
  );
}
