import {
  Braces,
  Building2,
  Database,
  DatabaseZap,
  Factory,
  FileText,
  Globe2,
  LockKeyhole,
  Radar,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PlatformIconKey } from '../types/platform';

export const platformIconRegistry: Record<PlatformIconKey, LucideIcon> = {
  braces: Braces,
  building: Building2,
  database: Database,
  databaseZap: DatabaseZap,
  factory: Factory,
  fileText: FileText,
  globe: Globe2,
  lockKeyhole: LockKeyhole,
  radar: Radar,
  shieldCheck: ShieldCheck,
};

export function getPlatformIcon(iconKey: PlatformIconKey) {
  return platformIconRegistry[iconKey];
}
