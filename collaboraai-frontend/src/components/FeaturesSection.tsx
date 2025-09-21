import { Card, CardContent } from "@/components/ui/card";
import { Settings, MessageSquare, Zap, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Settings,
    title: "Planification Prédictive",
    description:
      "L'IA analyse vos patterns de travail et prédit automatiquement les délais optimaux, identifie les risques potentiels et propose des ajustements préventifs pour garantir le succès."
  },
  {
    icon: MessageSquare,
    title: "Assistant IA Conversationnel",
    description:
      "Posez des questions en langage naturel sur vos projets. L'IA génère des rapports instantanés, analyse les performances et suggère des optimisations personnalisées."
  },
  {
    icon: Zap,
    title: "Automatisation Intelligente",
    description:
      "Automatisez les tâches répétitives, la création de rapports et la gestion des notifications. L'IA apprend de vos habitudes pour optimiser continuellement vos processus."
  },
  {
    icon: BarChart3,
    title: "Analytics Avancés",
    description:
      "Tableaux de bord interactifs avec insights temps réel. Prédictions de performance, analyse de sentiment d'équipe et recommandations stratégiques personnalisées."
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Intelligence artificielle au service{" "}
            <span className="text-gradient">de vos ambitions</span>
          </h2>
          <p className="text-lg text-foreground-muted">
            Une suite complète d'outils intelligents pour révolutionner votre workflow.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="glass-card hover-lift border-card-border/50 group"
            >
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  {/* 3D Icon */}
                  <div className="flex-shrink-0">
                    <div
                      className="
                        w-16 h-16 rounded-lg
                        bg-gradient-to-br from-primary/20 to-accent/20
                        flex items-center justify-center
                        shadow-lg shadow-black/20
                        transform perspective-500 rotate-x-6 rotate-y-6
                        group-hover:rotate-x-0 group-hover:rotate-y-0
                        group-hover:scale-110
                        transition-transform duration-500
                      "
                    >
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-foreground-muted leading-relaxed">
                      {feature.description}
                    </p>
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

export default FeaturesSection;
