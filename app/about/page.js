import Image from 'next/image';
import Button from '@/components/Button';
import AnimatedFade from '@/components/AnimatedFade';
import AnimatedStagger from '@/components/AnimatedStagger';
import teamData from '@/data/team.json';
import { 
  Leaf, 
  Palette, 
  Handshake, 
  Lightbulb,
  CheckCircle2,
  Heart,
  Users,
  Award,
  Calendar,
  Sparkles,
  ArrowRight,
  Target,
  Shield
} from 'lucide-react';

export const metadata = {
  title: 'About Us | GreenScapes Pro - Our Story & Team',
  description: 'Learn about GreenScapes Pro, our mission, values, and expert team. 15+ years of experience creating beautiful, sustainable landscapes.',
};

export default function AboutPage() {
  const values = [
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We prioritize eco-friendly practices and native plant selections that thrive in local conditions while conserving resources.',
      color: 'text-green-500',
      bg: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      icon: Palette,
      title: 'Craftsmanship',
      description: 'Every project receives meticulous attention to detail, from initial design through final installation.',
      color: 'text-purple-500',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      icon: Handshake,
      title: 'Integrity',
      description: 'Transparent communication, honest pricing, and a commitment to doing what we say we will do.',
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Staying current with the latest landscaping techniques, materials, and sustainable technologies.',
      color: 'text-amber-500',
      bg: 'bg-amber-50 dark:bg-amber-900/20',
    },
  ];

  const milestones = [
    { year: '2008', event: 'Company founded in Portland, OR', icon: Target },
    { year: '2011', event: 'Expanded to commercial landscaping services', icon: Users },
    { year: '2014', event: 'Achieved LEED certification', icon: Award },
    { year: '2017', event: 'Won Regional Landscaping Excellence Award', icon: Sparkles },
    { year: '2020', event: 'Launched eco-friendly irrigation program', icon: Leaf },
    { year: '2023', event: 'Completed 500+ successful projects', icon: CheckCircle2 },
  ];

  const certifications = [
    'Licensed Landscape Contractor',
    'LEED Accredited Professional',
    'Certified Irrigation Designer',
    'ISA Certified Arborist',
    'OSHA Safety Certified',
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section - Modern with Background Image */}
      <section className="relative py-16 sm:py-20 lg:py-32 min-h-[500px] sm:min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="GreenScapes Pro team"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary-dark/85 to-primary/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>

        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          <AnimatedFade className="text-center text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs sm:text-sm font-medium">
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>Passionate About Landscapes Since 2008</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 px-4">
              About GreenScapes Pro
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto opacity-90 leading-relaxed px-4">
              Creating exceptional outdoor environments for over 15 years
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 lg:gap-12 mt-8 sm:mt-12">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1">500+</div>
                <div className="text-xs sm:text-sm opacity-80">Projects</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1">15+</div>
                <div className="text-xs sm:text-sm opacity-80">Years</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1">98%</div>
                <div className="text-xs sm:text-sm opacity-80">Satisfaction</div>
              </div>
            </div>
          </AnimatedFade>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background-light dark:bg-background-dark">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <AnimatedFade className="mb-10 sm:mb-12">
              {/* Section Badge */}
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-primary/10 border border-primary/20 rounded-full text-xs sm:text-sm font-medium text-primary">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span>Our Story</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 sm:mb-8 text-center">
                How It All Began
              </h2>
              <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-text-light dark:text-muted leading-relaxed">
                <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-2 first-letter:float-left">
                  GreenScapes Pro was born from a simple vision: to transform outdoor spaces into beautiful, sustainable environments that enhance quality of life. What started as a two-person operation in Portland has grown into a full-service landscaping company serving residential and commercial clients across the region.
                </p>
                <p>
                  Our founder, Michael Chen, recognized that exceptional landscaping goes beyond aesthetics. It's about creating spaces that connect people with nature, support local ecosystems, and stand the test of time. This philosophy continues to guide every project we undertake.
                </p>
                <p>
                  Today, our team of experienced designers, horticulturists, and craftspeople brings together decades of expertise. We're proud to have completed over 500 projects, each one reflecting our commitment to excellence, sustainability, and client satisfaction.
                </p>
              </div>
            </AnimatedFade>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <AnimatedFade className="text-center mb-10 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 sm:mb-6 px-4">
              Our Mission & Values
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-text-light dark:text-muted max-w-3xl mx-auto leading-relaxed px-4">
              We are committed to creating landscapes that inspire, endure, and respect the environment
            </p>
          </AnimatedFade>

          <AnimatedStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="group text-center p-6 sm:p-8 rounded-2xl bg-background-light dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-primary transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 mb-4 sm:mb-6 rounded-xl ${value.bg} group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-7 h-7 sm:w-8 sm:h-8 ${value.color}`} strokeWidth={2} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-display font-semibold mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-light dark:text-muted leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </AnimatedStagger>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background-light dark:bg-background-dark">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <AnimatedFade className="text-center mb-10 sm:mb-12 lg:mb-16">
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-accent/10 border border-accent/20 rounded-full text-xs sm:text-sm font-medium text-accent">
              <Users className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>Meet Our Team</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 sm:mb-6 px-4">
              The People Behind the Projects
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-text-light dark:text-muted max-w-3xl mx-auto leading-relaxed px-4">
              Passionate professionals dedicated to bringing your vision to life
            </p>
          </AnimatedFade>

          <AnimatedStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {teamData.map((member, index) => (
              <div
                key={member.id}
                className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={member.photoAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl sm:text-2xl font-display font-bold mb-1">
                    {member.name}
                  </h3>
                  <p className="text-accent font-semibold mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    {member.role}
                  </p>
                  <p className="text-sm sm:text-base text-text-light dark:text-muted mb-4 leading-relaxed">
                    {member.bio}
                  </p>
                  {member.certifications && member.certifications.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {member.certifications.map((cert, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-primary/10 text-primary rounded-full border border-primary/20"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {cert}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </AnimatedStagger>
        </div>
      </section>

      {/* Certifications & Community */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Certifications */}
            <AnimatedFade>
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-primary/10 border border-primary/20 rounded-full text-xs sm:text-sm font-medium text-primary">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span>Certifications</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-6 sm:mb-8">
                Certifications & Credentials
              </h2>
              <ul className="space-y-4">
                {certifications.map((cert, idx) => (
                  <li key={idx} className="flex items-center gap-3 sm:gap-4 p-4 rounded-xl bg-background-light dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group">
                    <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-accent to-accent-dark text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                    <span className="text-base sm:text-lg">{cert}</span>
                  </li>
                ))}
              </ul>
            </AnimatedFade>

            {/* Community Involvement */}
            <AnimatedFade>
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-green-500/10 border border-green-500/20 rounded-full text-xs sm:text-sm font-medium text-green-600 dark:text-green-400">
                <Heart className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span>Community</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-6 sm:mb-8">
                Community Involvement
              </h2>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-text-light dark:text-muted">
                <p className="leading-relaxed">
                  We believe in giving back to the communities we serve. GreenScapes Pro actively participates in local environmental initiatives and educational programs.
                </p>
                <ul className="space-y-3">
                  {[
                    'Annual scholarship program for horticulture students',
                    'Partnership with local schools for outdoor learning spaces',
                    'Native plant donation program for community gardens',
                    'Volunteer work with Portland Parks & Recreation'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 group">
                      <Leaf className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedFade>
          </div>
        </div>
      </section>

      {/* Timeline - Modern Vertical Design */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-primary via-primary-dark to-primary text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10">
          <AnimatedFade className="text-center mb-10 sm:mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs sm:text-sm font-medium">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>Our Journey</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 sm:mb-6 px-4">
              Key Milestones
            </h2>
            <p className="text-base sm:text-lg md:text-xl opacity-90 max-w-2xl mx-auto leading-relaxed px-4">
              Celebrating growth, innovation, and excellence
            </p>
          </AnimatedFade>

          <AnimatedStagger className="space-y-4 sm:space-y-6">
            {milestones.map((milestone, idx) => {
              const Icon = milestone.icon;
              return (
                <div
                  key={idx}
                  className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 bg-white/10 backdrop-blur-sm border border-white/20 p-4 sm:p-6 rounded-2xl hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/40 group-hover:scale-110 transition-transform">
                      <span className="text-xl sm:text-2xl font-display font-bold">
                        {milestone.year}
                      </span>
                    </div>
                    <div className="hidden sm:flex w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-full items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
                    </div>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed flex-1">{milestone.event}</p>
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
              <Users className="w-8 h-8 sm:w-10 sm:h-10" strokeWidth={2} />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 leading-tight px-4">
              Meet with Our Lead Designer
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 max-w-2xl mx-auto opacity-95 leading-relaxed px-4">
              Schedule a consultation to discuss your project and discover how we can transform your outdoor space.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
              <Button 
                href="/contact" 
                variant="secondary" 
                size="lg"
                className="w-full sm:w-auto group bg-white text-accent hover:bg-gray-100 hover:scale-105 transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  Schedule a Meeting
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
              <Button 
                href="/services" 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto group border-2 border-white text-white hover:bg-white/10 hover:scale-105 transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  View Our Services
                </span>
              </Button>
            </div>
          </AnimatedFade>
        </div>
      </section>
    </div>
  );
}
