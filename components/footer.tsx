"use client"

export default function Footer() {
  return (
    <footer className="relative w-full bg-gradient-to-b from-primary/0 to-primary text-white py-16 mt-12">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Footer content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About BLUE Column */}
          <div className="stagger-item">
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wide">About BLUE</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  About Our Mission
                </a>
              </li>
              <li>
                <a
                  href="#impact"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Our Impact
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Our Team
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Volunteer Info Column */}
          <div className="stagger-item">
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wide">Volunteering</h3>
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
                  Volunteer Opportunities
                </a>
              </li>
              <li>
                <a
                  href="#training"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Training Programs
                </a>
              </li>
              <li>
                <a
                  href="#community"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Join Our Community
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Privacy Column */}
          <div className="stagger-item">
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wide">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#terms"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Terms of Use
                </a>
              </li>
              <li>
                <a
                  href="#privacy"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#data-security"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Data Security
                </a>
              </li>
              <li>
                <a
                  href="#accessibility"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Accessibility
                </a>
              </li>
            </ul>
          </div>

          {/* Get Involved Column */}
          <div className="stagger-item">
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wide">Get Involved</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#donate"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Donate
                </a>
              </li>
              <li>
                <a
                  href="#partner"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Partner With Us
                </a>
              </li>
              <li>
                <a
                  href="#news"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Latest News
                </a>
              </li>
              <li>
                <a
                  href="#social"
                  className="text-secondary-foreground hover:text-accent transition-colors underline decoration-1 underline-offset-2"
                >
                  Follow Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom footer section */}
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-secondary-foreground text-sm">
            © 2025 BLUE. Fighting plastic pollution in Ivory Coast. All rights reserved.
          </p>

          {/* Language selector (placeholder) */}
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary-foreground/20 hover:border-accent hover:text-accent transition-colors text-secondary-foreground">
            <span>🌍</span>
            <span>English</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
