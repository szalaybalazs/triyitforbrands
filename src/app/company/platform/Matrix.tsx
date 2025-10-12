"use client";

import { FunctionComponent, useEffect, useRef } from "react";

interface iMatrixProps {}

const WIDTH = 2400;
const HEIGHT = 2400;

const CHARACTERS = "0123456789";
const GRID_WIDTH = 32;
const GRID_HEIGHT = 24;
const FONT_SIZE = 16;

const COLUMNS = WIDTH / GRID_WIDTH;
const ROWS = HEIGHT / GRID_HEIGHT;

const Matrix: FunctionComponent<iMatrixProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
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
  }, []);
  return (
    <div className="absolute left-0 top-0 w-full h-[70%] bg-red-500 flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full aspect-square absolute"
        width={WIDTH}
        height={HEIGHT}
      ></canvas>
    </div>
  );
};

export default Matrix;
