"use client";

import { FunctionComponent, useEffect, useRef, useState } from "react";

interface iMatrixProps {}

const CHARACTERS = "0123456789";

const Matrix: FunctionComponent<iMatrixProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [maskImage, setMaskImage] = useState<HTMLImageElement | null>(null);
  const paintedCellsRef = useRef<Set<string>>(new Set());
  const allCellsRef = useRef<Array<{ x: number; y: number }>>([]);
  const animationFrameRef = useRef<number | null>(null);
  const isVisibleRef = useRef(true);
  const cellDataRef = useRef<Map<string, { value: string; opacity: number }>>(
    new Map(),
  );

  // Load mask image
  useEffect(() => {
    const loadImage = async () => {
      const maskImg = new Image();

      const loadPromise = new Promise<void>((resolve) => {
        maskImg.onload = () => resolve();
      });

      maskImg.src = "/assets/matrix/mask.png";

      await loadPromise;
      setMaskImage(maskImg);
    };

    loadImage();
  }, []);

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

  // Intersection Observer to pause animation when out of view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "50px", // Add some margin to start animation slightly before fully visible
      },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (
      !canvasRef.current ||
      dimensions.width === 0 ||
      dimensions.height === 0 ||
      !maskImage
    )
      return;

    let GRID_WIDTH = 30;
    let GRID_HEIGHT = 20;
    let FONT_SIZE = 16;

    if (dimensions.width < 600) {
      GRID_WIDTH *= 0.6;
      GRID_HEIGHT *= 0.6;
      FONT_SIZE *= 0.6;
    }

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

    // Initialize or reset grid cells when dimensions change
    const cells: Array<{ x: number; y: number }> = [];
    for (let x = -Math.floor(COLUMNS / 2); x < Math.floor(COLUMNS / 2); x++) {
      for (let y = -Math.floor(ROWS / 2); y < Math.floor(ROWS / 2); y++) {
        cells.push({ x, y });
      }
    }
    allCellsRef.current = cells;
    paintedCellsRef.current.clear();
    cellDataRef.current.clear();

    // Create temporary canvas for mask operations
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    maskCanvas.width = WIDTH;
    maskCanvas.height = HEIGHT;

    // Calculate contain dimensions to maintain aspect ratio
    const imageAspect = maskImage.width / maskImage.height;
    const canvasAspect = WIDTH / HEIGHT;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (imageAspect > canvasAspect) {
      // Image is wider than canvas - fit to width
      drawWidth = WIDTH;
      drawHeight = WIDTH / imageAspect;
      offsetX = 0;
      offsetY = (HEIGHT - drawHeight) / 2;
    } else {
      // Image is taller than canvas - fit to height
      drawHeight = HEIGHT;
      drawWidth = HEIGHT * imageAspect;
      offsetX = (WIDTH - drawWidth) / 2;
      offsetY = 0;
    }

    // Draw mask image with contain scaling
    maskCtx.drawImage(maskImage, offsetX, offsetY, drawWidth, drawHeight);
    const maskImageData = maskCtx.getImageData(0, 0, WIDTH, HEIGHT);

    // Pre-calculate original image data for performance
    const originalCanvas = document.createElement("canvas");
    const originalCtx = originalCanvas.getContext("2d");
    if (!originalCtx) return;

    originalCanvas.width = maskImage.width;
    originalCanvas.height = maskImage.height;
    const diagonal = Math.sqrt(
      Math.pow(maskImage.width / 2, 2) + Math.pow(maskImage.height, 2),
    );
    originalCtx.drawImage(maskImage, 0, 0);
    const originalImageData = originalCtx.getImageData(
      0,
      0,
      maskImage.width,
      maskImage.height,
    );

    const totalCells = COLUMNS * ROWS;

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const getMaskOpacity = (x: number, y: number): number => {
      const centerX = WIDTH / 2 + x * GRID_WIDTH;
      const centerY = HEIGHT / 2 + y * GRID_HEIGHT;

      // Map canvas coordinates to image coordinates within the contained bounds
      const imageX = (centerX - offsetX) / drawWidth;
      const imageY = (centerY - offsetY) / drawHeight;

      // Check if the point is within the image bounds
      if (imageX < 0 || imageX > 1 || imageY < 0 || imageY > 1) {
        return 0; // Outside image bounds
      }

      // Map to actual image coordinates
      const sourceX = Math.floor(imageX * maskImage.width);
      const sourceY = Math.floor(imageY * maskImage.height);

      // Clamp to image bounds
      const clampedSourceX = Math.max(
        0,
        Math.min(maskImage.width - 1, sourceX),
      );
      const clampedSourceY = Math.max(
        0,
        Math.min(maskImage.height - 1, sourceY),
      );

      const pixelIndex =
        (clampedSourceY * maskImage.width + clampedSourceX) * 4;

      // Get mask opacity (from mask.jpg)
      const maskAlpha = originalImageData.data[pixelIndex] / 255;

      return maskAlpha;
    };

    const drawGridItem = (
      x: number,
      y: number,
      value: string,
      randomOpacity: number,
    ) => {
      const cellKey = `${x},${y}`;
      const centerX = WIDTH / 2 + x * GRID_WIDTH;
      const centerY = HEIGHT / 2 + y * GRID_HEIGHT - 9;

      const distanceFromTop = (1 - (y / ROWS + 0.5)) * 2;

      const distanceFromTopCenter =
        1 -
        Math.sqrt(
          Math.pow((centerX - WIDTH / 2) / (WIDTH / 2), 2) +
            Math.pow(centerY / HEIGHT, 2),
        );

      // Horizontal distance from center
      const horizontalDistanceMultiplier =
        1 -
        Math.sqrt(
          Math.pow((centerX - WIDTH / 2) / WIDTH, 2) +
            Math.pow(centerY / HEIGHT, 2),
        );

      const distanceMultiplier =
        (1 - distanceFromTopCenter / diagonal) *
        (horizontalDistanceMultiplier + 0.5);

      // Get mask-based opacity
      const maskOpacity = getMaskOpacity(x, y);

      // Get stored cell data
      const storedData = cellDataRef.current.get(cellKey);
      let finalOpacity: number;

      if (storedData) {
        // Use stored opacity as base, constrain new opacity within 0.3 range
        const baseOpacity = storedData.opacity;
        const minOpacity = Math.max(0, baseOpacity - 0.1);
        const maxOpacity = Math.min(1, baseOpacity + 0.1);
        finalOpacity = Math.min(
          maxOpacity,
          Math.max(
            minOpacity,
            maskOpacity +
              randomOpacity * 0.3 * distanceFromTop * distanceMultiplier,
          ),
        );
      } else {
        // First time drawing this cell, use original calculation
        finalOpacity = Math.min(
          1,
          maskOpacity +
            randomOpacity * 0.3 * distanceFromTop * distanceMultiplier,
        );
      }

      // Store the cell data
      cellDataRef.current.set(cellKey, { value, opacity: finalOpacity });

      ctx.fillStyle = "black";
      ctx.fillRect(
        centerX - FONT_SIZE / 2 - 2,
        centerY - FONT_SIZE / 2 - 2,
        FONT_SIZE + 4,
        FONT_SIZE + 4,
      );
      ctx.font = `${FONT_SIZE}px Fira Code`;
      ctx.textBaseline = "middle";

      const [left, right] = value.split("");

      const leftMultiplier = 0.7 + Math.random() * 0.6;
      ctx.fillStyle = `rgba(104, 221, 214, ${finalOpacity * leftMultiplier})`;
      ctx.textAlign = "left";
      ctx.fillText(left, centerX, centerY);

      const rightMultiplier = 0.7 + Math.random() * 0.6;
      ctx.fillStyle = `rgba(104, 221, 214, ${finalOpacity * rightMultiplier})`;
      ctx.textAlign = "right";
      ctx.fillText(right, centerX, centerY);
    };

    const drawRandomGridItem = () => {
      let isPaintDone =
        allCellsRef.current.length - paintedCellsRef.current.size === 0;

      // If all cells are painted, reset and start over
      if (isPaintDone) {
        const cell = {
          x: Math.floor(Math.random() * COLUMNS - COLUMNS / 2),
          y: Math.floor(Math.random() * ROWS - ROWS / 2),
        };

        const cellKey = `${cell.x},${cell.y}`;
        const storedData = cellDataRef.current.get(cellKey);

        let value: string;
        if (storedData) {
          // Use stored value
          value =
            CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)] +
            CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
        } else {
          // Generate new value
          value =
            CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)] +
            CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
        }

        const opacity = Math.random();
        drawGridItem(cell.x, cell.y, value, opacity);
        return;
      }

      // Get all unpainted cells
      const unpaintedCells = allCellsRef.current.filter((cell) => {
        const cellKey = `${cell.x},${cell.y}`;
        return !paintedCellsRef.current.has(cellKey);
      });

      // Pick a random unpainted cell
      const randomIndex = Math.floor(Math.random() * unpaintedCells.length);
      const cell = unpaintedCells[randomIndex];
      const cellKey = `${cell.x},${cell.y}`;

      // Mark cell as painted
      paintedCellsRef.current.add(cellKey);

      const storedData = cellDataRef.current.get(cellKey);
      let value: string;

      if (storedData) {
        // Use stored value
        value = storedData.value;
      } else {
        // Generate new value
        const leftValue =
          CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
        const rightValue =
          CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
        value = leftValue + rightValue;
      }

      const opacity = Math.random();
      drawGridItem(cell.x, cell.y, value, opacity);
    };

    const renderFrame = () => {
      const numberToRender =
        allCellsRef.current.length === paintedCellsRef.current.size ? 50 : 100;
      if (isVisibleRef.current) {
        for (let i = 0; i < numberToRender; i++) {
          drawRandomGridItem();
        }
      }
      animationFrameRef.current = requestAnimationFrame(renderFrame);
    };

    // Start animation
    animationFrameRef.current = requestAnimationFrame(renderFrame);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [dimensions, maskImage]);

  return (
    <div
      ref={containerRef}
      className="absolute left-0 top-0 w-full h-[70%] md:h-[90%] bg-black flex items-center justify-center overflow-hidden"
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
