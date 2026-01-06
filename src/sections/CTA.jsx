import Container from "../components/Container";
import { Button } from "../components/Button";

export default function CTA() {
  return (
<section id="contact" className="bg-slate-900 text-white">
<Container className="py-14">
<div className="grid gap-8 lg:grid-cols-2 lg:items-center">
<div>
<h2 className="text-3xl font-extrabold">Ready to ship?</h2>
<p className="mt-2 max-w-xl text-white/80">Get a fast quote for FTL, LTL, or local deliveries across the Fraser Valley and BC.</p>


<div className="mt-6 flex flex-wrap gap-3">
<Button as="a" href="#quote" variant="primary">Get a Quote</Button>
<Button as="a" href="tel:+1" variant="secondary">Call Dispatch</Button>
<Button as="a" href="mailto:dispatch@a11freight.com" variant="secondary">Email Dispatch</Button>
</div>


<div className="mt-6 text-sm text-white/75">
<div><span className="font-semibold text-white">Hours:</span> Mon–Sat 8 AM–4:30 PM</div>
<div><span className="font-semibold text-white">Coverage:</span> Fraser Valley + BC</div>
</div>
</div>


<div className="rounded-2xl bg-white/10 p-6 border border-white/15">
<div className="text-lg font-extrabold">Commercial Accounts</div>
<p className="mt-2 text-sm text-white/80">If you ship weekly (nursery, supplier, construction, warehouse), we can set up scheduled routes and account pricing.</p>
<div className="mt-4 text-sm text-white/80">
Email: <a className="underline" href="mailto:info@a11freight.com">info@a11freight.com</a><br />
Phone: <a className="underline" href="tel:+1">604-832-8791</a>
</div>
</div>
</div>
</Container>
</section>
);
}
