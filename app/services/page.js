import Image from 'next/image';
import Button from '@/components/Button';
import AnimatedFade from '@/components/AnimatedFade';
import AnimatedStagger from '@/components/AnimatedStagger';
import servicesData from '@/data/services.json';
import { 
  CheckCircle2, 
  Clock, 
  DollarSign, 
  ArrowRight,
  Sparkles,
  Phone
} from 'lucide-react';

export const metadata = {
  title: 'Services | GreenScapes Pro - Professional Landscaping Solutions',
  description: 'Professional landscaping services including design, installation, hardscaping, irrigation, lighting, and maintenance. Expert solutions for residential and commercial properties.',
};

export default function ServicesPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 lg:py-32 bg-gradient-to-br from-primary via-primary-dark to-primary text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          <AnimatedFade className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs sm:text-sm font-medium">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>Comprehensive Solutions</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 px-4">
              Professional Landscaping Services
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto opacity-90 leading-relaxed px-4">
              From design to maintenance, we offer comprehensive solutions tailored to your outdoor needs
            </p>
          </AnimatedFade>
        </div>
      </section>

      {/* Services Grid - With Dual Images Bento Layout */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background-light dark:bg-background-dark">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="space-y-16 sm:space-y-20 lg:space-y-32">
            {servicesData.map((service, index) => (
              <AnimatedFade key={service.id}>
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-start ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}>
                  {/* Images - Bento Grid Style (2 images) */}
                  <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:col-start-8' : ''}`}>
                    <div className="sticky top-24">
                      {/* Main Large Image */}
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl mb-4 lg:mb-6 group">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 1024px) 100vw, 42vw"
                        />
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      {/* Secondary Image Grid (using same image with different crop - you can replace with different images) */}
                      <div className="grid grid-cols-2 gap-4 lg:gap-6">
                        <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg group">
                          <Image
                            src={service.image}
                            alt={`${service.title} detail view 1`}
                            fill
                            className="object-cover object-left-top transition-transform duration-700 group-hover:scale-110"
                            sizes="(max-width: 1024px) 50vw, 20vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg group">
                          <Image
                            src={service.image}
                            alt={`${service.title} detail view 2`}
                            fill
                            className="object-cover object-right-bottom transition-transform duration-700 group-hover:scale-110"
                            sizes="(max-width: 1024px) 50vw, 20vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    {/* Service Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 bg-accent/10 border border-accent/20 rounded-full text-xs sm:text-sm font-medium text-accent">
                      <span>Service {String(index + 1).padStart(2, '0')}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 sm:mb-6 text-balance">
                      {service.title}
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-text-light dark:text-muted mb-6 sm:mb-8 leading-relaxed">
                      {service.overview}
                    </p>

                    {/* Benefits */}
                    <div className="mb-6 sm:mb-8">
                      <h3 className="text-lg sm:text-xl font-display font-semibold mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        Key Benefits
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2 group">
                            <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                            <span className="text-sm sm:text-base">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Process */}
                    <div className="mb-6 sm:mb-8">
                      <h3 className="text-lg sm:text-xl font-display font-semibold mb-4">Our Process</h3>
                      <div className="space-y-4">
                        {service.process.map((step, idx) => (
                          <div 
                            key={idx} 
                            className="flex items-start gap-3 sm:gap-4 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-300 group"
                          >
                            <span className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-accent to-accent-dark text-white rounded-full flex items-center justify-center font-bold text-sm sm:text-base group-hover:scale-110 transition-transform">
                              {idx + 1}
                            </span>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm sm:text-base mb-1">{step.title}</h4>
                              <p className="text-xs sm:text-sm text-text-light dark:text-muted leading-relaxed">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Details Card */}
                    <div className="p-4 sm:p-6 mb-6 sm:mb-8 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg">
                      <div className="grid grid-cols-2 gap-4 sm:gap-6">
                        <div className="text-center sm:text-left">
                          <div className="inline-flex items-center gap-2 text-text-light dark:text-muted mb-2">
                            <Clock className="w-4 h-4 flex-shrink-0" />
                            <p className="text-xs sm:text-sm font-medium">Timeline</p>
                          </div>
                          <p className="text-base sm:text-lg font-bold">{service.timeline}</p>
                        </div>
                        <div className="text-center sm:text-left">
                          <div className="inline-flex items-center gap-2 text-text-light dark:text-muted mb-2">
                            <DollarSign className="w-4 h-4 flex-shrink-0" />
                            <p className="text-xs sm:text-sm font-medium">Starting From</p>
                          </div>
                          <p className="text-base sm:text-lg font-bold">{service.startingPrice}</p>
                        </div>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Button 
                      href="/contact" 
                      variant="primary"
                      className="w-full sm:w-auto group"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Request a Quote
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Button>
                  </div>
                </div>
              </AnimatedFade>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <AnimatedFade className="text-center mb-10 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 sm:mb-6 px-4">
              Why Our Services Stand Out
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-text-light dark:text-muted max-w-3xl mx-auto leading-relaxed px-4">
              Experience the difference of working with dedicated professionals
            </p>
          </AnimatedFade>

          <AnimatedStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: CheckCircle2,
                title: 'Quality Guarantee',
                description: 'Premium materials and craftsmanship on every project',
                color: 'text-green-500',
                bg: 'bg-green-50 dark:bg-green-900/20'
              },
              {
                icon: Clock,
                title: 'On-Time Delivery',
                description: 'We respect your time and meet all deadlines',
                color: 'text-blue-500',
                bg: 'bg-blue-50 dark:bg-blue-900/20'
              },
              {
                icon: DollarSign,
                title: 'Transparent Pricing',
                description: 'Clear quotes with no hidden fees or surprises',
                color: 'text-amber-500',
                bg: 'bg-amber-50 dark:bg-amber-900/20'
              },
              {
                icon: Sparkles,
                title: 'Expert Team',
                description: 'Certified professionals with 15+ years experience',
                color: 'text-purple-500',
                bg: 'bg-purple-50 dark:bg-purple-900/20'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group p-6 sm:p-8 rounded-2xl bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-primary transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 mb-4 sm:mb-6 rounded-xl ${feature.bg} group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${feature.color}`} strokeWidth={2} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-display font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-light dark:text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </AnimatedStagger>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-accent via-accent-dark to-accent text-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-white rounded-full filter blur-3xl animate-blob" />
          <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-white rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center relative z-10">
          <AnimatedFade>
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-6 sm:mb-8 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/40">
              <Phone className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={2} />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 leading-tight px-4">
              Schedule a Design Consultation
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 max-w-2xl mx-auto opacity-95 leading-relaxed px-4">
              Let's discuss your project and create a customized plan that brings your vision to life.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
              <Button 
                href="/contact" 
                variant="secondary" 
                size="lg"
                className="w-full sm:w-auto group bg-white text-accent hover:bg-gray-100 hover:scale-105 transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  Book Your Consultation
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
              <Button 
                href="tel:+1234567890" 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto group border-2 border-white text-white hover:bg-white/10 hover:scale-105 transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  Call Us Now
                </span>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 mt-10 sm:mt-12 pt-10 sm:pt-12 border-t border-white/20">
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span>Free Initial Consultation</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span>No Obligation Quote</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span>Same-Day Response</span>
              </div>
            </div>
          </AnimatedFade>
        </div>
      </section>
    </div>
  );
}
