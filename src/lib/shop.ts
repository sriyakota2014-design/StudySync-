export type ShopItem = {
  id: string;
  name: string;
  blurb: string;
  price: number;
  kind: "Hat" | "Accessory" | "Outfit";
};

export const shopItems: ShopItem[] = [
  { id: "glasses_round", name: "Study Glasses", blurb: "Round specs for serious focus.", price: 30, kind: "Accessory" },
  { id: "scarf_mint", name: "Mint Scarf", blurb: "Cozy knit for winter study nights.", price: 45, kind: "Accessory" },
  { id: "hat_wizard", name: "Wizard Hat", blurb: "For casting spells on hard homework.", price: 70, kind: "Hat" },
  { id: "crown_gold", name: "Gold Crown", blurb: "Worn by streak royalty.", price: 120, kind: "Hat" },
  { id: "boba_cup", name: "Boba Cup", blurb: "A little treat between lessons.", price: 55, kind: "Accessory" },
  { id: "cape_star", name: "Starlight Cape", blurb: "Sparkles when you finish a test.", price: 150, kind: "Outfit" },
];
