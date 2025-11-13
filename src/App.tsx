import "./App.css";
import Beams from "./components/Beams";
import CardNav from "./components/CardNav";
import CircularText from "./components/CircularText";
import { FaShop } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function App() {
  const navigate = useNavigate();
  const [beamWidth, setBeamWidth] = useState(1.5);

  useEffect(() => {
    const updateBeamWidth = () => {
      const width = window.innerWidth;
      // Map screen width to beam width: 320px -> 1.5, 1920px -> 3
      const minWidth = 320;
      const maxWidth = 1920;
      const minBeam = 1.5;
      const maxBeam = 3;

      const clampedWidth = Math.max(minWidth, Math.min(maxWidth, width));
      const normalizedWidth = (clampedWidth - minWidth) / (maxWidth - minWidth);
      const calculatedBeamWidth = minBeam + normalizedWidth * (maxBeam - minBeam);

      setBeamWidth(calculatedBeamWidth);
    };

    updateBeamWidth();
    window.addEventListener("resize", updateBeamWidth);
    return () => window.removeEventListener("resize", updateBeamWidth);
  }, []);
  const navItems = [
    {
      label: "Products",
      bgColor: "#6366f1",
      textColor: "#ffffff",
      links: [
        { label: "Features", href: "#features", ariaLabel: "View features" },
        { label: "Pricing", href: "#pricing", ariaLabel: "View pricing" },
        { label: "Documentation", href: "#docs", ariaLabel: "View documentation" },
      ],
    },
    {
      label: "Resources",
      bgColor: "#ec4899",
      textColor: "#ffffff",
      links: [
        { label: "Blog", href: "#blog", ariaLabel: "Read our blog" },
        { label: "Guides", href: "#guides", ariaLabel: "View guides" },
        { label: "Support", href: "#support", ariaLabel: "Get support" },
      ],
    },
    {
      label: "Company",
      bgColor: "#10b981",
      textColor: "#ffffff",
      links: [
        { label: "About", href: "#about", ariaLabel: "Learn about us" },
        { label: "Careers", href: "#careers", ariaLabel: "View careers" },
        { label: "Contact", href: "#contact", ariaLabel: "Contact us" },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden">
      {/* Beams Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Beams
          beamWidth={beamWidth}
          beamHeight={30}
          beamNumber={20}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={30}
        />
      </div>

      {/* Navigation */}
      <CardNav
        logo="/logo.svg"
        logoAlt="Your Logo"
        items={navItems}
        baseColor="#ffffff"
        menuColor="#ffffff"
        buttonBgColor="#6366f1"
        buttonTextColor="#ffffff"
      />

      {/* Circular Text Badge */}
      <div className="absolute top-4 left-4 z-10 hidden xl:block">
        <CircularText
          text="CHAINS & SPROCKETS • ROCK WHEELER • "
          spinDuration={15}
          onHover="speedUp"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 overflow-y-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
            Awesome Kits for
            <br />
            your Awesome Bikes
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
            Build something amazing with beautiful animations and modern design
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 cursor-pointer">
              <FaShop className="text-lg" />
              Open Shop
            </button>
            <button
              onClick={() => navigate("/model")}
              className="px-8 py-4 bg-white/20 backdrop-blur-md border border-white/10 text-white font-semibold rounded-full hover:bg-white/30 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
