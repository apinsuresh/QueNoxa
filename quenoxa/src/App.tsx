
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import HowWeBuild from "@/components/HowWeBuild";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#141414",
            color: "#fff",
            border: "1px solid rgba(76,255,76,0.3)",
            fontFamily: "var(--font-exo2)",
          },
          success: {
            iconTheme: { primary: "#4cff4c", secondary: "#080808" },
          },
        }}
      />
      <Navbar />
      <CustomCursor />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <HowWeBuild />
        <About />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
