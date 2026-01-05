import Container from "./Container";
import { Button } from "./Button";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          {/* <div className="h-9 w-9 rounded-xl bg-brand-dark text-white grid place-items-center font-bold">
            A11
          </div> */}
          
          <div className="leading-tight">
           <img src={logo} alt="A11 Freight" className="h-15 w-auto" />
            {/* <div className="text-xs text-slate-500">Fraser Valley • BC</div> */}
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700">
          <a href="#services" className="hover:text-slate-900">Services</a>
          <a href="#area" className="hover:text-slate-900">Service Area</a>
          <a href="#industries" className="hover:text-slate-900">Industries</a>
          <a href="#testimonials" className="hover:text-slate-900">Reviews</a>
          <a href="#contact" className="hover:text-slate-900">Contact</a>
        </nav>

        <div className="flex items-center gap-2">
       
          {/* <Button
            as="a"
            href="tel:+1"
            variant="secondary"
            className="hidden sm:inline-flex"
            title="Call Dispatch"
          >
            Call
          </Button> */}
          <Button as="a" href="#quote" variant="primary">
            Get a Quote
          </Button>
        </div>
      </Container>
    </header>
  );
}
