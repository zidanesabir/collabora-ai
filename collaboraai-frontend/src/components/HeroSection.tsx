import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import heroCharacter from "@/assets/hero-character.png";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 lg:py-22">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card mb-8">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-sm text-foreground-muted">
                En révolution sur la gestion de projet
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Transformez vos projets{" "}
              <span className="text-gradient">avec l'IA générative</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-foreground-muted mb-8 leading-relaxed">
              CollaborAI révolutionne votre workflow avec une IA prédictive qui anticipe les blocages, 
              optimise les ressources et accélère vos livraisons de 40% en moyenne.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="lg" className="text-base px-8">
                Démarrer gratuitement
              </Button>
              <Button variant="demo" size="lg" className="text-base px-6">
                <Play className="w-4 h-4 mr-2" />
                Voir la démo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-card-border/30">
              <div>
                <div className="text-2xl font-bold text-foreground">40%</div>
                <div className="text-sm text-foreground-muted">Gain de productivité</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">10k+</div>
                <div className="text-sm text-foreground-muted">Équipes actives</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">99.9%</div>
                <div className="text-sm text-foreground-muted">Disponibilité</div>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative lg:ml-8">
            <div className="relative">
              {/* Floating Elements */}
              <div className="absolute -top-8 -right-8 w-24 h-24 glass-card rounded-2xl p-4 hover-lift">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-primary rounded-full"></div>
                </div>
              </div>
              
              <div className="absolute -bottom-8 -left-8 w-32 h-32 glass-card rounded-2xl p-6 hover-lift">
                <div className="w-full h-full bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-1">
                    <div className="w-3 h-3 bg-accent rounded"></div>
                    <div className="w-3 h-3 bg-primary rounded"></div>
                    <div className="w-3 h-3 bg-primary rounded"></div>
                    <div className="w-3 h-3 bg-accent rounded"></div>
                  </div>
                </div>
              </div>

              {/* Main Illustration */}
              <div className="relative glass-card rounded-3xl p-8 hover-lift">
                <img 
                  src={heroCharacter} 
                  alt="Professionnel présentant des analyses de données IA"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;