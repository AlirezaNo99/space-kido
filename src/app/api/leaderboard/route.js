import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const scores = await prisma.score.findMany();

  // Sort in JS if Prisma doesn't support full custom logic
  const sorted = scores.sort((a, b) => {
    const aWon = a.reason === "win";
    const bWon = b.reason === "win";

    // 1. Winner first
    if (aWon && !bWon) return -1;
    if (!aWon && bWon) return 1;

    // 2. Higher score first
    if (b.score !== a.score) return b.score - a.score;

    // 3. Lower time better
    return a.time - b.time;
  });

  return NextResponse.json(sorted.slice(0, 10)); // top 10
}