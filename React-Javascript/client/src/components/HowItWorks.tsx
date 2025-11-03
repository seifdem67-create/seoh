import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Waves, Cpu, TrendingUp, Bell } from "lucide-react";

export default function HowItWorks() {
  const { t } = useTranslation();
  
  const steps = [
    {
      number: "01",
      icon: Waves,
      title: t('howItWorks.steps.sensor.title'),
      description: t('howItWorks.steps.sensor.description'),
    },
    {
      number: "02",
      icon: Cpu,
      title: t('howItWorks.steps.processing.title'),
      description: t('howItWorks.steps.processing.description'),
    },
    {
      number: "03",
      icon: TrendingUp,
      title: t('howItWorks.steps.analysis.title'),
      description: t('howItWorks.steps.analysis.description'),
    },
    {
      number: "04",
      icon: Bell,
      title: t('howItWorks.steps.alerts.title'),
      description: t('howItWorks.steps.alerts.description'),
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            {t('howItWorks.title')} <span className="gradient-text">{t('howItWorks.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t('howItWorks.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="p-8 h-full hover-elevate active-elevate-2 transition-all">
                {/* Step number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 mt-4">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold mb-4 font-serif">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </Card>
              
              {/* Connector line (except for last item on desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-4" />
              )}
            </div>
          ))}
        </div>

        {/* Process visualization */}
        <Card className="mt-16 p-8 lg:p-12 bg-gradient-to-br from-card to-muted/20">
          <h3 className="text-2xl font-bold mb-8 text-center font-serif">{t('howItWorks.learning.title')}</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground mb-4">{t('howItWorks.learning.monitoring')}</div>
              <p className="text-sm text-muted-foreground">
                {t('howItWorks.learning.monitoringDesc')}
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-2">&lt; 2s</div>
              <div className="text-sm text-muted-foreground mb-4">{t('howItWorks.learning.responseTime')}</div>
              <p className="text-sm text-muted-foreground">
                {t('howItWorks.learning.responseDesc')}
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">99.5%</div>
              <div className="text-sm text-muted-foreground mb-4">{t('howItWorks.learning.accuracy')}</div>
              <p className="text-sm text-muted-foreground">
                {t('howItWorks.learning.accuracyDesc')}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
