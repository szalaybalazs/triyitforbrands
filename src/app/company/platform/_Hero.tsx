// @ts-nocheck
"use client";

import { Gradient } from "@/app/gradient";
import { AsciiRenderer } from "@react-three/drei";
import { Canvas, ThreeElements, useFrame } from "@react-three/fiber";
import type { FunctionComponent } from "react";
import { useEffect, useRef } from "react";
import * as THREE from "three";

function Box(props: ThreeElements["mesh"]) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame(
    (state, delta) => (
      (meshRef.current.rotation.x += delta / 4),
      (meshRef.current.rotation.y += delta / 4)
    ),
  );
  return (
    <mesh {...props} ref={meshRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={"#fff"} />
    </mesh>
  );
}

interface iHeroProps {}

const Hero: FunctionComponent<iHeroProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const gradient = new Gradient();
    // @ts-ignore
    gradient.initGradient(canvasRef.current, [
      "#000000",
      "#333333",
      "#000000",
      "#111111",
    ]);
    gradient.play();
  }, []);

  return (
    <div className="w-full h-[90vh]">
      <div className="w-full h-full overflow-hidden relative bg-black md:trapezoid-lg trapezoid-sm">
        <canvas
          className="w-full h-full absolute inset-0 z-10"
          ref={canvasRef}
        />
        <Canvas
          gl={{ alpha: false }}
          className="w-full h-full absolute inset-0 z-10"
        >
          <scene background={new THREE.Color("black")} />
          <color attach="background" args={[0, 0, 0]} />

          <AsciiRenderer
            bgColor="transparent"
            resolution={0.1}
            fgColor="#fff"
          />
          <ambientLight intensity={Math.PI / 40} />
          <spotLight
            position={[20, 20, 20]}
            angle={0.15}
            penumbra={1}
            decay={0}
            intensity={Math.PI / 4}
          />
          <pointLight
            position={[-20, -20, -20]}
            decay={0}
            intensity={Math.PI / 10}
          />
          <Box scale={3} position={[0, 0, -2]} />
        </Canvas>
      </div>
    </div>
  );
};

export default Hero;
