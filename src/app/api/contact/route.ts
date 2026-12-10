import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    name?: string;
    email?: string;
    message?: string;
  } | null;
  if (
    !body?.name?.trim() ||
    !body.email?.includes("@") ||
    !body.message?.trim()
  )
    return NextResponse.json(
      { error: "Please provide a name, valid email, and message." },
      { status: 400 },
    );
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL)
    return NextResponse.json({
      ok: true,
      message: "Message validated. Email delivery is not configured yet.",
    });
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: body.email,
      subject: `Portfolio message from ${body.name}`,
      text: `${body.message}\n\nReply to: ${body.email}`,
    }),
  });
  if (!response.ok)
    return NextResponse.json(
      { error: "Unable to send message right now." },
      { status: 502 },
    );
  return NextResponse.json({ ok: true });
}
