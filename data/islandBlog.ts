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
      'New this month: [the Oʻahu hiking guide](/blog/oahu-hiking-guide) — Diamond Head reservations, the Makapuʻu Lighthouse road, Mānoa Falls, Kaʻena Point, mud, closures and a [private chef Honolulu](/private-chef) dinner after the trail. Recently: [the Oʻahu snorkeling guide](/blog/oahu-snorkeling-guide), [the Oʻahu family vacation guide](/blog/oahu-family-vacation-guide) and [the Oʻahu golf courses guide](/blog/oahu-golf-courses-guide).',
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
      'New this month: [the Road to Hāna guide](/blog/road-to-hana-guide) — how long the drive really takes, Waiʻānapanapa reservations, Kīpahulu and the Pīpīwai Trail, road etiquette, rain and a [personal chef Maui](/private-chef) dinner when you get back. Recently: [the Haleakalā sunrise guide](/blog/haleakala-sunrise-guide), [the Maui snorkeling guide](/blog/maui-snorkeling-guide) and [Maui in January](/blog/maui-in-january-guide).',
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
      'New this month: [the Kauaʻi hiking guide](/blog/kauai-hiking-guide) — the Kalalau Trail and Hāʻena bookings, Waimea Canyon and Kōkeʻe trails and fees, closures, flash floods and a [personal chef Kauai](/private-chef) dinner after the hike. Recently: [the Kauaʻi snorkeling guide](/blog/kauai-snorkeling-guide), [Kauaʻi in January](/blog/kauai-in-january-guide) and [the Kauaʻi whale watching guide](/blog/kauai-whale-watching-guide).',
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
      'New this month: [the Big Island beaches guide](/blog/big-island-beaches-guide) — Hāpuna and Kua Bay fees and hours, white, black and green sand, lifeguards, shore break, turtles and a [private chef Kona](/private-chef) dinner after the beach. Recently: [the Hawaiʻi Volcanoes National Park guide](/blog/hawaii-volcanoes-national-park-guide), [the Big Island itinerary guide](/blog/big-island-itinerary-guide) and [the Big Island snorkeling guide](/blog/big-island-snorkeling-guide).',
      'Looking to book rather than read? Dinner prices, dinners from $165 a guest and signature dinners and Stay Chef days are on the [private chef Big Island](/) page, and staffed villa parties for ten to seventy-five are [Big Island catering](/catering).',
    ],
  },
};
