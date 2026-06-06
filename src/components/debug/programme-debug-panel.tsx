/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Phase A checkpoint — temporary mapping verification.
 * Visible when URL hash is #debug-programmes
 */

import React, { useEffect, useState } from "react";
import Container from "../layout/container";
import {
  getAllProgrammes,
  PROGRAMME_CATEGORIES,
} from "../../lib/programmes";
import type { Programme, ProgrammeCategory } from "../../types/programme";

function formatDate(programme: Programme): string {
  if (!programme.isDated || !programme.startDate) return "undated";
  return programme.startDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDuration(programme: Programme): string {
  if (programme.duration) return programme.duration;
  if (programme.sessionCount) return `${programme.sessionCount} sessions (raw)`;
  return "—";
}

function formatPrice(programme: Programme): string {
  if (!programme.price) return "—";
  return `${programme.price.currency} ${programme.price.amount.toLocaleString("en-IN")}`;
}

function ProgrammeRow({ programme }: { programme: Programme }) {
  const [imageOk, setImageOk] = useState<boolean | null>(
    programme.image ? null : false,
  );

  useEffect(() => {
    if (!programme.image) return;

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setImageOk(true);
    };
    img.onerror = () => {
      if (!cancelled) setImageOk(false);
    };
    img.src = programme.image;

    return () => {
      cancelled = true;
    };
  }, [programme.image]);

  return (
    <tr className="border-b border-white/10 text-sm">
      <td className="py-3 pr-4 align-top font-display text-cream/90">
        {programme.title}
      </td>
      <td className="py-3 pr-4 align-top text-body/70">{programme.category}</td>
      <td className="py-3 pr-4 align-top text-body/70">
        {programme.speakers.length}
      </td>
      <td className="py-3 pr-4 align-top text-body/70">
        {formatDate(programme)}
      </td>
      <td className="py-3 pr-4 align-top text-body/70">
        {formatDuration(programme)}
      </td>
      <td className="py-3 pr-4 align-top text-body/70">{formatPrice(programme)}</td>
      <td className="py-3 align-top text-body/70">
        {programme.image
          ? imageOk === null
            ? "checking…"
            : imageOk
              ? "ok"
              : "404"
          : "fallback"}
      </td>
    </tr>
  );
}

export default function ProgrammeDebugPanel() {
  const [visible, setVisible] = useState(
    () => window.location.hash === "#debug-programmes",
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<
    Record<
      ProgrammeCategory,
      { programmes: Programme[]; source: "live" | "fixture" }
    > | null
  >(null);

  useEffect(() => {
    const syncHash = () => {
      setVisible(window.location.hash === "#debug-programmes");
    };
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    if (!visible) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    getAllProgrammes()
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [visible]);

  if (!visible) return null;

  const totalCount = data
    ? (Object.values(data) as { programmes: Programme[] }[]).reduce(
        (sum, entry) => sum + entry.programmes.length,
        0,
      )
    : 0;

  return (
    <section
      id="debug-programmes"
      className="border-t border-gold/30 bg-navy py-16"
      aria-label="Programme data debug panel"
    >
      <Container>
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-gold">
          Phase A · Normalization checkpoint
        </p>
        <h2 className="mb-2 font-display text-2xl text-cream">
          Programme mapping debug
        </h2>
        <p className="mb-8 max-w-3xl text-sm text-body/70">
          Add <code className="text-gold">#debug-programmes</code> to the URL to
          toggle this panel. Category comes from the endpoint, not{" "}
          <code className="text-gold">course_type</code>.
        </p>

        {loading && <p className="text-body/70">Loading programmes…</p>}
        {error && <p className="text-red-300">{error}</p>}

        {data && (
          <>
            <p className="mb-8 text-sm text-body/80">
              Total: <strong className="text-cream">{totalCount}</strong>{" "}
              programmes ·{" "}
              {PROGRAMME_CATEGORIES.map(({ id, label }) => (
                <span key={id} className="mr-4">
                  {label}: {data[id].programmes.length} (
                  {data[id].source})
                </span>
              ))}
            </p>

            {PROGRAMME_CATEGORIES.map(({ id, label }) => (
              <div key={id} className="mb-12">
                <h3 className="mb-4 font-display text-lg text-cream">
                  {label}{" "}
                  <span className="text-sm font-normal text-body/50">
                    · {data[id].source}
                  </span>
                </h3>
                {data[id].programmes.length === 0 ? (
                  <p className="text-sm text-body/60">No items</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left">
                      <thead>
                        <tr className="border-b border-white/20 text-xs uppercase tracking-wider text-body/50">
                          <th className="pb-2 pr-4 font-medium">Title</th>
                          <th className="pb-2 pr-4 font-medium">Category</th>
                          <th className="pb-2 pr-4 font-medium">#Speakers</th>
                          <th className="pb-2 pr-4 font-medium">Date</th>
                          <th className="pb-2 pr-4 font-medium">
                            Duration / sessions
                          </th>
                          <th className="pb-2 pr-4 font-medium">Price</th>
                          <th className="pb-2 font-medium">Image</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data[id].programmes.map((programme) => (
                          <React.Fragment key={programme.id}>
                            <ProgrammeRow programme={programme} />
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </>
        )}
      </Container>
    </section>
  );
}
