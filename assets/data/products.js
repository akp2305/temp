/**
 * ====================================================================
 * Anisha Khanduja Studio - Artworks Data File (products.js)
 * ====================================================================
 * Single source of truth for all artworks in the gallery, modals, and exhibitions.
 * Sourced directly from the official Studio Art Catalogue.
 */

const STUDIO_PRODUCTS = [
  // --------------------------------------------------------------------
  // LINOCUT RELIEF PRINTS
  // --------------------------------------------------------------------
  {
    id: "moon",
    slug: "moon",
    title: "Moon",
    category: "linocut",
    theme: "Symbols",
    year: "2026",
    medium: "Linocut on paper",
    paper: "300gsm Handcrafted Indian Khadi Cotton Rag Paper",
    dimensions: "Frame: 20 × 17 cm · Print: 8.2 × 6.7 cm",
    frameDimensions: "20 × 17 cm",
    printDimensions: "8.2 × 6.7 cm",
    edition: "Limited Edition of 6",
    editionSize: 6,
    timeTaken: "3 hours · Hand carving and printing",
    story: "Moon is a small linocut print that began as a rough idea carved into a block. It is the first piece in a series made for Shiva, and the moon was chosen as the softest way in. Small in scale, it carries the whole series.",
    status: "available",
    images: [
      "assets/img/prints/moon.jpg"
    ]
  },
  {
    id: "ordinary-objects-1",
    slug: "ordinary-objects-1",
    title: "Ordinary Objects 1",
    category: "linocut",
    theme: "Micro spaces in macro environment",
    year: "Carved|2021; Printed|2026",
    medium: "Linocut on Paper",
    paper: "250gsm Somerset Velvet 100% Cotton Rag Paper",
    dimensions: "Frame: 61 × 52 cm · Print: 44.2 × 29.2 cm",
    frameDimensions: "61 × 52 cm",
    printDimensions: "44.2 × 29.2 cm",
    edition: "Limited Edition of 8",
    editionSize: 8,
    timeTaken: "45 hours · Hand carving and printing",
    story: "Ordinary Objects is a linocut that grew out of the covid period, when being homebound changed the way familiar surroundings were seen. Objects often overlooked countless times began to get noticed and became the whole world around me.\n\nThis piece observe a lamp, a tea set, umbrella, the most familiar object found around us. We tend to notice spaces when something changes. This series began noticing what was already there. Some of these objects are just things I’ve grown up around. These are small things which occupy the micro spaces in macroenvironment.",
    status: "available",
    images: [
      "assets/img/prints/ordinary-objects-1.jpg"
    ]
  },
  {
    id: "ordinary-objects-3",
    slug: "ordinary-objects-3",
    title: "Ordinary Objects 3",
    category: "linocut",
    theme: "Micro spaces in macro environment",
    year: "Carved|2025; Printed|2026",
    medium: "Linocut on Paper",
    paper: "280gsm Fabriano Rosaspina Fine Art Paper",
    dimensions: "Frame: 61 × 52 cm · Print: 44.2 × 29.2 cm",
    frameDimensions: "61 × 52 cm",
    printDimensions: "44.2 × 29.2 cm",
    edition: "Limited Edition of 7",
    editionSize: 7,
    timeTaken: "44 hours · Hand carving and printing",
    story: "Ordinary Objects 3 continues the Micro Spaces in Macroenviornment series, looking closely at the familiar spaces and objects that usually pass unnoticed: a candle, a flower, a few bottles on a shelf, a checkered floor.\n\nDocumenting them reveals the ordinary things that make a home a home. Every texture, line of hatching and shade was carved by hand, one cut at a time, with no undo once the block is cut. The closer you look, the less ordinary it becomes.",
    status: "available",
    images: [
      "assets/img/prints/ordinary-objects-3.jpg"
    ]
  },
  {
    id: "shelter",
    slug: "shelter",
    title: "Shelter",
    category: "linocut",
    theme: "Symbols",
    year: "2026",
    medium: "Linocut on paper",
    paper: "250gsm Somerset Satin 100% Cotton Paper",
    dimensions: "Frame: 31.5 × 23 cm",
    frameDimensions: "31.5 × 23 cm",
    printDimensions: "21 × 15 cm",
    edition: "Edition of 6",
    editionSize: 6,
    timeTaken: "10 hours · Hand carving and printing",
    story: "Shelter looks at fatherhood through the ordinary things: a shirt pocket, always full, and an umbrella. Brought together in one print, these two forms speak of protection, provision and the quiet things that often go unnoticed. It is also an expression of gratitude for everything received while standing under someones’s shelter.",
    status: "available",
    images: [
      "assets/img/prints/shelter.jpg"
    ]
  },

  // --------------------------------------------------------------------
  // CYANOTYPE SUN PRINTS
  // --------------------------------------------------------------------
  {
    id: "what-the-sun-kept-1",
    slug: "what-the-sun-kept-1",
    title: "What The Sun Kept I",
    category: "cyanotype",
    theme: "Botanical",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 4 (1/4)",
    editionSize: 4,
    timeTaken: "",
    story: "The light moved on, but the shape of each leaf and flower stayed behind.\n\nThis work is an edition of four botanical cyanotypes, each bearing its own arrangement of flowers, leaves and the delicate fragments that fell away in the process. Made by placing plants directly onto hand-coated paper and exposing them to sunlight, each print records the fleeting presence of its botanical subjects. Where a stem, leaf or petal rested, its pale silhouette remained against a deepening blue. Once the plants were lifted and the paper washed, what remained was an impression of their presence. Recalling Anna Atkins’ cyanotype impressions of the 1840s, the series approaches each print as both specimen and portrait: not the entirety of a living thing, but a trace of what it leaves behind. Together, these four prints hold on to something the light has already taken away.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-what-the-sun-kept-1.png"
    ]
  },
  {
    id: "what-the-sun-kept-2",
    slug: "what-the-sun-kept-2",
    title: "What The Sun Kept II",
    category: "cyanotype",
    theme: "Botanical",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 4 (2/4)",
    editionSize: 4,
    timeTaken: "",
    story: "The light moved on, but the shape of each leaf and flower stayed behind.\n\nThis work is an edition of four botanical cyanotypes, each bearing its own arrangement of flowers, leaves and the delicate fragments that fell away in the process. Made by placing plants directly onto hand-coated paper and exposing them to sunlight, each print records the fleeting presence of its botanical subjects. Where a stem, leaf or petal rested, its pale silhouette remained against a deepening blue. Once the plants were lifted and the paper washed, what remained was an impression of their presence. Recalling Anna Atkins’ cyanotype impressions of the 1840s, the series approaches each print as both specimen and portrait: not the entirety of a living thing, but a trace of what it leaves behind. Together, these four prints hold on to something the light has already taken away.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-what-the-sun-kept-2.png"
    ]
  },
  {
    id: "what-the-sun-kept-3",
    slug: "what-the-sun-kept-3",
    title: "What The Sun Kept III",
    category: "cyanotype",
    theme: "Botanical",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 4 (3/4)",
    editionSize: 4,
    timeTaken: "",
    story: "The light moved on, but the shape of each leaf and flower stayed behind.\n\nThis work is an edition of four botanical cyanotypes, each bearing its own arrangement of flowers, leaves and the delicate fragments that fell away in the process. Made by placing plants directly onto hand-coated paper and exposing them to sunlight, each print records the fleeting presence of its botanical subjects. Where a stem, leaf or petal rested, its pale silhouette remained against a deepening blue. Once the plants were lifted and the paper washed, what remained was an impression of their presence. Recalling Anna Atkins’ cyanotype impressions of the 1840s, the series approaches each print as both specimen and portrait: not the entirety of a living thing, but a trace of what it leaves behind. Together, these four prints hold on to something the light has already taken away.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-what-the-sun-kept-3.png"
    ]
  },
  {
    id: "what-the-sun-kept-4",
    slug: "what-the-sun-kept-4",
    title: "What The Sun Kept IV",
    category: "cyanotype",
    theme: "Botanical",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 4 (4/4)",
    editionSize: 4,
    timeTaken: "",
    story: "The light moved on, but the shape of each leaf and flower stayed behind.\n\nThis work is an edition of four botanical cyanotypes, each bearing its own arrangement of flowers, leaves and the delicate fragments that fell away in the process. Made by placing plants directly onto hand-coated paper and exposing them to sunlight, each print records the fleeting presence of its botanical subjects. Where a stem, leaf or petal rested, its pale silhouette remained against a deepening blue. Once the plants were lifted and the paper washed, what remained was an impression of their presence. Recalling Anna Atkins’ cyanotype impressions of the 1840s, the series approaches each print as both specimen and portrait: not the entirety of a living thing, but a trace of what it leaves behind. Together, these four prints hold on to something the light has already taken away.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-what-the-sun-kept-4.png"
    ]
  },
  {
    id: "prayers-flags",
    slug: "prayers-flags",
    title: "Flags",
    category: "cyanotype",
    theme: "Prayers",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 2 (1/2)",
    editionSize: 2,
    timeTaken: "",
    story: "An Archive of Human Longing—A bell tied to a temple, a wish written on a piece of paper and left at a monastery. Two rituals, two very different places, but perhaps the same hope.\n\nThis cyanotype brings together photographs I took during my travels to two places: the bells at Naina Devi Temple in Nainital, where devotees tie bells as offerings, carrying their wishes and prayers; and handwritten wishes tied at a monastery in Japan.\n\nThe bells and the handwritten wishes are visually different, rooted in two distinct cultures and rituals. Yet, when brought together, they make us think about the same human impulse: the desire to be heard by something beyond ourselves.\nI find it beautiful how, across geographies, cultures and religions, we have found our own ways of reaching out to the divine. We tie, write, offer and leave behind little messages, hoping they will somehow find their way to the supreme.\n\nPerhaps prayer is one of the most universal expressions of being human. We ask, we hope, we surrender, and we wait.\n\nHow many of these wishes are answered remains a question of faith.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-prayers-flag.png"
    ]
  },
  {
    id: "prayers-bells",
    slug: "prayers-bells",
    title: "Bells",
    category: "cyanotype",
    theme: "Prayers",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 2 (2/2)",
    editionSize: 2,
    timeTaken: "",
    story: "An Archive of Human Longing—A bell tied to a temple, a wish written on a piece of paper and left at a monastery. Two rituals, two very different places, but perhaps the same hope.\n\nThis cyanotype brings together photographs I took during my travels to two places: the bells at Naina Devi Temple in Nainital, where devotees tie bells as offerings, carrying their wishes and prayers; and handwritten wishes tied at a monastery in Japan.\n\nThe bells and the handwritten wishes are visually different, rooted in two distinct cultures and rituals. Yet, when brought together, they make us think about the same human impulse: the desire to be heard by something beyond ourselves.\nI find it beautiful how, across geographies, cultures and religions, we have found our own ways of reaching out to the divine. We tie, write, offer and leave behind little messages, hoping they will somehow find their way to the supreme.\n\nPerhaps prayer is one of the most universal expressions of being human. We ask, we hope, we surrender, and we wait.\n\nHow many of these wishes are answered remains a question of faith.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-prayers-bells.png"
    ]
  },
  {
    id: "fragments-1",
    slug: "fragments-1",
    title: "Fragments I",
    category: "cyanotype",
    theme: "Architectural Abstractions",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 3 (1/3)",
    editionSize: 3,
    timeTaken: "",
    story: "Architecture is often experienced as a whole, but sometimes it is the smaller details that catch our attention.\n\nA courtyard seen through a particular perspective, the unexpected rhythm of repeating concrete pipes, or the overlapping geometry of rooftops, with a tiny umbrella caught at the edge.\nThis series began with found images from magazines and the internet. Each image was selected for a particular visual quality that caught my attention: perspective, repetition, pattern and the unexpected details within ordinary architectural surroundings.\n\nThrough the cyanotype process, these images are reinterpreted as compositions of light, shadow and deep blue.\nEach print isolates a fragment of a larger space, drawing attention to details that might otherwise go unnoticed.\n\nPerhaps this is how we remember places too, not always as complete landscapes, but through fragments that stay with us.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-fragments-1.png"
    ]
  },
  {
    id: "fragments-2",
    slug: "fragments-2",
    title: "Fragments II",
    category: "cyanotype",
    theme: "Architectural Abstractions",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 3 (2/3)",
    editionSize: 3,
    timeTaken: "",
    story: "Architecture is often experienced as a whole, but sometimes it is the smaller details that catch our attention.\n\nA courtyard seen through a particular perspective, the unexpected rhythm of repeating concrete pipes, or the overlapping geometry of rooftops, with a tiny umbrella caught at the edge.\nThis series began with found images from magazines and the internet. Each image was selected for a particular visual quality that caught my attention: perspective, repetition, pattern and the unexpected details within ordinary architectural surroundings.\n\nThrough the cyanotype process, these images are reinterpreted as compositions of light, shadow and deep blue.\nEach print isolates a fragment of a larger space, drawing attention to details that might otherwise go unnoticed.\n\nPerhaps this is how we remember places too, not always as complete landscapes, but through fragments that stay with us.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-fragments-2.png"
    ]
  },
  {
    id: "fragments-3",
    slug: "fragments-3",
    title: "Fragments III",
    category: "cyanotype",
    theme: "Architectural Abstractions",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 3 (3/3)",
    editionSize: 3,
    timeTaken: "",
    story: "Architecture is often experienced as a whole, but sometimes it is the smaller details that catch our attention.\n\nA courtyard seen through a particular perspective, the unexpected rhythm of repeating concrete pipes, or the overlapping geometry of rooftops, with a tiny umbrella caught at the edge.\nThis series began with found images from magazines and the internet. Each image was selected for a particular visual quality that caught my attention: perspective, repetition, pattern and the unexpected details within ordinary architectural surroundings.\n\nThrough the cyanotype process, these images are reinterpreted as compositions of light, shadow and deep blue.\nEach print isolates a fragment of a larger space, drawing attention to details that might otherwise go unnoticed.\n\nPerhaps this is how we remember places too, not always as complete landscapes, but through fragments that stay with us.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-fragments-3.png"
    ]
  },
  {
    id: "within",
    slug: "within",
    title: "Within",
    category: "cyanotype",
    theme: "Familiarity",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 2 (1/2)",
    editionSize: 2,
    timeTaken: "",
    story: "Both these cyanotypes began with photographs of architectural patterns, taken in two very different places.\n\nWhat interests me in the first work is the layering: the repeated geometry of the jaali, the paintings visible behind it and the edge of a chair entering the frame. Together, these elements bring different fragments of a familiar domestic space into view.\n\nThe second work comes from a photograph taken during a trip to Korea, where I was drawn to the patterned structure of a window and the way light moved through it. It is an observation made elsewhere, far from home.\nWhat connects the two is repetition. It is interesting how we recognise familiar visual rhythms across places, even when the environments themselves are entirely different.\n\nOne pattern exists within my immediate surroundings, and the other is encountered somewhere distant. Yet the eye is drawn to the same visual quality.\n\nWhile Within speaks of familiarity, intimacy and the domestic environment,\nElsewhere is about recognising something familiar in an unfamiliar place.\n\nThrough cyanotype, these photographs become studies of geometry, light and repetition, bringing two very different environments into conversation.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-within.png"
    ]
  },
  {
    id: "elsewhere",
    slug: "elsewhere",
    title: "Elsewhere",
    category: "cyanotype",
    theme: "Familiarity",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "Edition of 2 (2/2)",
    editionSize: 2,
    timeTaken: "",
    story: "Both these cyanotypes began with photographs of architectural patterns, taken in two very different places.\n\nWhat interests me in the first work is the layering: the repeated geometry of the jaali, the paintings visible behind it and the edge of a chair entering the frame. Together, these elements bring different fragments of a familiar domestic space into view.\n\nThe second work comes from a photograph taken during a trip to Korea, where I was drawn to the patterned structure of a window and the way light moved through it. It is an observation made elsewhere, far from home.\nWhat connects the two is repetition. It is interesting how we recognise familiar visual rhythms across places, even when the environments themselves are entirely different.\n\nOne pattern exists within my immediate surroundings, and the other is encountered somewhere distant. Yet the eye is drawn to the same visual quality.\n\nWhile Within speaks of familiarity, intimacy and the domestic environment,\nElsewhere is about recognising something familiar in an unfamiliar place.\n\nThrough cyanotype, these photographs become studies of geometry, light and repetition, bringing two very different environments into conversation.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-elsewhere.png"
    ]
  },
  {
    id: "cyanotype-circle",
    slug: "cyanotype-circle",
    title: "Circle",
    category: "cyanotype",
    theme: "Celestial & Botanical Geometry",
    year: "2026",
    medium: "Cyanotype on Paper",
    paper: "300gsm Watercolor Paper",
    dimensions: "Frame: 30 × 30 cm · Print: 20 cm diameter",
    frameDimensions: "30 × 30 cm",
    printDimensions: "20 cm diameter",
    edition: "Limited Edition of 2",
    editionSize: 2,
    timeTaken: "~8 hours solar exposure & wash",
    story: "An exploration of circular stillness and Prussian blue tonal depth exposed under natural sunlight. Using hand-brushed light-sensitive emulsion and organic masks, each circular impression captures subtle solar gradients and the quiet energy of the sun.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-circle.png",
      "assets/img/prints/cyanotype-food.png"
    ]
  },
  {
    id: "cyanotype-circle-1",
    slug: "cyanotype-circle-1",
    title: "Cyanotype Circle",
    category: "cyanotype",
    theme: "Celestial & Botanical Geometry",
    year: "2026",
    medium: "Cyanotype on Paper",
    paper: "300gsm Watercolor Paper",
    dimensions: "Frame: 30 × 30 cm · Print: 20 cm diameter",
    frameDimensions: "30 × 30 cm",
    printDimensions: "20 cm diameter",
    edition: "Limited Edition (Circle)",
    editionSize: 2,
    timeTaken: "~8 hours solar exposure",
    story: "Hand-coated light-sensitive emulsion exposed under direct solar rays on fine art paper, capturing organic shadows in deep Prussian blue.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-circle.png"
    ]
  },
  {
    id: "cyanotype-circle-2",
    slug: "cyanotype-circle-2",
    title: "Cyanotype Food",
    category: "cyanotype",
    theme: "Celestial & Botanical Geometry",
    year: "2026",
    medium: "Cyanotype on Paper",
    paper: "300gsm Watercolor Paper",
    dimensions: "Frame: 30 × 30 cm · Print: 20 cm diameter",
    frameDimensions: "30 × 30 cm",
    printDimensions: "20 cm diameter",
    edition: "Limited Edition (Food)",
    editionSize: 2,
    timeTaken: "~8 hours solar exposure",
    story: "Complementary circular celestial study developed with sun exposure and pure water wash, balancing geometric restraint with natural variation.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-food.png"
    ]
  },
  {
    id: "cyanotype-series-1",
    slug: "cyanotype-series-1",
    title: "Cyanotype Series I",
    category: "cyanotype",
    theme: "Botanical impression & shadow play",
    year: "2026",
    medium: "Cyanotype on Paper",
    paper: "300gsm Fine Art Paper",
    dimensions: "Frame: 35 × 28 cm · Print: 25 × 18 cm",
    frameDimensions: "35 × 28 cm",
    printDimensions: "25 × 18 cm",
    edition: "Cyanotype Series of 5",
    editionSize: 5,
    timeTaken: "~6 hours solar exposure",
    story: "Natural botanical specimens pressed in sunlight, revealing intricate organic silhouettes and delicate leaf textures in Prussian blue.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-series-1.png"
    ]
  },
  {
    id: "cyanotype-series-2",
    slug: "cyanotype-series-2",
    title: "Cyanotype Series II",
    category: "cyanotype",
    theme: "Botanical impression & shadow play",
    year: "2026",
    medium: "Cyanotype on Paper",
    paper: "300gsm Fine Art Paper",
    dimensions: "Frame: 35 × 28 cm · Print: 25 × 18 cm",
    frameDimensions: "35 × 28 cm",
    printDimensions: "25 × 18 cm",
    edition: "Cyanotype Series of 5",
    editionSize: 5,
    timeTaken: "~6 hours solar exposure",
    story: "Sun-exposed botanical composition on heavyweight fine art paper, exploring the rhythm of natural foliage against sunlight.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-series-2.png"
    ]
  },
  {
    id: "cyanotype-series-3",
    slug: "cyanotype-series-3",
    title: "Cyanotype Series III",
    category: "cyanotype",
    theme: "Botanical impression & shadow play",
    year: "2026",
    medium: "Cyanotype on Paper",
    paper: "300gsm Fine Art Paper",
    dimensions: "Frame: 35 × 28 cm · Print: 25 × 18 cm",
    frameDimensions: "35 × 28 cm",
    printDimensions: "25 × 18 cm",
    edition: "Cyanotype Series of 5",
    editionSize: 5,
    timeTaken: "~6 hours solar exposure",
    story: "Exploration of translucent leaf structures and rich Prussian blue gradients captured during midday solar exposure.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-series-3.png"
    ]
  },
  {
    id: "cyanotype-series-4",
    slug: "cyanotype-series-4",
    title: "Cyanotype Series IV",
    category: "cyanotype",
    theme: "Botanical impression & shadow play",
    year: "2026",
    medium: "Cyanotype on Paper",
    paper: "300gsm Fine Art Paper",
    dimensions: "Frame: 35 × 28 cm · Print: 25 × 18 cm",
    frameDimensions: "35 × 28 cm",
    printDimensions: "25 × 18 cm",
    edition: "Cyanotype Series of 5",
    editionSize: 5,
    timeTaken: "~6 hours solar exposure",
    story: "Direct contact solar photogram capturing fleeting botanical memory with delicate feathering and edge contrast.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-series-4.png"
    ]
  },
  {
    id: "cyanotype-series-5",
    slug: "cyanotype-series-5",
    title: "Cyanotype Series V",
    category: "cyanotype",
    theme: "Botanical impression & shadow play",
    year: "2026",
    medium: "Cyanotype on Paper",
    paper: "300gsm Fine Art Paper",
    dimensions: "Frame: 35 × 28 cm · Print: 25 × 18 cm",
    frameDimensions: "35 × 28 cm",
    printDimensions: "25 × 18 cm",
    edition: "Cyanotype Series of 5",
    editionSize: 5,
    timeTaken: "~6 hours solar exposure",
    story: "Concluding plate in the five-part botanical sun series, embodying the quiet transformation of light into deep indigo tone.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-series-5.png"
    ]
  },

  {
    id: "fish-painting",
    slug: "marking-the-fish",
    title: "Marking The Fish",
    category: "paintings",
    theme: "Inbetween",
    year: "2026",
    medium: "Acrylic on Paper",
    dimensions: "80.5 × 60.5 cm",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "35 hours",
    story: "Traditional pattern-making meets bold, unapologetic colour across the body of the fish, with a tiny painting within the larger one waiting for those who zoom in.\n\nIt is a celebration of Indian maximalism, patterns and colour, and of Indian contemporary art’s ability to hold the old and the new at once.",
    status: "available",
    images: [
      "assets/img/paintings/marking-the-fish.png"
    ]
  },
  {
    id: "forest-painting",
    slug: "foliage",
    title: "Foliage",
    category: "paintings",
    theme: "Inbetween",
    year: "2021",
    medium: "Acrylic on paper",
    dimensions: "79 × 58.6 cm",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "75 hours",
    story: "This work is about light moving through nature. Hours went into discovering that nature has its own unique shades and knows how to balance itself perfectly-imperfectly.",
    status: "available",
    images: [
      "assets/img/paintings/forest-painting.jpg"
    ]
  }
];

// Attach globally for browser use without build steps
if (typeof window !== "undefined") {
  window.STUDIO_PRODUCTS = STUDIO_PRODUCTS;
}

// Module export fallback for Node / test environments
if (typeof module !== "undefined" && module.exports) {
  module.exports = STUDIO_PRODUCTS;
}
