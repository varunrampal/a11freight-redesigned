import Container from "../components/Container";
import { Badge } from "../components/Badge";

const core = ["Langley", "Abbotsford", "Surrey", "Chilliwack", "Mission", "Maple Ridge"];
const bc = ["Vancouver", "Burnaby", "Richmond", "Kamloops", "Kelowna", "Victoria", "Prince George"];

export default function ServiceArea() {
  return (
    <section id="area" className="bg-brand-soft">
      <Container className="py-14">
        <h2 className="text-3xl font-extrabold text-slate-900">Service Area</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Strong coverage across the Fraser Valley with BC-wide delivery options.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="font-extrabold text-slate-900">Fraser Valley Core</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {core.map((c) => <Badge key={c}>{c}</Badge>)}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Same-day / next-day options depending on route and availability.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="font-extrabold text-slate-900">BC-Wide Delivery</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {bc.map((c) => <Badge key={c}>{c}</Badge>)}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Tell us pickup + drop and we’ll quote the best option for your timeline.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
