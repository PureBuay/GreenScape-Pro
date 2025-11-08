'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { hoverLift } from '@/lib/motionVariants';

export default function ServiceCard({ service }) {
  return (
    <motion.div
      variants={hoverLift}
      initial="rest"
      whileHover="hover"
      className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-shadow duration-300"
    >
      <Link href="/services">
        <div className="relative h-[250px]">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-display font-bold mb-3">
            {service.title}
          </h3>
          <p className="text-text-light dark:text-muted mb-4">
            {service.description}
          </p>
          <ul className="space-y-2 mb-4">
            {service.benefits.slice(0, 3).map((benefit, idx) => (
              <li key={idx} className="flex items-start text-sm">
                <span className="text-accent mr-2">✓</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <span className="text-primary font-semibold hover:underline">
            Learn More →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
