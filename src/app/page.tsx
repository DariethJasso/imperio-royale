import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LastNews from "@/components/LastNews";
import BalanceChanges from "@/components/BalanceChanges";
import Cards from "@/components/Cards";
import { Strategies } from "@/components/Strategies";
import Footer from "@/components/Footer";
import AdSense from "@/components/AdSense";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <Navbar />
      <Hero />
      
      {/* Ad after Hero */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4">
        <AdSense 
          adSlot="8009115430" 
          adFormat="auto"
          className="my-4"
        />
      </div>

      <LastNews />
      
      {/* Ad after LastNews */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4">
        <AdSense 
          adSlot="1234567891" 
          adFormat="auto"
          className="my-4"
        />
      </div>

      {/* <BalanceChanges /> */}
      <Cards />
      
      {/* Ad before Strategies */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4">
        <AdSense 
          adSlot="1234567892" 
          adFormat="rectangle"
          className="my-4"
        />
      </div>

      <Strategies />
      <Footer />
    </div>
  );
}
