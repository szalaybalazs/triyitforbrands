"use client";

import { FunctionComponent, useEffect, useRef, useState } from "react";

interface iMatrixProps {}

const CHARACTERS = "0123456789";
const GRID_WIDTH = 32;
const GRID_HEIGHT = 24;
const FONT_SIZE = 16;

const Matrix: FunctionComponent<iMatrixProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    if (!canvasRef.current || dimensions.width === 0 || dimensions.height === 0)
      return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size to match container
    canvas.width = dimensions.width * 2;
    canvas.height = dimensions.height * 2;

    const WIDTH = dimensions.width * 2;
    const HEIGHT = dimensions.height * 2;
    const COLUMNS = Math.floor(WIDTH / GRID_WIDTH);
    const ROWS = Math.floor(HEIGHT / GRID_HEIGHT);

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const drawGridItem = (
      x: number,
      y: number,
      value: string,
      opacity: number
    ) => {
      const centerX = WIDTH / 2 + x * GRID_WIDTH;
      const centerY = HEIGHT / 2 + y * GRID_HEIGHT;

      const distanceFromCenter = Math.sqrt(
        Math.pow(centerX - WIDTH / 2, 2) + Math.pow(centerY - HEIGHT / 2, 2)
      );

      ctx.fillStyle = "black";
      ctx.fillRect(
        centerX - FONT_SIZE / 2 - 2,
        centerY - FONT_SIZE / 2 - 2,
        FONT_SIZE + 4,
        FONT_SIZE + 4
      );
      ctx.fillStyle = `rgba(255, 255, 255, ${
        opacity - distanceFromCenter / (WIDTH / 2)
      })`;
      ctx.font = `${FONT_SIZE}px Fira Code`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(value, centerX, centerY);
    };

    const drawRandomGridItem = () => {
      const x = Math.floor(Math.random() * COLUMNS - COLUMNS / 2);
      const y = Math.floor(Math.random() * ROWS - ROWS / 2);
      const value =
        CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)] +
        CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
      const opacity = Math.random();
      drawGridItem(x, y, value, opacity);
    };

    const renderFrame = () => {
      for (let i = 0; i < 40; i++) {
        drawRandomGridItem();
      }
      _frame = requestAnimationFrame(renderFrame);
    };

    let _frame = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(_frame);
    };
  }, [dimensions]);

  return (
    <div
      ref={containerRef}
      className="absolute left-0 top-0 w-full h-[70%] bg-red-500 flex items-center justify-center overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full absolute"
        style={{ width: "100%", height: "100%" }}
        width={dimensions.width * 2}
        height={dimensions.height * 2}
      ></canvas>
    </div>
  );
};

export default Matrix;
