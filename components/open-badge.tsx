"use client";
import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';

/** Optional. Neutral static output; browser refreshes in the business zone every minute. */
export function OpenBadge({ hours }: { hours: readonly OpeningHours[] }) {
  const timeZone = process.env.NEXT_PUBLIC_SITE_TIME_ZONE ?? '';
  const [label, setLabel] = useState('See opening hours');
  useEffect(() => {
    if (!timeZone || !hours.length) return;
    const update = () => setLabel(openingLabel(hours, timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours, timeZone]);
  return <span>{label}</span>;
}
