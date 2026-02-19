import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import SecurityCompliance from "./components/SecurityCompliance";
import ProxifyWay from "./components/ProxifyWay";
import StackSelector from "./components/StackSelector";
import Testimonials from "./components/Testimonials";
import HowItWorks from "./components/HowItWorks";
import DreamTeam from "./components/DreamTeam";
import CompanyNumbers from "./components/CompanyNumbers";
import CollapsableDevs from "./components/CollapsableDevs";
import BuildersFeaturedList from "./components/BuildersFeaturedList";
import BannerSlider from "./components/BannerSlider";
import FAQ from "./components/FAQ";
import HiringBanner from "./components/HiringBanner";
import Footer from "./components/footer"; 
import Review from "./components/Review/Review";
function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustedBy />
      <SecurityCompliance />
      <ProxifyWay />
      <StackSelector />
      <Testimonials />
      <HowItWorks />
      <DreamTeam />
     
      <CompanyNumbers />
      <CollapsableDevs />
       <Review/>
      <BuildersFeaturedList />
      
      <BannerSlider />
      
      <FAQ />
      <HiringBanner />
      <Footer />
    </div>
  );
}

export default App;