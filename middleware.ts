import { NextRequest, NextResponse } from "next/server";

// Common UTM parameters and referrer patterns for paid advertisements
const PAID_AD_PATTERNS = {
  utmSources: [
    "google",
    "facebook",
    "instagram",
    "twitter",
    "linkedin",
    "tiktok",
    "youtube",
    "bing",
    "yahoo",
    "snapchat",
    "pinterest",
    "reddit",
    "quora",
    "outbrain",
    "taboola",
    "criteo",
    "adroll",
    "doubleclick",
    "googleads",
    "fbads",
    "instagramads",
    "twitterads",
    "linkedinads",
    "tiktokads",
    "youtubeads",
    "bingads",
    "yahooads",
    "snapchatads",
    "pinterestads",
    "redditads",
    "quoraads",
  ],
  utmMediums: [
    "cpc",
    "cpm",
    "cpa",
    "ppc",
    "paid",
    "social",
    "display",
    "video",
    "native",
    "retargeting",
    "remarketing",
    "paid_search",
    "paid_social",
    "paid_display",
    "paid_video",
    "paid_native",
  ],
  referrerPatterns: [
    "googleads",
    "facebook.com/tr",
    "instagram.com/tr",
    "twitter.com/i/adsct",
    "linkedin.com/li.lms",
    "tiktok.com/i18n/pixel",
    "youtube.com/ads",
    "bing.com/aclk",
    "yahoo.com/aclk",
    "snapchat.com/tr",
    "pinterest.com/tr",
    "reddit.com/tr",
    "quora.com/tr",
    "outbrain.com",
    "taboola.com",
    "criteo.com",
    "adroll.com",
    "doubleclick.net",
    "googlesyndication.com",
    "googleadservices.com",
  ],
};

function isPaidAdTraffic(request: NextRequest): boolean {
  const url = request.nextUrl;
  const referrer = request.headers.get("referer") || "";

  // Check UTM parameters
  const utmSource = url.searchParams.get("utm_source");
  const utmMedium = url.searchParams.get("utm_medium");
  const utmCampaign = url.searchParams.get("utm_campaign");
  const utmTerm = url.searchParams.get("utm_term");
  const utmContent = url.searchParams.get("utm_content");

  // Check if any UTM source matches paid ad patterns
  if (
    utmSource &&
    PAID_AD_PATTERNS.utmSources.some((pattern) =>
      utmSource.toLowerCase().includes(pattern.toLowerCase()),
    )
  ) {
    return true;
  }

  // Check if UTM medium indicates paid advertising
  if (
    utmMedium &&
    PAID_AD_PATTERNS.utmMediums.some((pattern) =>
      utmMedium.toLowerCase().includes(pattern.toLowerCase()),
    )
  ) {
    return true;
  }

  // Check if any UTM parameter contains paid ad keywords
  const utmParams = [utmSource, utmMedium, utmCampaign, utmTerm, utmContent];
  const paidKeywords = [
    "ad",
    "ads",
    "advertisement",
    "sponsored",
    "promoted",
    "paid",
  ];

  if (
    utmParams.some(
      (param) =>
        param &&
        paidKeywords.some((keyword) => param.toLowerCase().includes(keyword)),
    )
  ) {
    return true;
  }

  // Check referrer patterns
  if (
    PAID_AD_PATTERNS.referrerPatterns.some((pattern) =>
      referrer.toLowerCase().includes(pattern.toLowerCase()),
    )
  ) {
    return true;
  }

  // Check for common paid ad query parameters
  const paidAdParams = [
    "gclid", // Google Ads
    "fbclid", // Facebook Ads
    "msclkid", // Microsoft Ads
    "ttclid", // TikTok Ads
    "li_fat_id", // LinkedIn Ads
    "igshid", // Instagram Ads
    "twclid", // Twitter Ads
    "snapchat_id", // Snapchat Ads
    "pinterest_id", // Pinterest Ads
    "reddit_id", // Reddit Ads
    "quora_id", // Quora Ads
    "outbrain_id", // Outbrain
    "taboola_id", // Taboola
    "criteo_id", // Criteo
    "adroll_id", // Adroll
    "doubleclick_id", // DoubleClick
    "googlesyndication_id", // Google Syndication
    "googleadservices_id", // Google Ad Services
    "funnel", // Funnel campaigns
  ];

  if (paidAdParams.some((param) => url.searchParams.has(param))) {
    return true;
  }

  return false;
}

export function middleware(request: NextRequest) {
  // Skip middleware for API routes, static files, and internal Next.js routes
  if (
    request.nextUrl.pathname.startsWith("/api/") ||
    request.nextUrl.pathname.startsWith("/_next/") ||
    request.nextUrl.pathname.startsWith("/favicon.ico") ||
    request.nextUrl.pathname.startsWith("/public/") ||
    request.nextUrl.pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Check if user is coming from paid advertisement
  if (isPaidAdTraffic(request)) {
    // Add a header to indicate this is paid ad traffic
    const response = NextResponse.next();
    response.headers.set("x-paid-ad-traffic", "true");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
