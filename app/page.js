import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Car, Shield, Clock, Star, Users, Briefcase } from "lucide-react";

export default function SudIdfExecutiveTransport() {
  return (
    <div className="min-h-screen bg-black text-white scroll-smooth selection:bg-amber-500 selection:text-black">

      {/* NAVBAR PREMIUM */}
      <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-2xl border-b border-amber-500/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col items-center">
          <LogoPremium />
          <div className="hidden md:flex gap-12 text-xs tracking-[0.35em] mt-6 uppercase text-neutral-400">
            <a href="#services" className="hover:text-amber-400 transition">Services</a>
            <a href="#fleet" className="hover:text-amber-400 transition">Flotte</a>
            <a href="#engagements" className="hover:text-amber-400 transition">Engagements</a>
            <a href="#reservation" className="hover:text-amber-400 transition">Réservation</a>
          </div>
        </div>
      </nav>

      {/* HERO CINEMATIC */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover opacity-25"
          src="https://cdn.coverr.co/videos/coverr-luxury-car-driving-5170/1080p.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="relative z-10 px-6 max-w-4xl"
        >
          <LogoPremium large />

          <h1 className="text-4xl md:text-6xl font-light tracking-[0.4em] mt-10 uppercase">
            Executive Transport
          </h1>

          <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto my-8"></div>

          <p className="text-lg md:text-2xl text-neutral-300 mb-12 font-light tracking-wide">
            L’excellence absolue pour vos déplacements professionnels
          </p>

          <Button className="rounded-2xl px-14 py-7 text-lg bg-amber-500 text-black hover:bg-amber-400 shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-500">
            Réserver maintenant
          </Button>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-5xl font-light text-center mb-24 tracking-[0.3em] uppercase">Services Premium</h2>
        <div className="grid md:grid-cols-3 gap-16">
          {[{
            icon: <Car size={42} className="text-amber-400" />,
            title: "Transferts Aéroports & Gares",
            desc: "Accueil personnalisé avec suivi en temps réel et assistance bagages."
          },{
            icon: <Clock size={42} className="text-amber-400" />,
            title: "Mise à Disposition",
            desc: "Chauffeur privé dédié pour dirigeants et missions corporate."
          },{
            icon: <Star size={42} className="text-amber-400" />,
            title: "Transport Business",
            desc: "Confort exécutif, discrétion totale et service sur-mesure."
          }].map((service, index) => (
            <motion.div key={index} whileHover={{ y: -8 }} transition={{ duration: 0.4 }}>
              <Card className="bg-neutral-900/80 backdrop-blur-xl border border-amber-500/10 rounded-3xl shadow-[0_0_40px_rgba(212,175,55,0.08)]">
                <CardContent className="p-14 text-center">
                  <div className="flex justify-center mb-8">{service.icon}</div>
                  <h3 className="text-2xl font-light mb-6 tracking-wide">{service.title}</h3>
                  <p className="text-neutral-400 leading-relaxed">{service.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FLOTTE */}
      <section id="fleet" className="py-32 bg-neutral-950 px-6">
        <h2 className="text-5xl font-light text-center mb-24 tracking-[0.3em] uppercase">Notre Flotte</h2>
        <div className="max-w-6xl mx-auto text-center">
          <motion.img
            src="https://images.unsplash.com/photo-1619767886558-efdc7f2b1c6b?q=80&w=1600&auto=format&fit=crop"
            alt="Mercedes Classe V"
            className="rounded-3xl shadow-2xl mx-auto mb-12"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          />
          <p className="text-neutral-400 max-w-3xl mx-auto text-lg">
            Véhicule haut de gamme, intérieur cuir, climatisation tri-zone, wifi à bord et prestations exclusives.
          </p>
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section id="engagements" className="py-32 px-6">
        <h2 className="text-5xl font-light text-center mb-24 tracking-[0.3em] uppercase">Nos Engagements</h2>
        <div className="grid md:grid-cols-3 gap-20 max-w-6xl mx-auto text-center">
          <Feature icon={<Shield size={50} />} title="Sécurité & Confidentialité" desc="Professionnalisme absolu et discrétion garantie." />
          <Feature icon={<Clock size={50} />} title="Ponctualité" desc="Planification précise et anticipation permanente." />
          <Feature icon={<Car size={50} />} title="Confort Exécutif" desc="Expérience premium à chaque trajet." />
        </div>
      </section>

      {/* RESERVATION */}
      <section id="reservation" className="py-32 px-6">
        <h2 className="text-5xl font-light text-center mb-24 tracking-[0.3em] uppercase">Réservation</h2>
        <div className="max-w-4xl mx-auto bg-neutral-900/80 backdrop-blur-xl border border-amber-500/10 p-14 rounded-3xl shadow-[0_0_60px_rgba(212,175,55,0.08)]">
          <form className="grid gap-10">
            <div className="grid md:grid-cols-2 gap-10">
              <Input placeholder="Nom & Prénom" />
              <Input type="email" placeholder="Email" />
            </div>
            <div className="grid md:grid-cols-2 gap-10">
              <Input type="tel" placeholder="Téléphone" />
              <Input type="date" />
            </div>
            <textarea rows={4} placeholder="Détails de la demande" className="p-5 rounded-xl bg-black border border-neutral-700 focus:border-amber-400 outline-none" />
            <Button type="submit" className="rounded-2xl text-lg py-6 bg-amber-500 text-black hover:bg-amber-400 shadow-[0_0_40px_rgba(212,175,55,0.5)]">
              Envoyer la demande
            </Button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-14 border-t border-amber-500/10 text-neutral-500 text-sm">
        <LogoPremium />
        <p className="mt-6 tracking-widest">© {new Date().getFullYear()} SUD IDF EXECUTIVE TRANSPORT</p>
        <p className="mt-2 text-xs text-neutral-600">Informations légales en cours d’immatriculation</p>
      </footer>

    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.4 }}>
      <div className="flex justify-center text-amber-400 mb-8">{icon}</div>
      <h3 className="text-2xl mb-6 uppercase tracking-wide">{title}</h3>
      <p className="text-neutral-400">{desc}</p>
    </motion.div>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className="p-5 rounded-xl bg-black border border-neutral-700 focus:border-amber-400 outline-none"
      required
    />
  );
}

function LogoPremium({ large }) {
  return (
    <div className={`flex flex-col items-center ${large ? "mb-6" : ""}`}>
      {/* Logo Image */}
      <div className={`${large ? "mb-6" : "mb-3"}`}>
        <img
          src="/logo.png"
          alt="SUD IDF Executive Transport Logo"
          className={`object-contain ${large ? "h-28 md:h-36" : "h-14"} drop-shadow-[0_0_25px_rgba(212,175,55,0.35)]`}
        />
      </div>

      {/* Typographic Support */}
      <div className={`text-amber-400 tracking-[0.6em] font-light ${large ? "text-3xl md:text-5xl" : "text-lg"}`}>
        SUD IDF
      </div>
      <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent my-3"></div>
      <div className="text-neutral-400 tracking-[0.4em] text-xs uppercase">
        Executive Transport
      </div>
    </div>
  );
}
