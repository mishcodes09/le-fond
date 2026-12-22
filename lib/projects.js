export const projects = [
  {
    slug: "madolo-innovative-construction",
    name: "Madolo Innovative Construction",
    category: "Construction website",
    role: "Website design and development",
    url: "https://madolo.org.za/",
    image: "/images/projects/madolo-website.png",
    imageAlt: "Madolo Innovative Construction website with construction services, project navigation and a request-a-quote button",
    summary: "A construction website that brings services, project information and quote requests together.",
    intro: "Website design and development for Madolo Innovative Construction, a South African construction business.",
    sections: [
      ["Make the business easy to understand", "The homepage introduces the business and provides direct routes to About, Services, Projects and Contact. Visitors can explore the company and the type of work it offers before deciding to enquire."],
      ["Give the work a clear place", "Services and projects have their own place in the navigation. This keeps practical information and visual examples within reach, rather than asking visitors to search through one long introduction."],
      ["Keep the quote request visible", "A request-a-quote action appears in the header and hero. The website also offers a WhatsApp contact route. Those options give visitors a clear next step when they are ready to discuss a project."],
    ],
    details: ["Company and service information", "Project portfolio navigation", "Prominent quote request actions", "WhatsApp contact route"],
    outcome: "This project demonstrates the website structure and design work. Lead volumes, sales changes and conversion improvements have not been measured for this case study, so no performance results are claimed.",
  },
  {
    slug: "dr-hansa-orthodontics-concept", name: "Dr Hansa Orthodontics", category: "Independent redesign concept",
    role: "Website redesign concept", url: "https://drhansa.vercel.app/site/", concept: true,
    image: "/images/projects/dr-hansa-concept.png", beforeImage: "/images/projects/dr-hansa-before.png", imageWidth: 1265, imageHeight: 800,
    imageAlt: "Dr Hansa orthodontic website concept with treatment information and prominent contact options",
    summary: "An orthodontic website concept with clearer treatment information and contact options.",
    intro: "An independent redesign concept exploring a clearer website experience for Dr Hansa Orthodontics. This is not commissioned or endorsed by the practice.",
    sections: [
      ["A clearer first impression", "The concept introduces the practice with a focused headline and visible contact options. The original homepage is included below the concept preview in this case study."],
      ["Help patients explore", "Treatment, team, technology and location links give visitors direct routes to the information they need."],
      ["Make contact easy to find", "Quote and WhatsApp actions sit near the introduction, so visitors can find a next step without searching the page."]
    ],
    details: ["Homepage redesign concept", "Treatment and practice navigation", "Clear contact options", "Original website and redesign previews"],
    outcome: "A visual design exploration, not a live client system or a claim of improved enquiries. The before image comes from the archived screenshot in the original project carousel.",
    servicePath: "/orthodontist-website-design", serviceLabel: "Orthodontist website design"
  },
  {
    slug: "dr-ra-reid-orthodontics-concept", name: "Dr RA Reid Orthodontics", category: "Independent website concept",
    role: "Website design concept", url: "https://drreid-five.vercel.app/", concept: true,
    image: "/images/projects/dr-reid-concept.png", imageWidth: 1265, imageHeight: 800,
    imageAlt: "Dr RA Reid orthodontic website concept with a treatment-led hero and consultation action",
    summary: "An orthodontic practice concept that brings treatment information and consultation requests together.",
    intro: "An independent website concept for Dr RA Reid Orthodontics in East London. This is a design demonstration, not commissioned client work.",
    sections: [
      ["Introduce the practice", "A focused opening section introduces the orthodontic practice and gives visitors a visible consultation action."],
      ["Organise patient questions", "Treatment, patient journey and FAQ sections show how practice information could be organised for people considering a consultation."],
      ["Provide a contact route", "The concept explores how consultation and contact options can sit alongside treatment information on a single website."]
    ],
    details: ["Independent practice website concept", "Treatment and patient journey sections", "Frequently asked questions", "Consultation and contact routes"],
    outcome: "An illustrative design concept. Practice details, treatment claims and demonstration imagery require practice approval before any client launch. No patient or business results are claimed.",
    servicePath: "/orthodontist-website-design", serviceLabel: "Orthodontist website design"
  },
];

export function getProject(slug) { return projects.find(project => project.slug === slug); }
