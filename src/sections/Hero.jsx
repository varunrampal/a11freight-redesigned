import Container from "../components/Container";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { useMemo, useState } from "react";
import emailjs from "@emailjs/browser";

function Field({ label, ...props }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-semibold text-slate-600">{label}</span>
      <input
        {...props}
        className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange/50"
      />
    </label>
  );
}

function Select({ label, children, ...props }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-semibold text-slate-600">{label}</span>
      <select
        {...props}
        className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-brand-orange/50"
      >
        {children}
      </select>
    </label>
  );
}

export default function Hero() {
  const [form, setForm] = useState({
    pickupCity: "",
    deliveryCity: "",
    pieces: "",
    weight: "",
    pickupDate: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const isValid = useMemo(() => {
    return (
      form.pickupCity.trim() &&
      form.deliveryCity.trim() &&
      (form.phone.trim() || form.email.trim())
    );
  }, [form]);

  // const onSubmit = async (e) => {
  //   e.preventDefault();

  //   console.log("Quote Request:", form);

  //   alert("Thanks! Your quote request was submitted. We’ll contact you shortly.");
  //   setForm({
  //     pickupCity: "",
  //     deliveryCity: "",
  //     pieces: "",
  //     weight: "",
  //     pickupDate: "",
  //     name: "",
  //     phone: "",
  //     email: "",
  //     notes: "",
  //   });
  // };

  const onSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    pickup_city: form.pickupCity,
    delivery_city: form.deliveryCity,
    freight_type: form.freightType || "LTL",
    pieces: form.pieces || "",
    weight: form.weight || "",
    pickup_date: form.pickupDate || "",
    name: form.name || "",
    phone: form.phone || "",
    email: form.email || "",
    notes: form.notes || "",
  };

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      payload,
      { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
    );

    alert("✅ Quote sent! Dispatch will contact you shortly.");
  } catch (err) {
    console.error(err);
    alert("❌ Failed to send quote. Please try again or email info@a11freight.com.");
  }
};

  return (
    <section className="relative overflow-hidden bg-brand-soft">
      <div className="absolute inset-0">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
        <div className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-slate-900/10 blur-3xl" />
      </div>

      <Container className="relative grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge>FTL / LTL</Badge>
            <Badge>Fraser Valley → BC</Badge>
            <Badge>Commercial Freight</Badge>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            Freight you can count on — <span className="text-brand-dark">fast</span>,{" "}
            <span className="text-brand-dark">reliable</span>, and{" "}
            <span className="text-brand-dark">well-priced</span>.
          </h1>

          <p className="mt-4 max-w-xl text-lg text-slate-600">
            Dedicated and shared freight across the Fraser Valley and British Columbia.
            Clear dispatch communication, careful handling, and flexible pickup windows.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button as="a" href="#quote" variant="primary">
              Get a Quote
            </Button>
            <Button as="a" href="#services" variant="secondary">
              View Services
            </Button>
            <Button as="a" href="#contact" variant="ghost">
              Email / Contact
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-slate-600 sm:grid-cols-4">
            <div className="rounded-xl bg-white/70 p-3 border border-slate-100">
              <div className="font-extrabold text-slate-900">On-time</div>
              <div className="text-xs">delivery focus</div>
            </div>
            <div className="rounded-xl bg-white/70 p-3 border border-slate-100">
              <div className="font-extrabold text-slate-900">Insured</div>
              <div className="text-xs">commercial freight</div>
            </div>
            <div className="rounded-xl bg-white/70 p-3 border border-slate-100">
              <div className="font-extrabold text-slate-900">Pallet</div>
              <div className="text-xs">pickup & delivery</div>
            </div>
            <div className="rounded-xl bg-white/70 p-3 border border-slate-100">
              <div className="font-extrabold text-slate-900">Routes</div>
              <div className="text-xs">scheduled options</div>
            </div>
          </div>
        </div>

        <div id="quote" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Quick Quote</h2>
              <p className="mt-1 text-sm text-slate-600">
                Tell us pickup + delivery and how to reach you.
              </p>
            </div>
            <Badge className="border-brand-orange/40 bg-brand-orange/10 text-brand-dark">
              Fast response
            </Badge>
          </div>

          <form onSubmit={onSubmit} className="mt-5 grid gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Pickup City"
                placeholder="Langley"
                value={form.pickupCity}
                onChange={(e) => setForm((s) => ({ ...s, pickupCity: e.target.value }))}
              />
              <Field
                label="Delivery City"
                placeholder="Abbotsford"
                value={form.deliveryCity}
                onChange={(e) => setForm((s) => ({ ...s, deliveryCity: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field
                label="Pieces / Pallets"
                placeholder="e.g., 2 pallets"
                value={form.pieces}
                onChange={(e) => setForm((s) => ({ ...s, pieces: e.target.value }))}
              />
              <Field
                label="Weight"
                placeholder="e.g., 800 lbs"
                value={form.weight}
                onChange={(e) => setForm((s) => ({ ...s, weight: e.target.value }))}
              />
              <Field
                label="Pickup Date"
                type="date"
                value={form.pickupDate}
                onChange={(e) => setForm((s) => ({ ...s, pickupDate: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Your Name / Company"
                placeholder="A11 Contracting"
                value={form.name}
                onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
              />
              <Select
                label="Freight Type"
                value={form.freightType || "LTL"}
                onChange={(e) => setForm((s) => ({ ...s, freightType: e.target.value }))}
              >
                <option value="LTL">LTL (Less-than-truckload)</option>
                <option value="FTL">FTL (Full truckload)</option>
                <option value="Local">Local / Same-day</option>
                <option value="Route">Scheduled route</option>
              </Select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Phone"
                placeholder="(604) 000-0000"
                value={form.phone}
                onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
              />
              <Field
                label="Email"
                placeholder="dispatch@a11freight.com"
                value={form.email}
                onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
              />
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-slate-600">Notes</span>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm((s) => ({ ...s, notes: e.target.value }))}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-orange/50"
                placeholder="Dock-to-dock? Liftgate? Time window? Any special handling?"
              />
            </label>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                By submitting, you agree to be contacted about this quote request.
              </p>
              <Button type="submit" variant="dark" className={`w-full sm:w-auto ${!isValid ? "opacity-60 pointer-events-none" : ""}`}>
                Submit Quote
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
