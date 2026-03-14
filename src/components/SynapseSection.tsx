import synapseImg from "@/assets/synapse.jpg";
import ScrollReveal from "./ScrollReveal";

const steps = [
  "El impulso nervioso (potencial de acción) llega al terminal axónico.",
  "La despolarización provoca la apertura de canales de calcio (Ca²⁺).",
  "El calcio estimula la fusión de vesículas sinápticas con la membrana presináptica.",
  "Los neurotransmisores se liberan en la hendidura sináptica por exocitosis.",
  "Los neurotransmisores se unen a receptores específicos en la membrana postsináptica.",
  "Se genera un nuevo potencial en la neurona postsináptica (excitatorio o inhibitorio).",
  "Los neurotransmisores son recaptados, degradados enzimáticamente o difundidos.",
];

const neurotransmitters = [
  { name: "Acetilcolina", role: "Contracción muscular, memoria y aprendizaje" },
  { name: "Dopamina", role: "Placer, motivación y control motor" },
  { name: "Serotonina", role: "Estado de ánimo, sueño y apetito" },
  { name: "GABA", role: "Principal neurotransmisor inhibitorio del cerebro" },
  { name: "Glutamato", role: "Principal neurotransmisor excitatorio, aprendizaje" },
  { name: "Noradrenalina", role: "Alerta, atención y respuesta al estrés" },
  { name: "Endorfinas", role: "Alivio del dolor y sensación de bienestar" },
];

const SynapseSection = () => (
  <section id="sinapsis" className="py-24 px-6 gradient-neural">
    <div className="container mx-auto max-w-6xl">
      <ScrollReveal>
        <h2 className="text-3xl md:text-5xl font-bold text-center text-primary glow-text mb-4">La Sinapsis</h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          La sinapsis es la unión funcional entre dos neuronas donde se transmite la información.
          Puede ser química (mediante neurotransmisores) o eléctrica (mediante uniones gap).
        </p>
      </ScrollReveal>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <ScrollReveal>
          <div className="rounded-2xl overflow-hidden glow-box mb-8">
            <img src={synapseImg} alt="Sinapsis química" className="w-full h-auto" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-primary">Proceso de Transmisión Sináptica</h3>
            <ol className="space-y-3">
              {steps.map((step, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/20 text-primary text-sm font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="text-sm text-foreground/80">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal className="mt-20">
        <h3 className="text-2xl font-bold text-center text-primary mb-10">Principales Neurotransmisores</h3>
      </ScrollReveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {neurotransmitters.map((nt, i) => (
          <ScrollReveal key={nt.name} delay={i * 0.06}>
            <div className="glass-card rounded-xl p-5 hover:glow-box transition-shadow">
              <h4 className="text-primary font-semibold mb-1">{nt.name}</h4>
              <p className="text-sm text-muted-foreground">{nt.role}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default SynapseSection;
