import { Lightbulb, HeartPulse, Ear, Dumbbell, Moon, ShieldCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const functions = [
  { icon: Ear, title: "Función Sensorial", desc: "Recoge información del medio externo e interno a través de receptores sensoriales. Detecta cambios de temperatura, presión, luz, sonido, sustancias químicas y dolor." },
  { icon: Lightbulb, title: "Función Integradora", desc: "Procesa e interpreta la información sensorial en el SNC. Incluye la toma de decisiones, el pensamiento, la memoria, el aprendizaje y las emociones." },
  { icon: Dumbbell, title: "Función Motora", desc: "Genera respuestas enviando impulsos a los músculos y glándulas. Controla tanto los movimientos voluntarios como los reflejos involuntarios." },
  { icon: HeartPulse, title: "Regulación Homeostática", desc: "Mantiene el equilibrio interno del organismo controlando la temperatura corporal, la presión arterial, la frecuencia cardíaca, la respiración y el metabolismo." },
  { icon: Moon, title: "Funciones Superiores", desc: "El cerebro permite funciones cognitivas complejas: lenguaje, razonamiento abstracto, creatividad, planificación, conciencia y regulación emocional." },
  { icon: ShieldCheck, title: "Función Protectora", desc: "Los reflejos protegen al organismo de posibles daños. La respuesta de lucha o huida prepara al cuerpo ante situaciones de peligro." },
];

const facts = [
  "El cerebro humano contiene aproximadamente 86 mil millones de neuronas.",
  "Las señales nerviosas pueden viajar a velocidades de hasta 120 m/s.",
  "El cerebro consume el 20% de la energía total del cuerpo.",
  "Cada neurona puede formar hasta 10.000 conexiones sinápticas.",
  "El cerebro genera suficiente electricidad para encender una bombilla de baja potencia.",
  "La médula espinal mide aproximadamente 45 cm de longitud.",
  "El sistema nervioso entérico contiene más de 100 millones de neuronas.",
  "Durante el desarrollo embrionario se generan 250.000 neuronas por minuto.",
];

const FunctionsSection = () => (
  <section id="funciones" className="py-24 px-6">
    <div className="container mx-auto max-w-6xl">
      <ScrollReveal>
        <h2 className="text-3xl md:text-5xl font-bold text-center text-primary glow-text mb-4">Funciones del Sistema Nervioso</h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          El sistema nervioso coordina todas las actividades del organismo mediante
          tres funciones principales: sensorial, integradora y motora.
        </p>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {functions.map((fn, i) => (
          <ScrollReveal key={fn.title} delay={i * 0.08}>
            <div className="glass-card rounded-2xl p-6 hover:glow-box transition-shadow h-full">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                <fn.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">{fn.title}</h3>
              <p className="text-sm text-muted-foreground">{fn.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className="glass-card rounded-2xl p-8 glow-box">
          <h3 className="text-2xl font-bold text-primary mb-6 text-center">🧠 Datos Fascinantes</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {facts.map((fact, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-foreground/80">{fact}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default FunctionsSection;
