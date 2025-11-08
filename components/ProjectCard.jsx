'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { hoverLift } from '@/lib/motionVariants';

export default function ProjectCard({ project }) {
  return (
    <motion.div
      variants={hoverLift}
      initial="rest"
      whileHover="hover"
      className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-shadow duration-300"
    >
      <Link href={`/projects/${project.slug}`}>
        <div className="relative h-[300px]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute top-4 right-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-primary capitalize"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-display font-bold mb-2">
            {project.title}
          </h3>
          <p className="text-text-light dark:text-muted mb-4">
            {project.description}
          </p>
          {project.stats && (
            <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
              {project.stats.squareFeet && (
                <div>
                  <p className="text-text-light dark:text-muted">Size</p>
                  <p className="font-semibold">{project.stats.squareFeet}</p>
                </div>
              )}
              {project.stats.timeline && (
                <div>
                  <p className="text-text-light dark:text-muted">Timeline</p>
                  <p className="font-semibold">{project.stats.timeline}</p>
                </div>
              )}
              {project.stats.budget && (
                <div>
                  <p className="text-text-light dark:text-muted">Budget</p>
                  <p className="font-semibold">{project.stats.budget}</p>
                </div>
              )}
            </div>
          )}
          <span className="text-primary font-semibold hover:underline">
            View Case Study →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
