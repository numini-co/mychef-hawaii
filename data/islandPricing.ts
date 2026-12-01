import type { IslandId } from './islands';
import { SEARCH_VOLUMES } from './offers';
import type { PhotoKey } from './photos';

/**
 * Island /pricing documents — the rate card with unique stills and FAQs.
 * Distinct from /private-chef-cost (the fee-stack explainer).
 * Title + H1 are structurally different per island (corridor / stage / offer),
 * not a “What a night costs on {Island}” token swap.
 */

export interface IslandPricingPage {
  h1: string;
  title: string;
  description: string;
  lede: string;
  kicker: string;
  photo: PhotoKey;
  body: string[];
  faqs: { q: string; a: string }[];
}

export const islandPricing: Record<IslandId, IslandPricingPage> = {
  oahu: {
    h1: 'Oahu private chef cost — signature dinners $195–$290 a guest, Stay Chef from $1,250.',
    title: 'Oahu Private Chef Cost | $195–$290 a Guest | myCHEF',
    description:
      'What a private chef costs on Oahu: $195–$290 a guest with groceries inside, Date Night from $675, Stay Chef from $1,250 a day. Service and GET itemized.',
    lede:
      'USD. Line by line. Signature dinners $195–$290 a guest. Stay Chef from $1,250 a day. The written quote is the confirmed total.',
    kicker: 'Oʻahu · Rate card',
    photo: 'pricingOahu',
    body: [
      `Groceries sit inside the dinner band. Stay Chef groceries are billed at cost.`,
      'Kahala, Ko Olina, Kailua, and Waikīkī residences with kitchens are base. North Shore is a published surcharge. After the band: 20% service, GET up to 4.712%, 50% deposit. Gratuity is voluntary.',
      'The fee-stack explainer is on the private chef cost page.',
    ],
    faqs: [
      {
        q: 'Are groceries included?',
        a: 'Two models, never blended. On a Signature or per-guest dinner ($195–$290 a guest on Oʻahu), food and grocery procurement sit inside the published band — there is no separate “+ groceries” line. On a Stay Chef, multi-day or weekly-cook booking (from $1,250 a day), it is the chef fee plus groceries at cost, with original merchant receipts and zero markup.',
      },
      {
        q: 'Is a North Shore dinner priced like a town one?',
        a: 'The food band holds. Travel is a published surcharge.',
      },
      {
        q: 'Does a Honolulu weekly cook use the Signature grocery model?',
        a: 'No. Signature dinners ($195–$290 a guest) keep groceries inside the band. A Kahala or Honolulu weekly cook day is the chef fee plus groceries at cost, same dual-model as Stay Chef from $1,250 a day. We do not fold a household week into a visitor night.',
      },
      {
        q: 'Is a tower COI a surcharge on this Oʻahu card?',
        a: 'No. Freight windows and building COIs are logistics, not a hidden food line. Town and west signature dinners stay $195–$290 a guest. North Shore remains the published drive surcharge on the coverage map. 20% service and GET up to 4.712% still print after the band.',
      },
      {
        q: 'Does a Honolulu dinner share a travel line with Ko Olina or the North Shore?',
        a: 'Town residences and Ko Olina villas are base, so no drive fee. North Shore and Turtle Bay add a published surcharge from $75 beside Signature $195–$290. A Ko Olina week is Stay Chef from $1,250 a day, groceries at cost. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required.',
      },
      {
        q: 'Weekly household service or one visitor night — which Oʻahu line is that?',
        a: 'Residents book a standing week from $450, groceries at cost, with leftovers labeled. A visitor night is Signature $195–$290, shop inside that band. Several visitor days are Stay Chef from $1,250 a day, groceries at cost. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required.',
      },
      {
        q: 'Does a Ko Olina week use the same shop run as a Honolulu dinner?',
        a: 'No. A Ko Olina Stay Chef week from $1,250 a day is provisioned on the west side, not by a Honolulu grocery loop. A town Signature night at $195–$290 shops for that dinner only, groceries inside the band. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required.',
      },
      {
        q: 'How does someone start a hire from this Oʻahu pricing page?',
        a: 'Open [private chef Oahu](/), then send the street, dates, and headcount on [the quote form](/quote). Signature $195–$290 a guest. Stay Chef from $1,250 a day. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required. Desk: quotes@mychef-hawaii.com or +1 808 468 7748.',
      },
    ],
  },
  maui: {
    h1: 'Maui private chef cost — Wailea and West Maui, $225–$375 a guest.',
    title: 'Maui Private Chef Cost | $225–$375 a Guest | myCHEF',
    description:
      'Private chef Maui cost: $225–$375 a guest with groceries inside the band, Stay Chef from $1,550 a day. 20% service and GET print as their own lines.',
    lede:
      'USD. Line by line. Signature dinners $225–$375 a guest. Stay Chef from $1,550 a day. Saturday West Maui traffic is planned into arrival, not hidden in the band.',
    kicker: 'Maui · Rate card',
    photo: 'pricingMaui',
    body: [
      'Wailea, Kapalua, Kāʻanapali, and Makena are base. Upcountry is a published surcharge.',
      'After the band: 20% service, GET up to 4.712%, 50% deposit.',
      'How a private chef Maui cost is built, line by line. A Signature villa dinner is priced per guest, $225–$375, and that band already holds the grocery run, the cooking, plated service at your table, and the cleanup of the kitchen. Where a menu lands inside the band depends on the courses and the produce it asks for: a family dinner after a beach day sits nearer the low end, while a longer tasting with premium fish sits nearer the top. As plain arithmetic, eight guests at the low end is 8 × $225 = $1,800 for the food line before anything else prints.',
      'Two lines then follow the food, each on its own row: a 20% service charge and Hawaiʻi GET up to 4.712%. Upcountry addresses such as Kula and Pāʻia add a travel surcharge from $75; Wailea, Makena, Kāʻanapali, and Kapalua do not. Gratuity is never required. A 50% deposit holds the date once you accept the written quote, and that quote is the confirmed total for your night, not this page.',
      'A villa stay of three to seven days is usually written as Stay Chef, from $1,550 a day, rather than as a string of Signature nights, because the chef and assistant cook across the stay instead of shopping for one dinner at a time. On Stay Chef the chef fee and groceries are separate: groceries are billed at cost with the original receipts and no markup. Whale season, December to March, fills Wailea and West Maui kitchens sooner but does not change the band. To get a number for your dates, open [private chef Maui](/) for what the night looks like, or send the villa address, dates, and headcount on [the quote form](/quote).',
    ],
    faqs: [
      {
        q: 'Private chef Maui cost — what is the published band?',
        a: 'Signature villa dinners are $225–$375 a guest with groceries inside that band. Stay Chef weeks start from $1,550 a day with groceries at cost and receipts. Then 20% service and Hawaiʻi GET up to 4.712% print once. Request a written quote on [the quote form](/quote); the island overview is [private chef Maui](/).',
      },
      {
        q: 'Are groceries included?',
        a: 'Two models, never blended. On a Signature or per-guest dinner ($225–$375 a guest on Maui), food and grocery procurement sit inside the published band — no separate “+ groceries” line. On a Stay Chef, multi-day or weekly-cook booking (from $1,550 a day), it is the chef fee plus groceries at cost, with original merchant receipts and zero markup.',
      },
      {
        q: 'Is Wailea cheaper than Kāʻanapali?',
        a: 'Same signature band. The Saturday drive is planned into arrival.',
      },
      {
        q: 'Is this villa-week band a competitor midpoint?',
        a: 'No. Wailea and West Maui share signature dinners at $225–$375 a guest. A midpoint that folds service into food is not this card. 20% service and Hawaiʻi GET up to 4.712% print after the band. We publish our premium; we do not rank other kitchens.',
      },
      {
        q: 'Signature night or Stay Chef week — which line am I on?',
        a: 'Signature is the hero per-guest night ($225–$375, groceries inside the band). Stay Chef from $1,550 a day is the multi-day cook with groceries at cost. They never blend.',
      },
      {
        q: 'Why is a villa week priced as a day, not four Wailea dinners?',
        a: 'A three-to-seven-day house uses Stay Chef from $1,550 a day: chef and assistant, one meal, groceries at cost with receipts. Four Signature nights at $225–$375 a guest are a different bill. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required. Put the dates on [the quote form](/quote).',
      },
      {
        q: 'Why does the Maui guest band sit above the Oʻahu card?',
        a: 'Maui Signature is $225–$375 a guest for Wailea and West Maui villa weeks. Oʻahu Signature is $195–$290. That gap is the published Maui card, not a silent add-on. Groceries stay inside the Maui dinner. Stay Chef from $1,550 a day. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required.',
      },
      {
        q: 'Is an Upcountry night the same travel line as West Maui?',
        a: 'No. Wailea, Kāʻanapali, Kapalua, and Makena are base. Saturday West Maui traffic is planned into arrival, not billed. Upcountry, including Kula and Pāʻia, adds a surcharge from $75. Food stays $225–$375. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required.',
      },
      {
        q: 'Does whale season raise what a Maui hire costs?',
        a: 'No. December through March fills Wailea and West Maui kitchens sooner. Signature stays $225–$375 a guest. Stay Chef stays from $1,550 a day. Ask when the house is held, via [private chef Maui](/) and [the quote form](/quote). 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required.',
      },
    ],
  },
  kauai: {
    h1: 'Kauai private chef cost — $225–$375 a guest on both shores, by inquiry.',
    title: 'Kauai Private Chef Cost | $225–$375, Both Shores | myCHEF',
    description:
      'What a private chef costs on Kauaʻi: $225–$375 a guest, Date Night $975–$1,425, Stay Chef from $1,650 a day. By inquiry, with every fee itemized.',
    lede:
      'USD. Line by line. Signature dinners $225–$375 a guest — Maui-class. Stay Chef from $1,650 a day. Inquiry: a band is not a live instant-booking button.',
    kicker: 'Kauaʻi · Rate card',
    photo: 'pricingKauai',
    body: [
      `Līhuʻe and Kapaʻa are base. Both shores are a published surcharge.`,
      'Princeville, Hanalei, Poʻipū. Bridge weather reschedules rather than forfeits. After the band: 20% service, GET up to 4.712%.',
      'We will not hold a fake roster.',
    ],
    faqs: [
      {
        q: 'Are groceries included?',
        a: 'Two models, never blended, even at inquiry. On a Signature or per-guest dinner ($225–$375 a guest on Kauaʻi), food and grocery procurement sit inside the published band — no separate “+ groceries” line. On a Stay Chef, multi-day or weekly-cook booking (from $1,650 a day), it is the chef fee plus groceries at cost, with original merchant receipts and zero markup.',
      },
      {
        q: 'Does a closed bridge change the band?',
        a: 'The food band holds. We reschedule.',
      },
      {
        q: 'Can I book this Kauaʻi band instantly?',
        a: 'No. Signature dinners $225–$375 a guest and Stay Chef from $1,650 a day are inquiry floors. We staff the estate when a crew exists. A published band is not a confirmation. Send dates on the quote form. 20% service and GET up to 4.712% print after the food.',
      },
      {
        q: 'Date Night $975–$1,425 or the Signature band on Kauaʻi?',
        a: 'Two seats use Date Night as a fixed evening. A family list uses Signature $225–$375 a guest, groceries inside that band. Stay Chef from $1,650 a day bills groceries at cost. 20% service and Hawaiʻi GET up to 4.712% print after the food. They never blend.',
      },
      {
        q: 'Can the 50% deposit land before Kauaʻi confirms a crew?',
        a: 'No. A 50% deposit locks a date only after you accept a written total, and only when a crew exists. Signature dinners $225–$375 and Stay Chef from $1,650 stay starting prices until then, not a hold. 20% service and Hawaiʻi GET up to 4.712% print on that total. Gratuity never required. Ask on [the quote form](/quote).',
      },
      {
        q: 'North Shore Hanalei or South Shore Poʻipū — what travel line prints?',
        a: 'Both shores add $50–$75 off the Līhuʻe and Kapaʻa base. The dinner stays $225–$375. Hanalei also carries the bridge clause: weather reschedules the night and does not forfeit a deposit. Poʻipū has no bridge. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required.',
      },
      {
        q: 'Does Date Night $975–$1,425 include the Hanalei drive?',
        a: 'No. That figure is a fixed evening for two, groceries inside it. Hanalei, Princeville, and Poʻipū still add the shore line, $50–$75. A retreat list uses Signature $225–$375 a guest instead. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required.',
      },
      {
        q: 'How is a multi-day Kauaʻi retreat stay written?',
        a: 'As Stay Chef from $1,650 a day, groceries at cost with receipts, plus the shore line of $50–$75. It is not a stack of Date Night invoices. We confirm only when a crew exists. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required. Send dates on [the quote form](/quote). Overview: [Kauai private chef](/).',
      },
    ],
  },
  bigisland: {
    h1: 'Big Island private chef cost — Kona–Kohala signature dinners $210–$325 a guest.',
    title: 'Big Island Private Chef Cost | $210–$325 a Guest | myCHEF',
    description:
      'What a private chef costs on the Big Island: dinners from $165, signature $210–$325 a guest, Stay Chef from $1,450 a day. Hilo quoted separately.',
    lede:
      'USD. Line by line. Signature dinners $210–$325 a guest. Stay Chef from $1,450 a day. West-side first. Hilo is not a west-side round trip.',
    kicker: 'Hawaiʻi Island · Rate card',
    photo: 'pricingBigisland',
    body: [
      'Kona–Kohala is base. Waimea and Hāmākua are a surcharge. Ironman weeks change lodging, not a hidden fee.',
      'After the band: 20% service, GET up to 4.712%.',
      'How a private chef Big Island cost is built, line by line. A signature villa dinner on the west side is priced per guest, $210–$325, and that band already holds the grocery run, the cooking, plated service at your table, and the cleanup of the kitchen. Where a menu lands inside the band depends on the courses and the produce it asks for: a family dinner after a beach day in Waikoloa sits nearer the low end, while a longer Kohala Coast tasting with premium fish sits nearer the top. A simpler dinner from $165 a guest fits when the table and the kitchen are smaller. The minimum party is six. As plain arithmetic, eight guests at the low end of the signature band is 8 × $210 = $1,680 for the food line before anything else prints.',
      'Two lines then follow the food, each on its own row: a 20% service charge and Hawaiʻi GET up to 4.712%. Kailua-Kona, Keauhou, Waikoloa, Mauna Lani, and the other Kohala Coast resort communities are base. Waimea and Hāmākua add a travel surcharge from $75. Hilo and Volcano are quoted as their own day with their own crew, never folded into a west-side dinner. When the guest list needs floor staff, servers are $80 an hour and a sous chef $105 an hour, with four- to five-hour minimums. Gratuity is never required. A 50% deposit holds the date once you accept the written quote, and that quote is the confirmed total for your night, not this page.',
      'A villa stay of three to seven days is usually written as Stay Chef, from $1,450 a day, rather than as a string of signature nights, because the chef and assistant cook across the stay instead of shopping for one dinner at a time. On Stay Chef the chef fee and groceries are separate: groceries are billed at cost with the original receipts and no markup. A dinner for two or an elopement is a fixed event from $825. Ironman week in October and the Kona Coffee Festival in November fill west-side kitchens sooner but do not change the band. To get a number for your dates, open [private chef Big Island](/) for what the night looks like, or send the villa address, dates, and headcount on [the quote form](/quote).',
    ],
    faqs: [
      {
        q: 'Private chef Big Island cost — what is the published band?',
        a: 'Signature villa dinners on the Kona–Kohala side are $210–$325 a guest with groceries inside that band, and a simpler dinner starts from $165 a guest. Stay Chef stays start from $1,450 a day with groceries at cost and receipts. Then 20% service and Hawaiʻi GET up to 4.712% print once. Waimea and Hāmākua add from $75; Hilo is its own quote. Request a written quote on [the quote form](/quote); the island overview is [private chef Big Island](/).',
      },
      {
        q: 'Are groceries included?',
        a: 'Two models, never blended. On a Signature or per-guest dinner ($210–$325 a guest, Table from $165), food and grocery procurement sit inside the published band — no separate “+ groceries” line. On a Stay Chef, multi-day or weekly-cook booking (from $1,450 a day), it is the chef fee plus groceries at cost, with original merchant receipts and zero markup.',
      },
      {
        q: 'Is a Hilo dinner priced like a Kona one?',
        a: 'No. East side is a dedicated day with its own travel line.',
      },
      {
        q: 'Should I book the from-$165 dinner or a signature dinner on the west side?',
        a: 'The from-$165 dinner is the open west-side table. Signature dinners at $210–$325 are the usual Kona–Kohala villa night. Stay Chef inquiry from $1,450 a day bills groceries at cost. They never blend. 20% service and Hawaiʻi GET up to 4.712% print after the food. A band is not instant booking. Card: this page.',
      },
      {
        q: 'Does Ironman week change this west-side tariff?',
        a: 'No. Signature dinners stay $210–$325 a guest. Stay Chef stays from $1,450 a day. Ironman compresses lodging and crew days — it is not a hidden food line. Flag those dates on the quote form. East side remains a dedicated day.',
      },
      {
        q: 'Should I book the from-$165 dinner or a signature dinner for a Kohala estate?',
        a: 'Usually no. The from-$165 dinner is the open west-side table. A Kohala estate dinner is a signature dinner at $210–$325 a guest, groceries inside that band. Servers, when the list needs them, are $80 an hour. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required. Inquiry, not instant booking.',
      },
      {
        q: 'Why does Big Island pricing start in Kona and Kohala, not Hilo?',
        a: 'The base day is the west side, Kona through the Kohala Coast, signature dinners at $210–$325 a guest. Waimea and Hāmākua add a surcharge from $75. A Hilo address is not a stop on that same west-side day. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required.',
      },
      {
        q: 'How is an east-side Hilo day quoted apart from a Kona dinner?',
        a: 'As its own day, with travel on its own line. A Kona-to-Hilo round trip is not folded into signature dinners at $210–$325. A multi-day east-side stay can use Stay Chef from $1,450, groceries at cost. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required. Still by inquiry.',
      },
      {
        q: 'What changes when a Kona dinner becomes a group?',
        a: 'A larger list leaves the from-$165 dinner for signature dinners at $210–$325 a guest, groceries inside. A sous chef is $105 an hour when the kitchen needs one. Multi-day groups use Stay Chef from $1,450 a day. 20% service and Hawaiʻi GET up to 4.712%. 50% deposit. Gratuity never required. Send the count on [the quote form](/quote). See [private chef Big Island](/).',
      },
    ],
  },
};
