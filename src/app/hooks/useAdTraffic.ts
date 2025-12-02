"use client";

import { useEffect, useState } from "react";

export function useAdTraffic() {
  const [isPaidAdTraffic, setIsPaidAdTraffic] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [hasShownDialog, setHasShownDialog] = useState(false);

  useEffect(() => {
    // Check if this is paid ad traffic from the middleware header
    const checkPaidAdTraffic = () => {
      // Check if we're in the browser
      if (typeof window === "undefined") return;

      // Check for the middleware header (this would be set by the middleware)
      // Since we can't access response headers directly in the client,
      // we'll check URL parameters and referrer instead
      const url = new URL(window.location.href);
      const referrer = document.referrer;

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

      // Check UTM parameters
      const utmSource = url.searchParams.get("utm_source");
      const utmMedium = url.searchParams.get("utm_medium");
      const utmCampaign = url.searchParams.get("utm_campaign");
      const utmTerm = url.searchParams.get("utm_term");
      const utmContent = url.searchParams.get("utm_content");

      // Check if any UTM source matches paid ad patterns
      const isUtmSourcePaid =
        utmSource &&
        PAID_AD_PATTERNS.utmSources.some((pattern) =>
          utmSource.toLowerCase().includes(pattern.toLowerCase()),
        );

      // Check if UTM medium indicates paid advertising
      const isUtmMediumPaid =
        utmMedium &&
        PAID_AD_PATTERNS.utmMediums.some((pattern) =>
          utmMedium.toLowerCase().includes(pattern.toLowerCase()),
        );

      // Check if any UTM parameter contains paid ad keywords
      const utmParams = [
        utmSource,
        utmMedium,
        utmCampaign,
        utmTerm,
        utmContent,
      ];
      const paidKeywords = [
        "ad",
        "ads",
        "advertisement",
        "sponsored",
        "promoted",
        "paid",
      ];
      const hasPaidKeywords = utmParams.some(
        (param) =>
          param &&
          paidKeywords.some((keyword) => param.toLowerCase().includes(keyword)),
      );

      // Check referrer patterns
      const isReferrerPaid = PAID_AD_PATTERNS.referrerPatterns.some((pattern) =>
        referrer.toLowerCase().includes(pattern.toLowerCase()),
      );

      // Check for common paid ad query parameters
      const paidAdParams = [
        "gclid",
        "fbclid",
        "msclkid",
        "ttclid",
        "li_fat_id",
        "igshid",
        "twclid",
        "snapchat_id",
        "pinterest_id",
        "reddit_id",
        "quora_id",
        "outbrain_id",
        "taboola_id",
        "criteo_id",
        "adroll_id",
        "doubleclick_id",
        "googlesyndication_id",
        "googleadservices_id",
        "funnel", // Funnel campaigns
      ];

      const hasPaidAdParams = paidAdParams.some((param) =>
        url.searchParams.has(param),
      );

      const isPaidTraffic =
        isUtmSourcePaid ||
        isUtmMediumPaid ||
        hasPaidKeywords ||
        isReferrerPaid ||
        hasPaidAdParams;

      if (isPaidTraffic) {
        setIsPaidAdTraffic(true);

        // Check if we've already shown the dialog for this session
        const dialogShown = sessionStorage.getItem("ad-traffic-dialog-shown");
        if (!dialogShown) {
          setShowDialog(true);
          setHasShownDialog(true);
          sessionStorage.setItem("ad-traffic-dialog-shown", "true");
        }
      }
    };

    checkPaidAdTraffic();
  }, []);

  const handleCloseDialog = () => {
    setShowDialog(false);
  };

  const handleSelectB2C = () => {
    window.location.href = "https://triyit.com";
  };

  const handleSelectB2B = () => {
    setShowDialog(false);
    localStorage.setItem("user-preference", "b2b");
  };

  return {
    isPaidAdTraffic,
    showDialog,
    hasShownDialog,
    handleCloseDialog,
    handleSelectB2C,
    handleSelectB2B,
  };
}
