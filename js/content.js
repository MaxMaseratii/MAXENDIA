/* =====================================================================
   MAXENDIA · MODEL PAGE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the page.
   - Text is bilingual: { es: "...", en: "..." }
   - Photos: drop files into /images/... using the exact file names
     below. Any photo that is missing shows an elegant placeholder.
   - Everything marked  TODO  is a placeholder waiting for real info.
   ===================================================================== */

window.MODEL = {
  /* TODO: real name. "first" is shown huge in the hero. */
  name: { first: "", last: "" },
  /* Shown big in the hero while name is empty (2 lines, 2nd in gold italic) */
  heroTitle: {
    es: ["La nueva cara", "de México"],
    en: ["The new face", "of Mexico"],
  },

  /* TODO: confirm city */
  based: { es: "Ciudad de México", en: "Mexico City" },

  tagline: {
    es: "La nueva cara de México",
    en: "The new face of Mexico",
  },

  /* TODO: replace with her real bio */
  bio: {
    es: "Nacida y criada en México, es una de las nuevas promesas de la moda latinoamericana. Su presencia en cámara combina fuerza, elegancia y una mirada imposible de olvidar. Hoy trabaja editorial, pasarela y campañas, y está lista para el escenario internacional.",
    en: "Born and raised in Mexico, she is one of the rising names in Latin American fashion. On camera she brings strength, elegance and a gaze you don't forget. She works editorial, runway and campaigns, and is ready for the international stage.",
  },

  /* TODO: real measurements. Metric + imperial shown side by side. */
  stats: [
    { label: { es: "Altura", en: "Height" }, metric: "178 cm", imperial: "5'10\"" },
    { label: { es: "Busto", en: "Bust" }, metric: "81 cm", imperial: "32\"" },
    { label: { es: "Cintura", en: "Waist" }, metric: "61 cm", imperial: "24\"" },
    { label: { es: "Cadera", en: "Hips" }, metric: "89 cm", imperial: "35\"" },
    { label: { es: "Calzado", en: "Shoes" }, metric: "25 MX", imperial: "8 US" },
    { label: { es: "Cabello", en: "Hair" }, metric: { es: "Castaño oscuro", en: "Dark brown" } },
    { label: { es: "Ojos", en: "Eyes" }, metric: { es: "Café", en: "Brown" } },
  ],

  /* HERO: big opening photo. heroPosition moves the crop (x y). */
  hero: "images/hero.jpg",
  heroPosition: "center 4%",

  /* Photo next to the bio */
  profileImg: "images/profile.jpg",

  /* PORTFOLIO: drop 01.jpg ... 12.jpg into images/portfolio/
     shape: "tall" | "wide" | "square" controls the grid tile */
  portfolio: [
    { src: "images/portfolio/01.jpg", shape: "tall",   caption: "Editorial" },
    { src: "images/portfolio/02.jpg", shape: "tall",   caption: "Beauty" },
    { src: "images/portfolio/03.jpg", shape: "tall",   caption: "Studio" },
    { src: "images/portfolio/04.jpg", shape: "wide",   caption: "Black & White" },
    { src: "images/portfolio/05.jpg", shape: "tall",   caption: "Studio" },
    { src: "images/portfolio/06.jpg", shape: "tall",   caption: "Couture" },
    { src: "images/portfolio/07.jpg", shape: "tall",   caption: "Studio" },
    { src: "images/portfolio/08.jpg", shape: "wide",   caption: "Portrait" },
    { src: "images/portfolio/09.jpg", shape: "wide",   caption: "Color" },
  ],

  /* OFF DUTY: personal, natural moments shown as polaroids */
  digitalsTitle: { es: "Fuera de cámara", en: "Off duty" },
  digitalsSub: { es: "Momentos personales", en: "Personal moments" },
  digitals: [
    { src: "images/digitals/01.jpg", caption: { es: "Ciudad de México", en: "Mexico City" } },
    { src: "images/digitals/02.jpg", caption: { es: "Cumpleaños", en: "Birthday" } },
    { src: "images/digitals/03.jpg", caption: { es: "Noche", en: "Night out" } },
    { src: "images/digitals/04.jpg", caption: { es: "Flores", en: "Flowers" } },
  ],

  /* BACKSTAGE: behind-the-scenes shots (wide one first looks best) */
  backstage: [
    { src: "images/backstage/02.jpg", caption: { es: "En cámara", en: "On camera" } },
    { src: "images/backstage/01.jpg", caption: { es: "En el set", en: "On set" } },
  ],

  /* TODO: real highlights (or delete lines). Keep it short. */
  highlights: [
    { year: "2026", title: { es: "Editorial de portada", en: "Cover editorial" }, where: "Revista — TBD" },
    { year: "2026", title: { es: "Pasarela", en: "Runway" }, where: "Mercedes-Benz Fashion Week México — TBD" },
    { year: "2025", title: { es: "Campaña", en: "Campaign" }, where: "Marca — TBD" },
  ],

  /* Optional showreel. Put an .mp4 in images/ or leave "" to hide. */
  video: "",

  /* STRIPE
     Paste Stripe Payment Links (buy.stripe.com/...) into buyUrl / joinUrl.
     mode "demo": Buy buttons open a pretend cart + checkout (no money,
     no Stripe account). Switch to "test" or "live" once real links exist.
     While mode is "test", use TEST-mode links (they contain "test_") and a
     "TEST MODE" ribbon shows on the site. Test card: 4242 4242 4242 4242.
     After-payment redirects to set on each Payment Link in Stripe:
       perfume  -> https://maxendia.com/gracias.html
       premium  -> https://maxendia.com/privado.html   */
  stripe: { mode: "demo" }, /* "demo" = visual mock checkout, no Stripe at all */

  /* PERFUME LINE — her own fragrances.
     buyUrl: paste the checkout link (Stripe Payment Link, Whop, Shopify…).
     Empty buyUrl = button says "Próximamente / Coming soon".
     Photos: images/perfume/<file>.jpg (square, bottle on plain background). */
  perfume: {
    brand: "MAXENDIA PARFUMS", /* TODO: confirm brand name */
    intro: {
      es: "Su propia línea de fragancias. Creada en México, pensada para el mundo.",
      en: "Her own fragrance line. Created in Mexico, made for the world.",
    },
    products: [
      {
        name: "Noir de Oaxaca", /* TODO: real product */
        notes: { es: "Cacao · Ámbar · Vainilla negra", en: "Cacao · Amber · Black vanilla" },
        size: "50 ml", price: "$1,890 MXN",
        img: "images/perfume/01.jpg", buyUrl: "",
      },
      {
        name: "Flor de Tulum",
        notes: { es: "Jazmín · Coco · Sal marina", en: "Jasmine · Coconut · Sea salt" },
        size: "50 ml", price: "$1,690 MXN",
        img: "images/perfume/02.jpg", buyUrl: "",
      },
      {
        name: "Agave Rosé",
        notes: { es: "Rosa · Agave · Almizcle blanco", en: "Rose · Agave · White musk" },
        size: "50 ml", price: "$1,790 MXN",
        img: "images/perfume/03.jpg", buyUrl: "",
      },
    ],
  },

  /* PREMIUM / PAID PHOTOS
     Only blurred PREVIEWS live on this site. The full sets must be
     delivered by the payment platform (a static site cannot lock files).
     joinUrl: membership / purchase link. Empty = "Coming soon". */
  premium: {
    price: { es: "$199 MXN / mes", en: "$199 MXN / month" }, /* TODO */
    joinUrl: "",
    perks: [
      { es: "Sesiones exclusivas en alta resolución", en: "Exclusive high-resolution shoots" },
      { es: "Detrás de cámaras y backstage", en: "Behind the scenes and backstage" },
      { es: "Acceso anticipado a nuevos lanzamientos de perfume", en: "Early access to new perfume launches" },
    ],
    /* Full photos shown on privado.html after payment.
       Host them OUTSIDE this public repo (e.g. Cloudinary, Bunny, S3)
       and paste their URLs here. */
    gallery: [],
    previews: [
      "images/portfolio/05.jpg",
      "images/portfolio/04.jpg",
      "images/portfolio/07.jpg",
      "images/portfolio/03.jpg",
    ],
  },

  /* TODO: real contact details */
  contact: {
    email: "booking@maxendia.com",
    instagram: "maxendia",       /* handle without @ */
    agency: "MAXENDIA Management",
    whatsapp: "",                /* e.g. "5215512345678", or "" to hide */
  },
};
