'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Zap, Shield } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  badge: 'Trusted by 10,000+ Companies',
  title: 'Innovative Technology Solutions That Transform Your Business',
  subtitle:
    'Streamline operations with cutting-edge, intuitive technology designed to deliver measurable results and scale with your growth.',
  ctaText: 'Get Started Today',
  ctaHref: '/get-started',
  secondaryCtaText: 'View Demo',
  secondaryCtaHref: '/demo',
  logoUrl:
    'https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/65f27ff4877288f09408b4aa239defb8.svg',
  logoAlt: 'Company Logo',
  features: ['Seamless Integration', 'Enterprise Security', '24/7 Support'],
  stats: [
    { value: '99.9%', label: 'Uptime' },
    { value: '50ms', label: 'Response Time' },
    { value: '500K+', label: 'API Calls/Day' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header with Logo */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-8">
              <Image
                src={config.logoUrl}
                alt={config.logoAlt}
                width={120}
                height={48}
                className="h-12 md:h-16 lg:h-20 w-auto object-contain"
                data-editable-src="logoUrl"
                priority
              />
            </div>

            <Badge
              variant="secondary"
              className={`mb-6 bg-accent text-accent-foreground transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Content */}
            <div
              className={`space-y-8 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span data-editable="title">{config.title}</span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-4">
                {config.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-muted text-muted-foreground px-4 py-2 rounded-full"
                  >
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span data-editable={`features[${idx}]`} className="text-sm font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={handlePrimaryClick}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 group"
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSecondaryClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="border-border hover:bg-accent hover:text-accent-foreground"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>
            </div>

            {/* Right Column - Visual Elements */}
            <div
              className={`relative transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              {/* Tech Grid Visualization */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-card text-card-foreground p-6 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <Zap className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">Lightning Fast</h3>
                  <p className="text-sm text-muted-foreground">
                    Optimized performance for instant results
                  </p>
                </div>

                <div className="bg-card text-card-foreground p-6 rounded-lg border border-border hover:border-primary/50 transition-colors mt-8">
                  <Shield className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold mb-2">Enterprise Security</h3>
                  <p className="text-sm text-muted-foreground">
                    Bank-level encryption and compliance
                  </p>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground p-6 rounded-lg shadow-lg min-w-max">
                <div className="flex gap-8">
                  {config.stats.map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-2xl font-bold" data-editable={`stats[${idx}].value`}>
                        {stat.value}
                      </div>
                      <div className="text-sm opacity-90" data-editable={`stats[${idx}].label`}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
