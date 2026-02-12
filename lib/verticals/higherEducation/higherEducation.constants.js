// ===============================
// HIGHER EDUCATION – CONSTANTS
// ===============================

// Strong institution identifiers
export const HIGHER_ED_INSTITUTIONS = new Set([
    "iit", "iim", "iisc", "iisc", "iiit", "nit",
    "aiims",
    "central university",
    "state university",
    "national university",
    "medical college",
    "engineering college",
    "law university",
    "institute of technology",
    "institute of management",
    "school of medicine",
    "university",
    "institute",
    "college"
  ]);
  
  
  // Campus / infrastructure descriptors (NON-IDENTITY)
  export const CAMPUS_ASSET_KEYWORDS = new Set([
    "hostel",
    "academic block",
    "lecture hall",
    "auditorium",
    "campus",
    "research block",
    "laboratory",
    "residential",
    "student housing",
    "hospital",
    "library",
    "training centre",
    "skill development",
    "sports complex",
    "guest house"
  ]);
  
  
  // Higher Education location aliases
  export const HE_LOCATION_ALIASES = {
    kamand: "mandi",
    powai: "mumbai",
    iitkgp: "kharagpur",
    iitb: "mumbai",
    iitd: "delhi",
    iitm: "madras",
    iitk: "kanpur"
  };
  
  
  // Execution / scope noise — MUST be ignored
  export const HE_STOPWORDS = new Set([
    "phase",
    "ph",
    "block",
    "blocks",
    "tower",
    "package",
    "tender",
    "requirement",
    "quotation",
    "enquiry",
    "retrofit",
    "revamp",
    "migration",
    "panel",
    "panels",
    "db",
    "dbs",
    "lt",
    "ht",
    "vcb",
    "ais",
    "rmu",
    "css",
    "bms",
    "ems",
    "elv",
    "fas",
    "fdo",
    "fd",
    "aut",
    "cd",
    "bx",
    "energy",
    "manager",
    "vendor",
    "supply",
    "sitc"
  ]);
  
  
  // Keywords that CONFIRM Higher Education context
  export const HE_CONFIRMATION_KEYWORDS = new Set([
    "student",
    "academic",
    "faculty",
    "hostel",
    "campus",
    "research",
    "education",
    "teaching",
    "lecture",
    "university",
    "institute"
  ]);

  export const HIGHER_EDU_EXCLUDE = new Set([
    "icu",
    "clinical",
    "healthcare"
  ])
  