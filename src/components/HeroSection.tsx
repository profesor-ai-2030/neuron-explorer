import heroImg from "@/assets/hero-neurons.jpg";
import { Zap } from "lucide-react";
import { motion } from "framer-motion";

const HeroSection = () => (
  <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img
      src={heroImg}
      alt="Red neuronal bioluminiscente"
      className="absolute inset-0 w-full h-full object-cover opacity-40"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />

    <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary animate-pulse-glow"
      >
        <Zap className="w-4 h-4" />
        Guía Educativa Interactiva
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="text-5xl md:text-7xl font-bold glow-text text-primary leading-tight"
      >
        Neuronios
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-xl md:text-2xl font-light text-foreground/80"
      >
        Sistema Nervioso
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"
      >
        Descubre el fascinante mundo de las neuronas, la sinapsis y el sistema nervioso humano.
        Una guía completa para entender cómo funciona nuestro cerebro.
      </motion.p>
      <motion.a
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        href="#neurona"
        className="inline-block mt-4 rounded-full bg-primary px-8 py-3 text-primary-foreground font-semibold hover:shadow-[0_0_30px_hsl(var(--glow-primary)/0.4)] transition-shadow"
      >
        Explorar
      </motion.a>
    </div>
  </section>
);

export default HeroSection;
