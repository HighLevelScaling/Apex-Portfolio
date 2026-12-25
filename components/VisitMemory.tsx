'use client';

import { useEffect } from 'react';
import { rememberVisit } from '../lib/lead-attribution';

export default function VisitMemory() {
  useEffect(rememberVisit, []);
  return null;
}
