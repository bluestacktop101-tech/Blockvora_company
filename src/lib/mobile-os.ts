/** True when the operating system is a phone or tablet OS, not a desktop browser. */
export function isMobileOperatingSystem(
  userAgent: string,
  options: {
    platform?: string;
    maxTouchPoints?: number;
    userAgentDataMobile?: boolean;
  } = {},
) {
  if (options.userAgentDataMobile) return true;
  const ua = userAgent || "";
  if (/Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini|Windows Phone/i.test(ua)) {
    return true;
  }
  const platform = options.platform ?? "";
  if (/iPhone|iPad|iPod|Android/i.test(platform)) return true;
  if (/Macintosh|MacIntel/i.test(`${ua} ${platform}`) && (options.maxTouchPoints ?? 0) > 1) {
    return true;
  }
  return false;
}

export const MOBILE_OS_BOOT_SCRIPT = `(function(){try{var ua=navigator.userAgent||"";var platform=navigator.platform||"";var touch=navigator.maxTouchPoints||0;var data=navigator.userAgentData;var mobile=!!(data&&data.mobile)||/Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini|Windows Phone/i.test(ua)||/iPhone|iPad|iPod|Android/i.test(platform)||(/Macintosh|MacIntel/i.test(ua+" "+platform)&&touch>1);if(mobile)document.documentElement.classList.add("mobile-os");}catch(e){}})();`;
