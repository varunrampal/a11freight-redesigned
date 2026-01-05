import Container from "../components/Container";

const quotes = [
  {
    name: "Local Business Owner",
    text: "Fast response and clear communication. Deliveries were on time and handled properly.",
  },
  {
    name: "Nursery Operations",
    text: "Reliable freight for pallet shipments. Easy to schedule pickups and the pricing was fair.",
  },
  {
    name: "Supplier / Warehouse",
    text: "Professional service and good updates from dispatch. Would use again.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white">
      <Container className="py-14">
        <h2 className="text-3xl font-extrabold text-slate-900">What Customers Say</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Proof matters. Add your real reviews here for maximum conversion.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {quotes.map((q) => (
            <figure key={q.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <blockquote className="text-sm text-slate-700">“{q.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-extrabold text-slate-900">
                {q.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
