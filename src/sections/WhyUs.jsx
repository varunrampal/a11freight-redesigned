import Container from "../components/Container";

const points = [
  { title: "Reliable Communication", desc: "Clear dispatch updates and realistic ETAs." },
  { title: "Competitive Pricing", desc: "Fair rates and route-smart planning." },
  { title: "Careful Handling", desc: "Commercial loads, pallet freight, and secure transport." },
  { title: "Flexible Scheduling", desc: "Pickup windows that fit your operation." },
];

export default function WhyUs() {
  return (
    <section className="bg-white">
      <Container className="py-14">
        <h2 className="text-3xl font-extrabold text-slate-900">Why A11 Freight</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Built for businesses that need dependable freight without the headaches.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="font-extrabold text-slate-900">{p.title}</div>
              <div className="mt-2 text-sm text-slate-600">{p.desc}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
