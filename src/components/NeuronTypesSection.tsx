import { ArrowRight, ArrowLeft, ArrowLeftRight, Star, Layers, Network } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const byFunction = [
  { icon: ArrowRight, name: "Neuronas Sensoriales (Aferentes)", desc: "Transmiten información desde los receptores sensoriales hacia el sistema nervioso central. Detectan estímulos como luz, sonido, temperatura, dolor y presión." },
  { icon: ArrowLeft, name: "Neuronas Motoras (Eferentes)", desc: "Conducen impulsos desde el SNC hacia los órganos efectores (músculos y glándulas). Controlan tanto movimientos voluntarios como involuntarios." },
  { icon: ArrowLeftRight, name: "Interneuronas (Asociativas)", desc: "Conectan neuronas sensoriales con motoras dentro del SNC. Son las más abundantes y responsables del procesamiento complejo de información." },
];

const byStructure = [
  { icon: Star, name: "Unipolares", desc: "Tienen una sola prolongación que se bifurca. Son comunes en los ganglios de la raíz dorsal. Transmiten señales sensoriales." },
  { icon: Layers, name: "Bipolares", desc: "Poseen dos prolongaciones: una dendrita y un axón. Se encuentran en la retina, el oído interno y el epitelio olfatorio." },
  { icon: Network, name: "Multipolares", desc: "Tienen múltiples dendritas y un solo axón. Son las más comunes e incluyen neuronas motoras y la mayoría de las interneuronas." },
];

const glialCells = [
  { name: "Astrocitos", role: "Soporte estructural, barrera hematoencefálica, regulación del ambiente químico" },
  { name: "Oligodendrocitos", role: "Producen la vaina de mielina en el SNC" },
  { name: "Células de Schwann", role: "Producen la vaina de mielina en el SNP" },
  { name: "Microglía", role: "Defensa inmunitaria del sistema nervioso, eliminación de desechos" },
  { name: "Células ependimarias", role: "Recubren los ventrículos cerebrales y producen líquido cefalorraquídeo" },
];

const NeuronTypesSection = () => (
  <section id="tipos" className="py-24 px-6 gradient-neural">
    <div className="container mx-auto max-w-6xl">
      <ScrollReveal>
        <h2 className="text-3xl md:text-5xl font-bold text-center text-primary glow-text mb-4">Tipos de Neuronas</h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          Las neuronas se clasifican según su función y su estructura morfológica.
          Cada tipo cumple un papel esencial en el funcionamiento del sistema nervioso.
        </p>
      </ScrollReveal>

      <ScrollReveal><h3 className="text-xl font-semibold text-primary mb-6">Según su Función</h3></ScrollReveal>
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {byFunction.map((n, i) => (
          <ScrollReveal key={n.name} delay={i * 0.1}>
            <div className="glass-card rounded-2xl p-6 hover:glow-box transition-shadow h-full">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                <n.icon className="w-5 h-5 text-primary" />
              </div>
              <h4 className="text-primary font-semibold mb-2">{n.name}</h4>
              <p className="text-sm text-muted-foreground">{n.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal><h3 className="text-xl font-semibold text-primary mb-6">Según su Estructura</h3></ScrollReveal>
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {byStructure.map((n, i) => (
          <ScrollReveal key={n.name} delay={i * 0.1}>
            <div className="glass-card rounded-2xl p-6 hover:glow-box transition-shadow h-full">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                <n.icon className="w-5 h-5 text-primary" />
              </div>
              <h4 className="text-primary font-semibold mb-2">{n.name}</h4>
              <p className="text-sm text-muted-foreground">{n.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <h3 className="text-xl font-semibold text-primary mb-6">Células Gliales (Neuroglía)</h3>
        <p className="text-muted-foreground mb-6 text-sm max-w-3xl">
          Además de las neuronas, el sistema nervioso contiene células gliales que las superan en número 10 a 1.
          Proporcionan soporte, protección y nutrición a las neuronas.
        </p>
      </ScrollReveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {glialCells.map((cell, i) => (
          <ScrollReveal key={cell.name} delay={i * 0.06}>
            <div className="glass-card rounded-xl p-5 hover:glow-box transition-shadow">
              <h4 className="text-primary font-semibold mb-1">{cell.name}</h4>
              <p className="text-sm text-muted-foreground">{cell.role}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default NeuronTypesSection;
