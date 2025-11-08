/**
 * Utility function for conditional class names
 * Uses clsx for efficient class name concatenation
 */
import clsx from 'clsx';

export function classNames(...classes) {
  return clsx(classes);
}

export default classNames;
