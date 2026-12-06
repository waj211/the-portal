import { useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import { releaseAnnouncements } from "@/lib/release-announcements";

const announcedReleaseIds = new Set<string>();

export default function ReleaseAnnouncements() {
  useEffect(() => {
    releaseAnnouncements.forEach((announcement) => {
      if (announcedReleaseIds.has(announcement.id)) return;

      announcedReleaseIds.add(announcement.id);
      toast({
        title: announcement.title,
        description: announcement.message,
      });
    });
  }, []);

  return null;
}
