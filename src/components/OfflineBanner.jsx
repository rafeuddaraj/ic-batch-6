import { Card } from "../ui";
import { useOnlineStatus } from "../hooks/useOnlineStatus";

export default function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return <Card>আপনি এখন অফলাইনে আছেন</Card>;
}
