"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import SequenceScroll from "@/components/SequenceScroll";
import About from "@/components/About";
import Marquee from "@/components/Marquee";
import Flavors from "@/components/Flavors";
import Bento from "@/components/Bento";
import Stats from "@/components/Stats";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import FindUs from "@/components/FindUs";
import Newsletter from "@/components/Newsletter";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Preload Image Sequence (240 frames)
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    const totalFrames = 240;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameIndex = String(i).padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameIndex}.jpg`;

      const handleImageLoad = () => {
        loadedCount++;
        setProgress(Math.round((loadedCount / totalFrames) * 100));
        if (loadedCount === totalFrames) {
          setIsLoading(false);
        }
      };

      img.onload = handleImageLoad;
      img.onerror = handleImageLoad; // prevent blocking in case of errors

      loadedImages.push(img);
    }

    setImages(loadedImages);
  }, []);

  return (
    <main className="relative bg-brand-white w-full min-h-screen">
      {/* Premium Loader */}
      <Preloader progress={progress} isLoading={isLoading} />

      {/* Global Navigation */}
      <Navbar />

      {/* Hero Section with Scroll Canvas */}
      <SequenceScroll images={images} />

      {/* Content Section Wrapper - overlaps the unsticking hero canvas */}
      <div className="-mt-[100vh] relative z-10 bg-brand-white w-full">
        {/* Brand manifesto scroll-reveal text */}
        <About />

        {/* Infinite brand statement ticker — lime bg */}
        <Marquee />

        {/* Product lineup tab showcase — dark bg */}
        <Flavors />

        {/* Formula bento grid — white bg */}
        <Bento />

        {/* Animated stats counter — dark bg */}
        <Stats />

        {/* Brand history timeline — white bg */}
        <Story />

        {/* Rotating quote testimonials — dark bg */}
        <Testimonials />

        {/* Retailer availability + city ticker — dark bg */}
        <FindUs />

        {/* Email newsletter subscribe — dark bg */}
        <Newsletter />

        {/* Final CTA with bubble canvas — white bg */}
        <CTA />

        {/* Footer with nav + social icons */}
        <Footer />
      </div>
    </main>
  );
}
