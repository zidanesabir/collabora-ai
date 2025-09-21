import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const integrations = [
  { name: "Slack", color: "from-green-500/20 to-green-600/20" },
  { name: "Figma", color: "from-purple-500/20 to-pink-500/20" },
  { name: "GitHub", color: "from-gray-500/20 to-gray-600/20" },
  { name: "Notion", color: "from-blue-500/20 to-blue-600/20" },
  { name: "Jira", color: "from-blue-600/20 to-indigo-600/20" }
];

const testimonials = [
  {
    quote: "CollaborAI a transformé notre façon de travailler. L'IA prédictive nous fait économiser 15h par semaine et nos projets sont livrés 40% plus vite.",
    author: "Sarah M.",
    role: "CEO @ Innovatech",
    avatar: "SM",
    color: "from-pink-500 to-purple-600"
  },
  {
    quote: "L'assistant IA comprend parfaitement nos besoins. Il identifie des rapports détaillés instantanément et anticipe les problèmes avant qu'ils arrivent.",
    author: "Marc L.",
    role: "Chef de projet @ Créaitech",
    avatar: "ML",
    color: "from-blue-500 to-cyan-600"
  },
  {
    quote: "Les insights temps réel et les prédictions de performance ont révolutionné notre prise de décision. ROI incroyable!",
    author: "David R.",
    role: "CTO @ TechForward",
    avatar: "DR",
    color: "from-green-500 to-emerald-600"
  }
];

const EcosystemSection = () => {
  return (
    <section id="integrations" className="py-10 lg:py-22 bg-background-secondary/30">
      <div className="container mx-auto px-4">
        {/* Ecosystem Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-foreground">
            Écosystème connecté
          </h2>
          <p className="text-lg text-foreground-muted mb-12">
            Intégrez tous vos outils favoris en un clic.
          </p>

          {/* Integration Logos */}
          <div className="flex justify-center items-center gap-6 flex-wrap mb-16">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className={`w-20 h-20 rounded-full bg-gradient-to-br ${integration.color} glass-card flex items-center justify-center hover-lift group cursor-pointer`}
              >
                <span className="text-sm font-semibold text-foreground group-hover:scale-110 transition-smooth">
                  {integration.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center mb-12">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Ils révolutionnent déjà{" "}
            <span className="text-gradient">leur productivité</span>
          </h3>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="glass-card hover-lift border-card-border/50">
              <CardContent className="p-6">
                <blockquote className="text-foreground-muted mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className={`bg-gradient-to-br ${testimonial.color} text-white font-semibold`}>
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground text-sm">
                      {testimonial.author}
                    </div>
                    <div className="text-xs text-foreground-muted">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;