import neuronImg from "@/assets/neuron-anatomy.jpg";
import ScrollReveal from "./ScrollReveal";

const parts = [
  { name: "Soma (Cuerpo Celular)", desc: "Centro metabólico de la neurona. Contiene el núcleo con el ADN y los orgánulos necesarios para la síntesis de proteínas y el metabolismo celular." },
  { name: "Dendritas", desc: "Extensiones ramificadas que reciben señales de otras neuronas. Aumentan la superficie de recepción y contienen receptores para neurotransmisores." },
  { name: "Axón", desc: "Prolongación larga que transmite el impulso nervioso desde el soma hacia otras neuronas, músculos o glándulas. Puede medir desde micras hasta más de un metro." },
  { name: "Vaina de Mielina", desc: "Capa aislante de lípidos que recubre el axón y acelera la conducción del impulso nervioso mediante la conducción saltatoria." },
  { name: "Nódulos de Ranvier", desc: "Espacios entre segmentos de mielina donde se regenera el potencial de acción, permitiendo una transmisión rápida y eficiente." },
  { name: "Terminales Axónicas", desc: "Extremos ramificados del axón que forman sinapsis con otras células. Contienen vesículas con neurotransmisores listos para ser liberados." },
];

const NeuronSection = () => (
  <section id="neurona" className="py-24 px-6">
    <div className="container mx-auto max-w-6xl">
      <ScrollReveal>
        <h2 className="text-3xl md:text-5xl font-bold text-center text-primary glow-text mb-4">La Neurona</h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          La neurona es la unidad funcional básica del sistema nervioso. Está especializada en recibir,
          procesar y transmitir información mediante señales eléctricas y químicas.
        </p>
      </ScrollReveal>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <ScrollReveal>
          <div className="rounded-2xl overflow-hidden glow-box">
            <img src={neuronImg} alt="Anatomía de una neurona" className="w-full h-auto" />
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {parts.map((part, i) => (
            <ScrollReveal key={part.name} delay={i * 0.08}>
              <div className="glass-card rounded-xl p-4 hover:glow-box transition-shadow">
                <h3 className="text-primary font-semibold mb-1">{part.name}</h3>
                <p className="text-sm text-muted-foreground">{part.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default NeuronSection;
