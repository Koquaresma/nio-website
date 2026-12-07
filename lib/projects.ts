export type Project = {
  slug: string;
  title: string;
  /** Short line shown under the title, e.g. "Care housing · Doorn, NL" */
  subtitle: string;
  year?: string;
  category: "Architecture" | "Interior & furniture" | "University" | "Early work";
  /** Key facts shown as a small table on the project page */
  facts?: { label: string; value: string }[];
  /** Paragraphs of the project description */
  description: string[];
  /** Number of images in /public/projects/<slug>/ (1.jpg is the cover) */
  images: number;
};

export const projects: Project[] = [
  {
    slug: "de-vlinder",
    title: "De Vlinder",
    subtitle: "Care housing · Doorn, NL",
    year: "2026",
    category: "Architecture",
    facts: [
      { label: "Function", value: "Care housing, 30 units" },
      { label: "Area", value: "3,000 m² GFA" },
      { label: "Phases", value: "Sketch & preliminary design" },
      { label: "Status", value: "Preliminary design in progress" },
      { label: "Office", value: "IAA Architecten" },
      { label: "Role", value: "Assistant designer" },
    ],
    description: [
      "De Vlinder is a residential care project with 30 units for people with a visual and multiple disability. The building is organised into three residential clusters of ten units each, with supporting care and sanitary facilities including bathrooms, laundry rooms, storage and snoezelen (sensory) rooms.",
      "A key starting point of the design process was exploring the possibilities of a timber load-bearing structure. Several construction methods were studied and compared on cost, building-physics performance, fire safety and CO₂ emissions, and tested and developed further together with cost experts and technical consultants.",
      "Based on these studies, a hybrid timber system was chosen: load-bearing timber-frame (HSB) walls, CLT and Kerto-Ripa elements for the roof. The project is currently being developed in the preliminary design phase.",
    ],
    images: 4,
  },
  {
    slug: "achterhoeklaan",
    title: "Achterhoeklaan",
    subtitle: "Care housing extension · Doorn, NL",
    year: "2026",
    category: "Architecture",
    facts: [
      { label: "Function", value: "Care housing, 10 units" },
      { label: "Area", value: "1,200 m² GFA" },
      { label: "Phases", value: "Sketch & preliminary design" },
      { label: "Status", value: "Final design" },
      { label: "Office", value: "IAA Architecten" },
      { label: "Role", value: "Assistant designer" },
    ],
    description: [
      "Achterhoeklaan sits on the same site as De Vlinder. For the client, we designed an extension of the existing care housing: three enlarged living rooms and ten new units with sanitary facilities and storage, placed between the existing buildings.",
      "The project was a first study and small-scale application of our timber construction method, with load-bearing timber-frame (HSB) façades and a roof of Kerto-Ripa elements.",
      "The project is now in the final design phase, and construction will start soon.",
    ],
    images: 4,
  },
  {
    slug: "blok-c",
    title: "Blok C",
    subtitle: "Housing · Hengelo, NL",
    year: "2026",
    category: "Architecture",
    facts: [
      { label: "Function", value: "Housing, 55 homes" },
      { label: "Area", value: "900 m² GFA" },
      { label: "Phases", value: "Sketch & preliminary design" },
      { label: "Status", value: "Preliminary design in progress" },
      { label: "Office", value: "IAA Architecten" },
      { label: "Role", value: "Assistant designer" },
    ],
    description: [
      "Blok C is part of the De Brink development in the centre of Hengelo, for which IAA wrote the visual quality plan. Within that framework we designed a residential building with 55 homes of different types for single people and small families.",
      "I have been involved from the sketch design onwards. My work includes developing the floor plans and producing and maintaining the drawings and documents for the sketch and preliminary design phases.",
      "The project is halfway through the preliminary design phase. Together with various consultants, the design is being developed further and technical principles are being integrated into the building.",
    ],
    images: 4,
  },
  {
    slug: "transburg",
    title: "Transburg",
    subtitle: "Transformation · Enschede, NL",
    year: "2026",
    category: "Architecture",
    facts: [
      { label: "Function", value: "Housing, 7 studios" },
      { label: "Area", value: "550 m² GFA" },
      { label: "Phases", value: "Sketch & preliminary design" },
      { label: "Status", value: "Under construction" },
      { label: "Office", value: "IAA Architecten" },
      { label: "Role", value: "Designer" },
    ],
    description: [
      "This project in Enschede transforms five retail units owned by housing association Domijn into small-scale studios. By giving the existing spaces a residential function, the building is adapted to a new use.",
      "Working within the existing load-bearing structure and grid, we designed a standard studio floor plan and applied it throughout the building. The design is complete and the project is currently under construction.",
    ],
    images: 4,
  },
  {
    slug: "hazemeijer",
    title: "Hazemeijer Complex",
    subtitle: "Housing study · Hengelo, NL",
    year: "2025",
    category: "Architecture",
    facts: [
      { label: "Function", value: "Housing, 32 homes" },
      { label: "Area", value: "1,300 m² GFA" },
      { label: "Phase", value: "Sketch design" },
      { label: "Status", value: "Study project" },
      { label: "Office", value: "IAA Architecten" },
      { label: "Role", value: "Designer" },
    ],
    description: [
      "During my internship at IAA Architecten I worked on the second phase of the area vision for the Hazemeijer complex in Hengelo. In the first phase IAA realised 48 temporary homes; my task was to propose the next development step.",
      "The site lies right next to Hengelo central station, where two railway lines cross. This strongly shapes the design: the railway brings noise, air currents and vibrations, and the transport of explosives towards Germany on the northern line requires a safety distance of at least 30 metres.",
      "Innovative and sustainable construction is central to my proposal. For the 32 homes I applied three different timber construction systems to explore and combine the possibilities of bio-based structures, so the project acts as a modular, future-proof laboratory for sustainable architecture. Bathrooms, toilets and kitchens face the railway to buffer the noise.",
      "The complex will mainly house families with children, so at its heart I designed a playful courtyard. Inspired by Aldo van Eyck's play elements and the stairs of M.C. Escher, the play area resembles a small castle of terraces stepping up from the ground floor to the first floor. Two shared spaces on the ground floor offer workshop and studio places and a large hall for gatherings and education.",
    ],
    images: 4,
  },
  {
    slug: "ijburg",
    title: "(Double) House IJburg",
    subtitle: "Single-family house · Amsterdam, NL",
    year: "2025",
    category: "Architecture",
    facts: [
      { label: "Function", value: "Single-family house" },
      { label: "Area", value: "150 m² GFA" },
      { label: "Phase", value: "Sketch design" },
      { label: "Office", value: "IAA Architecten" },
      { label: "Role", value: "Assistant designer" },
    ],
    description: [
      "Together with a colleague at IAA I worked on the design of a house in Amsterdam, on IJburg. The plot is about 6 metres wide and 25 metres long, of which the first 12 metres may be built on; the rest becomes garden. A plot rule requires the plinth zone to be at least four metres high.",
      "The client wanted a house with a future-oriented vision: it should be easy to split later into two independent homes. In our first sketch design we therefore drew a void on the first floor, where a stair could be added once the house is split. The ground and first floor would then form one home together.",
      "The first two floors hold the shared living spaces, while the three upper floors are used for bedrooms, completed with a loggia and a roof terrace. A good example of future-proof living.",
    ],
    images: 2,
  },
  {
    slug: "al-nasr-qatar",
    title: "Al Nasr, Doha",
    subtitle: "Office interior · Doha, Qatar",
    year: "2023",
    category: "Interior & furniture",
    facts: [
      { label: "Function", value: "Office" },
      { label: "Office", value: "BMO Design Studio" },
      { label: "Design", value: "DDC Studio" },
      { label: "Role", value: "Project manager, detail designer, construction supervisor" },
    ],
    description: [
      "An office for an Iranian company in Qatar, designed by DDC Studio but lacking construction details. At BMO Design Studio I developed the detailed execution drawings, matched to the capabilities of the workshop, and then oversaw production as project manager and supervisor.",
      "The tables were produced for 17 people in total, with structures in oak and birch. Parts were cut on CNC machines and with carpentry tools, then finished in the paint shop. Each table uses open and closed joints for easy assembly.",
      "Export was the defining challenge. All components, including 17 office desks, 2 wooden desks, cabinets and decorations, were assembled once in the workshop, then disassembled, coded and packed on 18 pallets, and shipped to Doha in two containers.",
    ],
    images: 4,
  },
  {
    slug: "roganic",
    title: "Roganic",
    subtitle: "Retail stall · Tehran, Iran",
    year: "2022",
    category: "Interior & furniture",
    facts: [
      { label: "Function", value: "Shop, 40 m²" },
      { label: "Location", value: "Palladium Mall, Tehran" },
      { label: "Office", value: "StudioRE" },
    ],
    description: [
      "For a retailer we designed and built a furniture set for their counter in a shopping mall. The sales counter stood in an open space that had to be completely cleared every evening, so we developed furniture that works both as display and as storage.",
      "All parts are modular and can be combined like a puzzle in many ways, so with a little creativity the seller could change the interior of the shop every day.",
    ],
    images: 4,
  },
  {
    slug: "keffa",
    title: "Keffa",
    subtitle: "Furniture collection · Office 901",
    year: "2022",
    category: "Interior & furniture",
    facts: [
      { label: "Type", value: "Chairs, armchair, tables, storage" },
      { label: "Office", value: "StudioRE" },
    ],
    description: [
      "Keffa is the final part of the 901 project. During this phase we became acquainted with Enzo Mari's Autoprogettazione and were captivated by the logic of its design.",
      "Inspired by that logic, we designed and built the last furniture pieces for the project: chairs, an armchair, a coffee table, a side table and several storage units. Everything in the collection is joined with screws, so it can be assembled and disassembled easily.",
    ],
    images: 1,
  },
  {
    slug: "raf-b",
    title: "Raf B",
    subtitle: "Cabinet · Office 901",
    year: "2022",
    category: "Interior & furniture",
    facts: [
      { label: "Type", value: "Storage wall, manager's office" },
      { label: "Office", value: "StudioRE" },
    ],
    description: [
      "In the manager's office, as in the administrative area, storage was needed for documents, stationery and personal belongings. Raf B is more than an ordinary cabinet: it works like a personal puzzle in which only the owner easily finds their things. Shifting one unit opens or closes the others, giving access to their contents.",
      "Instead of sliding mechanisms, Raf B uses a rotating loop: opening one unit makes the adjacent units turn with it, an efficient and seamless storage solution.",
      "Raf B was built with extreme precision, since even small errors could make the whole system unusable. All parts were prefabricated, assembled once in the workshop, then painted and installed on site in less than six hours.",
    ],
    images: 4,
  },
  {
    slug: "raf-a",
    title: "Raf A",
    subtitle: "Cabinet · Office 901",
    year: "2021",
    category: "Interior & furniture",
    facts: [
      { label: "Type", value: "Storage wall, administrative rooms" },
      { label: "Office", value: "StudioRE" },
    ],
    description: [
      "This Raf was designed for the administrative department of the office, where two accountants, a sales manager and a secretary work. It provides space for archives, paper storage and a safe or other office equipment. Since storage space was limited, the available wall surface is used to the full, and the desk heights were chosen so the Raf can also serve as a workplace.",
      "The axis of access to the storage is rotated 90 degrees, and the cabinet opens and closes through this movement, making the most of the room's width.",
      "Walls used to be thick, with niches for seating and shelves. Today walls are thinner to gain space, but those affordances are lost. Raf brings them back by adding a second wall, shaped by the room and the client's wishes.",
    ],
    images: 4,
  },
  {
    slug: "slot",
    title: "Slot",
    subtitle: "Desk · Office 901",
    year: "2021",
    category: "Interior & furniture",
    facts: [
      { label: "Type", value: "Portable desk family" },
      { label: "Office", value: "StudioRE" },
    ],
    description: [
      "Slot is a portable desk, built without glue, screws or nails. Each desk consists of several wooden panels and metal parts, and the smallest one can be assembled in less than five minutes.",
      "The concept is based on its simplest module: a 3×3×3 metal lock made of nine squares, with one removed and two bent. Where two parts meet, two extra metal locks create a solid, stable connection, and every other joint follows the same principle.",
      "Born from the 901 project, Slot resulted in three desks: single, double, and single with storage. Afterwards the design was extended with a budget MDF version for students and a luxury version in stone and glass, though these were never produced.",
    ],
    images: 4,
  },
  {
    slug: "office-901",
    title: "Office 901",
    subtitle: "Office interior · Tehran, Iran",
    year: "2019–2022",
    category: "Interior & furniture",
    facts: [
      { label: "Function", value: "Office, 90 m²" },
      { label: "Location", value: "Parkcenter, Tehran" },
      { label: "Office", value: "StudioRE" },
      { label: "Role", value: "Architect, detail designer, construction supervisor" },
    ],
    description: [
      "While I worked at StudioRE, project 901 was the most important commission of the studio: the layout and interior of an office for a chemicals trader, on the 9th floor of an office building in Tehran, 90 m² in total.",
      "The client wanted an office that could be used not only for work during the day but also for relaxing and socialising in the evenings. Three closed workrooms were needed, the largest for the client, and we divided the office into several zones.",
      "The design process lasted more than three and a half years. After the initial design and layout, all of the interior furniture, including Slot, Raf A, Raf B and Keffa, was designed and made under my supervision.",
    ],
    images: 4,
  },
  {
    slug: "vw-sea",
    title: "VW-SEA",
    subtitle: "Volkswagen T2 interior · Tehran–Shiraz",
    year: "2020",
    category: "Interior & furniture",
    facts: [
      { label: "Type", value: "Camper van interior" },
      { label: "Role", value: "Designer and builder of the folding seat" },
    ],
    description: [
      "A close friend, an architect, owned a Volkswagen T2 and wanted to redesign its interior himself.",
      "I took on the design of the folding seat system, “Rok and Roll”, which turns from seat into bed, and he designed the rest. Together we fabricated and assembled all the components in the workshop.",
    ],
    images: 4,
  },
  {
    slug: "oofa",
    title: "OOFA",
    subtitle: "Light object · “Objet” exhibition, Tehran",
    year: "2019",
    category: "Interior & furniture",
    facts: [
      { label: "Type", value: "Lighting" },
      { label: "Exhibited", value: "Objet, Niavaran Palace, Sep 2019" },
      { label: "Office", value: "StudioRE" },
    ],
    description: [
      "OOFA was designed for a lighting competition. Its particular beauty is hard to capture in photographs; you have to stand in front of it to experience it.",
      "Inspired by Iranian copper craft, where copper is hammered on top of molten pitch, OOFA combines these two materials in a play of light and shadow. When light hits the copper surface, intricate patterns are projected onto the surrounding walls, creating a dynamic visual experience.",
    ],
    images: 2,
  },
  {
    slug: "lams-studio",
    title: "Lams Studio",
    subtitle: "Kitchen & exhibition design · Tehran, Iran",
    year: "2016",
    category: "Interior & furniture",
    facts: [
      { label: "Office", value: "Lams Studio" },
      { label: "Role", value: "Architect, kitchen and furniture design and build" },
    ],
    description: [
      "Work from my time at Lams Studio in Tehran, where I designed and built kitchens and furniture, and worked on exhibition stand designs.",
      "Full project description to follow.",
    ],
    images: 4,
  },
  {
    slug: "folding-chair",
    title: "Folding Chair",
    subtitle: "Furniture",
    year: "2016",
    category: "Interior & furniture",
    description: ["Project description to follow."],
    images: 1,
  },
  {
    slug: "poster-design",
    title: "Poster Design",
    subtitle: "Graphic design",
    year: "2016",
    category: "Early work",
    description: [
      "A series of posters for university workshops and events, including photography and Photoshop workshops.",
      "Full project description to follow.",
    ],
    images: 4,
  },
  {
    slug: "16-azar-stage",
    title: "16 Azar",
    subtitle: "Stage design",
    category: "Early work",
    description: ["Stage decoration for a 16 Azar (Student Day) ceremony.", "Full project description to follow."],
    images: 4,
  },
  {
    slug: "graduation-project",
    title: "Graduation Project",
    subtitle: "Live–work housing · Tehran, Iran",
    category: "University",
    facts: [
      { label: "Function", value: "Living and working, 11 units" },
      { label: "Area", value: "850 m²" },
      { label: "University", value: "Shahid Beheshti University" },
    ],
    description: [
      "My graduation project was a residential complex for artists and freelancers, where living and working come together. It has 11 units and shared spaces such as a meeting room, kitchen and sanitary facilities, plus a space for exhibitions and sales to the public.",
      "The biggest challenge was the 18-metre height difference between the eastern and western entrances. An eight-storey building to the south blocks much of the daylight, so the units are placed higher up to receive enough light. The lower levels hold social and shared spaces, and the lowest floor is for exhibitions and public use.",
      "The design was based on concrete and steel. With my current experience I see opportunities to make it more sustainable with a timber post-and-beam system and modular units.",
    ],
    images: 4,
  },
  {
    slug: "university-studios",
    title: "University Studios",
    subtitle: "Design 3, 5 and 6 · Shahid Beheshti University",
    category: "University",
    description: ["A selection of studio projects from my bachelor in architecture.", "Full project descriptions to follow."],
    images: 4,
  },
  {
    slug: "robotics",
    title: "Robotics",
    subtitle: "Rescue robots & Mars rover · Allameh Helli",
    year: "2010–2012",
    category: "Early work",
    facts: [
      { label: "Competitions", value: "RoboCup 2011 Istanbul, Iran Open 2010 & 2011, Raad Cup 2010" },
    ],
    description: [
      "Since secondary school I have designed and built robots, from modelling and technical drawings to fabrication: rescue robots, a line tracker, deminers and a Mars rover, which competed at RoboCup, Iran Open and Raad Cup.",
      "Full project description to follow.",
    ],
    images: 4,
  },
  {
    slug: "friend-net",
    title: "Friend Net",
    subtitle: "Network visualisation",
    category: "Early work",
    description: ["A visualisation of friendship networks between students of different schools.", "Full project description to follow."],
    images: 4,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Prefix for static files when the site is served from a sub-path (e.g. GitHub Pages). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function coverFor(p: Project) {
  return `${basePath}/projects/${p.slug}/1.jpg`;
}

export function imagesFor(p: Project) {
  return Array.from({ length: p.images }, (_, i) => `${basePath}/projects/${p.slug}/${i + 1}.jpg`);
}
