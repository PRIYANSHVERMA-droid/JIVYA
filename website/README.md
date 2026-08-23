This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Role Assignment Architecture

- **Patient Default (Webhook):** When users self-register via `/sign-up`, the webhook handler at `/api/webhooks/clerk` (`user.created`) automatically assigns `{ publicMetadata: { role: "patient" } }`.
- **Doctor & Admin Invitations:** Admins invite clinicians and staff via `/dashboard/admin/invite`. The `/api/admin/invite-user` endpoint verifies the inviter is an admin and pre-assigns the selected role (`doctor` or `admin`) via Clerk invitations API.
- **Webhook Registration:** In the Clerk Dashboard -> Webhooks, register `https://<domain>/api/webhooks/clerk` for the `user.created` event and add the signing secret to `.env.local` as `CLERK_WEBHOOK_SIGNING_SECRET`.


## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
