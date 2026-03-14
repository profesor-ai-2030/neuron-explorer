import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import NeuronSection from "@/components/NeuronSection";
import SynapseSection from "@/components/SynapseSection";
import NervousSystemSection from "@/components/NervousSystemSection";
import NeuronTypesSection from "@/components/NeuronTypesSection";
import FunctionsSection from "@/components/FunctionsSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <NeuronSection />
    <SynapseSection />
    <NervousSystemSection />
    <NeuronTypesSection />
    <FunctionsSection />
    <Footer />
  </div>
);

export default Index;
