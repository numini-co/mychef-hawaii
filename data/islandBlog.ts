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
      'New this month: [the Oʻahu beaches guide](/blog/oahu-beaches-guide) — Waikīkī and Ala Moana, Kailua and Lanikai, the North Shore in summer and winter, the Ko Olina lagoons, lifeguards and shorebreak, and a [private chef Honolulu](/private-chef) dinner after the beach. Recently: [the Pearl Harbor tour guide](/blog/pearl-harbor-tour-guide), [the Oʻahu hiking guide](/blog/oahu-hiking-guide) and [the Oʻahu snorkeling guide](/blog/oahu-snorkeling-guide).',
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
      'New this month: [the Maui beaches guide](/blog/maui-beaches-guide) — Kāʻanapali and Black Rock, Nāpili and Kapalua bays, Kīhei and Wailea, Mākena’s Big Beach fees and shorebreak, and a [personal chef Maui](/private-chef) dinner after the beach. Recently: [the Maui hiking guide](/blog/maui-hiking-guide), [the Road to Hāna guide](/blog/road-to-hana-guide) and [the Haleakalā sunrise guide](/blog/haleakala-sunrise-guide).',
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
      'New this month: [the Waimea Canyon guide](/blog/waimea-canyon-guide) — the drive up, each lookout to Kalalau, fees, trails open after Hurricane Lowell, weather at 4,000 feet and a [personal chef Kauai](/private-chef) dinner after the canyon. Recently: [the Nāpali Coast guide](/blog/napali-coast-guide), [the Kauaʻi hiking guide](/blog/kauai-hiking-guide) and [the Kauaʻi snorkeling guide](/blog/kauai-snorkeling-guide).',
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
      'New this month: [things to do in Kona](/blog/things-to-do-in-kona-guide) — Huliheʻe Palace, Puʻuhonua o Hōnaunau, Kealakekua Bay, Kahaluʻu, manta nights, coffee country and a [private chef Kona](/private-chef) dinner after the day. Recently: [the ʻAkaka Falls and Hilo waterfalls guide](/blog/akaka-falls-hilo-waterfalls-guide), [the Big Island beaches guide](/blog/big-island-beaches-guide) and [the Hawaiʻi Volcanoes National Park guide](/blog/hawaii-volcanoes-national-park-guide).',
      'Looking to book rather than read? Dinner prices, dinners from $165 a guest and signature dinners and Stay Chef days are on the [private chef Big Island](/) page, and staffed villa parties for ten to seventy-five are [Big Island catering](/catering).',
    ],
  },
};
