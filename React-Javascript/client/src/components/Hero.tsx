import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Brain, Shield, Bell } from "lucide-react";
import smartwatch from "@assets/smartwatch.png";

export default function Hero() {
  const { t } = useTranslation();
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#121212] via-[#1a2332] to-[#0d1117]">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(41,121,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(41,121,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
      
      {/* Glowing orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '3s' }} />
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm">
              <Brain className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">{t('hero.badge')}</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="gradient-text">{t('hero.title')}</span>
              <br />
              <span className="text-white">{t('hero.subtitle')}</span>
            </h1>
            
            <p className="text-lg text-gray-300 leading-relaxed max-w-xl">
              {t('hero.description')}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="rounded-full px-8 glow-primary"
                onClick={() => scrollToSection('ai-chat')}
                data-testid="button-learn-more"
              >
                Start AI Analysis
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 border-accent text-accent hover:bg-accent/10 backdrop-blur-sm"
                onClick={() => scrollToSection('about')}
                data-testid="button-contact"
              >
                Learn More
              </Button>
            </div>
          </div>
          
          {/* Right visual */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-xl mx-auto flex items-center justify-center">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-primary rounded-full blur-3xl opacity-20 animate-glow" />
              
              {/* Smartwatch image */}
              <div className="relative z-10">
                <img
                  src={smartwatch}
                  alt="Smart Watch"
                  className="w-96 h-96 object-contain drop-shadow-2xl animate-float"
                />
              </div>
              
              {/* Orbiting feature icons */}
              <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-card p-4 rounded-xl border border-primary/50 shadow-lg backdrop-blur-sm">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                </div>
              </div>
              
              <div className="absolute inset-0 animate-[spin_15s_linear_infinite_reverse]">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                  <div className="bg-card p-4 rounded-xl border border-accent/50 shadow-lg backdrop-blur-sm">
                    <Bell className="w-8 h-8 text-accent" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
}
