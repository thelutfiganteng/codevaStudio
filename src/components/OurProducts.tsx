
import { useEffect, useRef, useState } from 'react';
import { Globe, Smartphone, Video, CheckCircle, ArrowRight, Sparkles, Play, Layers } from 'lucide-react';
import AnimatedText from './AnimatedText';
import { cn } from '@/lib/utils';

interface Feature {
  text: string;
}

interface Product {
  id: string;
  icon: React.ReactNode;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  features: Feature[];
  gradient: string;
  accentColor: string;
  badgeBg: string;
  glowColor: string;
  tags: string[];
}

const products: Product[] = [
  {
    id: 'website',
    icon: <Globe className="w-8 h-8" />,
    badge: 'Web Development',
    title: 'Website Development',
    subtitle: 'Modern & Responsive',
    description:
      'We build professional websites that are not only visually beautiful. but also fast, secure, and easy to use. From landing pages to complex web applications and we are ready to bring your digital vision to life.',
    features: [
      { text: 'Attractive & modern UI/UX design' },
      { text: 'Responsive on all devices (Mobile & Desktop)' },
      { text: 'Performance optimization & SEO' },
      { text: 'Database & API integration' },
      { text: 'Admin panel & content management (CMS)' },
      { text: 'Data security & SSL' },
    ],
    gradient: 'from-blue-500/20 via-indigo-500/10 to-purple-500/20',
    accentColor: 'text-blue-400',
    badgeBg: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
    glowColor: 'shadow-blue-500/20',
    tags: ['React', 'Next.js', 'Laravel', 'WordPress'],
  },
  {
    id: 'mobile',
    icon: <Smartphone className="w-8 h-8" />,
    badge: 'Mobile Development',
    title: 'Mobile App Development',
    subtitle: 'iOS & Android',
    description:
      'We develop intuitive, high-performance mobile applications for iOS and Android platforms. Using the latest technology, your app will deliver an exceptional user experience.',
    features: [
      { text: 'Native & Cross-Platform Apps' },
      { text: 'User-friendly UI/UX' },
      { text: 'API & backend integration' },
      { text: 'Push notifications & real-time data' },
      { text: 'Publish to App Store & Google Play' },
      { text: 'Regular maintenance & updates' },
    ],
    gradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    accentColor: 'text-emerald-400',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
    glowColor: 'shadow-emerald-500/20',
    tags: ['Flutter', 'React Native', 'Android', 'iOS'],
  },
  {
    id: 'video',
    icon: <Video className="w-8 h-8" />,
    badge: 'Creative Studio',
    title: 'Videography & Animasi',
    subtitle: 'Cinematic & Motion Graphics',
    description:
      'From company profile videos to stunning motion graphic animations, our creative team is ready to deliver inspiring visual content and increase your business brand awareness.',
    features: [
      { text: 'Video company profile & product' },
      { text: 'Motion graphic & animasi 2D/3D' },
      { text: 'Explainer video & iklan digital' },
      { text: 'Color grading & post-production' },
      { text: 'Voice over & sound design' },
      { text: 'Social media & YouTube content' },
    ],
    gradient: 'from-orange-500/20 via-pink-500/10 to-rose-500/20',
    accentColor: 'text-orange-400',
    badgeBg: 'bg-orange-500/20 text-orange-300 border border-orange-500/30',
    glowColor: 'shadow-orange-500/20',
    tags: ['After Effects', 'Premiere Pro', 'Blender', 'DaVinci'],
  },
];

const OurProducts = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeProduct, setActiveProduct] = useState<string | null>(null);
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    const handleReveal = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
          element.classList.add('active');
        }
      });

      // Animate product cards with stagger
      if (sectionRef.current) {
        const sectionTop = sectionRef.current.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
          products.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, index * 200);
          });
        }
      }
    };

    window.addEventListener('scroll', handleReveal);
    handleReveal();
    return () => window.removeEventListener('scroll', handleReveal);
  }, []);

  return (
    <section
      id="our-products"
      className="py-20 md:py-32 relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background pointer-events-none" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/3 rounded-full blur-3xl pointer-events-none" />

      {/* Floating decorative icons */}
      <div className="absolute top-10 right-10 text-blue-400/10 animate-pulse hidden lg:block">
        <Layers size={120} strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-10 left-10 text-purple-400/10 animate-pulse hidden lg:block" style={{ animationDelay: '1.5s' }}>
        <Sparkles size={80} strokeWidth={0.5} />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 mb-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-5 py-2 rounded-full text-sm font-medium border border-white/10">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <AnimatedText text="Our Products & Services" />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <AnimatedText text="Welcome to" tag="span" className="block" />
            <AnimatedText
              text="Our Product"
              tag="span"
              className="block text-gradient"
              delay={200}
            />
          </h2>

          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            <AnimatedText
              text="We provide complete digital solutions ranging from website development, mobile applications, to stunning creative visual content."
              delay={300}
            />
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={cn(
                'group relative rounded-3xl overflow-hidden border border-white/10 cursor-pointer transition-all duration-500',
                'backdrop-blur-sm',
                visibleCards[index]
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12',
                activeProduct === product.id
                  ? `bg-gradient-to-br ${product.gradient} shadow-2xl ${product.glowColor} scale-[1.02]`
                  : 'bg-white/5 hover:bg-white/10 hover:scale-[1.01] hover:shadow-xl'
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setActiveProduct(product.id)}
              onMouseLeave={() => setActiveProduct(null)}
            >
              {/* Card glow effect on hover */}
              <div
                className={cn(
                  'absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none',
                  `bg-gradient-to-br ${product.gradient}`
                )}
              />

              {/* Top accent line */}
              <div
                className={cn(
                  'absolute top-0 left-0 right-0 h-0.5 transition-all duration-500',
                  activeProduct === product.id
                    ? 'opacity-100'
                    : 'opacity-0 group-hover:opacity-60',
                  product.id === 'website'
                    ? 'bg-gradient-to-r from-blue-400 to-purple-400'
                    : product.id === 'mobile'
                    ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                    : 'bg-gradient-to-r from-orange-400 to-rose-400'
                )}
              />

              <div className="relative z-10 p-8">
                {/* Icon & Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={cn(
                      'w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110',
                      product.id === 'website'
                        ? 'bg-blue-500/20 text-blue-400'
                        : product.id === 'mobile'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-orange-500/20 text-orange-400'
                    )}
                  >
                    {product.icon}
                  </div>
                  <span className={cn('text-xs font-semibold px-3 py-1.5 rounded-full', product.badgeBg)}>
                    {product.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-1">{product.title}</h3>
                <p className={cn('text-sm font-medium mb-4', product.accentColor)}>{product.subtitle}</p>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2.5 mb-8">
                  {product.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle
                        className={cn('w-4 h-4 mt-0.5 flex-shrink-0', product.accentColor)}
                      />
                      <span className="text-foreground/80">{feature.text}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white/10 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className={cn(
                    'group/btn inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300',
                    product.accentColor,
                    'hover:gap-3'
                  )}
                >
                  {product.id === 'video' ? (
                    <>
                      <Play className="w-4 h-4" />
                      View Portfolio
                    </>
                  ) : (
                    <>
                      Free Consultation
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </>
                  )}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 reveal">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-emerald-500/10 backdrop-blur-sm p-8 md:p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-emerald-500/5 pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Have a Dream Project?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Tell us your needs and we will help make them happen with the best digital solutions.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:from-blue-600 hover:to-purple-700 transition-all hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Sparkles className="w-4 h-4" />
                Let's Start
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProducts;
