import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { WebhookEvent } from '@clerk/nextjs/server';
import { clerkClient } from '@clerk/nextjs/server';

export async function POST(req: Request) {
  const SIGNING_SECRET = process.env.CLERK_WEBHOOK_SIGNING_SECRET;

  if (!SIGNING_SECRET) {
    console.error('Error: CLERK_WEBHOOK_SIGNING_SECRET is missing from environment variables.');
    return new Response('Missing webhook signing secret', { status: 500 });
  }

  // Get Svix headers for signature verification
  const headerPayload = await headers();
  const svix_id = headerPayload.get('svix-id');
  const svix_timestamp = headerPayload.get('svix-timestamp');
  const svix_signature = headerPayload.get('svix-signature');

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Missing svix headers', { status: 400 });
  }

  // Get raw body payload
  const payload = await req.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(SIGNING_SECRET);
  let evt: WebhookEvent;

  // Verify signature
  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error('Error: Webhook signature verification failed:', err);
    return new Response('Invalid webhook signature', { status: 400 });
  }

  const eventType = evt.type;

  if (eventType === 'user.created') {
    const { id, public_metadata } = evt.data;

    // If the user already has a role (e.g. from an admin invitation), do not overwrite it
    if (!public_metadata?.role) {
      try {
        const client = typeof clerkClient === 'function' ? await clerkClient() : clerkClient;
        await client.users.updateUserMetadata(id, {
          publicMetadata: {
            role: 'patient',
          },
        });
        console.log(`Assigned default role "patient" to user ${id}`);
      } catch (error) {
        console.error(`Failed to assign default role to user ${id}:`, error);
        return new Response('Error setting default role', { status: 500 });
      }
    }
  }

  return new Response('Webhook processed successfully', { status: 200 });
}
