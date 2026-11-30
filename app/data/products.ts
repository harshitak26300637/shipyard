export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner Kayak",
    price: 499,
    category: "Watercraft",
    description: "Lightweight touring kayak built for calm lakes and coastal bays.",
    inStock: true,
  },
  {
    id: "harbor-lantern",
    name: "Brass Harbor Lantern",
    price: 85,
    category: "Lighting",
    description: "Weather-resistant solid brass lantern with warm LED filament.",
    inStock: true,
  },
  {
    id: "deck-compass",
    name: "Mariners Deck Compass",
    price: 120,
    category: "Navigation",
    description: "Liquid-filled precision compass mounted in a mahogany box.",
    inStock: false,
  },
  {
    id: "canvas-duffel",
    name: "Waxed Canvas Sea Bag",
    price: 145,
    category: "Gear",
    description: "Water-repellent heavy-duty duffel with reinforced rope handles.",
    inStock: true,
  },
  {
    id: "tide-clock",
    name: "Atlantic Tide Clock",
    price: 65,
    category: "Instruments",
    description: "Tracks high and low lunar tides with a silent quartz movement.",
    inStock: true,
  },
  {
    id: "rigging-knife",
    name: "Stainless Rigging Knife",
    price: 55,
    category: "Tools",
    description: "Folding marine-grade steel blade with a built-in marlinespike.",
    inStock: true,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
