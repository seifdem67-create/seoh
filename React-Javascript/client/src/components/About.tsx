import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Brain, Heart, Users } from "lucide-react";

export default function About() {
  const { t } = useTranslation();
  
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            {t('about.title')} <span className="gradient-text">{t('about.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t('about.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-8 text-center hover-elevate active-elevate-2 transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4 font-serif">{t('about.aiPowered.title')}</h3>
            <p className="text-muted-foreground">
              {t('about.aiPowered.description')}
            </p>
          </Card>

          <Card className="p-8 text-center hover-elevate active-elevate-2 transition-all">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-4 font-serif">{t('about.compassionate.title')}</h3>
            <p className="text-muted-foreground">
              {t('about.compassionate.description')}
            </p>
          </Card>

          <Card className="p-8 text-center hover-elevate active-elevate-2 transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4 font-serif">{t('about.connected.title')}</h3>
            <p className="text-muted-foreground">
              {t('about.connected.description')}
            </p>
          </Card>
        </div>

        <Card className="p-8 lg:p-12 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-6 font-serif">{t('about.mission.title')}</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t('about.mission.p1')}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {t('about.mission.p2')}
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
