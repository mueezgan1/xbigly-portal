import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionPlaceholder from "@/components/SectionPlaceholder";

export default function ITSupportPage() {
  return (
    <div>
      <Navbar />
      <SectionPlaceholder
        title="IT Support"
        description="VPN, password resets, printer setup, and common software issues."
      />
      <Footer />
    </div>
  );
}
