import { auth, clerkClient } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized: Authentication required.' }, { status: 401 });
    }

    // Server-side verification: Ensure requesting user has "admin" role
    const client = typeof clerkClient === 'function' ? await clerkClient() : clerkClient;
    const currentUser = await client.users.getUser(userId);
    const callerRole = (currentUser.publicMetadata as { role?: string })?.role;

    if (callerRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: Only users with the "admin" role can send invitations.' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { email, role } = body;

    if (!email || typeof email !== 'string' || !email.trim()) {
      return NextResponse.json({ error: 'A valid email address is required.' }, { status: 400 });
    }

    if (!role || (role !== 'doctor' && role !== 'admin')) {
      return NextResponse.json(
        { error: 'Invalid role specified. Allowed values: "doctor", "admin".' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Create invitation with pre-assigned role in publicMetadata
    const invitation = await client.invitations.createInvitation({
      emailAddress: normalizedEmail,
      publicMetadata: {
        role,
      },
      ignoreExisting: true,
    });

    return NextResponse.json({
      success: true,
      message: `Invitation successfully sent to ${normalizedEmail} with role "${role}".`,
      invitationId: invitation.id,
    });
  } catch (error: any) {
    console.error('Error creating invitation:', error);
    const errorMessage =
      error?.errors?.[0]?.longMessage ||
      error?.errors?.[0]?.message ||
      error?.message ||
      'Failed to create invitation.';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
