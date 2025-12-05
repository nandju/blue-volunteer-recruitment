"use client"

export default function Footer() {
  return (
    <footer className="relative w-full bg-gradient-to-b from-primary/0 to-primary text-white py-16 mt-12">
      {/* Superposition de dégradé d’arrière-plan */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Grille du contenu du footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* À propos de BLUE */}
          <div className="stagger-item">
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wide">
              À propos de BLUE
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  À propos de notre mission
                </a>
              </li>
              <li>
                <a
                  href="#impact"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Notre impact
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Notre équipe
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Nous contacter
                </a>
              </li>
            </ul>
          </div>

          {/* Informations bénévolat */}
          <div className="stagger-item">
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wide">
              Bénévolat
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#faq"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#opportunities"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Opportunités de bénévolat
                </a>
              </li>
              <li>
                <a
                  href="#training"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Programmes de formation
                </a>
              </li>
              <li>
                <a
                  href="#community"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Rejoindre notre communauté
                </a>
              </li>
            </ul>
          </div>

          {/* Légal & Confidentialité */}
          <div className="stagger-item">
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wide">
              Légal
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#terms"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Conditions d’utilisation
                </a>
              </li>
              <li>
                <a
                  href="#privacy"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Politique de confidentialité
                </a>
              </li>
              <li>
                <a
                  href="#data-security"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Sécurité des données
                </a>
              </li>
              <li>
                <a
                  href="#accessibility"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Accessibilité
                </a>
              </li>
            </ul>
          </div>

          {/* S’impliquer */}
          <div className="stagger-item">
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wide">
              S’impliquer
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#donate"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Faire un don
                </a>
              </li>
              <li>
                <a
                  href="#partner"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Devenir partenaire
                </a>
              </li>
              <li>
                <a
                  href="#news"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Actualités
                </a>
              </li>
              <li>
                <a
                  href="#social"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Nous suivre
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Section bas de page */}
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-secondary-foreground text-sm">
            © 2025 BLUE. Lutte contre la pollution plastique en Côte d'Ivoire. Tous droits réservés.
          </p>

          {/* Sélecteur de langue (placeholder) */}
          {/* <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary-foreground/20 hover:border-accent hover:text-accent transition-colors text-secondary-foreground">
            <span>🌍</span>
            <span>Français</span>
          </button> */}
        </div>
      </div>
    </footer>
  )
}
