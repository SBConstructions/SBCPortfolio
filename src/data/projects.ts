// Each project keeps its photos in src/assets/projects/<folder>/ named photo-01, photo-02, ...
// photo-01 is the cover. To add photos, drop them in the folder; no code change needed.
import hero from "@/assets/hero.jpg";

const files = import.meta.glob<string>("@/assets/projects/*/*.{jpg,jpeg,png}", { eager: true, import: "default" });

function photosOf(folder: string) {
  return Object.entries(files)
    .filter(([k]) => k.includes(`/projects/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url);
}

export type Category = "residential" | "commercial" | "industrial";

export interface Project {
  id: string;
  title: string;
  category: Category;
  location: string;
  client?: string;
  architect?: string;
  summary?: string;
  photos: string[];
}

export const categories: { id: Category; label: string; blurb: string }[] = [
  { id: "residential", label: "Residential", blurb: "Homes and villas built from the ground up — our core specialty." },
  { id: "commercial", label: "Commercial", blurb: "Commercial buildings, offices and institutional spaces." },
  { id: "industrial", label: "Industrial", blurb: "Factories, warehouses and industrial facilities." },
];

const p = (id: string, folder: string | null, rest: Omit<Project, "id" | "photos">): Project => ({
  id,
  ...rest,
  photos: folder ? photosOf(folder) : [],
});

export const projects: Project[] = [
  // Featured projects (with photos)
  p("isro", "isro-layout", { title: "Residence at ISRO Layout", category: "residential", location: "ISRO Layout, Bengaluru", client: "Mr. Santosh", architect: "Satish, RSA Architects, Bengaluru", summary: "Constructed a residential home for Mr. Santosh at ISRO Layout, Bengaluru." }),
  p("jakkur", "jakkur", { title: "Residence at Jakkur", category: "residential", location: "Jakkur, Bengaluru", client: "Mr. Avinash", architect: "Naveen, Envisage", summary: "Residential project for Mr. Avinash at Jakkur, Bengaluru." }),
  p("upkar", "upkar-layout", { title: "Residence at Upkar Layout", category: "residential", location: "Upkar Layout, Bengaluru", client: "Mrs. Madhu C B", architect: "Prashanth, Naik Associates" }),
  p("ullal", "ullal", { title: "Residence at Ullal", category: "residential", location: "Ullal, Bengaluru", client: "Mr. Mahesh", architect: "Prashanth, Naik Associates" }),
  p("dibbadahalli", "dibbadahalli", { title: "Villa at Dibbadahalli", category: "residential", location: "Dibbadahalli", architect: "Prashanth, Naik Associates", summary: "A luxurious villa with a landscaped garden, spacious parking and a well-designed interior — multiple bedrooms, a pooja room, a study and an open terrace, offering both comfort and functionality." }),
  p("usha", "jp-nagar-usha-harish", { title: "Residence at JP Nagar", category: "residential", location: "JP Nagar, Bengaluru", client: "Mrs. Usha Harish", architect: "Snehal, Paper Planes Architects" }),
  p("yelahanka", "yelahanka", { title: "Residence at Yelahanka", category: "residential", location: "Yelahanka, Bengaluru", client: "Mr. S K Iyer", architect: "Anmol Associates, Bengaluru", summary: "Constructed a residential home for Mr. S K Iyer at Yelahanka, Bengaluru." }),
  p("jatin", "jatin-goel", { title: "Residence for Mr. Jatin Goel", category: "residential", location: "Bengaluru", client: "Mr. Jatin Goel", architect: "Sanjay Jain, Tropic Responses" }),
  p("jagadeesh", "jp-nagar-jagadeesh", { title: "Residence at JP Nagar", category: "residential", location: "JP Nagar, Bengaluru", client: "Mr. Jagadeesh" }),
  p("devanahalli", "devanahalli", { title: "Residence at Devanahalli", category: "residential", location: "Devanahalli", client: "Dr. Aravindh", architect: "Mahan Architects, Jayanagar, Bengaluru" }),
  p("smakal", "shivalingappa-makal", { title: "Residence at JP Nagar 8th Phase", category: "residential", location: "JP Nagar 8th Phase, Bengaluru", client: "Mr. Shivalingappa Makal", architect: "Mahan Architects, Jayanagar, Bengaluru" }),
  p("prakash", "jp-nagar-prakash", { title: "Residence at JP Nagar 8th Phase", category: "residential", location: "JP Nagar 8th Phase, Bengaluru", client: "Mr. Prakash" }),
  p("rmakal", "rajashekhar-makal", { title: "Residence at JP Nagar 8th Phase", category: "residential", location: "JP Nagar 8th Phase, Bengaluru", client: "Mr. Rajashekhar Makal", architect: "Mahan Architects, Jayanagar, Bengaluru" }),
  // shortcut: placeholder text until project details are provided
  p("valley", "valley-school", { title: "Valley School", category: "commercial", location: "Location to be updated", summary: "Project details coming soon." }),
  p("mandir", "narayana-guru-mandir", { title: "Sri Narayana Guru Mandir", category: "commercial", location: "Near Meenakshi Temple, Bengaluru", architect: "Mahan Architects, Jayanagar, Bengaluru", summary: "Temple construction near Meenakshi Temple." }),

  // Other completed projects (no photos yet)
  p("attur", null, { title: "Residence at Dasarahalli", category: "residential", location: "Dasarahalli, Bengaluru", client: "Mr. Sunil Attur", architect: "Prashanth, Naik Associates, Karnataka Layout, Bengaluru" }),
  p("manjunath", null, { title: "Residence at Harihara", category: "residential", location: "Harihara", client: "Mr. Manjunath K", architect: "SB Constructions" }),
  p("girish", null, { title: "Residence at Shivamogga", category: "residential", location: "Shivamogga", client: "Mr. Girish", architect: "SB Constructions" }),
  p("narasimha", null, { title: "Residence at Nagarbhavi", category: "residential", location: "Nagarbhavi, Bengaluru", client: "Mr. Narasimha Murthy", architect: "Sridhar Mohrab, Prerana Architects" }),
  p("saiprasad", null, { title: "Residence at Kanakapura Road", category: "residential", location: "Kanakapura Road, Bengaluru", client: "Mr. Saiprasad Nayak", architect: "Rach & Sekhar Associates" }),
  p("ashok", null, { title: "Residence at JP Nagar 2nd Phase", category: "residential", location: "JP Nagar 2nd Phase, Bengaluru", client: "Mr. Ashok" }),
  p("pushpavathy", null, { title: "Residence at Banaswadi", category: "residential", location: "Banaswadi, Bengaluru", client: "Mrs. Pushpavathy", architect: "Mahan Architects" }),
  p("asha", null, { title: "Residence at Rajanukunte", category: "residential", location: "Rajanukunte", client: "Asha", architect: "RK Consultants" }),
  p("meena", null, { title: "Residence at Indiranagar", category: "residential", location: "Indiranagar, Bengaluru", client: "Meena", architect: "Vivek, Envisage" }),
  p("manjappa", null, { title: "Residence at Shivamogga", category: "residential", location: "Shivamogga", client: "Manjappa", architect: "SB Constructions" }),
  p("quest", null, { title: "Salarpuria Quest", category: "commercial", location: "Sadashiva Nagar, Bengaluru", client: "Goel Infrastructure Pvt. Ltd." }),
  p("lavelle", null, { title: "Salarpuria Lavelle", category: "commercial", location: "Richmond Circle, Bengaluru", client: "Goel Infrastructure Pvt. Ltd." }),
  p("svc", null, { title: "SVC Bank", category: "commercial", location: "Chandra Layout, Bengaluru", client: "SVC Bank", architect: "Prashanth, Naik Associates" }),
  p("tap", null, { title: "Industrial Project at Peenya", category: "industrial", location: "Peenya, Bengaluru", client: "TAP", architect: "Prashanth, Naik Associates" }),
  p("deion", null, { title: "Industrial Project at Herohalli", category: "industrial", location: "Herohalli, Bengaluru", client: "DE-ion Systems", architect: "DE-ion Systems" }),
  p("warehouse", null, { title: "Warehouse at New Timber Yard Layout", category: "industrial", location: "New Timber Yard Layout, Bengaluru", client: "Usha Harish", architect: "RK Consultants" }),
];

export const company = {
  name: "S B Constructions",
  tagline: "Building the Future, One Project at a Time",
  email: "sbc_db@yahoo.co.in",
  phone: "+91 98456 96690",
  about:
    "At S B Constructions, we specialize in crafting high-quality residential, commercial and industrial spaces, with a strong focus on residential projects. From masonry and plumbing to electrical, tile laying, fabrication and interiors, we handle every aspect of construction with precision and expertise. Whether you're building from the ground up, renovating or enhancing interiors, we ensure a seamless and hassle-free experience. With a commitment to quality, durability and modern craftsmanship, S B Constructions is your trusted partner in bringing your vision to life.",
  founder: {
    name: "Mr. Hanumanthappa D B",
    bio: "With over 20 years of experience in construction, Mr. Hanumanthappa D B has led S B Constructions to success. He holds a Bachelor's degree and specializes in Civil Engineering.",
  },
  services: ["Residential Construction", "Commercial Projects", "Industrial Projects", "Renovations & Remodeling"],
};

export { hero };
