import { COMPONENT } from '@/types';
import useTranslation from '@/hooks/useTranslation';

/**
 * Transforms link data for footer components
 * @param links - Array of link objects to transform
 * @param t - Translation function
 * @returns Array of transformed links with href and text properties
 */
export const transformFooterLinks = (
  links: Array<{
    active: boolean;
    for: COMPONENT;
    priority: number;
    href: string;
    key: string;
  }>,
  t: ReturnType<typeof useTranslation>
) => {
  return links
    .filter((link) => link.active)
    .filter(
      (link) => link.for === COMPONENT.BOTH || link.for === COMPONENT.FOOTER
    )
    .sort((a, b) => a.priority - b.priority)
    .map((link) => ({
      href: link.href,
      text: t[link.key],
    }));
};

export const toCamelCase = (str: string) => {
  return str.replace(/-([a-z])/g, (_, group1) => {
    return group1.toUpperCase();
  });
};
