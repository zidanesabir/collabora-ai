import { Button } from "@/components/ui/button";
// --- CORRECTION 1 ---
// Importer le fichier du logo, comme dans le Header.
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-background-secondary/50 border-t border-card-border/30">
      {/* CTA Section (inchangée) */}
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-card rounded-3xl p-8 lg:p-12 bg-gradient-to-br from-primary/10 to-accent/10">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
                Révolutionnez votre workflow
              </h2>
              <p className="text-lg text-foreground-muted mb-8 max-w-2xl mx-auto">
                Rejoignez plus de 10,000 équipes qui ont déjà transformé leur productivité
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button variant="cta" size="lg" className="text-base px-8">
                  Démarrer gratuitement
                </Button>
                <span className="text-sm text-foreground-muted">
                  Essai gratuit • Pas de carte requise
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="py-12 border-t border-card-border/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-8">
            {/* Logo & Description */}
            <div className="md:col-span-2">
              {/* --- CORRECTION 2 --- */}
              {/* Le logo textuel est remplacé par la balise <img>. */}
              <img 
                src={logo} 
                alt="CollaborAI Logo" 
                className="h-10 w-auto mb-4" 
              />
              <p className="text-foreground-muted text-sm leading-relaxed mb-6">
                La plateforme de gestion de projet
                propulsée par l'intelligence artificielle.
              </p>
              <div className="text-xs text-foreground-muted">
                © 2025 ProjetIA Inc. Tous droits réservés. Fait par zidane sabir .
              </div>
            </div>

            {/* Product Links (inchangé) */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Produit</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Fonctionnalités</a></li>
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Intégrations</a></li>
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">API & SDK</a></li>
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Sécurité</a></li>
              </ul>
            </div>

            {/* Resources Links (inchangé) */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Ressources</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Documentation</a></li>
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Blog & Insights</a></li>
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Centre d'aide</a></li>
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Webinaires</a></li>
              </ul>
            </div>

            {/* Company Links (inchangé) */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Entreprise</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">À propos</a></li>
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Carrières</a></li>
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Partenaires</a></li>
                <li><a href="#" className="text-foreground-muted hover:text-foreground transition-smooth">Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar (inchangée) */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 mt-8 border-t border-card-border/30">
            <div className="flex items-center space-x-6 text-sm text-foreground-muted mb-4 md:mb-0">
              <a href="#" className="hover:text-foreground transition-smooth">Confidentialité</a>
              <a href="#" className="hover:text-foreground transition-smooth">CGU</a>
              <a href="#" className="hover:text-foreground transition-smooth">Cookies</a>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-foreground-muted">Suivez-nous:</span>
              <div className="flex space-x-3">
                <a href="#" className="text-foreground-muted hover:text-primary transition-smooth">Twitter</a>
                <a href="#" className="text-foreground-muted hover:text-primary transition-smooth">LinkedIn</a>
                <a href="#" className="text-foreground-muted hover:text-primary transition-smooth">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;