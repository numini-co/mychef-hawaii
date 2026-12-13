import type { IslandId } from './islands';
import { SEARCH_VOLUMES } from './offers';
import type { PhotoKey } from './photos';

/**
 * Island /blog index documents. Distinct from /journal (longer corridor notes)
 * and from the hub blog directory. Titles must not use money keywords.
 */

export interface IslandBlogPage {
  h1: string;
  title: string;
  description: string;
  lede: string;
  kicker: string;
  photo: PhotoKey;
  body: string[];
}

export const islandBlog: Record<IslandId, IslandBlogPage> = {
  oahu: {
    h1: 'Oahu blog — Honolulu kitchens in plain language.',
    title: 'Oahu blog — Honolulu kitchens | myCHEF',
    description:
      'Short, plain-language posts on Oʻahu home and villa dinners — Honolulu kitchens, timing, cleanup and what goes on the written quote.',
    lede:
      'Short posts in plain language. Longer notes from the island are in the Oahu journal.',
    kicker: 'Oʻahu · Blog',
    photo: 'blogOahu',
    body: [
      'For the longer notes — Gold Coast counters, convention weeks, short-stay villas — read the journal.',
      'New this month: [the Hanauma Bay guide](/blog/hanauma-bay-guide) — the 7 a.m. reservations two days ahead, fees and parking, open days, snorkeling the reef and a [private chef Honolulu](/private-chef) dinner after the morning. Recently: [the Diamond Head hike guide](/blog/diamond-head-hike-guide), [things to do in Oʻahu](/blog/things-to-do-in-oahu-guide) and [the Oʻahu beaches guide](/blog/oahu-beaches-guide).',
    ],
  },
  maui: {
    h1: 'Maui blog — short notes on villa nights.',
    title: 'Maui blog — villa nights | myCHEF',
    description:
      'Short posts on Maui villa dinners in Wailea and Kāʻanapali — timing, kitchens, cleanup and what goes on the written quote.',
    lede:
      'Short posts beside villa nights on Maui. Wailea and Kāʻanapali come up most.',
    kicker: 'Maui · Blog',
    photo: 'blogMaui',
    body: [
      'Short posts from Wailea, Kīhei and West Maui kitchens: breakfast and lunch in the villa, cleanup, groceries at cost, and what goes on the written quote. The longer notes, including the Maui price guide, live in the journal.',
      'New this month: [the Molokini Crater guide](/blog/molokini-crater-guide) — boat trips and harbors, the best time of day, the back wall, whales in winter, the reef rules and a [personal chef Maui](/private-chef) dinner after the boat. Recently: [the ʻĪao Valley guide](/blog/iao-valley-guide), [things to do in Maui](/blog/things-to-do-in-maui-guide) and [the Maui beaches guide](/blog/maui-beaches-guide).',
    ],
  },
  kauai: {
    h1: 'Kauai blog — inquiry notes, not a staffed calendar.',
    title: 'Kauai blog — inquiry notes | myCHEF',
    description:
      'Short posts for Kauaʻi villa dinners in Princeville and Poʻipū — how inquiry dates work, kitchens, and what the written quote includes.',
    lede:
      'Short posts for guests planning a Kauaʻi dinner. Every date is quoted before a chef is confirmed; Princeville and Poʻipū come up most.',
    kicker: 'Kauaʻi · Blog',
    photo: 'blogKauai',
    body: [
      'If you need the Hanalei-bridge weather note at length, the journal is the better page.',
      'New this month: [the Wailua Falls guide](/blog/wailua-falls-guide) — the lookout on Maʻalo Road, the 2026 state park fees, ʻŌpaekaʻa Falls, the river and a [personal chef Kauai](/private-chef) dinner after the day. Recently: [the Kauaʻi beaches guide](/blog/kauai-beaches-guide), [things to do in Kauaʻi](/blog/things-to-do-in-kauai-guide) and [the Waimea Canyon guide](/blog/waimea-canyon-guide).',
    ],
  },
  bigisland: {
    h1: 'Hawaiʻi Island blog — Kona first, Hilo later.',
    title: 'Hawaiʻi Island blog — Kona first | myCHEF',
    description:
      'Short posts from Hawaiʻi Island west-side kitchens in Kona and Kohala. East-side Hilo dinners are quoted as a separate day.',
    lede:
      'Short posts from west-side kitchens on Hawaiʻi Island. East side is a different day.',
    kicker: 'Hawaiʻi Island · Blog',
    photo: 'blogBigisland',
    body: [
      'West-side kitchens and Kohala travel show up in the shorter posts; the journal keeps the longer notes.',
      'New this month: [the Punaluʻu Black Sand Beach guide](/blog/punaluu-black-sand-beach-guide) — the 2026 park closure and county purchase, beach access, sea turtles, swimming safety and a [private chef Kona](/private-chef) dinner after the drive. Recently: [the Waipiʻo Valley guide](/blog/waipio-valley-guide), [things to do on the Big Island](/blog/things-to-do-on-big-island-guide) and [things to do in Kona](/blog/things-to-do-in-kona-guide).',
      'Looking to book rather than read? Dinner prices, dinners from $165 a guest and signature dinners and Stay Chef days are on the [private chef Big Island](/) page, and staffed villa parties for ten to seventy-five are [Big Island catering](/catering).',
    ],
  },
};
