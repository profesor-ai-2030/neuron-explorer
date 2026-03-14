import nsImg from "@/assets/nervous-system.jpg";
import { Brain, Activity, Shield, Eye } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const divisions = [
  { icon: Brain, title: "Sistema Nervioso Central (SNC)", items: ["Cerebro: control de funciones superiores (pensamiento, memoria, lenguaje, emociones)", "Cerebelo: coordinación motora, equilibrio y postura", "Tronco encefálico: funciones vitales (respiración, frecuencia cardíaca, conciencia)", "Médula espinal: conducción de impulsos y arcos reflejos"] },
  { icon: Activity, title: "Sistema Nervioso Periférico (SNP)", items: ["Nervios craneales: 12 pares que conectan el cerebro con cabeza y cuello", "Nervios espinales: 31 pares que conectan la médula con el resto del cuerpo", "Ganglios: agrupaciones de cuerpos neuronales fuera del SNC"] },
  { icon: Shield, title: "Sistema Nervioso Autónomo (SNA)", items: ["Simpático: respuesta de lucha o huida (acelera el corazón, dilata pupilas)", "Parasimpático: descanso y digestión (ralentiza el corazón, estimula digestión)", "Entérico: red neuronal del tracto gastrointestinal ('segundo cerebro')"] },
  { icon: Eye, title: "Sistema Nervioso Somático", items: ["Controla los movimientos voluntarios del cuerpo", "Recibe información sensorial (vista, oído, tacto, gusto, olfato)", "Nervios motores que inervan los músculos esqueléticos"] },
];

const NervousSystemSection = () => (
  <section id="sistema" className="py-24 px-6">
    <div className="container mx-auto max-w-6xl">
      <ScrollReveal>
        <h2 className="text-3xl md:text-5xl font-bold text-center text-primary glow-text mb-4">El Sistema Nervioso</h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          El sistema nervioso es la red de comunicación del cuerpo humano. Se encarga de coordinar todas
          las funciones del organismo, desde los movimientos voluntarios hasta los procesos inconscientes.
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <div className="flex justify-center mb-16">
          <div className="rounded-2xl overflow-hidden glow-box max-w-md">
            <img src={nsImg} alt="Sistema nervioso humano" className="w-full h-auto" />
          </div>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-6">
        {divisions.map((div, i) => (
          <ScrollReveal key={div.title} delay={i * 0.1}>
            <div className="glass-card rounded-2xl p-6 hover:glow-box transition-shadow h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <div.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-primary">{div.title}</h3>
              </div>
              <ul className="space-y-2">
                {div.items.map((item, j) => (
                  <li key={j} className="text-sm text-muted-foreground flex gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default NervousSystemSection;
