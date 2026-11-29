import { html } from "yeti-js";
import { type ProductSectionConfig } from "../ProductSection/ProductSection.ts";

export const CORE_COLLECTION_CONFIG: ProductSectionConfig = {
  id: "core",
  title: "New Unions Core Collection",
  description: html`
    Unique and affordable bridal gowns and jumpsuits sized 0 to 30,
    offered in Ivory & Black. These gowns can be ordered to your size,
    or sold directly off the rack for you to take home the same day!
  `,
  price: { min: 500, max: 1699 },
  images: [
    {
      src: "/img/core/Corsetgownwithscarf.jpg",
      alt: "Model in a strapless ivory corset gown with a scarf draped at the neck",
      caption: "This classic strapless corset gown with a modern neckline looks amazing on anybody.",
    },
    {
      src: "/img/core/Blackweddingdress_2.jpg",
      alt: "Model in a black lace ballgown with sheer sleeves and a black veil",
      caption: "A huge majority of our stock can be ordered in black! A black wedding gown is great for brides looking for something different. This gown also can be ordered in ivory.",
    },
    {
      src: "/img/core/TeaLengthGown.jpg",
      alt: "Model in an off-the-shoulder ivory tea-length gown with a full skirt",
      caption: "Are you a second time bride, or just looking for something more casual? A tea length gown is something so easy, and this one has pockets!",
    },
    {
      src: "/img/core/Jaquard_Ballgown_1.jpg",
      alt: "Model in an off-the-shoulder ivory jacquard ballgown with a long veil",
      caption: "This jacquard ballgown is the perfect princess moment while being slightly less traditional.",
    },
    {
      src: "/img/core/Jaquard_Ballgown_2.jpg",
      alt: "Closer view of the corset bodice on an off-the-shoulder ivory jacquard ballgown",
      caption: "The corset bodice on this gown is truly secure and so flattering.",
    },
    {
      src: "/img/core/off-shoulder-jumpsuit-bouquet.jpg",
      alt: "Model in an off-the-shoulder ivory wide-leg jumpsuit, holding a pink and green bouquet",
      caption: "Looking for bridal jumpsuits? Our selection is one of the largest.",
    },
    {
      src: "/img/core/See_Through_Jumpsuit.jpg",
      alt: "Model in a lace bridal jumpsuit with sheer long sleeves",
      caption: "This lace bridal jumpsuit with sleeves is gorgeous on, and unique enough to be your main look, or even a second one for the night to dance in.",
    },
    {
      src: "/img/core/FullybeadedGown_1.jpg",
      alt: "Model in a strappy, all-over beaded fit and flare gown",
      caption: "Looking for some sparkle? This fit and flare strappy all beaded gown is a disco queen’s dream.",
    },
    {
      src: "/img/core/Lace_Sheath_withsleeves_2.jpg",
      alt: "Model in an off-the-shoulder crochet lace fit and flare gown with bell sleeves",
      caption: "A lover of all things lace? This crochet lace fit and flare gown with bell sleeves is a cottagecore bride’s dream.",
    },
    {
      src: "/img/core/LaceBack_2.jpg",
      alt: "Back view of a gown with a sheer lace back and buttons down the center",
      caption: "The lace back to this gown shows just enough skin while also keeping the intricate details of buttons down the back.",
    },
    {
      src: "/img/core/Floral_Offshoulder_Fitandflare.jpg",
      alt: "Model in a fit and flare gown with a floral off-the-shoulder neckline",
      caption: "This floral off shoulder fit and flare is a gorgeous unexpected detail.",
    },
    {
      src: "/img/core/LiquidSatinDresswithoverskirt_1.jpg",
      alt: "Model in an off-the-shoulder liquid satin gown with a front slit, spreading out a shiny overskirt",
      caption: "Liquid satin? This gown with an overskirt shines in the light, and is stunningly unique. It can also be ordered in peacock blue, brown, and red!",
    },
    {
      src: "/img/core/Lacefitandflare.jpg",
      alt: "Model in a lace mermaid gown with a long lace-trimmed veil",
      caption: "This lace mermaid has a train with detail that you have to experience in person.",
    },
    {
      src: "/img/core/Satin_Jumpsuit_1.jpg",
      alt: "Model in a long-sleeved satin jumpsuit with a wrap neckline and a beaded belt",
      caption: "This satin jumpsuit is so soft and perfect for a winter bride.",
    },
    {
      src: "/img/core/Sweetheart_Ballgown_1.jpg",
      alt: "Model in a strapless sweetheart ballgown with a full skirt and a long veil",
      caption: "This sweetheart ballgown with a pearl detail is a minimalist bride’s dream, with just a touch of detail.",
    },
    {
      src: "/img/core/SequinChampagneGown_withCape1.jpg",
      alt: "Model in a champagne sequin A-line gown with a plunging neckline and a sheer cape",
      caption: "This champagne beaded A-line is for the dancing queen! This dress is limited in availability.",
    },
    {
      src: "/img/core/LaceTopGownwithStraps_1.jpg",
      alt: "Model in a fitted gown with a plunging lace bodice, straps, and a long veil",
      caption: "With just a touch of lace, this gown is for the bride who enjoys being the center stage. This dress is limited in availability.",
    },
    {
      src: "/img/core/Aline_SoftSatin_WithVeil.jpg",
      alt: "Model in a soft satin A-line gown with a sheer ruffle-edged veil",
      caption: "The softest satin A-line pairs great with a ruffle veil.",
    },
    {
      src: "/img/core/FitandFlare_Offtheshouler.jpg",
      alt: "Model in an off-the-shoulder mermaid gown with a folded neckline",
      caption: "Looking for off the shoulder detail? This mermaid has it all, and also can be ordered in black.",
    },
    {
      src: "/img/core/Lace_Jumpsuit.jpg",
      alt: "Model in a sleeveless bridal jumpsuit with a sparkling lace bodice",
      caption: "A lace bridal jumpsuit? This one has just the right amount of sparkle.",
    },
    {
      src: "/img/core/AllOverLaceDress_withDetachablesleeves.jpg",
      alt: "Model in a fitted gown with a plunging neckline, covered in leafy lace over a champagne underlay, with sheer detachable lace sleeves and a long lace-trimmed veil",
      caption: "This lace dress with a sparkle champagne underlay will steal the show. We also love the detachable sleeves.",
    },
    {
      src: "/img/core/ArchedNeckLacedress.jpg",
      alt: "Model in a strapless lace fit and flare gown with an arched neckline, a sheer boned corset bodice, and long sheer lace gloves",
      caption: "This arched neckline lace corset dress is a new take on a classic silhouette.",
    }
  ],
};
