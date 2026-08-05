import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { generateBookingReference } from "@/lib/booking-reference";
import {
  sendClientConfirmationEmail,
  sendAdminNotificationEmail,
} from "@/lib/email";

const applicationSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  website: z.string().optional(),
  industry: z.string().optional(),
  country: z.string().optional(),
  biggestChallenge: z.string().min(10),
  businessGoals: z.string().min(10),
  additionalNotes: z.string().optional(),
  selectedServiceId: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = applicationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Verify service exists
    const service = await prisma.service.findUnique({
      where: { id: data.selectedServiceId },
    });

    if (!service) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 });
    }

    const bookingReference = generateBookingReference();

    // Save application + initial booking session
    const application = await prisma.application.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        company: data.company,
        website: data.website,
        industry: data.industry,
        country: data.country,
        biggestChallenge: data.biggestChallenge,
        businessGoals: data.businessGoals,
        additionalNotes: data.additionalNotes,
        selectedServiceId: data.selectedServiceId,
        bookingReference,
        status: "PENDING",
        bookingSession: {
          create: {
            status: "PENDING",
          },
        },
      },
    });

    // Send emails (await so they complete before the serverless function returns — never fail the request if email fails)
    const calUrl = process.env.CAL_BOOKING_URL ?? "https://cal.com";
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const adminEmail =
      process.env.ADMIN_EMAIL ?? "hello@elizabethadefila.com";

    const calBookingUrl = `${calUrl}?name=${encodeURIComponent(data.fullName)}&email=${encodeURIComponent(data.email)}&ref=${bookingReference}`;

    await Promise.allSettled([
      sendClientConfirmationEmail({
        to: data.email,
        clientName: data.fullName,
        serviceName: service.title,
        bookingReference,
        calBookingUrl,
      }).then(async (result) => {
        await prisma.emailLog.create({
          data: {
            to: data.email,
            subject: `You're booked with Elizabeth Adefila 🎉`,
            type: "CLIENT_CONFIRMATION",
            status: "SENT",
          },
        });
      }).catch(async (error) => {
        await prisma.emailLog.create({
          data: {
            to: data.email,
            subject: `You're booked with Elizabeth Adefila 🎉`,
            type: "CLIENT_CONFIRMATION",
            status: "FAILED",
            error: String(error),
          },
        });
      }),

      sendAdminNotificationEmail({
        clientName: data.fullName,
        clientEmail: data.email,
        company: data.company,
        website: data.website,
        industry: data.industry,
        country: data.country,
        biggestChallenge: data.biggestChallenge,
        businessGoals: data.businessGoals,
        additionalNotes: data.additionalNotes,
        serviceName: service.title,
        bookingReference,
        adminEmail,
      }).then(async () => {
        await prisma.emailLog.create({
          data: {
            to: adminEmail,
            subject: `New Booking Application — ${data.fullName}`,
            type: "ADMIN_NOTIFICATION",
            status: "SENT",
          },
        });
      }).catch(async (error) => {
        await prisma.emailLog.create({
          data: {
            to: adminEmail,
            subject: `New Booking Application — ${data.fullName}`,
            type: "ADMIN_NOTIFICATION",
            status: "FAILED",
            error: String(error),
          },
        });
      }),
    ]);

    return NextResponse.json({
      success: true,
      bookingReference,
      applicationId: application.id,
      calBookingUrl,
      serviceName: service.title,
    });
  } catch (error) {
    console.error("Application submission failed:", error);
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    );
  }
}
