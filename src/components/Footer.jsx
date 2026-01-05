import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <Container className="py-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-600">
            <span className="font-extrabold text-slate-900">A11 Freight</span> • Fraser Valley, BC
          </div>
          <div className="text-sm text-slate-500">
            © {new Date().getFullYear()} A11 Freight. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
}
