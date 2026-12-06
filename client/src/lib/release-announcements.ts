export interface ReleaseAnnouncement {
  id: string;
  title: string;
  message: string;
  releasedAt: string;
}

// Add an entry only after the described feature is actually released.
export const releaseAnnouncements: readonly ReleaseAnnouncement[] = [];
