import { EUROPEAN_ROULETTE_SEQUENCE } from "@shared/schema";
import { getNumberColor } from "@/lib/rouletteUtils";

interface RouletteWheelDisplayProps {
  predictedNumber: number;
  leftNeighbors: number[];
  rightNeighbors: number[];
}

export function RouletteWheelDisplay({
  predictedNumber,
  leftNeighbors,
  rightNeighbors,
}: RouletteWheelDisplayProps) {
  const highlightedNumbers = new Set([
    predictedNumber,
    ...leftNeighbors,
    ...rightNeighbors,
  ]);

  const wheelNumbers = EUROPEAN_ROULETTE_SEQUENCE;
  const totalNumbers = wheelNumbers.length;
  const centerX = 200;
  const centerY = 200;
  const radius = 150;
  const pocketRadius = 18;

  const getNumberPosition = (index: number) => {
    const angle = (index * 360) / totalNumbers - 90;
    const radian = (angle * Math.PI) / 180;
    const x = centerX + radius * Math.cos(radian);
    const y = centerY + radius * Math.sin(radian);
    return { x, y };
  };

  const getColorForNumber = (num: number) => {
    const color = getNumberColor(num);
    if (color === "red") return "#E53E3E";
    if (color === "black") return "#2D3748";
    return "#38A169";
  };

  return (
    <div className="w-full" data-testid="roulette-wheel-display">
      <svg
        viewBox="0 0 400 400"
        className="w-full h-auto max-w-md mx-auto"
        style={{ maxHeight: "400px" }}
      >
        {/* Outer wheel circle */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius + 25}
          fill="hsl(var(--card))"
          stroke="hsl(var(--border))"
          strokeWidth="2"
        />

        {/* Inner wheel circle */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius - 30}
          fill="hsl(var(--background))"
          stroke="hsl(var(--border))"
          strokeWidth="1"
          opacity="0.3"
        />

        {/* Render each number pocket */}
        {wheelNumbers.map((num, index) => {
          const pos = getNumberPosition(index);
          const isHighlighted = highlightedNumbers.has(num);
          const isPredicted = num === predictedNumber;
          const baseColor = getColorForNumber(num);

          return (
            <g key={`pocket-${num}`}>
              {/* Pocket circle */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={pocketRadius}
                fill={isHighlighted ? baseColor : "hsl(var(--muted))"}
                stroke={isPredicted ? "#FFD700" : "hsl(var(--border))"}
                strokeWidth={isPredicted ? 3 : 1}
                opacity={isHighlighted ? 1 : 0.4}
              />
              
              {/* Number text */}
              <text
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="13"
                fontWeight={isHighlighted ? "bold" : "normal"}
                fill={isHighlighted ? "white" : "hsl(var(--muted-foreground))"}
                fontFamily="monospace"
              >
                {num}
              </text>

              {/* Gold ring for predicted number */}
              {isPredicted && (
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={pocketRadius + 4}
                  fill="none"
                  stroke="#FFD700"
                  strokeWidth="2"
                  opacity="0.8"
                />
              )}
            </g>
          );
        })}

        {/* Center label */}
        <text
          x={centerX}
          y={centerY}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="16"
          fontWeight="bold"
          fill="hsl(var(--foreground))"
          fontFamily="system-ui"
        >
          European
        </text>
        <text
          x={centerX}
          y={centerY + 18}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="14"
          fill="hsl(var(--muted-foreground))"
          fontFamily="system-ui"
        >
          Roulette
        </text>
      </svg>

      {/* Number labels below wheel */}
      <div className="mt-6 space-y-3 text-center">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">Predicted Number</p>
          <p className="text-2xl font-mono font-bold text-foreground" data-testid="text-wheel-predicted">
            X = {predictedNumber}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-1">
            <p className="text-muted-foreground">Left 3 numbers</p>
            <p className="font-mono font-semibold text-foreground" data-testid="text-wheel-left">
              {leftNeighbors.join(", ")}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-muted-foreground">Right 3 numbers</p>
            <p className="font-mono font-semibold text-foreground" data-testid="text-wheel-right">
              {rightNeighbors.join(", ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
