import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SelfOnboarding from "@/components/SelfOnboarding";
import FormsGrid from "@/components/FormsGrid";

export default function SelfOnboardingPage() {
  return (
    <div>
      <Navbar />
      <SelfOnboarding />
      <FormsGrid />
      <Footer />
    </div>
  );
}
