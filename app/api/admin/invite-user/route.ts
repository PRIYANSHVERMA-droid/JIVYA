import { auth, clerkClient } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = typeof clerkClient === 'function' ? await clerkClient() : clerkClient;
    const currentUser = await client.users.getUser(userId);
    const callerRole = (currentUser.publicMetadata as { role?: string })?.role;

    if (callerRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: Only admins can invite users with elevated roles.' },
        { status: 403 }
      );
    }

    const { email, role } = await req.json();

    if (!email || !role) {
      return NextResponse.json({ error: 'Email and role are required.' }, { status: 400 });
    }

    if (role !== 'doctor' && role !== 'admin') {
      return NextResponse.json(
        { error: 'Invalid role specified. Allowed values: "doctor", "admin".' },
        { status: 400 }
      );
    }

    const invitation = await client.invitations.createInvitation({
      emailAddress: email.trim().toLowerCase(),
      publicMetadata: {
        role,
      },
      ignoreExisting: true,
    });

    return NextResponse.json({
      success: true,
      message: `Invitation successfully sent to ${email} with role "${role}".`,
      invitationId: invitation.id,
    });
  } catch (error: any) {
    console.error('Error creating invitation:', error);
    const errorMessage = error?.errors?.[0]?.message || error.message || 'Failed to send invitation.';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
