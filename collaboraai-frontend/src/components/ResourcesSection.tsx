import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import resource1 from "@/assets/resource-1.jpg";
import resource2 from "@/assets/resource-2.jpg";
import resource3 from "@/assets/resource-3.jpg";

const resources = [
  {
    category: "IA & MANAGEMENT",
    categoryColor: "bg-purple-500/20 text-purple-300",
    title: "Comment l'IA générative révolutionne le management d'équipe",
    description: "Découvrez les dernières stratégies pour optimiser la collaboration et la productivité avec l'intelligence artificielle.",
    image: resource1,
    readTime: "8 min de lecture"
  },
  {
    category: "CROISSANCE",
    categoryColor: "bg-green-500/20 text-green-300",
    title: "Start-up → Scale-up: croissance de 300% avec l'IA",
    description: "Étude de cas complète : comment une start-up a multiplié par 3 sa croissance grâce à l'automatisation intelligente.",
    image: resource2,
    readTime: "12 min de lecture"
  },
  {
    category: "INNOVATION",
    categoryColor: "bg-cyan-500/20 text-cyan-300",
    title: "Mise à jour majeure: IA multimodale & API v2.0",
    description: "Nouvelles fonctionnalités d'analyse prédictive et d'automatisation avancée pour révolutionner vos workflows.",
    image: resource3,
    readTime: "6 min de lecture"
  }
];

const ResourcesSection = () => {
  return (
    <section className="py-10 lg:py-22">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Ressources & <span className="text-gradient">insights</span>
          </h2>
          <p className="text-lg text-foreground-muted">
            Découvrez les dernières tendances en gestion de projet et IA.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <Card key={index} className="glass-card hover-lift border-card-border/50 group overflow-hidden cursor-pointer">
              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={resource.image} 
                  alt={resource.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className={`${resource.categoryColor} border-0 text-xs font-semibold`}>
                    {resource.category}
                  </Badge>
                </div>

                {/* Read Time */}
                <div className="absolute bottom-4 right-4">
                  <span className="text-xs text-white/80 bg-black/40 backdrop-blur-sm px-2 py-1 rounded">
                    {resource.readTime}
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-smooth">
                  {resource.title}
                </h3>
                <p className="text-foreground-muted text-sm leading-relaxed line-clamp-3">
                  {resource.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="text-primary hover:text-primary-hover font-semibold transition-smooth group">
            Voir toutes les ressources 
            <span className="inline-block group-hover:translate-x-1 transition-smooth ml-2">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;