/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/** Deterministic dummy learner portrait — NOT faculty/masters imagery. Replace with real headshots when approved. */
export function dummyLearnerAvatar(seed: string): string {
  const params = new URLSearchParams({
    seed,
    size: "200",
    backgroundColor: "f7f3ec,e8dcc8,d9cfc0,c8d0e6",
  });
  return `https://api.dicebear.com/7.x/personas/png?${params.toString()}`;
}
