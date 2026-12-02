import type { Metadata } from 'next';

/** Shared robots block for leftover Blend America routes that should not rank. */
export const NOINDEX_ROBOTS: NonNullable<Metadata['robots']> = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};
