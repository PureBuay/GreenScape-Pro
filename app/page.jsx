import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/Button';
import ServiceCard from '@/components/ServiceCard';
import ProjectCard from '@/components/ProjectCard';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import AnimatedFade from '@/components/AnimatedFade';
import AnimatedStagger from '@/components/AnimatedStagger';
import { 
  Shield, 
  Leaf, 
  Star, 
  MapPin, 
  ArrowDown,
  Sparkles,
  TrendingUp,
  Users,
  Award
} from 'lucide-react';

// Import data
import servicesData from '@/data/services.json';
import projectsData from '@/data/projects.json';
import testimonialsData from '@/data/testimonials.json';

export const metadata = {
  title: 'Home | GreenScapes Pro - Transform Your Outdoor Space',
  description: 'Expert landscaping services with 15+ years of experience. Transform your outdoor environment into a stunning, sustainable sanctuary.',
};

export default function HomePage() {
  const previewServices = servicesData.slice(0, 3);
  const featuredProjects = projectsData.filter(p => p.featured).slice(0, 3);

  const trustPoints = [
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Fully licensed contractors with comprehensive insurance coverage',
      color: 'text-blue-400',
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly',
      description: 'Sustainable practices and native plant selections',
      color: 'text-green-400',
    },
    {
      icon: Star,
      title: '15+ Years Experience',
      description: 'Proven track record of excellence since 2008',
      color: 'text-yellow-400',
    },
    {
      icon: MapPin,
      title: 'Local Experts',
      description: 'Deep knowledge of regional climate and soil conditions',
      color: 'text-red-400',
    },
  ];

  const stats = [
    { 
      icon: Users,
      number: '500+', 
      label: 'Projects Completed',
      color: 'text-blue-500'
    },
    { 
      icon: Award,
      number: '15+', 
      label: 'Years Experience',
      color: 'text-purple-500'
    },
    { 
      icon: Star,
      number: '98%', 
      label: 'Client Satisfaction',
      color: 'text-yellow-500'
    },
    { 
      icon: Sparkles,
      number: '24/7', 
      label: 'Support Available',
      color: 'text-green-500'
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section - Fully Responsive with No Fixed Heights */}
      <section className="relative min-h-[600px] sm:min-h-[700px] lg:min-h-[800px] flex items-center justify-center py-20 sm:py-24 lg:py-32">
        {/* Animated Background with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <Image
              src="/images/hero.jpg"
              alt="Beautiful landscaped garden with lush greenery and stone pathways"
              fill
              priority
              className="object-cover scale-105 animate-ken-burns"
              sizes="100vw"
              quality={90}
            />
            {/* Multi-layer gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 animate-pulse-slow opacity-30" />
          </div>
        </div>

        {/* Floating particles effect (optional decorative elements) */}
        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-4 sm:left-10 w-2 h-2 bg-white/20 rounded-full animate-float" />
          <div className="absolute top-40 right-10 sm:right-20 w-3 h-3 bg-white/10 rounded-full animate-float-delayed" />
          <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-white/15 rounded-full animate-float-slow" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <AnimatedFade 
            className="text-center text-white"
            delay={0.2}
          >
            {/* Overline text */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs sm:text-sm font-medium animate-fade-in-down">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="whitespace-nowrap">Award-Winning Landscape Design</span>
            </div>

            {/* Main heading with gradient text - Fluid Typography */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold mb-4 sm:mb-6 text-balance leading-tight px-4">
              Landscapes that{' '}
              <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent animate-gradient">
                welcome
              </span>
              ,<br />
              spaces that{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent animate-gradient">
                last
              </span>
            </h1>

            {/* Subtitle - Responsive Text */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 max-w-3xl mx-auto text-balance text-gray-200 font-light leading-relaxed px-4">
              Transform your outdoor environment into a stunning sanctuary with our expert design and maintenance services.
            </p>

            {/* CTA Buttons - Responsive Layout */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
              <Button 
                href="/contact" 
                variant="primary" 
                size="lg"
                className="w-full sm:w-auto group hover:scale-105 transition-transform duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  Get a Free Quote
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
              <Button 
                href="/projects" 
                variant="secondary" 
                size="lg"
                className="w-full sm:w-auto group hover:scale-105 transition-transform duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  View Our Work
                  <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-1 transition-transform" />
                </span>
              </Button>
            </div>

            {/* Stats Row - Fully Responsive Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 mt-10 sm:mt-12 lg:mt-16 max-w-4xl mx-auto px-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="group p-3 sm:p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                  >
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 ${stat.color} group-hover:scale-110 transition-transform`} />
                    <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1">{stat.number}</div>
                    <div className="text-xs sm:text-sm text-gray-300 leading-tight">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </AnimatedFade>
        </div>

        {/* Scroll Indicator - Hidden on small screens */}
        <div className="hidden sm:flex absolute bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer">
            <span className="text-xs sm:text-sm font-medium">Scroll to explore</span>
            <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-current rounded-full flex items-start justify-center p-1.5 sm:p-2">
              <div className="w-1 h-2 sm:w-1.5 sm:h-3 bg-current rounded-full animate-scroll-indicator" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section - Responsive Padding */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-background-light to-white dark:from-background-dark dark:to-gray-900">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <AnimatedFade className="text-center mb-10 sm:mb-12 lg:mb-16">
            {/* Section badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-3 sm:mb-4 bg-primary/10 border border-primary/20 rounded-full text-xs sm:text-sm font-medium text-primary">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>Our Services</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent px-4">
              Comprehensive Landscaping Solutions
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-text-light dark:text-muted max-w-3xl mx-auto leading-relaxed px-4">
              From concept to completion, we bring your outdoor vision to life
            </p>
          </AnimatedFade>

          <AnimatedStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {previewServices.map((service, index) => (
              <div
                key={service.id}
                className="group hover:scale-105 transition-transform duration-300"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <ServiceCard service={service} />
              </div>
            ))}
          </AnimatedStagger>

          <div className="text-center px-4">
            <Button 
              href="/services" 
              variant="primary"
              size="lg"
              className="w-full sm:w-auto group"
            >
              <span className="flex items-center justify-center gap-2">
                View All Services
                <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-1 transition-transform rotate-[-90deg]" />
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects Section - Responsive */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white dark:bg-gray-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-primary rounded-full filter blur-3xl animate-blob" />
          <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-accent rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          <AnimatedFade className="text-center mb-10 sm:mb-12 lg:mb-16">
            {/* Section badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-3 sm:mb-4 bg-accent/10 border border-accent/20 rounded-full text-xs sm:text-sm font-medium text-accent">
              <Award className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>Featured Projects</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent px-4">
              Transformative Landscape Designs
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-text-light dark:text-muted max-w-3xl mx-auto leading-relaxed px-4">
              Explore our portfolio of stunning outdoor transformations
            </p>
          </AnimatedFade>

          <AnimatedStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {featuredProjects.map((project, index) => (
              <div
                key={project.id}
                className="group hover:scale-105 transition-transform duration-300"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </AnimatedStagger>

          <div className="text-center px-4">
            <Button 
              href="/projects" 
              variant="primary"
              size="lg"
              className="w-full sm:w-auto group"
            >
              <span className="flex items-center justify-center gap-2">
                View All Projects
                <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-1 transition-transform rotate-[-90deg]" />
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Responsive Grid */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-primary via-primary-dark to-primary text-white relative overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          <AnimatedFade className="text-center mb-10 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 px-4">
              Why Choose GreenScapes Pro
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl opacity-90 max-w-3xl mx-auto leading-relaxed px-4">
              Your trusted partner for exceptional outdoor spaces
            </p>
          </AnimatedFade>

          <AnimatedStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {trustPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <div
                  key={index}
                  className="group text-center p-6 sm:p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-full bg-white/10 border border-white/20 group-hover:scale-110 transition-transform ${point.color}`}>
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2} />
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-display font-semibold mb-2 sm:mb-3">
                    {point.title}
                  </h3>
                  <p className="text-sm sm:text-base opacity-90 leading-relaxed">{point.description}</p>
                </div>
              );
            })}
          </AnimatedStagger>
        </div>
      </section>

      {/* Testimonials Section - Responsive */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-background-light to-white dark:from-background-dark dark:to-gray-900">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <AnimatedFade className="text-center mb-10 sm:mb-12 lg:mb-16">
            {/* Section badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-3 sm:mb-4 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-xs sm:text-sm font-medium text-yellow-600 dark:text-yellow-400">
              <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current flex-shrink-0" />
              <span>Client Reviews</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent px-4">
              What Our Clients Say
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-text-light dark:text-muted max-w-3xl mx-auto leading-relaxed px-4">
              Don't just take our word for it — hear from our satisfied customers
            </p>
          </AnimatedFade>

          <TestimonialCarousel testimonials={testimonialsData} />
        </div>
      </section>

      {/* CTA Section - Fully Responsive */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-accent via-accent-dark to-accent text-white relative overflow-hidden">
        {/* Animated elements - Hidden on small screens for performance */}
        <div className="absolute inset-0 opacity-20 pointer-events-none hidden lg:block">
          <div className="absolute top-10 right-10 animate-spin-slow">
            <Leaf className="w-24 h-24 lg:w-32 lg:h-32" strokeWidth={1} />
          </div>
          <div className="absolute bottom-10 left-10 animate-spin-reverse">
            <Sparkles className="w-20 h-20 lg:w-24 lg:h-24" strokeWidth={1} />
          </div>
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center relative z-10">
          <AnimatedFade>
            <div>
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-6 sm:mb-8 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/40">
                <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={2} />
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 leading-tight px-4">
                Ready to Transform Your Outdoor Space?
              </h2>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 max-w-2xl mx-auto opacity-95 leading-relaxed px-4">
                Schedule a free consultation with our expert design team today. Let's bring your vision to life.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
                <Button 
                  href="/contact" 
                  variant="secondary" 
                  size="lg"
                  className="w-full sm:w-auto group bg-white text-accent hover:bg-gray-100 hover:scale-105 transition-all duration-300"
                >
                  <span className="flex items-center justify-center gap-2">
                    Get Started Today
                    <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-y-1 transition-transform rotate-[-90deg]" />
                  </span>
                </Button>
                <Button 
                  href="tel:+1234567890" 
                  variant="outline" 
                  size="lg"
                  className="w-full sm:w-auto group border-2 border-white text-white hover:bg-white/10 hover:scale-105 transition-all duration-300"
                >
                  <span className="flex items-center justify-center gap-2">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                    Call Us Now
                  </span>
                </Button>
              </div>

              {/* Trust indicators - Stack on mobile */}
              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 mt-10 sm:mt-12 pt-10 sm:pt-12 border-t border-white/20">
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span>Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current flex-shrink-0" />
                  <span>5-Star Rated</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span>Award Winning</span>
                </div>
              </div>
            </div>
          </AnimatedFade>
        </div>
      </section>
    </div>
  );
}
