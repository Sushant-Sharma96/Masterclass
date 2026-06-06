/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Realistic stock learner headshots for dummy testimonials.
 * NOT ET master/faculty CDN images — replace each URL with a permissioned learner photo.
 */
const LEARNER_PLACEHOLDER_PHOTOS: Record<string, string> = {
  "learner-rajit-talar":
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=faces&q=80",
  "learner-girish-mahajan":
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop&crop=faces&q=80",
  "learner-prerna-kapoor":
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=faces&q=80",
  "learner-amitava-banerjee":
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=faces&q=80",
};

const FALLBACK_LEARNER_PHOTO =
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=faces&q=80";

export function dummyLearnerAvatar(seed: string): string {
  return LEARNER_PLACEHOLDER_PHOTOS[seed] ?? FALLBACK_LEARNER_PHOTO;
}
