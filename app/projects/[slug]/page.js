import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/Button';
import AnimatedFade from '@/components/AnimatedFade';
import projectsData from '@/data/projects.json';

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const project = projectsData.find(p => p.slug === params.slug);
  
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default function ProjectDetailPage({ params }) {
  const project = projectsData.find(p => p.slug === params.slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold mb-4">
            Project Not Found
          </h1>
          <Button href="/projects" variant="primary">
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <AnimatedFade className="absolute bottom-0 left-0 right-0 pb-12">
          <div className="container-custom text-white">
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl">
              {project.description}
            </p>
          </div>
        </AnimatedFade>
      </section>

      {/* Project Stats */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {project.stats && (
              <>
                {project.stats.squareFeet && (
                  <div className="text-center">
                    <p className="text-4xl font-display font-bold text-primary mb-2">
                      {project.stats.squareFeet}
                    </p>
                    <p className="text-text-light dark:text-muted">Square Feet</p>
                  </div>
                )}
                {project.stats.timeline && (
                  <div className="text-center">
                    <p className="text-4xl font-display font-bold text-primary mb-2">
                      {project.stats.timeline}
                    </p>
                    <p className="text-text-light dark:text-muted">Timeline</p>
                  </div>
                )}
                {project.stats.budget && (
                  <div className="text-center">
                    <p className="text-4xl font-display font-bold text-primary mb-2">
                      {project.stats.budget}
                    </p>
                    <p className="text-text-light dark:text-muted">Budget Tier</p>
                  </div>
                )}
                {project.stats.satisfaction && (
                  <div className="text-center">
                    <p className="text-4xl font-display font-bold text-primary mb-2">
                      {project.stats.satisfaction}
                    </p>
                    <p className="text-text-light dark:text-muted">Client Satisfaction</p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Case Study Content */}
          <div className="max-w-4xl mx-auto">
            {/* Problem */}
            {project.caseStudy?.problem && (
              <AnimatedFade className="mb-12">
                <h2 className="text-3xl font-display font-bold mb-4">
                  The Challenge
                </h2>
                <p className="text-lg text-text-light dark:text-muted leading-relaxed">
                  {project.caseStudy.problem}
                </p>
              </AnimatedFade>
            )}

            {/* Approach */}
            {project.caseStudy?.approach && (
              <AnimatedFade className="mb-12">
                <h2 className="text-3xl font-display font-bold mb-4">
                  Our Approach
                </h2>
                <p className="text-lg text-text-light dark:text-muted leading-relaxed">
                  {project.caseStudy.approach}
                </p>
              </AnimatedFade>
            )}

            {/* Before/After Comparison */}
            {project.caseStudy?.beforeAfter && (
              <AnimatedFade className="mb-12">
                <h2 className="text-3xl font-display font-bold mb-6 text-center">
                  Before & After
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg mb-3">
                      <Image
                        src={project.caseStudy.beforeAfter.before}
                        alt="Before transformation"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <p className="text-center font-semibold text-text-light dark:text-muted">
                      Before
                    </p>
                  </div>
                  <div>
                    <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg mb-3">
                      <Image
                        src={project.caseStudy.beforeAfter.after}
                        alt="After transformation"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <p className="text-center font-semibold text-accent">
                      After
                    </p>
                  </div>
                </div>
                <p className="text-center text-sm text-text-light dark:text-muted mt-4 italic">
                  Note: For a real before/after slider, integrate a library like react-compare-image
                </p>
              </AnimatedFade>
            )}

            {/* Results */}
            {project.caseStudy?.results && (
              <AnimatedFade className="mb-12">
                <h2 className="text-3xl font-display font-bold mb-4">
                  The Results
                </h2>
                <p className="text-lg text-text-light dark:text-muted leading-relaxed mb-6">
                  {project.caseStudy.results}
                </p>
                
                {project.caseStudy.outcomes && (
                  <div className="bg-background-light dark:bg-gray-800 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold mb-4">
                      Measurable Outcomes:
                    </h3>
                    <ul className="space-y-2">
                      {project.caseStudy.outcomes.map((outcome, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-accent mr-2">✓</span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </AnimatedFade>
            )}

            {/* Client Testimonial */}
            {project.caseStudy?.testimonial && (
              <AnimatedFade className="mb-12">
                <div className="bg-primary text-white p-8 rounded-lg">
                  <p className="text-2xl font-display mb-4 leading-relaxed italic">
                    "{project.caseStudy.testimonial.quote}"
                  </p>
                  <div className="flex items-center">
                    <div>
                      <p className="font-semibold">
                        {project.caseStudy.testimonial.author}
                      </p>
                      <p className="text-sm opacity-90">
                        {project.caseStudy.testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedFade>
            )}

            {/* Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <AnimatedFade className="mb-12">
                <h2 className="text-3xl font-display font-bold mb-6 text-center">
                  Project Gallery
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {project.gallery.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative h-[250px] rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                    >
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </AnimatedFade>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-accent text-white">
        <div className="container-custom text-center">
          <AnimatedFade>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Ready for Your Own Transformation?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Let's create something beautiful together. Contact us for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary" size="lg">
                Start Your Project
              </Button>
              <Button href="/projects" variant="secondary" size="lg">
                View More Projects
              </Button>
            </div>
          </AnimatedFade>
        </div>
      </section>
    </div>
  );
}
