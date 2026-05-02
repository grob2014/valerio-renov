import React from 'react'
import { createRoot } from 'react-dom/client'
import { motion } from 'framer-motion'
import { Phone, Mail, Globe, MessageCircle, CheckCircle, Home, Layers, Paintbrush, Wrench, Grid2X2, Wallpaper, Zap, ShieldCheck, Menu } from 'lucide-react'
import './styles.css'

const services = [
  { icon: Layers, title: 'Plaques de plâtre et isolation', text: 'Pose de plaques, doublage, cloisons et solutions d’isolation intérieure.' },
  { icon: Home, title: 'Ossature métallique', text: 'Structure métallique pour cloisons, plafonds et aménagements intérieurs.' },
  { icon: Wrench, title: 'Bandes à joint', text: 'Traitement des joints, finitions propres et préparation avant peinture.' },
  { icon: Paintbrush, title: 'Peintures', text: 'Peinture intérieure avec finition soignée, propre et professionnelle.' },
  { icon: Grid2X2, title: 'Faïence', text: 'Pose de faïence pour salle de bain, cuisine et espaces intérieurs.' },
  { icon: Wallpaper, title: 'Papier peint & toile de verre', text: 'Pose de revêtements muraux pour une finition esthétique et durable.' },
  { icon: Zap, title: 'Électricité & plomberie', text: 'Interventions sur réseau existant selon les besoins du chantier.' },
]

const points = [
  'Devis clair et personnalisé',
  'Travail propre et organisé',
  'Finitions soignées',
  'Respect du chantier et du client',
  'Savoir-faire adapté à votre habitat',
]

function App() {
  return (
    <main className="site">
      <header className="header">
        <div className="container nav">
          <a href="#accueil" className="brand" aria-label="Valerio Rénov’Habitat">
            <img src="/logo-white.png" alt="Valerio Rénov’Habitat" />
          </a>
          <nav className="navlinks">
            <a href="#services">Services</a>
            <a href="#savoirfaire">Savoir-faire</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn btn-primary" href="https://wa.me/33750502950" target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> WhatsApp
          </a>
          <Menu className="menu" />
        </div>
      </header>

      <section id="accueil" className="hero">
        <div className="glow glow-blue" />
        <div className="glow glow-gold" />
        <div className="container hero-grid">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="badge"><ShieldCheck size={18} /> Plaquiste - Jointeur | Rénovation intérieure</div>
            <h1>Rénovation intérieure avec finition propre et professionnelle</h1>
            <p className="lead">Valerio Rénov’Habitat accompagne particuliers et professionnels dans leurs travaux de plâtrerie, isolation, peinture, faïence et rénovation intérieure.</p>
            <div className="actions">
              <a className="btn btn-primary btn-large" href="tel:+33750502950"><Phone size={20} /> 07 50 50 29 50</a>
              <a className="btn btn-outline btn-large" href="#contact">Demander un devis</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="hero-card">
            <img src="/logo-dark.png" alt="Valerio Rénov’Habitat logo" />
          </motion.div>
        </div>
      </section>

      <section id="services" className="section section-alt">
        <div className="container">
          <div className="section-title">
            <span>NOS SERVICES</span>
            <h2>Des prestations complètes pour votre habitat</h2>
            <p>Chaque chantier est réalisé avec sérieux, précision et une attention particulière aux finitions.</p>
          </div>
          <div className="cards">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <article className="card" key={index}>
                  <div className="icon"><Icon size={30} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section id="savoirfaire" className="section">
        <div className="container two-col">
          <div className="why">
            <h3>Pourquoi choisir Valerio Rénov’Habitat ?</h3>
            {points.map((point, index) => (
              <p className="check" key={index}><CheckCircle size={20} /> {point}</p>
            ))}
          </div>
          <div>
            <div className="section-title left">
              <span>SAVOIR-FAIRE</span>
              <h2>Un travail propre, solide et bien fini</h2>
              <p>Notre priorité est simple : comprendre votre besoin, préparer correctement le chantier et livrer un résultat propre. Que ce soit pour une pièce, une rénovation intérieure ou des finitions murales, nous travaillons avec méthode et sérieux.</p>
            </div>
            <div className="stats">
              <div><strong>100%</strong><small>Engagement</small></div>
              <div><strong>Devis</strong><small>Clair et personnalisé</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container flyer-wrap">
          <div className="section-title left">
            <span>CARTE DE VISITE</span>
            <h2>Une identité professionnelle et claire</h2>
            <p>Vos services principaux sont présentés de manière directe pour inspirer confiance dès le premier contact.</p>
          </div>
          <img className="flyer" src="/flyer.png" alt="Carte Valerio Rénov’Habitat" />
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="container two-col">
          <div>
            <div className="section-title left">
              <span>CONTACT</span>
              <h2>Demandez votre devis</h2>
              <p>Expliquez-nous votre projet et nous vous répondrons avec une proposition adaptée à vos besoins.</p>
            </div>
            <div className="contact-list">
              <a href="tel:+33750502950"><Phone size={20} /> 07 50 50 29 50</a>
              <a href="mailto:contact@valeriorenovhabitat.fr"><Mail size={20} /> contact@valeriorenovhabitat.fr</a>
              <a href="https://www.valeriorenovhabitat.fr" target="_blank" rel="noreferrer"><Globe size={20} /> www.valeriorenovhabitat.fr</a>
            </div>
          </div>
          <form className="form" action="mailto:contact@valeriorenovhabitat.fr" method="post" encType="text/plain">
            <label>Nom<input name="nom" placeholder="Votre nom" /></label>
            <label>Téléphone ou email<input name="contact" placeholder="Votre contact" /></label>
            <label>Votre projet<textarea name="message" placeholder="Décrivez les travaux à réaliser" /></label>
            <button className="btn btn-primary btn-full" type="submit">Envoyer la demande</button>
          </form>
        </div>
      </section>

      <footer className="footer">© 2026 Valerio Rénov’Habitat — Plaquiste, jointeur et rénovation intérieure.</footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
