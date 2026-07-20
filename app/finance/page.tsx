import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionPlaceholder from "@/components/SectionPlaceholder";

export default function FinancePage() {
  return (
    <div>
      <Navbar />
      <SectionPlaceholder
        title="Finance"
        description="Finance-related self-service requests and guides."
      />
      <Footer />
    </div>
  );
}
