import { EUROPEAN_ROULETTE_SEQUENCE } from "@shared/schema";

/**
 * Calculate steps between two numbers on the European roulette wheel
 * @param start Starting number (0-36)
 * @param end Landing number (0-36)
 * @param direction "left" or "right" - direction of spin
 * @returns Number of steps between start and end
 */
export function calculateSteps(
  start: number,
  end: number,
  direction: "left" | "right"
): number {
  const startIndex = EUROPEAN_ROULETTE_SEQUENCE.indexOf(start);
  const endIndex = EUROPEAN_ROULETTE_SEQUENCE.indexOf(end);
  
  if (startIndex === -1 || endIndex === -1) {
    throw new Error("Invalid roulette number");
  }

  const wheelLength = EUROPEAN_ROULETTE_SEQUENCE.length;
  
  if (direction === "right") {
    // Clockwise direction
    if (endIndex >= startIndex) {
      return endIndex - startIndex;
    } else {
      return wheelLength - startIndex + endIndex;
    }
  } else {
    // Counter-clockwise (left) direction
    if (endIndex <= startIndex) {
      return startIndex - endIndex;
    } else {
      return wheelLength - endIndex + startIndex;
    }
  }
}

/**
 * Get a number at a certain step distance from a starting number
 * @param start Starting number (0-36)
 * @param steps Number of steps to move
 * @param direction "left" or "right" - direction of spin
 * @returns The number at the specified distance
 */
export function getNumberAtSteps(
  start: number,
  steps: number,
  direction: "left" | "right"
): number {
  const startIndex = EUROPEAN_ROULETTE_SEQUENCE.indexOf(start);
  
  if (startIndex === -1) {
    throw new Error("Invalid roulette number");
  }

  const wheelLength = EUROPEAN_ROULETTE_SEQUENCE.length;
  let targetIndex: number;

  if (direction === "right") {
    targetIndex = (startIndex + steps) % wheelLength;
  } else {
    targetIndex = (startIndex - steps + wheelLength) % wheelLength;
  }

  return EUROPEAN_ROULETTE_SEQUENCE[targetIndex];
}

/**
 * Get neighboring numbers on the wheel
 * @param number The center number
 * @param count Number of neighbors on each side
 * @returns Object with left and right neighbors
 */
export function getNeighbors(
  number: number,
  count: number = 3
): { left: number[]; right: number[] } {
  const index = EUROPEAN_ROULETTE_SEQUENCE.indexOf(number);
  
  if (index === -1) {
    throw new Error("Invalid roulette number");
  }

  const wheelLength = EUROPEAN_ROULETTE_SEQUENCE.length;
  const left: number[] = [];
  const right: number[] = [];

  for (let i = 1; i <= count; i++) {
    const leftIndex = (index - i + wheelLength) % wheelLength;
    const rightIndex = (index + i) % wheelLength;
    left.push(EUROPEAN_ROULETTE_SEQUENCE[leftIndex]);
    right.push(EUROPEAN_ROULETTE_SEQUENCE[rightIndex]);
  }

  return { left, right };
}

/**
 * Get color of a roulette number (for display purposes)
 */
export function getNumberColor(num: number): "green" | "red" | "black" {
  if (num === 0) return "green";
  
  const redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  return redNumbers.includes(num) ? "red" : "black";
}
