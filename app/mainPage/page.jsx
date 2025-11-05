"use client";

import Plasma from "@/components/Plasma.jsx";
import SplitText from "@/components/SplitText";
import ScrollFloat from "@/components/ScrollFloat";
import CardNav from "@/components/CardNav";
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack';
import SpotlightCard from "@/components/SpotlightCard";
import Link from "next/link";
import ElectricBorder from "@/components/ElectricBorder";


export default function MainPage() {
  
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

      {/* ✅ Foreground (hero + nav) */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "grid",
          placeItems: "center",
          height: "100vh",
          padding: "400px",
          textAlign: "center",
        }}
      >
        {/* Title */}
        <SplitText
          text="Hello there!"
          className="text-9xl font-bold text-center"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
        />

        {/* Subtitle */}
        <p className="text-2xl text-gray-400 mt-40 mb-10">
          Welcome to Haziq's portfolio — scroll down to explore more!
        </p>

        {/* 👇 CardNav appears right below */}
        <div style={{ width: "100%", maxWidth: "900px" }}>
          <CardNav
            
            logoAlt="haziq's portfolio"
            items={items}
            baseColor="#fff"
            menuColor="#000"
            buttonBgColor="#111"
            buttonTextColor="#fff"
            ease="power3.out"
          />
        </div>

        {/*scroll card*/}
        <div
        style={{
          position: "relative",
          zIndex: 1,
          padding: "150px 0",
        }}
      ></div>
      <div style={{ height: "50vh" }}>  
          <ScrollStack>
          <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
          <ScrollStackItem
            bgColor="rgba(13, 7, 22, 0.6)"
            itemClassName="backdrop-blur-md border border-teal-400/30 text-white text-center p-10 rounded-[40px] shadow-[0_0_50px_rgba(0,255,200,0.15)] "
          >
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              I'm <b>Haziq</b>, a passionate developer who blends design and functionality to
              craft interactive web experiences. I love building clean UIs, exploring creative
              animations, and experimenting with emerging web technologies.
            </p>
          <Link
              href="/aboutme"
              className="block text-center text-lg font-medium text-emerald-400 underline hover:text-emerald-300 transition-all duration-300"
            >
              Learn More →
          </Link>
          </ScrollStackItem>
          </SpotlightCard>
          <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(80, 141, 105, 0.8)">
          <ScrollStackItem
            bgColor="rgba(23, 13, 39, 0.7)"
            itemClassName="border border-cyan-400/20 text-white p-12 rounded-[40px] shadow-[0_0_50px_rgba(0,255,255,0.1)] backdrop-blur-sm"
          >
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-green-400 via-emerald-500 to-lime-300 bg-clip-text text-transparent text-center drop-shadow-[0_0_20px_rgba(0,255,100,0.4)]">
              Projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ElectricBorder
                color="#32d1af"
                speed={1}
                chaos={0.5}
                thickness={2}
                style={{ borderRadius: 16 }}
              >
              <div className="bg-black/40 p-6 rounded-2xl hover:bg-black/60 transition">
                <h3 className="text-xl font-semibold">project1</h3>
                <p className="text-gray-400 text-sm">short desc.</p>
              </div>
              </ElectricBorder>
              <ElectricBorder
                color="#32d1af"
                speed={1}
                chaos={0.5}
                thickness={2}
                style={{ borderRadius: 16 }}
              >
              <div className="bg-black/40 p-6 rounded-2xl hover:bg-black/60 transition">
                <h3 className="text-xl font-semibold">PartnerLink</h3>
                <p className="text-gray-400 text-sm">A collaborative platform connecting universities and partners.</p>
              </div>
              </ElectricBorder>
              <ElectricBorder
                color="#32d1af"
                speed={1}
                chaos={0.5}
                thickness={2}
                style={{ borderRadius: 16 }}
              >
              <div className="bg-black/40 p-6 rounded-2xl hover:bg-black/60 transition">
                <h3 className="text-xl font-semibold">project 3</h3>
                <p className="text-gray-400 text-sm">short desc</p>
              </div>
              </ElectricBorder>
              <Link href="/projects"
            className="block text-center text-lg font-medium text-emerald-400 hover:text-emerald-300 transition-all duration-300"
            >
              View More →
            </Link>
            </div>
          </ScrollStackItem>
          </SpotlightCard>
          <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(103, 62, 100, 0.8)">
          <ScrollStackItem
          bgColor="rgba(39, 30, 55, 0.7)"
          itemClassName="border border-pink-500/30 text-white text-center p-12 rounded-[40px] shadow-[0_0_40px_rgba(255,0,120,0.1)] backdrop-blur-md"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
            Contact
          </h2>
          <p className="text-lg text-gray-300 mb-6 max-w-xl mx-auto">
            Interested in collaborating or just want to say hi? Let’s connect!
          </p>
          <div className="flex justify-center gap-6">
            <a
              href="mailto:haziq@example.com"
              className="px-6 py-3 border border-pink-500/50 rounded-full hover:bg-pink-500/20 transition"
            >
              Email Me
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              className="px-6 py-3 border border-pink-500/50 rounded-full hover:bg-pink-500/20 transition"
            >
              LinkedIn
            </a>
          </div>
        </ScrollStackItem>
        </SpotlightCard>
        </ScrollStack>
        </div>
      </div>
    </div>
  );
}
