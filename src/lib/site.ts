export const site = {
  name: "NlivriLik",
  url: "https://nlivrilik.ma",
  appUrl: "https://www.appnlivrilik.ma",
  whatsappNumber: "212610336499",
  phoneDisplay: "+212 6 10 33 64 99",
  socials: {
    instagram: "https://www.instagram.com/nlivri_lik/",
    facebook: "https://www.facebook.com/profile.php?id=61575807004445",
    tiktok: "https://www.tiktok.com/@nlivrilikmaroc",
  },
} as const

// Main cities served — used for SEO keywords and JSON-LD areaServed.
export const cities = [
  "Casablanca",
  "Rabat",
  "Salé",
  "Fès",
  "Marrakech",
  "Tanger",
  "Meknès",
  "Oujda",
  "Kénitra",
  "Agadir",
  "Tétouan",
  "Témara",
  "Safi",
  "Mohammedia",
  "Khouribga",
  "El Jadida",
  "Béni Mellal",
  "Nador",
  "Taza",
  "Settat",
  "Berrechid",
  "Khémisset",
  "Larache",
  "Ksar El Kébir",
  "Guelmim",
  "Berkane",
  "Al Hoceïma",
  "Ouarzazate",
  "Errachidia",
  "Essaouira",
  "Chefchaouen",
  "Ifrane",
  "Laâyoune",
  "Dakhla",
  "Tiznit",
  "Taroudant",
] as const

// "Ksar El Kébir" -> "ksar-el-kebir" — used for /livraison-<slug> city pages.
export const citySlug = (city: string) =>
  city
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`
