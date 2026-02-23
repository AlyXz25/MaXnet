import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Email validation from standard RFC 5322-simplified
function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { businessName, email } = body;

        // Input validation
        if (!businessName || typeof businessName !== "string" || businessName.trim().length === 0) {
            return NextResponse.json(
                { error: "Business name is required." },
                { status: 400 }
            );
        }
        if (businessName.trim().length > 200) {
            return NextResponse.json(
                { error: "Business name is too long." },
                { status: 400 }
            );
        }
        if (!email || typeof email !== "string" || !isValidEmail(email.trim())) {
            return NextResponse.json(
                { error: "A valid email address is required." },
                { status: 400 }
            );
        }
        if (email.trim().length > 320) {
            return NextResponse.json(
                { error: "Email address is too long." },
                { status: 400 }
            );
        }

        // Save to database
        const lead = await prisma.bookingLead.create({
            data: {
                businessName: businessName.trim(),
                email: email.trim().toLowerCase(),
            },
        });

        // Placeholder SMTP notification (gracefully skipped if unconfigured)
        if (
            process.env.SMTP_HOST &&
            process.env.SMTP_USER &&
            process.env.SMTP_PASS
        ) {
            try {
                // Dynamic import to avoid build errors if nodemailer not installed
                const nodemailer = await import("nodemailer");
                const transporter = nodemailer.default.createTransport({
                    host: process.env.SMTP_HOST,
                    port: Number(process.env.SMTP_PORT) || 587,
                    secure: false,
                    auth: {
                        user: process.env.SMTP_USER,
                        pass: process.env.SMTP_PASS,
                    },
                });

                // Notification to founder
                await transporter.sendMail({
                    from: process.env.SMTP_FROM || "MAXnet <hello@maxnet.ai>",
                    to: process.env.SMTP_USER,
                    subject: `New Strategy Call Request: ${businessName.trim()}`,
                    html: `
            <h2>New Booking Lead</h2>
            <p><strong>Business:</strong> ${businessName.trim()}</p>
            <p><strong>Email:</strong> ${email.trim()}</p>
            <p><strong>Time:</strong> ${new Date().toISOString()}</p>
          `,
                });

                // Confirmation to prospect
                await transporter.sendMail({
                    from: process.env.SMTP_FROM || "MAXnet <hello@maxnet.ai>",
                    to: email.trim(),
                    subject: "Your Strategy Call Request — MAXnet",
                    html: `
            <div style="font-family: Inter, Arial, sans-serif; max-width: 560px; color: #1e293b;">
              <h2 style="color: #3b82f6;">Thanks, ${businessName.trim()}!</h2>
              <p>We've received your request for a free strategy call.</p>
              <p>We'll reach out within <strong>24 hours</strong> to schedule your call at a time that works for you.</p>
              <p style="color: #64748b; font-size: 0.875rem; margin-top: 2rem;">
                — Arpit Saha, Founder<br />MAXnet AI Systems & Automation
              </p>
            </div>
          `,
                });
            } catch (emailError) {
                // Email failure is non-critical — lead already saved
                console.error("SMTP send failed (non-critical):", emailError);
            }
        }

        return NextResponse.json(
            {
                success: true,
                message: "We'll reach out within 24 hours to schedule your strategy call.",
                leadId: lead.id,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Booking API error:", error);
        return NextResponse.json(
            { error: "An unexpected error occurred. Please try again." },
            { status: 500 }
        );
    }
}
