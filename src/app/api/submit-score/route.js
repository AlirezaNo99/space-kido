import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const { score } = body;

  // Optional: Add more checks here, like min/max score range
  if (typeof score !== 'number' || score < 0 || score > 1000) {
    return NextResponse.json({ error: 'Invalid score' }, { status: 400 });
  }

  // Store securely in cookie or session (simplified here using cookie)
  cookies().set('game_score', score.toString(), {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
  });

  return NextResponse.json({ success: true });
}