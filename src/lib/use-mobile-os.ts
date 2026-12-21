import { useEffect, useState } from "react";
import { isMobileOperatingSystem } from "@/lib/mobile-os";

/** Starts false so server and first client render match, then follows the device OS. */
export function useIsMobileOs() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const data = navigator as Navigator & { userAgentData?: { mobile?: boolean } };
    setMobile(
      isMobileOperatingSystem(navigator.userAgent, {
        platform: navigator.platform,
        maxTouchPoints: navigator.maxTouchPoints,
        userAgentDataMobile: data.userAgentData?.mobile,
      }),
    );
  }, []);

  return mobile;
}
