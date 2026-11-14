"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HeroProp3D, type HeroPropVariant } from "@/components/hero-prop-3d";

const looks: Array<{
  name: string;
  outfit: string;
  src: string;
  width: number;
  height: number;
  prop: HeroPropVariant;
}> = [
  {
    name: "Trabajo en alturas",
    outfit: "arnés de seguridad, cuerdas y casco blanco",
    src: "/images/mascots/beaver-safety-trainer.png",
    width: 1200,
    height: 1500,
    prop: "safety",
  },
  {
    name: "Bombero",
    outfit: "traje de bombero con manguera y casco rojo",
    src: "/images/mascots/beaver-firefighter.png",
    width: 1200,
    height: 1500,
    prop: "firefighter",
  },
  {
    name: "Mantenimiento industrial",
    outfit: "overol de trabajo, llave inglesa y casco amarillo",
    src: "/images/mascots/beaver-maintenance.png",
    width: 1200,
    height: 1500,
    prop: "maintenance",
  },
];

export function HeroMascotStage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [turning, setTurning] = useState(false);
  const active = looks[activeIndex];

  useEffect(() => {
    let swapTimer = 0;
    let finishTimer = 0;
    const interval = window.setInterval(() => {
      setTurning(true);
      swapTimer = window.setTimeout(() => {
        setActiveIndex((current) => (current + 1) % looks.length);
      }, 450);
      finishTimer = window.setTimeout(() => setTurning(false), 900);
    }, 7600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(swapTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <>
      <div className="hero-mascot" aria-label={`Mascota PROCICATS5: ${active.name}`}>
        <div className={`hero-mascot-turn${turning ? " is-turning" : ""}`}>
          <div className={`hero-mascot-scale hero-mascot-scale--${active.prop}`}>
            <Image
              key={active.src}
              src={active.src}
              alt={`Castor PROCICATS5 con ${active.outfit}, pose completa`}
              width={active.width}
              height={active.height}
              priority
            />
          </div>
        </div>
      </div>
      <HeroProp3D variant={active.prop} label={active.name} />
    </>
  );
}
