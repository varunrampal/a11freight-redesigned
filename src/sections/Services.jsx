import Container from "../components/Container";
import { Button } from "../components/Button";

const services = [
  { title: "FTL (Full Truckload)", desc: "Dedicated capacity for time-sensitive freight." },
  { title: "LTL (Less Than Truckload)", desc: "Cost-effective shipping for smaller loads." },
  { title: "Local / Same-Day (Fraser Valley)", desc: "Direct runs for urgent local deliveries." },
  { title: "Scheduled Routes", desc: "Recurring deliveries for business accounts." },
  { title: "Dock-to-Dock Freight", desc: "Commercial pickups and deliveries made simple." },
  { title: "Pallet Pickup & Delivery", desc: "Reliable handling for palletized shipments." },
];

export default function Services() {
  return (
    <section id="services" className="bg-white">
      <Container className="py-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900">Services</h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Freight options built for businesses moving product across the Fraser Valley and BC.
            </p>
          </div>
          <Button as="a" href="#quote" variant="primary" className="hidden sm:inline-flex">
            Get a Quote
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-lg font-extrabold text-slate-900">{s.title}</div>
              <div className="mt-2 text-sm text-slate-600">{s.desc}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
