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
    edition: "1/8 (Edition of 8)",
    editionSize: 8,
    timeTaken: "45 hours · Hand carving and printing",
    story: "Ordinary Objects is a linocut that grew out of the covid period, when being homebound changed the way familiar surroundings were seen. Objects often overlooked countless times began to get noticed and became the whole world around me.\n\nThis piece observe a lamp, a tea set, umbrella, the most familiar object found around us. We tend to notice spaces when something changes. This series began noticing what was already there. Some of these objects are just things I’ve grown up around. These are small things which occupy the micro spaces in macroenvironment.",
    status: "available",
    images: [
      "assets/img/prints/ordinary-objects-1.png"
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
    edition: "4/7 (Edition of 7)",
    editionSize: 7,
    timeTaken: "44 hours · Hand carving and printing",
    story: "Ordinary Objects 3 continues the Micro Spaces in Macroenviornment series, looking closely at the familiar spaces and objects that usually pass unnoticed: a candle, a flower, a few bottles on a shelf, a checkered floor.\n\nDocumenting them reveals the ordinary things that make a home a home. Every texture, line of hatching and shade was carved by hand, one cut at a time, with no undo once the block is cut. The closer you look, the less ordinary it becomes.",
    status: "available",
    images: [
      "assets/img/prints/ordinary-objects-3.png"
    ]
  },
  {
    id: "avart",
    slug: "avart",
    title: "Avart",
    category: "linocut",
    theme: "Shiva through repetition",
    year: "2026",
    medium: "Linocut on paper",
    paper: "",
    dimensions: "Frame: 52 × 61 cm · Print: 30 × 29.5 cm",
    frameDimensions: "52 × 61 cm",
    printDimensions: "30 × 29.5 cm",
    edition: "7/9 (Edition of 9)",
    editionSize: 9,
    timeTaken: "40 hours · Hand carving and printing",
    story: "108 Avart | A meditation in repetition\n\nAs a printmaker, this is my first conceptual work. Making this piece has been one of the most meditative processes of this year for me. I began with an idea of carving 108 moons. One after another, patiently, repetitively, almost instinctively.\n\nBut somewhere along the way, I lost count. I didn’t realise I had carved more than 108 until I finally printed the work. And then came the question: should I remove the last three rows to bring it back to 108? I could have. It would have made the work truer to the original idea. But somehow, my heart wouldn’t let me.\n\nPerhaps the process had become more important than the number. Perhaps the moons had acquired a life of their own. Or perhaps some things are meant to remain just as they unfold.",
    status: "available",
    images: [
      "assets/img/prints/avart.png"
    ]
  },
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
    edition: "4/6 (Edition of 6)",
    editionSize: 6,
    timeTaken: "3 hours · Hand carving and printing",
    story: "Moon is a small linocut print that began as a rough idea carved into a block. It is the first piece in a series made for Shiva, and the moon was chosen as the softest way in. Small in scale, it carries the whole series.",
    status: "available",
    images: [
      "assets/img/prints/moon.png"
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
    edition: "1/6 (Edition of 6)",
    editionSize: 6,
    timeTaken: "10 hours · Hand carving and printing",
    story: "Shelter looks at fatherhood through the ordinary things: a shirt pocket, always full, and an umbrella. Brought together in one print, these two forms speak of protection, provision and the quiet things that often go unnoticed. It is also an expression of gratitude for everything received while standing under someones’s shelter.",
    status: "available",
    images: [
      "assets/img/prints/shelter.png"
    ]
  },

  // --------------------------------------------------------------------
  // CYANOTYPE SUN PRINTS
  // --------------------------------------------------------------------
  {
    id: "what-the-sun-kept",
    slug: "what-the-sun-kept",
    title: "What The Sun Kept",
    category: "cyanotype",
    theme: "Botanical",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "1/4 (Edition of 4)",
    editionSize: 4,
    timeTaken: "",
    story: "The light moved on, but the shape of each leaf and flower stayed behind.\n\nThis work is an edition of four botanical cyanotypes, each bearing its own arrangement of flowers, leaves and the delicate fragments that fell away in the process. Made by placing plants directly onto hand-coated paper and exposing them to sunlight, each print records the fleeting presence of its botanical subjects. Where a stem, leaf or petal rested, its pale silhouette remained against a deepening blue. Once the plants were lifted and the paper washed, what remained was an impression of their presence. Recalling Anna Atkins’ cyanotype impressions of the 1840s, the series approaches each print as both specimen and portrait: not the entirety of a living thing, but a trace of what it leaves behind. Together, these four prints hold on to something the light has already taken away.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-what-the-sun-kept-1.png",
      "assets/img/prints/cyanotype-what-the-sun-kept-2.png",
      "assets/img/prints/cyanotype-what-the-sun-kept-3.png",
      "assets/img/prints/cyanotype-what-the-sun-kept-4.png"
    ],
    slideDetails: [
      { title: "What The Sun Kept", edition: "1/4 (Edition of 4)" },
      { title: "What The Sun Kept", edition: "2/4 (Edition of 4)" },
      { title: "What The Sun Kept", edition: "3/4 (Edition of 4)" },
      { title: "What The Sun Kept", edition: "4/4 (Edition of 4)" }
    ]
  },
  {
    id: "prayers",
    slug: "prayers",
    title: "Flags",
    category: "cyanotype",
    theme: "Prayers",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "1/2 (Edition of 2)",
    editionSize: 2,
    timeTaken: "",
    story: "An Archive of Human Longing—A bell tied to a temple, a wish written on a piece of paper and left at a monastery. Two rituals, two very different places, but perhaps the same hope.\n\nThis cyanotype brings together photographs I took during my travels to two places: the bells at Naina Devi Temple in Nainital, where devotees tie bells as offerings, carrying their wishes and prayers; and handwritten wishes tied at a monastery in Japan.\n\nThe bells and the handwritten wishes are visually different, rooted in two distinct cultures and rituals. Yet, when brought together, they make us think about the same human impulse: the desire to be heard by something beyond ourselves.\nI find it beautiful how, across geographies, cultures and religions, we have found our own ways of reaching out to the divine. We tie, write, offer and leave behind little messages, hoping they will somehow find their way to the supreme.\n\nPerhaps prayer is one of the most universal expressions of being human. We ask, we hope, we surrender, and we wait.\n\nHow many of these wishes are answered remains a question of faith.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-prayers-flag.png",
      "assets/img/prints/cyanotype-prayers-bells.png"
    ],
    slideDetails: [
      { title: "Flags", edition: "1/2 (Edition of 2)" },
      { title: "Bells", edition: "2/2 (Edition of 2)" }
    ]
  },
  {
    id: "fragments",
    slug: "fragments",
    title: "Fragments",
    category: "cyanotype",
    theme: "Architectural Abstractions",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "1/3 (Edition of 3)",
    editionSize: 3,
    timeTaken: "",
    story: "Architecture is often experienced as a whole, but sometimes it is the smaller details that catch our attention.\n\nA courtyard seen through a particular perspective, the unexpected rhythm of repeating concrete pipes, or the overlapping geometry of rooftops, with a tiny umbrella caught at the edge.\nThis series began with found images from magazines and the internet. Each image was selected for a particular visual quality that caught my attention: perspective, repetition, pattern and the unexpected details within ordinary architectural surroundings.\n\nThrough the cyanotype process, these images are reinterpreted as compositions of light, shadow and deep blue.\nEach print isolates a fragment of a larger space, drawing attention to details that might otherwise go unnoticed.\n\nPerhaps this is how we remember places too, not always as complete landscapes, but through fragments that stay with us.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-fragments-1.png",
      "assets/img/prints/cyanotype-fragments-2.png",
      "assets/img/prints/cyanotype-fragments-3.png"
    ],
    slideDetails: [
      { title: "Fragments", edition: "1/3 (Edition of 3)" },
      { title: "Fragments", edition: "2/3 (Edition of 3)" },
      { title: "Fragments", edition: "3/3 (Edition of 3)" }
    ]
  },
  {
    id: "within-elsewhere",
    slug: "within-elsewhere",
    title: "Within",
    category: "cyanotype",
    theme: "Familiarity",
    year: "2026",
    medium: "Cyanotype on paper",
    paper: "",
    dimensions: "",
    frameDimensions: "",
    printDimensions: "",
    edition: "1/2 (Edition of 2)",
    editionSize: 2,
    timeTaken: "",
    story: "Both these cyanotypes began with photographs of architectural patterns, taken in two very different places.\n\nWhat interests me in the first work is the layering: the repeated geometry of the jaali, the paintings visible behind it and the edge of a chair entering the frame. Together, these elements bring different fragments of a familiar domestic space into view.\n\nThe second work comes from a photograph taken during a trip to Korea, where I was drawn to the patterned structure of a window and the way light moved through it. It is an observation made elsewhere, far from home.\nWhat connects the two is repetition. It is interesting how we recognise familiar visual rhythms across places, even when the environments themselves are entirely different.\n\nOne pattern exists within my immediate surroundings, and the other is encountered somewhere distant. Yet the eye is drawn to the same visual quality.\n\nWhile Within speaks of familiarity, intimacy and the domestic environment,\nElsewhere is about recognising something familiar in an unfamiliar place.\n\nThrough cyanotype, these photographs become studies of geometry, light and repetition, bringing two very different environments into conversation.",
    status: "available",
    images: [
      "assets/img/prints/cyanotype-within.png",
      "assets/img/prints/cyanotype-elsewhere.png"
    ],
    slideDetails: [
      { title: "Within", edition: "1/2 (Edition of 2)" },
      { title: "Elsewhere", edition: "2/2 (Edition of 2)" }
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

  // --------------------------------------------------------------------
  // ORIGINAL PAINTINGS
  // --------------------------------------------------------------------
  {
    id: "joy",
    slug: "joy",
    title: "Joy",
    category: "paintings",
    theme: "Happiness",
    year: "2026",
    medium: "Acrylic on canvas",
    dimensions: "3 × 2.5 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "Joy is central to this work and colour is how we have expressed it. This painting reflects the balance I seek between structure and spontaneity. It is quite like my life and how I am structured and spontaneous, conventional yet unconventional in my own way….\n\nThis work is intended as a sensory experience: heightened, warm hues meet a deep, enveloping green, producing a sense of intensity and generosity. I am interested in how colour can communicate feeling before a subject is fully recognised, and the immediate warmth it can offer. I think of colour as a way of conveying affection and happiness, and this painting is built around that idea. Its beautiful to see how an ordinary thing like a flower can have a character of its own.\n\nFor me, repetition is also a way of working. The act of building this work involved returning to the same shape, the same gesture and the same relationship of colours, again and again, until a rhythm was established.\n\nMy hope is that this painting invites curiosity and a moment of discovery, allowing each viewer to find their own emotional connection to it.",
    status: "available",
    images: [
      "assets/img/paintings/joy.png"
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
  },
  {
    id: "renaissance",
    slug: "renaissance",
    title: "RENAISSANCE",
    category: "paintings",
    theme: "",
    year: "2021",
    medium: "Acrylic on Gallery Wrapped Canvas",
    dimensions: "3 × 3 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "This piece is set against a deep, moody green background because I wanted it to feel like a quiet moment of personal realization. The pot sits in the shadows like a forgotten treasure caught in a sudden beam of soft light.\n\nThink about that feeling of waking up inside, when an ordinary day or a tired routine suddenly shifts because you finally figured something out. For me, real change usually happens away from all the noise of the world, in those still spaces when you finally let yourself see things differently.",
    status: "available",
    images: [
      "assets/img/paintings/renaissance.png"
    ]
  },
  {
    id: "modernism",
    slug: "modernism",
    title: "MODERNISM",
    category: "paintings",
    theme: "",
    year: "2021",
    medium: "Acrylic on Gallery Wrapped Canvas",
    dimensions: "3 × 3 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "This artwork aims to strip away all the extra noise and just focus on something raw and strong, which is why it is drenched in this bold, unapologetic red. The metallic pot just sits there, commanding the whole space.\n\nThat fiery red background felt like an emotional furnace to me, capturing the crazy rush and pressure of everyday life right now. I wanted to talk about the tension between where we come from and how we want to break free, showing what it feels like to hold your ground when everything around you is moving too fast.",
    status: "available",
    images: [
      "assets/img/paintings/modernism.png"
    ]
  },
  {
    id: "the-supreme",
    slug: "the-supreme",
    title: "THE SUPREME",
    category: "paintings",
    theme: "",
    year: "2021",
    medium: "Acrylic and Heavy Texturing on Gallery wrapped canvas",
    dimensions: "3.5 × 2.5 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "This artwork channel something deeply spiritual and powerful, working through thick textures and burning shades of red and gold. The composition centers around a sacred linga standing tall against a fiery horizon, crowned with a crescent moon, while ancient corridors stretch into the distance.\n\nFor me, this painting is about an unshakeable presence, that anchor of divine strength and stability when the world around you feels like it's blazing with chaos. I wanted to capture the feeling of finding absolute stillness and devotion right in the middle of a raging storm.",
    status: "available",
    images: [
      "assets/img/paintings/the-supreme.png"
    ]
  },
  {
    id: "ganeshas-dance",
    slug: "ganeshas-dance",
    title: "GANESHA’S DANCE",
    category: "paintings",
    theme: "",
    year: "2021",
    medium: "Acrylic and Mixed Media on gallery wrapped canvas",
    dimensions: "3.5 × 2.5 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "This piece feel alive with movement, energy and joy. Vibrant oranges and deep reds, built up with expressive mixed media, give the surface a warmth that feels festive and celebratory. At the centre is Ganesha, caught mid-dance. His flowing, dynamic posture carries a joyful rhythm, as if the whole canvas is moving with him.\n\nGanesha is the remover of obstacles, and here he does not clear the path with force. He dances right through it, light on his feet and smiling. While working on the textures, I was thinking about letting go of rigidity and allowing life to move with a natural, divine grace. This painting is about celebration, about meeting obstacles with a light heart, and about dancing through the chaos with a smile.",
    status: "available",
    images: [
      "assets/img/paintings/ganeshas-dance.png"
    ]
  },
  {
    id: "sukh-karta",
    slug: "sukh-karta",
    title: "SUKH KARTA",
    category: "paintings",
    theme: "",
    year: "2021",
    medium: "Acrylic on Gallery wrapped Canvas",
    dimensions: "2.5 × 2.5 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "This painting came from a place of seeking comfort and grace, using rich emerald greens and warm amber strokes that feel almost protective. At the bottom, a gentle offering rests in a bowl, while flowing, organic shapes sweep across the upper canvas like a benevolent presence wrapping around the space.\n\nWhen I created this, I wanted to evoke that deep sense of relief and safety you feel when someone takes your worries away. For me, it’s about inviting peace into a heavy room, reminding myself that comfort and grace can always be found even in the most textured, complicated moments of life.",
    status: "available",
    images: [
      "assets/img/paintings/sukh-karta.png"
    ]
  },
  {
    id: "one-2-one",
    slug: "one-2-one",
    title: "ONE 2 ONE",
    category: "paintings",
    theme: "",
    year: "2021",
    medium: "Acrylic and Heavy Texturing on Gallery Wrapped Canvas",
    dimensions: "4 × 2.5 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "This is a landscape of human connection. Warm oranges, pinks and golds bleed into one another across a rugged, weathered surface, the way feelings spill between two people when they finally talk honestly. Scattered across the terrain are tiny Shiva lingas. Each one stands alone, a small point of stillness in a vast land, just as each of us is a small, separate presence in a world far bigger than we are. But the painting is really about the ground between them. It is rough and unfinished, and crossing it is never smooth. It is awkward, uncertain and deeply human. For me, those one-on-one conversations are the quiet centres that give the landscape meaning. Real closeness takes effort. You have to cross the emotional terrain to reach another person, and the reaching is as sacred as the arriving.",
    status: "available",
    images: [
      "assets/img/paintings/one-2-one.png"
    ]
  },
  {
    id: "city-of-joy-and-colors",
    slug: "city-of-joy-and-colors",
    title: "CITY OF JOY AND COLORS",
    category: "paintings",
    theme: "",
    year: "2020",
    medium: "Acrylic Impasto on Gallery wrapped Canvas, Framed",
    dimensions: "3.5 × 2.5 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "This artwork captures that messy, electric feeling of a city waking up all around. It felt like putting together a patchwork of real life, bright pinks, yellows, and turquoises crashing against dark, gritty shadows. When I was building up all that thick texture, I was thinking about crowded streets and the quiet, heavy thoughts we all carry around in the background.\n\nThis piece is about finding a spark of happiness when you feel totally boxed in, and celebrating anyway. I wanted to remind myself that joy isn't about everything being fine; it’s that stubborn, colorful choice to keep moving forward no matter what.",
    status: "available",
    images: [
      "assets/img/paintings/city-of-joy-and-colors.png"
    ]
  },
  {
    id: "neelkanth",
    slug: "neelkanth",
    title: "NEELKANTH",
    category: "paintings",
    theme: "",
    year: "2020",
    medium: "Acrylic and Heavy Texturing on canvas",
    dimensions: "1.2 × 1.2 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "This one is small in size, but it holds so much feeling for me. I wanted to contrast a dark, heavy midnight blue with a bright, glowing core of orange and gold. I was thinking about taking in the hard stuff absorbing the stress and trying to turn it into something lighter.\n\nIt’s my own visual reminder that even on the darkest nights, when things feel heavy and suffocating, there's a little flame inside that doesn't go out, just helping find the way back to calm.",
    status: "available",
    images: [
      "assets/img/paintings/neelkanth.png"
    ]
  },
  {
    id: "perspective",
    slug: "perspective",
    title: "PERSPECTIVE",
    category: "paintings",
    theme: "",
    year: "2021",
    medium: "Acrylic on Gallery wrapped Canvas",
    dimensions: "3 × 3 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "With this piece, I wanted to play heavily with how we view the world, setting up a sharp contrast between deep, moody tones and brilliant electric greens and blues. You see massive, curved forms standing close alongside receding architectural arches and a solitary chair in the distance.\n\nIt shows how our immediate surroundings can feel overwhelming and distorted depending on where we stand. This painting is about shifting our viewpoint, realizing that distance, scale, and meaning change entirely the moment you decide to look at things from a different angle.",
    status: "available",
    images: [
      "assets/img/paintings/perspective.png"
    ]
  },
  {
    id: "tree-of-life",
    slug: "tree-of-life",
    title: "TREE OF LIFE",
    category: "paintings",
    theme: "",
    year: "2021",
    medium: "Acrylic on Gallery wrapped Canvas",
    dimensions: "3 × 3 ft",
    edition: "Original Work",
    editionSize: 1,
    timeTaken: "",
    story: "Breaking this canvas into a grid of nine distinct squares felt like exploring the many shifting faces of existence. Each tree changes moods, moving through fiery autumn reds, deep midnight blues, lush summer greens, and warm twilight tones.\n\nWhen I worked on this, I was thinking about how we aren't just one static thing; we grow, weather different seasons, and transform over time. For me, this piece is a reflection on human growth and resilience, showing that no matter what season of life we are weathering, our roots run deep and our spirit adapts to find its own unique color.",
    status: "available",
    images: [
      "assets/img/paintings/tree-of-life.png"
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
