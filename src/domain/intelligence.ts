export const pillars = ['Investor', 'Technology', 'Jurisdiction'] as const;
export type Pillar = typeof pillars[number];
export type EvidenceStatus = 'unknown' | 'preprint' | 'peer-reviewed' | 'target';
export type Vendor = Readonly<{
  id: string; name: string; approach: string;
  evidence: readonly EvidenceStatus[]; nextTarget: string;
  dataMode: 'synthetic';
}>;
export type ChangeEvent = Readonly<{
  id: string; pillar: Pillar; title: string; before: string; after: string;
  dataMode: 'synthetic';
}>;
export type Snapshot = Readonly<{
  dataMode: 'synthetic';
  vendors: readonly Vendor[];
  changes: readonly ChangeEvent[];
}>;
export interface IntelligenceRepository { getSnapshot(): Snapshot }
export function validateSnapshot(snapshot: Snapshot): void {
  if (snapshot.dataMode !== 'synthetic') throw new Error('Foundation accepts synthetic data only');
  const ids = new Set<string>();
  for (const item of [...snapshot.vendors, ...snapshot.changes]) {
    if (!item.id || ids.has(item.id)) throw new Error('Missing or duplicate ID');
    if (item.dataMode !== 'synthetic') throw new Error('Unlabelled fixture');
    ids.add(item.id);
  }
  for (const vendor of snapshot.vendors) {
    if (vendor.evidence.length !== 6 || vendor.evidence.some(v => !['unknown','preprint','peer-reviewed','target'].includes(v))) {
      throw new Error('Invalid evidence dimensions');
    }
  }
  for (const change of snapshot.changes) {
    if (!pillars.includes(change.pillar)) throw new Error('Unknown pillar');
  }
}
