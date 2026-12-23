"use client";

import { MapIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const BBOX = "27.38,-11.74,27.58,-11.58";
const EMBED_URL = `https://www.openstreetmap.org/export/embed.html?bbox=${BBOX}&layer=mapnik`;
const OPEN_URL = "https://www.openstreetmap.org/#map=13/-11.6600/27.4800";

/**
 * Carte OpenStreetMap chargée seulement au clic (décision D2.5) :
 * aucune donnée mobile ni requête tierce tant que le visiteur ne la demande pas.
 */
export function MapEmbed({
  labels,
}: {
  labels: { title: string; button: string; note: string; open: string; frameTitle: string };
}) {
  const [shown, setShown] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="relative aspect-4/3 w-full bg-sand-50 sm:aspect-video">
        {shown ? (
          <iframe
            src={EMBED_URL}
            title={labels.frameTitle}
            className="absolute inset-0 size-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <MapIcon className="size-10 text-copper-600" aria-hidden="true" />
            <p className="font-semibold text-navy-900">{labels.title}</p>
            <Button type="button" onClick={() => setShown(true)}>
              {labels.button}
            </Button>
            <p className="max-w-sm text-sm text-muted-foreground">{labels.note}</p>
          </div>
        )}
      </div>
      <p className="border-t px-4 py-3 text-sm">
        <a
          href={OPEN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-copper-700 underline underline-offset-4"
        >
          {labels.open}
        </a>
      </p>
    </div>
  );
}
