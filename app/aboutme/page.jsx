"use client";

import Plasma from "@/components/Plasma.jsx";
import SplitText from "@/components/SplitText";
import ScrollFloat from "@/components/ScrollFloat";
import CardNav from "@/components/CardNav";
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack';
import SpotlightCard from "@/components/SpotlightCard";
import Link from "next/link";
import ElectricBorder from "@/components/ElectricBorder";
import MagicBento from '@/components/MagicBento';


export default function AboutMe() {
     const items = [
    {
      label: "About",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "Company", ariaLabel: "About Company" },
        { label: "Careers", ariaLabel: "About Careers" },
      ],
    },
    {
      label: "Projects",
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        { label: "Featured", ariaLabel: "Featured Projects" },
        { label: "Case Studies", ariaLabel: "Project Case Studies" },
      ],
    },
    {
      label: "Contact",
      bgColor: "#271E37",
      textColor: "#fff",
      links: [
        { label: "Email", ariaLabel: "Email us" },
        { label: "Twitter", ariaLabel: "Twitter" },
        { label: "LinkedIn", ariaLabel: "LinkedIn" },
      ],  
    },
  ];
  return (

    <div
          style={{
            width: "100%",
            minHeight: "350vh",
            backgroundColor: "black",
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* ✅ Fixed plasma background */}
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 0,
            }}
          >
            <Plasma
              color="#6cb8a4"
              speed={0.6}
              direction="forward"
              scale={1.1}
              opacity={0.8}
              mouseInteractive={true}
            />
          </div>

          <MagicBento 
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="132, 0, 255"
            />

    </div>
  );
  
}

