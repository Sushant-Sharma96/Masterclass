/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import ProgrammeCta from "./programme-cta";

export default function ProgrammeEmptyState() {
  return (
    <div className="mx-auto max-w-lg py-20 text-center">
      <p className="font-serif text-xl text-cream">
        New programmes announced soon
      </p>
      <p className="mt-3 text-sm text-muted">
        Register your interest and we&apos;ll notify you when dates open.
      </p>
      <div className="mt-8 flex justify-center">
        <ProgrammeCta href="/#enquire" label="Register interest" />
      </div>
    </div>
  );
}
