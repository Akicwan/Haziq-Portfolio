"use client";

import Plasma from "@/components/Plasma.jsx";
import SplitText from "@/components/SplitText";
import ScrollFloat from "@/components/ScrollFloat";
import CardNav from "@/components/CardNav";
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack';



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
        minHeight: "300vh",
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
          <ScrollStack>
          <ScrollStackItem itemClassName="bg-violet-950 text-white">
            <h2>About me</h2>
            <p>This is the first card in the stack</p>
          </ScrollStackItem>
          <ScrollStackItem itemClassName="bg-cyan-700 text-white">
            <h2>Projects</h2>
            <p>This is the second card in the stack</p>
          </ScrollStackItem>
          <ScrollStackItem itemClassName="bg-rose-900 text-white">
            <h2>Contact</h2>
            <p>This is the third card in the stack</p>
          </ScrollStackItem>
        </ScrollStack>
      </div>
    </div>
  );
}
