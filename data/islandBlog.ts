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
      'New this month: [the Pearl Harbor tour guide](/blog/pearl-harbor-tour-guide) — free USS Arizona tickets and the $1 booking fee, the no-bag rule, hours, parking, the paid historic sites and a [private chef Honolulu](/private-chef) dinner after the visit. Recently: [the Oʻahu hiking guide](/blog/oahu-hiking-guide), [the Oʻahu snorkeling guide](/blog/oahu-snorkeling-guide) and [the Oʻahu family vacation guide](/blog/oahu-family-vacation-guide).',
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
      'New this month: [the Maui hiking guide](/blog/maui-hiking-guide) — ʻĪao Valley reservations, the Waiheʻe Ridge Trail, Haleakalā crater trails, Polipoli forest, altitude and mud, and a [personal chef Maui](/private-chef) dinner after the hike. Recently: [the Road to Hāna guide](/blog/road-to-hana-guide), [the Haleakalā sunrise guide](/blog/haleakala-sunrise-guide) and [the Maui snorkeling guide](/blog/maui-snorkeling-guide).',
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
      'New this month: [the Nāpali Coast guide](/blog/napali-coast-guide) — boat, raft and summer kayak tours, air tours, Hāʻena and Kalalau access, Polihale, winter swell and a [personal chef Kauai](/private-chef) dinner after the coast. Recently: [the Kauaʻi hiking guide](/blog/kauai-hiking-guide), [the Kauaʻi snorkeling guide](/blog/kauai-snorkeling-guide) and [Kauaʻi in January](/blog/kauai-in-january-guide).',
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
      'New this month: [the ʻAkaka Falls and Hilo waterfalls guide](/blog/akaka-falls-hilo-waterfalls-guide) — the loop trail, fees and card-only payment, Rainbow Falls and Boiling Pots, rain and river safety, and a [private chef Kona](/private-chef) dinner after the falls. Recently: [the Big Island beaches guide](/blog/big-island-beaches-guide), [the Hawaiʻi Volcanoes National Park guide](/blog/hawaii-volcanoes-national-park-guide) and [the Big Island itinerary guide](/blog/big-island-itinerary-guide).',
      'Looking to book rather than read? Dinner prices, dinners from $165 a guest and signature dinners and Stay Chef days are on the [private chef Big Island](/) page, and staffed villa parties for ten to seventy-five are [Big Island catering](/catering).',
    ],
  },
};
