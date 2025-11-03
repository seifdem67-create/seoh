import { useTranslation } from "react-i18next";
import { Heart } from "lucide-react";
import { SiX, SiLinkedin, SiGithub } from "react-icons/si";

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: t('footer.links.features'), href: "#features" },
      { label: t('footer.links.howItWorks'), href: "#how-it-works" },
      { label: t('footer.links.pricing'), href: "#" },
      { label: t('footer.links.faq'), href: "#" },
    ],
    company: [
      { label: t('footer.links.aboutUs'), href: "#about" },
      { label: t('footer.links.careers'), href: "#" },
      { label: t('footer.links.blog'), href: "#" },
      { label: t('footer.links.pressKit'), href: "#" },
    ],
    resources: [
      { label: t('footer.links.documentation'), href: "#" },
      { label: t('footer.links.support'), href: "#contact" },
      { label: t('footer.links.privacyPolicy'), href: "#" },
      { label: t('footer.links.termsOfService'), href: "#" },
    ],
  };

  const socialLinks = [
    { icon: SiX, href: "#", label: "X" },
    { icon: SiLinkedin, href: "#", label: "LinkedIn" },
    { icon: SiGithub, href: "#", label: "GitHub" },
  ];

  return (
    <footer className="bg-[#121212] text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">EA</span>
              </div>
              <span className="font-serif font-bold text-xl">{t('hero.title')}</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-sm">
              {t('footer.description')}
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover-elevate active-elevate-2 transition-all"
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links sections */}
          <div>
            <h3 className="font-semibold mb-4 text-white">{t('footer.product')}</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent transition-colors"
                    data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">{t('footer.company')}</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent transition-colors"
                    data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">{t('footer.resources')}</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent transition-colors"
                    data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} {t('footer.copyright')}
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              {t('footer.madeWith')} <Heart className="w-4 h-4 text-accent" /> {t('footer.forBetter')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
