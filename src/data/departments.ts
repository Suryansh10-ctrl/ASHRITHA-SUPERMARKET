export interface Department {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  description: string;
  secondaryNote: string;
  image: string;
  imageAlt: string;
  aspect: "wide" | "tall" | "square" | "standard";
  layoutVariant: "split-left" | "split-right" | "band";
}

export const departments: readonly Department[] = [
  {
    id: "produce",
    title: "Produce",
    shortLabel: "Fresh aisle",
    summary: "Everyday vegetables, leafy greens, and seasonal fruit for daily cooking.",
    description:
      "A bright, welcoming produce section built around the fresh ingredients households reach for most — greens, roots, herbs, and seasonal fruit laid out clearly so picking what looks right feels simple.",
    secondaryNote:
      "Arranged to keep everyday staples easy to spot alongside fresh additions that bring colour and variety to meals.",
    image: "/images/dept-produce.webp",
    imageAlt: "Illustrative photo of fresh leafy greens and vegetables displayed in woven market baskets.",
    aspect: "wide",
    layoutVariant: "band",
  },
  {
    id: "rice-and-pulses",
    title: "Rice and Pulses",
    shortLabel: "Pantry foundation",
    summary: "Staple grains, dals, lentils, and legumes for everyday home kitchens.",
    description:
      "The quiet backbone of familiar home cooking. Explore everyday rice varieties, lentils, beans, and pulses presented cleanly so restocking the kitchen shelf stays calm and straightforward.",
    secondaryNote:
      "Thoughtfully organised by staple family so households can gather the grains they rely on week after week.",
    image: "/images/dept-rice-pulses.webp",
    imageAlt: "Illustrative photo of uncooked rice grains, chickpeas, beans, and herbs in bowls on wood.",
    aspect: "standard",
    layoutVariant: "split-left",
  },
  {
    id: "dairy",
    title: "Dairy",
    shortLabel: "Chilled essentials",
    summary: "Chilled everyday milk, curd, and familiar dairy staples kept neatly organized.",
    description:
      "From morning tea and coffee to cooling bowls alongside dinner, the dairy aisle keeps everyday chilled essentials easy to browse in a calm, well-lit space.",
    secondaryNote:
      "Clearly grouped chilled shelves make routine top-ups quick whether you stop by for one item or a fuller basket.",
    image: "/images/dept-dairy.webp",
    imageAlt: "Illustrative photo of fresh milk in a plain glass bottle beside a morning bowl with figs.",
    aspect: "square",
    layoutVariant: "split-right",
  },
  {
    id: "cooking-essentials",
    title: "Cooking Essentials",
    shortLabel: "Everyday kitchen",
    summary: "Oils, spices, salts, and pantry basics that bring everyday dishes together.",
    description:
      "A warm, orderly aisle bringing together everyday cooking oils, aromatic whole and ground spices, flours, and flavour builders that form the heart of home kitchens.",
    secondaryNote:
      "Designed so familiar pantry favourites sit side by side without visual clutter.",
    image: "/images/dept-cooking-essentials.webp",
    imageAlt: "Illustrative photo of cooking oil in a glass bottle beside warm spices, turmeric, and herbs on a wooden table.",
    aspect: "tall",
    layoutVariant: "split-left",
  },
  {
    id: "snacks",
    title: "Snacks",
    shortLabel: "Tea-time & more",
    summary: "Light bites, nuts, dry goods, and familiar nibbles for breaks and gatherings.",
    description:
      "Whether setting out something alongside evening tea or keeping a jar on the counter for busy afternoons, the snacks aisle gathers comforting everyday treats in one approachable section.",
    secondaryNote:
      "A balanced mix of savoury and sweet staples suited to quiet afternoons and family tables alike.",
    image: "/images/dept-snacks.webp",
    imageAlt: "Illustrative photo of roasted nuts and crisp everyday snacks served in ceramic bowls.",
    aspect: "standard",
    layoutVariant: "split-right",
  },
  {
    id: "home-care",
    title: "Home Care",
    shortLabel: "Household upkeep",
    summary: "Practical cleaning supplies and everyday household essentials for calm living spaces.",
    description:
      "Keep the rest of the home running smoothly alongside the kitchen. This section gathers practical laundry, dishwashing, surface-care, and household basics clearly sorted for quick, confident visits.",
    secondaryNote:
      "Simple aisle organisation helps you pick up everyday upkeep items alongside your usual groceries.",
    image: "/images/dept-home-care.webp",
    imageAlt: "Illustrative photo of folded linen cloths, plain soap bars, and a natural wooden brush.",
    aspect: "wide",
    layoutVariant: "band",
  },
];
