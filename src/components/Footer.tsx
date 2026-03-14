import { Brain } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-10 px-6">
    <div className="container mx-auto max-w-6xl flex flex-col items-center gap-4 text-center">
      <div className="flex items-center gap-2 text-primary">
        <Brain className="w-5 h-5" />
        <span className="font-bold glow-text">Neuronios</span>
      </div>
      <div className="text-sm text-muted-foreground space-y-1">
        <p>© 2026 | Creado por Profesor Bill Papas</p>
        <p>© 2026 | Todos los Derechos Reservados</p>
      </div>
    </div>
  </footer>
);

export default Footer;
