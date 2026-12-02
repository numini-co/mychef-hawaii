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
      'New this month: [the Oʻahu family vacation guide](/blog/oahu-family-vacation-guide) — where families stay, Hanauma Bay, Diamond Head and Pearl Harbor bookings, beaches by season and a [private chef Honolulu](/private-chef) dinner with kids’ plates at the rental. Recently: [the Oʻahu golf courses guide](/blog/oahu-golf-courses-guide), [the Oʻahu whale watching guide](/blog/oahu-whale-watching-guide) and [the Oʻahu sunset dinner guide](/blog/oahu-sunset-dinner-guide).',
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
      'New this month: [the Maui snorkeling guide](/blog/maui-snorkeling-guide) — Molokini by boat, Honolua Bay, Kāʻanapali, Mākena and ʻĀhihi-Kīnaʻu, winter surf, mineral sunscreen and a [personal chef Maui](/private-chef) dinner after the reef. Recently: [Maui in January](/blog/maui-in-january-guide), [the Maui golf trip guide](/blog/maui-golf-trip-guide) and [the Maui villa rental guide](/blog/maui-villa-rental-guide).',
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
      'New this month: [Kauaʻi in January](/blog/kauai-in-january-guide) — NOAA weather normals, North Shore rain and surf, sunny Poʻipū, peak whales, Hāʻena and Waimea Canyon bookings and a [personal chef Kauai](/private-chef) dinner at the house. Recently: [the Kauaʻi whale watching guide](/blog/kauai-whale-watching-guide), [the Kauaʻi golf trip guide](/blog/kauai-golf-trip-guide) and [New Year’s Eve on Kauaʻi](/blog/new-years-eve-kauai-dinner-guide).',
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
      'New this month: [the Big Island itinerary guide](/blog/big-island-itinerary-guide) — 5, 7 and 10 day plans, where to base, Kona to Hilo drive times, the volcano and Maunakea, and a [private chef Kona](/private-chef) dinner after the long days. Recently: [the Big Island snorkeling guide](/blog/big-island-snorkeling-guide), [the Big Island whale watching guide](/blog/big-island-whale-watching-guide) and [the Kohala Coast restaurants guide](/blog/kohala-coast-restaurants-guide).',
      'Looking to book rather than read? Dinner prices, dinners from $165 a guest and signature dinners and Stay Chef days are on the [private chef Big Island](/) page, and staffed villa parties for ten to seventy-five are [Big Island catering](/catering).',
    ],
  },
};
