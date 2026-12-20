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
];

export function getProject(slug) { return projects.find(project => project.slug === slug); }
