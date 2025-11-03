import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Shield, Clock, Bell, Lock, Activity, Smartphone } from "lucide-react";

export default function Features() {
  const { t } = useTranslation();
  
  const features = [
    {
      icon: Activity,
      title: t('features.realTime.title'),
      description: t('features.realTime.description'),
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Shield,
      title: t('features.privacy.title'),
      description: t('features.privacy.description'),
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: Bell,
      title: t('features.emergency.title'),
      description: t('features.emergency.description'),
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Lock,
      title: t('features.hipaa.title'),
      description: t('features.hipaa.description'),
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: Clock,
      title: t('features.historical.title'),
      description: t('features.historical.description'),
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Smartphone,
      title: t('features.mobile.title'),
      description: t('features.mobile.description'),
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            {t('features.title')} <span className="gradient-text">{t('features.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t('features.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-8 hover-elevate active-elevate-2 transition-all group"
            >
              <div className={`w-16 h-16 ${feature.bgColor} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-4 font-serif">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Additional highlight section */}
        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          <Card className="p-8 lg:p-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30">
            <h3 className="text-2xl font-bold mb-6 font-serif flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              {t('features.privacyFirst.title')}
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t('features.description')}
            </p>
            <ul className="space-y-3 text-muted-foreground">
              {(t('features.privacyFirst.items', { returnObjects: true }) as string[]).map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-8 lg:p-12 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/30">
            <h3 className="text-2xl font-bold mb-6 font-serif flex items-center gap-3">
              <Bell className="w-8 h-8 text-accent" />
              {t('features.smartAlerts.title')}
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t('features.description')}
            </p>
            <ul className="space-y-3 text-muted-foreground">
              {(t('features.smartAlerts.items', { returnObjects: true }) as string[]).map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
