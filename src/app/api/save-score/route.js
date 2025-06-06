import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("Incoming data:", body);

    const { phone, score, reason, time } = body;

    if (!phone || !/^09\d{9}$/.test(phone)) {
      return NextResponse.json({ error: 'شماره موبایل نامعتبر است' }, { status: 400 });
    }

    const numericScore = Number(score);

    if (score == null || isNaN(numericScore)) {
      return NextResponse.json({ error: 'امتیاز نامعتبر است' }, { status: 400 });
    }

    await prisma.score.create({
      data: {
        phone,
        score: numericScore,
        reason,
        time,
      },
    });
    return NextResponse.json({ message: 'امتیاز با موفقیت ثبت شد' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'خطا در ثبت امتیاز' }, { status: 500 });
  }
}