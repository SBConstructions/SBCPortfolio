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
  ongoing?: boolean;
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
  p("upkar", "upkar-layout", { title: "Residence at Upkar Layout", category: "residential", location: "Upkar Layout, Bengaluru", client: "Mrs. Madhu C B", architect: "Mr. Prashanth, Naik Associates" }),
  p("ullal", "ullal", { title: "Residence at Ullal", category: "residential", location: "Ullal, Bengaluru", client: "Mr. Mahesh", architect: "Mr. Prashanth, Naik Associates" }),
  p("dibbadahalli", "dibbadahalli", { title: "Villa at Davangere", category: "residential", location: "Davangere", client: "Mr. Basappa Dibbadahalli", architect: "Mr. Prashanth, Naik Associates", summary: "A luxurious villa with a landscaped garden, spacious parking and a well-designed interior — multiple bedrooms, a pooja room, a study and an open terrace, offering both comfort and functionality." }),
  p("usha", "jp-nagar-usha-harish", { title: "Residence at JP Nagar", category: "residential", location: "JP Nagar, Bengaluru", client: "Mrs. Usha Harish", architect: "Snehal, Paper Planes Architects" }),
  p("sunil-kengeri", "sunil-kengeri", { title: "Residence at Kengeri", category: "residential", location: "Kengeri, Bengaluru", client: "Mr. Sunil", architect: "SB Constructions" }),
  p("krishna-goel", "karishma-hills-krishna-goel", { title: "Residence at Karishma Hills", category: "residential", location: "Karishma Hills, Bengaluru", client: "Mr. Krishna Goel", architect: "Naveen, Envisage" }),
  p("ram-mohan", "yelahanka-ram-mohan", { title: "Villa at Yelahanka", category: "residential", location: "Yelahanka, Bengaluru", client: "Mr. Ram Mohan", architect: "Nikhil Nivas Architects" }),
  p("yelahanka", "yelahanka", { title: "Residence at Yelahanka", category: "residential", location: "Yelahanka, Bengaluru", client: "Mr. S K Iyer", architect: "Mr. Prabhu Patil, Anmol Associates", summary: "Constructed a residential home for Mr. S K Iyer at Yelahanka, Bengaluru." }),
  p("santosh-karki", "banashankari-santosh-karki", { title: "Residence at Banashankari", category: "residential", location: "Banashankari, Bengaluru", client: "Mr. Santosh Karki", architect: "Mr. Satish and Mr. Prabhu" }),
  p("jatin", "jatin-goel", { title: "Residence for Mr. Jatin Goel", category: "residential", location: "Bengaluru", client: "Mr. Jatin Goel", architect: "Sanjay Jain, Tropic Responses" }),
  p("jagadeesh", "jp-nagar-jagadeesh", { title: "Residence at JP Nagar", category: "residential", location: "JP Nagar, Bengaluru", client: "Mr. Jagadeesh" }),
  p("devanahalli", "devanahalli", { title: "Residence at Devanahalli", category: "residential", location: "Devanahalli", client: "Dr. Aravindh", architect: "Mahan Architects, Jayanagar, Bengaluru" }),
  p("smakal", "shivalingappa-makal", { title: "Residence at JP Nagar 8th Phase", category: "residential", location: "JP Nagar 8th Phase, Bengaluru", client: "Mr. Shivalingappa Makal", architect: "Mahan Architects, Jayanagar, Bengaluru" }),
  p("prakash", "jp-nagar-prakash", { title: "Residence at JP Nagar 8th Phase", category: "residential", location: "JP Nagar 8th Phase, Bengaluru", client: "Mr. Prakash" }),
  p("rmakal", "rajashekhar-makal", { title: "Residence at JP Nagar 8th Phase", category: "residential", location: "JP Nagar 8th Phase, Bengaluru", client: "Mr. Rajashekhar Makal", architect: "Mahan Architects, Jayanagar, Bengaluru" }),
  p("valley", "valley-school", { title: "The Valley School", category: "commercial", location: "Kanakapura Road, Bengaluru", architect: "Mr. Ajit Vargheese" }),
  p("mandir", "narayana-guru-mandir", { title: "Sri Narayana Guru Mandir", category: "commercial", location: "Near Meenakshi Temple, Bengaluru", architect: "Mahan Architects, Jayanagar, Bengaluru", summary: "Temple construction near Meenakshi Temple." }),

  // Other completed projects (no photos yet)
  p("attur", "dasarahalli-sunil-attur", { title: "Residence at Dasarahalli", category: "residential", location: "Dasarahalli, Bengaluru", client: "Mr. Sunil Attur", architect: "Mr. Prashanth, Naik Associates, Karnataka Layout, Bengaluru" }),
  p("manjunath", null, { title: "Residence at Harihara", category: "residential", location: "Harihara", client: "Mr. Manjunath K", architect: "SB Constructions" }),
  p("girish", null, { title: "Residence at Shivamogga", category: "residential", location: "Shivamogga", client: "Mr. Girish", architect: "SB Constructions" }),
  p("narasimha", null, { title: "Residence at Nagarbhavi", category: "residential", location: "Nagarbhavi, Bengaluru", client: "Mr. Narasimha Murthy", architect: "Sridhar Mohrab, Prerana Architects" }),
  p("saiprasad", null, { title: "Residence at Talgatpura", category: "residential", location: "Talgatpura, Bengaluru", client: "Mr. Sai Prasad Nayak", architect: "Mr. Satish and Mr. Prabhu" }),
  p("ashok", null, { title: "Residence at JP Nagar 2nd Phase", category: "residential", location: "JP Nagar 2nd Phase, Bengaluru", client: "Mr. Ashok", architect: "Mr. Girish and Dupa" }),
  p("pushpavathy", null, { title: "Residence at Banaswadi", category: "residential", location: "Banaswadi, Bengaluru", client: "Mrs. Pushpavathy", architect: "Mahan Architects" }),
  p("asha", "rajanukunte-asha", { title: "Residence at Rajanukunte", category: "residential", location: "Rajanukunte", client: "Mrs. Asha", architect: "RK Consultants" }),
  p("meena", null, { title: "Diagnostic Center", category: "commercial", location: "Indiranagar, Bengaluru", client: "Mrs. Meena", architect: "Vivek, Envisage" }),
  p("manjappa", null, { title: "Residence at Shivamogga", category: "residential", location: "Shivamogga", client: "Mr. Manjappa", architect: "SB Constructions" }),
  p("manjunath-c", "sahakarnagar-manjunath-c", { title: "Residence at Sahakarnagar", category: "residential", location: "Sahakarnagar, Bengaluru", client: "Mr. Manjunath C" }),
  p("ashok-sharoff", null, { title: "Residence at Anandnagar", category: "residential", location: "Anandnagar, Bengaluru", client: "Mr. Ashok Sharoff", architect: "Mr. Satish and Mr. Prabhu Patil" }),
  p("hemdev", "hulimavu-hemdev", { title: "Residence at Hulimavu", category: "residential", location: "Hulimavu, Bengaluru", client: "Mr. Hemdev", architect: "Mr. Prabhu Patil, Anmol Associates" }),
  p("kalyan", null, { title: "Residence at Mantri Lakeview", category: "residential", location: "Mantri Lakeview", client: "Mr. Kalyan", architect: "Mr. Harsha Naik, Envisage" }),
  p("madhu-woodys", "talgatpura-madhu-woodys", { title: "Residence at Talgatpura", category: "residential", location: "Talgatpura, Bengaluru", client: "Mr. Madhu Woodys", architect: "Mr. Vageesh Naganur" }),
  p("sharad-arora", "koramangala-sharad-arora", { title: "Residence at Koramangala", category: "residential", location: "Koramangala, Bengaluru", client: "Mr. Sharad Arora", architect: "Mr. Satish, RSA Architects" }),
  p("anand-math", "jp-nagar-anand-math", { title: "Residence at JP Nagar", category: "residential", location: "JP Nagar, Bengaluru", client: "Mr. Anand S Math", architect: "Mr. Prashanth Naik, Naik Associates" }),
  p("vinay-shettar", "hegde-nagar-vinay-shettar", { title: "Residence at Hegde Nagar", category: "residential", location: "Hegde Nagar, Bengaluru", client: "Mr. Vinay Shettar", architect: "Mr. Guru Hiremath" }),
  p("jyothi-shettar", null, { title: "Residence at Hegde Nagar", category: "residential", location: "Hegde Nagar, Bengaluru", client: "Mrs. Jyothi Shettar", architect: "Mr. Guru Hiremath" }),
  p("raghavendra-rao", null, { title: "Residence at Kempapura", category: "residential", location: "Kempapura, Bengaluru", client: "Mr. Raghavendra Rao", architect: "Mr. Prashanth Naik, Naik Associates" }),
  p("kumar", "kurubarahalli-kumar", { title: "Residence at Kurubarahalli", category: "residential", location: "Kurubarahalli, Bengaluru", client: "Mr. Kumar", architect: "Mr. Rajesh Mahan, Mahan Architects" }),
  p("pritesh-salian", "visvesvaraya-layout-pritesh-salian", { title: "Residence at Visvesvaraya Layout", category: "residential", location: "Visvesvaraya Layout, Bengaluru", client: "Mr. Pritesh Salian", architect: "SB Constructions" }),
  p("ravi", "kr-puram-ravi", { title: "Residence at KR Puram", category: "residential", location: "KR Puram, Bengaluru", client: "Dr. Ravi", architect: "Mr. Shrireesh Madalagi" }),
  p("manjunath-dj", null, { title: "Residence at Kannur", category: "residential", location: "Kannur", client: "Mr. Manjunath DJ" }),
  p("manjunath-horatti", null, { title: "Residence at Kannur", category: "residential", location: "Kannur", client: "Mr. Manjunath Horatti", architect: "SB Constructions" }),
  p("rudraswamy", "anchepalya-rudraswamy", { title: "Residence at Anchepalya", category: "residential", location: "Anchepalya, Bengaluru", client: "Mr. Rudraswamy", architect: "SB Constructions" }),
  p("raghavendra-bt", null, { title: "Residence at Jakkur", category: "residential", location: "Jakkur, Bengaluru", client: "Mr. Raghavendra BT" }),
  p("vageesh", null, { title: "Residence at RR Nagar", category: "residential", location: "RR Nagar, Bengaluru", client: "Mr. Vageesh Naganur", architect: "Mr. Vageesh Naganur" }),
  p("sandeep-prasanna", null, { title: "Residence at Kamala Nagar", category: "residential", location: "Kamala Nagar, Bengaluru", client: "Mr. Sandeep and Mr. Prasanna", architect: "SB Constructions" }),
  p("quest", null, { title: "Salarpuria Quest", category: "commercial", location: "Sadashiva Nagar, Bengaluru", client: "Goel Infrastructure Pvt. Ltd." }),
  p("lavelle", null, { title: "Salarpuria Lavelle", category: "commercial", location: "Richmond Circle, Bengaluru", client: "Goel Infrastructure Pvt. Ltd." }),
  p("svc", "svc-bank", { title: "SVC Bank", category: "commercial", location: "Chandra Layout, Bengaluru", client: "SVC Bank", architect: "Mr. Prashanth, Naik Associates" }),
  p("tap", null, { title: "Industrial Project at Peenya", category: "industrial", location: "Peenya, Bengaluru", client: "TAP", architect: "Mr. Prashanth, Naik Associates" }),
  p("deion", null, { title: "Industrial Project at Herohalli", category: "industrial", location: "Herohalli, Bengaluru", client: "DE-ion Systems", architect: "DE-ion Systems" }),
  p("warehouse", "new-timber-yard", { title: "Warehouse at New Timber Yard Layout", category: "industrial", location: "New Timber Yard Layout, Bengaluru", client: "Usha Harish", architect: "RK Consultants" }),
  p("vhpl", null, { title: "Industrial Project at Ranebennur", category: "industrial", location: "Ranebennur", client: "VHPL", architect: "DE-Ion Systems", summary: "Built ETP tanks." }),
  p("tokai", null, { title: "Industrial Project at Harohalli", category: "industrial", location: "Harohalli", client: "Tokai Rubber Factory", architect: "DE-Ion Systems", summary: "Built ETP." }),
  p("kawasaki", null, { title: "Industrial Project at Harohalli", category: "industrial", location: "Harohalli", client: "Kawasaki Manufacturing", architect: "DE-Ion Systems", summary: "Built ETP." }),
  p("glasstronics", null, { title: "Industrial Project at Nelamangala", category: "industrial", location: "Nelamangala", client: "Glasstronics Unit II" }),
  p("metal-extrusions", null, { title: "Industrial Project at Peenya", category: "industrial", location: "Peenya, Bengaluru", client: "Metal Extrusions", architect: "SV Consultants" }),
  p("malnad", null, { title: "STP at Malnad Hospital", category: "industrial", location: "Shivamogga", client: "Malnad Hospital", summary: "Built STP tank." }),

  // Ongoing projects
  p("girinagar", "girinagar", { title: "Residence at Girinagar", category: "residential", location: "Girinagar, Bengaluru", client: "Mrs. Harshini and Mr. Amit", architect: "Mr. Naveen, Envisage Architects", ongoing: true }),
  p("poornima", "devanahalli-poornima", { title: "Residence at Devanahalli", category: "residential", location: "Devanahalli", client: "Mrs. Poornima", architect: "Mrs. Prathima", ongoing: true }),
  p("prashanth-naik", "yelahanka-prashanth-naik", { title: "Residence at Yelahanka", category: "residential", location: "Yelahanka, Bengaluru", client: "Mr. Prashanth Naik", architect: "Mr. Prashanth Naik, Naik Associates", ongoing: true }),
];

export const company = {
  name: "S B Constructions",
  tagline: "Building the Future",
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
