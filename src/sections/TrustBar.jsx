import Container from "../components/Container";

const items = [
  { title: "Clear Dispatch Updates", desc: "Know what’s happening with your shipment." },
  { title: "Careful Handling", desc: "Palletized freight and commercial loads." },
  { title: "Competitive Rates", desc: "Smart pricing for local + BC routes." },
  { title: "Flexible Pickups", desc: "Same-day options when available." },
];

export default function TrustBar() {
  return (
    <section className="border-b border-slate-100 bg-white">
      <Container className="grid gap-3 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="rounded-2xl border border-slate-100 bg-white p-4">
            <div className="font-extrabold text-slate-900">{it.title}</div>
            <div className="mt-1 text-sm text-slate-600">{it.desc}</div>
          </div>
        ))}
      </Container>
    </section>
  );
}
