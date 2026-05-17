/**
 * Generic Badge Styles (Design System)
 *
 * Generic, domain-agnostic badge styling configuration.
 * Domain-specific badges (e.g., vehicle listing types) should live in domain layer.
 *
 * @module design-system/constants
 */

export interface BadgeStyle {
  label: string;
  className: string;
}

/**
 * Generic badge styles registry
 * Add only GENERIC, reusable badge types here
 */
export const BADGE_STYLES = {
  // Generic tier badges (can be used by any domain)
  tier: {
    platinum: {
      label: 'Platinum',
      className: 'bg-muted text-soft border-border border',
    },
    gold: {
      label: 'Gold',
      className: 'bg-warning-50 text-warning-700 border-warning-600 border',
    },
    silver: {
      label: 'Silver',
      className: 'bg-muted text-soft border-border border',
    },
    bronze: {
      label: 'Bronze',
      className: 'bg-warning-100 text-warning-700 border-warning-600 border',
    },
  },

  // Generic status badges (can be used by any domain)
  status: {
    active: {
      label: 'Active',
      className: 'bg-success-100 text-success-700',
    },
    inactive: {
      label: 'Inactive',
      className: 'bg-muted text-soft',
    },
    suspended: {
      label: 'Suspended',
      className: 'bg-error-100 text-error-700',
    },
  },

  // Generic media type badges (can be used by any domain)
  mediaType: {
    image: {
      label: 'Image',
      className: 'bg-info-100 text-info-700',
    },
    video: {
      label: 'Video',
      className: 'bg-success-100 text-success-700',
    },
    document: {
      label: 'Document',
      className: 'bg-warning-100 text-warning-700',
    },
  },
} as const;

/**
 * Convenient exports for specific badge types
 */
export const TIER_BADGES = BADGE_STYLES.tier;
export const STATUS_BADGES = BADGE_STYLES.status;
export const MEDIA_TYPE_BADGES = BADGE_STYLES.mediaType;

/**
 * Type-safe badge getter with fallback
 */
export function getBadgeStyle<T extends keyof typeof BADGE_STYLES>(
  category: T,
  value: string
): BadgeStyle {
  const categoryStyles = BADGE_STYLES[category] as Record<string, BadgeStyle>;
  return (
    categoryStyles[value] || {
      label: value,
      className: 'bg-muted text-soft',
    }
  );
}
