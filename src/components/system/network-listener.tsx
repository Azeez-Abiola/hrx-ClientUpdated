import { useEffect } from "react";
import { showInfoToast } from "../ui/toast";

export default function NetworkListener() {
  useEffect(() => {
    const onOffline = () => showInfoToast('You are offline. Some actions may fail until your network connection is restored.')
    const onOnline = () => window.location.reload();

    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);

    return () => {
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  return null;
}