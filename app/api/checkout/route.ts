import { NextResponse } from "next/server";

/** خرید واقعی فقط از بک‌اند و حساب کاربری انجام می‌شود. این مسیر سفارش موازی نمی‌سازد. */
export async function POST() {
  return NextResponse.json(
    {
      error:
        "خرید اشتراک از حساب کاربری و درگاه بک‌اند انجام می‌شود. از صفحه تعرفه وارد پرداخت شوید.",
    },
    { status: 410 },
  );
}
