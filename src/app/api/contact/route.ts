import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  const { nombre, email, telefono, mensaje } = await request.json();

  if (!nombre || !email || !mensaje) {
    return NextResponse.json(
      { error: "Nombre, email y mensaje son obligatorios" },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { error: "Email no válido" },
      { status: 400 }
    );
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error("Missing GMAIL_USER or GMAIL_APP_PASSWORD env vars");
    return NextResponse.json(
      { error: "Configuración del servidor incompleta" },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Aclio Studio" <${process.env.GMAIL_USER}>`,
      to: process.env.CONTACT_TO || process.env.GMAIL_USER,
      replyTo: email,
      subject: `Nuevo contacto desde aclio.es — ${nombre}`,
      text: `Nombre: ${nombre}\nEmail: ${email}\nTeléfono: ${telefono || "—"}\n\nMensaje:\n${mensaje}`,
      html: `
        <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px; background: #0c0c10; color: #f4f4f7; border-radius: 16px;">
          <h2 style="color: #60a5fa; margin: 0 0 24px;">Nuevo contacto desde aclio.es</h2>
          <p style="margin: 8px 0;"><strong style="color: #9898a5;">Nombre:</strong> ${nombre}</p>
          <p style="margin: 8px 0;"><strong style="color: #9898a5;">Email:</strong> <a href="mailto:${email}" style="color: #60a5fa;">${email}</a></p>
          <p style="margin: 8px 0;"><strong style="color: #9898a5;">Teléfono:</strong> ${telefono || "—"}</p>
          <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.08); margin: 24px 0;" />
          <p style="margin: 8px 0;"><strong style="color: #9898a5;">Mensaje:</strong></p>
          <p style="line-height: 1.6; color: #f4f4f7;">${String(mensaje).replace(/</g, "&lt;").replace(/\n/g, "<br />")}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Error al enviar el email" },
      { status: 500 }
    );
  }
}
