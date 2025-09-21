import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Gratuit",
    price: "0€",
    period: "/mois",
    description: "Parfait pour commencer",
    features: [
      "Jusqu'à 3 projets",
      "5 utilisateurs",
      "Vues Kanban & Liste",
      "Intégrations de base",
      "Support communautaire"
    ],
    cta: "Commencer gratuitement",
    popular: false
  },
  {
    name: "Premium",
    price: "15€",
    period: "/mois par utilisateur",
    description: "Pour les équipes en croissance",
    features: [
      "Projets illimités",
      "IA prédictive avancée",
      "Assistant IA conversationnel",
      "Analytics temps réel",
      "Intégrations premium",
      "Automatisation intelligente",
      "Support prioritaire 24/7"
    ],
    cta: "Essayer 14 jours gratuit",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Sur mesure",
    period: "",
    description: "Pour les grandes organisations",
    features: [
      "Tout du Premium",
      "IA personnalisée",
      "SSO & sécurité avancée",
      "API complète",
      "Formation dédiée",
      "Success manager"
    ],
    cta: "Nous contacter",
    popular: false
  }
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-10 lg:py-22">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Tarification <span className="text-gradient">transparente</span>
          </h2>
          <p className="text-lg text-foreground-muted">
            Commencez gratuitement, évoluez à votre rythme.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative glass-card hover-lift border-card-border/50 ${
                plan.popular ? 'ring-2 ring-primary/50 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold">
                    PLUS POPULAIRE
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {plan.name}
                </h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-foreground-muted">
                    {plan.period}
                  </span>
                </div>
                <p className="text-sm text-foreground-muted">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground-muted text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  variant={plan.popular ? "cta" : "outline"} 
                  className="w-full"
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-sm text-foreground-muted">
            Tous les plans incluent une garantie de remboursement de 30 jours.
            <br />
            Questions ? <button className="text-primary hover:underline">Contactez notre équipe</button>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;