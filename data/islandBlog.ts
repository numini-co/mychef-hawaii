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
      'New this month: [the Diamond Head hike guide](/blog/diamond-head-hike-guide) — reservations and entry times, fees, the trail to the summit, sunrise and a [private chef Honolulu](/private-chef) dinner after the morning. Recently: [things to do in Oʻahu](/blog/things-to-do-in-oahu-guide), [the Oʻahu beaches guide](/blog/oahu-beaches-guide) and [the Oʻahu hiking guide](/blog/oahu-hiking-guide).',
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
      'New this month: [the ʻĪao Valley guide](/blog/iao-valley-guide) — the State Monument reservation, fees and hours, the ʻĪao Needle walk, rain, Wailuku and a [personal chef Maui](/private-chef) dinner after the day. Recently: [things to do in Maui](/blog/things-to-do-in-maui-guide), [the Maui beaches guide](/blog/maui-beaches-guide) and [the Road to Hāna guide](/blog/road-to-hana-guide).',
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
      'New this month: [the Kauaʻi beaches guide](/blog/kauai-beaches-guide) — the best beaches by shore and season, lifeguards, Kēʻē and the Hāʻena reservation, the West Side after Lowell and a [personal chef Kauai](/private-chef) dinner after the beach. Recently: [things to do in Kauaʻi](/blog/things-to-do-in-kauai-guide), [the Waimea Canyon guide](/blog/waimea-canyon-guide) and [the Nāpali Coast guide](/blog/napali-coast-guide).',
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
      'New this month: [the Waipiʻo Valley guide](/blog/waipio-valley-guide) — the free lookout, the 2026 county road rules, tours, Honokaʻa and a [private chef Kona](/private-chef) dinner after the drive. Recently: [things to do on the Big Island](/blog/things-to-do-on-big-island-guide), [things to do in Kona](/blog/things-to-do-in-kona-guide) and [the ʻAkaka Falls and Hilo waterfalls guide](/blog/akaka-falls-hilo-waterfalls-guide).',
      'Looking to book rather than read? Dinner prices, dinners from $165 a guest and signature dinners and Stay Chef days are on the [private chef Big Island](/) page, and staffed villa parties for ten to seventy-five are [Big Island catering](/catering).',
    ],
  },
};
