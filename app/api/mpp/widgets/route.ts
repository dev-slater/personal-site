// TEMPORARILY DISABLED — restore by setting MPP_SECRET_KEY, STRIPE_SECRET_KEY,
// and NEXT_PUBLIC_STRIPE_PROFILE_ID env vars and uncommenting the block below.

// import { Mppx, stripe, tempo } from "mppx/server";
//
// export const dynamic = "force-dynamic";
//
// const mppx = Mppx.create({
//   methods: [
//     stripe({
//       secretKey: process.env.STRIPE_SECRET_KEY!,
//       networkId: process.env.NEXT_PUBLIC_STRIPE_PROFILE_ID ?? "internal",
//       paymentMethodTypes: ["card"],
//       currency: "usd",
//       decimals: 2,
//     }),
//     tempo.charge({
//       recipient: "0x458cdBCE20B710052Eb052aaB2D0322D6Bff1dE8",
//     }),
//   ],
// });
//
// export async function GET(req: Request) {
//   const url = new URL(req.url);
//   const quantity = Math.min(Math.max(parseInt(url.searchParams.get("quantity") ?? "1"), 1), 20);
//   const amount = (quantity * 0.05).toFixed(2);
//   const description = `${quantity}x ms_dev widget`;
//   const result = await mppx.compose(
//     ["stripe/charge", { amount, description }],
//     ["tempo/charge", { amount, currency: "0x20C000000000000000000000b9537d11c60E8b50", description }],
//   )(req);
//   if (result.status === 402) {
//     const challenge = result.challenge as Response;
//     challenge.headers.set("Link", '</api/mpp/widgets/docs>; rel="describedby"');
//     return challenge;
//   }
//   const widgets = Array.from({ length: quantity }, (_, i) => ({
//     id: `ms_dev_${Date.now()}_${i}`,
//     sku: "ms_dev",
//     name: "Widget",
//   }));
//   return result.withReceipt(
//     Response.json({ widgets, quantity, total_charged: `${amount} usd` })
//   );
// }

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ error: "Endpoint temporarily disabled" }, { status: 503 });
}
