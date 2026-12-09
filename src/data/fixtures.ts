import { validateSnapshot, type Snapshot, type IntelligenceRepository } from '../domain/intelligence.ts';
// Fictional vendors and events. No real market or scientific claims.
const snapshot = {
  dataMode: 'synthetic',
  vendors: [
    { id: 'vendor-a', name: 'Vendor A', approach: 'Superconducting', evidence: ['peer-reviewed','preprint','unknown','unknown','target','unknown'], nextTarget: 'Logical operations', dataMode: 'synthetic' },
    { id: 'vendor-b', name: 'Vendor B', approach: 'Trapped ion', evidence: ['peer-reviewed','preprint','preprint','unknown','target','target'], nextTarget: 'Fault-tolerant gate set', dataMode: 'synthetic' },
    { id: 'vendor-c', name: 'Vendor C', approach: 'Photonic', evidence: ['preprint','unknown','unknown','unknown','unknown','target'], nextTarget: 'Logical qubit scaling', dataMode: 'synthetic' },
  ],
  changes: [
    { id: 'event-a', pillar: 'Investor', title: 'Example financing update', before: 'Announced', after: 'Closed', dataMode: 'synthetic' },
    { id: 'event-b', pillar: 'Technology', title: 'Example evidence update', before: 'Preprint', after: 'Peer-reviewed', dataMode: 'synthetic' },
    { id: 'event-c', pillar: 'Jurisdiction', title: 'Example policy update', before: 'Draft', after: 'Published', dataMode: 'synthetic' },
  ],
} as const satisfies Snapshot;
export const fixtureRepository: IntelligenceRepository = {
  getSnapshot() { validateSnapshot(snapshot); return snapshot; },
};
