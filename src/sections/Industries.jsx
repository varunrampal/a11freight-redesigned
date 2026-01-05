import Container from "../components/Container";
import { Badge } from "../components/Badge";

const industries = [
  "Nurseries & Garden Centers",
  "Landscaping & Restoration Suppliers",
  "Construction Materials",
  "Warehousing / 3PL",
  "Retail Restock",
  "Commercial B2B Freight",
];

export default function Industries() {
  return (
    <section id="industries" className="bg-brand-soft">
      <Container className="py-14">
        <h2 className="text-3xl font-extrabold text-slate-900">Industries We Serve</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          We understand business shipping — loading windows, docks, pallets, and tight timelines.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {industries.map((i) => <Badge key={i}>{i}</Badge>)}
        </div>
      </Container>
    </section>
  );
}
