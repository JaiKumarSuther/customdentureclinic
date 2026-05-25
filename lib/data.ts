// Single source of truth for all business data.
// All facts are derived from source-data/ (extracted from customdentureclinic.com).
// PLACEHOLDER content is clearly marked.

export const site = {
  name: "Custom Denture Clinic",
  tagline: "Your smile, our mission",
  shortDescription:
    "Quality custom dentures, made on the Sunshine Coast since 2015.",
  longDescription:
    "SEMCD-certified prosthetists with 25+ years' experience. In-house digital lab for precise, comfortable dentures plus same-day repairs and relines.",
  established: 2015,
  url: "https://customdentureclinic.example", // demo URL — replace on deploy
  officialUrl: "https://customdentureclinic.com",
  email: "info@customdentureclinic.com",
  bookingUrl:
    "https://appointments.praktika.net.au/online-booking/step1?Apikey=64d1771e-5498-46f8-a1b0-389f931e1aca",
  social: {
    facebook: "https://www.facebook.com/CustomDentureClinic",
    instagram: "https://www.instagram.com/customdentureclinic",
  },
} as const;

export type Location = {
  slug: "buderim" | "caloundra";
  name: string;
  address: string;
  addressShort: string;
  suburb: string;
  state: string;
  postcode: string;
  country: string;
  phone: string;
  phoneTel: string;
  hours: { reception: string; consults: string };
  notes: string[];
  mapEmbed: string;
  directionsUrl: string;
  geo: { lat: number; lng: number };
};

export const locations: Location[] = [
  {
    slug: "buderim",
    name: "Buderim (Main Clinic)",
    address: "39 Main Street, Buderim QLD 4556",
    addressShort: "39 Main Street, Buderim",
    suburb: "Buderim",
    state: "QLD",
    postcode: "4556",
    country: "AU",
    phone: "(07) 5317 1023",
    phoneTel: "+61753171023",
    hours: {
      reception: "Mon – Fri · 9:00am – 5:00pm",
      consults: "Mon – Fri · 9:00am – 5:00pm",
    },
    notes: [
      "Next door to our in-house Sunshine Dental Lab",
      "Welcoming Sippy Downs, Mountain Creek, Maroochydore, Mooloolaba, Mons, Palmwoods and Forest Glen",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3564.8377732991403!2d153.04900011494402!3d-26.685670383225904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b9377d7e633973b%3A0xd2bc63f99ebce450!2sCustom%20Denture%20Clinic%20-%20Buderim!5e0!3m2!1sen!2sph!4v1594777345838!5m2!1sen!2sph",
    directionsUrl:
      "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6b9377d7e633973b:0xd2bc63f99ebce450",
    geo: { lat: -26.68567, lng: 153.0490 },
  },
  {
    slug: "caloundra",
    name: "Caloundra",
    address: "Suite 1, Ocean Wave Medical Centre, 87 Bowman Road, Caloundra QLD 4551",
    addressShort: "Suite 1, 87 Bowman Road, Caloundra",
    suburb: "Caloundra",
    state: "QLD",
    postcode: "4551",
    country: "AU",
    phone: "(07) 5315 8076",
    phoneTel: "+61753158076",
    hours: {
      reception: "Mon – Fri · 9:00am – 12:00pm",
      consults: "Mon – Fri · 9:00am – 5:00pm (by booking)",
    },
    notes: [
      "Inside Ocean Wave Medical Centre",
      "Next to McDonald's, across from Aldi",
      "Ample parking around the back",
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.1524202525284!2d153.11841031494657!3d-26.80327498317486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b93995b4cf040cb%3A0xf77e074ec208a893!2sCustom%20Denture%20Clinic%20-%20Caloundra!5e0!3m2!1sen!2sph!4v1594778929558!5m2!1sen!2sph",
    directionsUrl:
      "https://www.google.com/maps/place/Custom+Denture+Clinic+-+Caloundra/@-26.803275,153.1184103,17z",
    geo: { lat: -26.803275, lng: 153.118410 },
  },
];

export type Prosthetist = {
  slug: string;
  name: string;
  role: string;
  ahpraNo: string;
  experience: string;
  qualifications: string;
  bio: string;
  photoUrl: string;
};

export const team: Prosthetist[] = [
  {
    slug: "andre",
    name: "Andre Thevenau",
    role: "Co-owner · Dental Prosthetist",
    ahpraNo: "DEN0001925767",
    experience: "25+ years",
    qualifications: "TAFE Queensland Brisbane · Qualified Dental Technician 1988",
    bio: "Jacques Andre Thevenau qualified in 1988 as a dental technician and has operated for more than 25 years in the industry. His qualification from TAFE Queensland Brisbane enables him to extend his experience to patients as a prosthetist. Andre has a kind and caring nature that patients appreciate.",
    photoUrl:
      "/images/team-andre.jpg",
  },
  {
    slug: "pierre",
    name: "Pierre Thevenau",
    role: "Co-owner · Dental Prosthetist",
    ahpraNo: "DEN0002015374",
    experience: "20+ years",
    qualifications: "TAFE Queensland Brisbane · Prosthetist",
    bio: "Ian Pierre Alain Thevenau has over 20 years' experience, running the dental laboratory with his brother Andre before qualifying as a prosthetist. The satisfaction of a happy patient is what drives him, and it definitely keeps motivating him to better himself each day.",
    photoUrl:
      "/images/team-pierre.jpg",
  },
  {
    slug: "aileen",
    name: "Aileen Moore",
    role: "Dental Prosthetist",
    ahpraNo: "DEN0002762784",
    experience: "Griffith University, 2023",
    qualifications: "Double Bachelor in Dental Technology and Dental Prosthetics",
    bio: "Aileen graduated from Griffith University in 2023 with a double Bachelor in Dental Technology and Dental Prosthetics. She is passionate about combining innovative new ideas with standard industry techniques to provide the best possible service. Being caring and patient are values Aileen holds close, and she aims for every patient to feel listened to and cared for.",
    photoUrl:
      "/images/team-aileen.jpg",
  },
];

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  oneLine: string;
  description: string;
  imageUrl: string;
  highlights: string[];
  whatItIs: string;
  whoItsFor: string[];
  process: { title: string; description: string }[];
  benefits: string[];
  videoEmbed?: string;
  badge?: string;
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "dentures",
    name: "Custom Dentures",
    shortName: "Dentures",
    tagline: "A denture solution for everyone",
    oneLine:
      "Full, partial, flexible — natural-looking dentures built to match your bite, your face, and your life.",
    description:
      "Expertly crafted dentures that fit comfortably and securely, enabling you to eat, talk and smile with confidence. Natural-looking, aesthetic, high-quality solutions matched to your dental needs, budget and lifestyle.",
    imageUrl:
      "/images/service-dentures.jpg",
    highlights: [
      "Full · Partial · Flexible · Implant overdentures",
      "Made in our in-house Sunshine Dental Lab",
      "Free assessment, no referral needed",
    ],
    whatItIs:
      "Custom dentures are removable replacements for missing teeth and surrounding tissues. We make them in our in-house lab from the highest-quality materials, balanced and shaped to match your natural smile. Whether you need to replace one tooth, several, or a full arch, there is a denture solution that suits you.",
    whoItsFor: [
      "Anyone missing one or more teeth",
      "Patients wanting to improve chewing, speech and confidence",
      "People considering implant-retained overdentures",
      "Patients replacing aging dentures that no longer fit",
    ],
    process: [
      { title: "Free assessment", description: "We listen, examine, and recommend a denture type that suits your mouth and budget." },
      { title: "Impressions and design", description: "Digital and traditional impressions for a precise, balanced fit." },
      { title: "In-house manufacture", description: "Built next door at Sunshine Dental Lab — we control every step." },
      { title: "Fitting and adjustment", description: "Multiple try-ins so the bite, shade and shape feel right." },
      { title: "Follow-up care", description: "Aftercare check, oral hygiene guidance and adjustments included." },
    ],
    benefits: [
      "Restores function and natural appearance",
      "Improves chewing, speech and confidence",
      "Prevents adjacent teeth from drifting",
      "Supports facial muscles — reduces facial sagging",
      "Helps prevent gum disease from open gaps",
    ],
    faqs: [
      {
        q: "Do dentures feel like natural teeth?",
        a: "Modern dentures look and feel remarkably natural, particularly when balanced to your bite. Most patients find them comfortable after a short adjustment period.",
      },
      {
        q: "How long do dentures last?",
        a: "With proper care and regular check-ups, dentures can last 5–10 years. A reline every 1–2 years keeps them comfortable as your gums change.",
      },
      {
        q: "How long does adjustment take?",
        a: "Speech and eating are usually affected for a couple of days. Most patients are comfortable in under a week. A free check visit is included to fine-tune the fit.",
      },
    ],
  },
  {
    slug: "digital-dentures",
    name: "Digital Dentures",
    shortName: "Digital",
    tagline: "CAD-CAM precision",
    oneLine:
      "Designed and milled with the latest CAD-CAM technology — and digitally backed up forever.",
    description:
      "Dentures designed and manufactured using CAD-CAM technology. Impressions are scanned digitally, virtually designed and milled with greater accuracy than traditional methods.",
    imageUrl:
      "/images/service-digital-dentures.jpg",
    badge: "Latest technology",
    videoEmbed: "https://www.youtube.com/embed/NsvxSc86mHg",
    highlights: [
      "Precision intraoral scan — no messy impressions",
      "Digital backup — your set is reproducible anywhere, anytime",
      "Discount on a duplicate set within 6 months",
    ],
    whatItIs:
      "Digital dentures combine our clinical analogue skills with digital lab techniques. Your mouth is scanned with our intraoral scanner, your denture is designed in 3D, then milled from premium dental material. The result: a more accurate fit, fewer adjustments, and a permanent digital record of your denture.",
    whoItsFor: [
      "Patients wanting the highest-precision fit",
      "Travellers and frequent flyers — your digital backup means a replacement set can be milled and posted anywhere",
      "Anyone who wants an identical spare set as backup",
      "Patients combining digital workflow with SEMCD suction",
    ],
    process: [
      { title: "Digital scan", description: "Intraoral scanner captures your bite — no impression trays needed." },
      { title: "Virtual design", description: "Your denture is designed in 3D, reviewed, and approved." },
      { title: "CAD-CAM milling", description: "Milled from premium puck in our in-house lab." },
      { title: "Fitting", description: "Try-in and finishing for the right shade, shape and bite." },
      { title: "Digital backup", description: "Your design is saved — a replacement is just a print away." },
    ],
    benefits: [
      "More accurate fit, fewer adjustments",
      "Faster delivery in many cases",
      "Permanent digital record — reproduce identical sets",
      "Can combine with SEMCD suction technique",
      "Comfortable intraoral scan — no messy impression trays",
    ],
    faqs: [
      {
        q: "Are digital dentures more expensive?",
        a: "Yes — the equipment, materials and software cost more, so the price is higher than traditional dentures. Many patients consider it worthwhile for the accuracy and the digital backup.",
      },
      {
        q: "Will my new digital dentures feel exactly like my old ones?",
        a: "The base shape may feel slightly different from older dentures, so a short adjustment period is normal. Many patients prefer the new fit.",
      },
      {
        q: "Can I get a duplicate set?",
        a: "Yes — duplicates are identical and interchangeable. We offer a discount on a second set within 6 months of your first pair.",
      },
    ],
  },
  {
    slug: "suction-dentures",
    name: "Suction Dentures (SEMCD)",
    shortName: "Suction (SEMCD)",
    tagline: "The lower-denture breakthrough",
    oneLine:
      "Suction-Effective Mandibular Complete Dentures — and we're the only certified provider on the Sunshine Coast.",
    description:
      "A revolutionary technique developed by Dr Jiro Abe of Japan that creates suction on a lower denture without surgery, using the cohesive forces of saliva and the natural shape of your mouth.",
    imageUrl:
      "/images/service-suction-dentures.jpg",
    badge: "Only SEMCD-certified on the Sunshine Coast",
    videoEmbed: "https://www.youtube.com/embed/Yle22sHjmMk",
    highlights: [
      "80% success rate for full lower-denture suction",
      "No surgery, no adhesives",
      "Custom-fit using natural mouth movements and sounds",
    ],
    whatItIs:
      "SEMCD stands for Suction-Effective Mandibular Complete Denture. It is a relatively new technique that achieves suction on both upper and lower dentures — historically, lower dentures could not be suctioned without surgery. Using carefully recorded mouth movements and sounds, the denture is shaped to seal naturally against the gum.",
    whoItsFor: [
      "Patients with full lower dentures that won't stay in place",
      "People who have given up on lower-denture stability",
      "Patients who would prefer to avoid implant surgery",
      "Anyone wanting the most secure, natural-feeling denture available",
    ],
    process: [
      { title: "Eligibility consult", description: "We assess whether SEMCD is right for your oral anatomy." },
      { title: "Functional impressions", description: "Impressions captured during specific mouth movements and sounds." },
      { title: "Custom design", description: "Denture shaped to seal against your gum naturally." },
      { title: "Trial and refinement", description: "Suction is tested and refined for the best possible hold." },
      { title: "Final fit", description: "Your new SEMCD denture is delivered and adjusted." },
    ],
    benefits: [
      "Stable lower denture without surgery",
      "Improved chewing and speech",
      "No need for adhesive paste",
      "Can be combined with our digital workflow",
      "Even without full suction, results outperform older techniques",
    ],
    faqs: [
      {
        q: "Will it work for me?",
        a: "About 80% of patients achieve full suction on the lower. Even when full suction isn't possible — sometimes due to dry mouth or unusual oral tissue shape — results are significantly better than traditional techniques.",
      },
      {
        q: "Is surgery involved?",
        a: "No. SEMCD achieves suction without any surgery, using the cohesive forces of saliva and the natural shape of the gum.",
      },
      {
        q: "Why is it rare?",
        a: "SEMCD certification is held by very few practitioners in Australia. We're the only certified provider on the Sunshine Coast.",
      },
    ],
  },
  {
    slug: "denture-reline",
    name: "Denture Reline",
    shortName: "Reline",
    tagline: "Same-day fit refresh",
    oneLine:
      "Bring your dentures in the morning, wear them home in the afternoon — fitted to your gums today.",
    description:
      "Reshaping the inner surface of the denture base so it adapts to the way your gums have changed over time. Soft or hard reline — same-day service available.",
    imageUrl:
      "/images/service-denture-reline.jpg",
    highlights: [
      "Same-day service — drop off morning, collect afternoon",
      "Soft reline for comfort, hard reline for longevity",
      "Most dentures need a reline every 1–2 years",
    ],
    whatItIs:
      "A reline is the addition of new material to the inside surface of your existing denture so it once again fits the shape of your gums. Gums change shape over time — through weight loss, age, or natural bone resorption after tooth loss — and a reline restores the fit without making a new denture.",
    whoItsFor: [
      "Patients whose dentures have become loose",
      "Anyone experiencing sore spots or rubbing",
      "Patients who have lost or gained weight",
      "Dentures more than 1–2 years old",
    ],
    process: [
      { title: "Morning drop-off", description: "Come in early so we can take a new impression of your gum surface." },
      { title: "Lab work", description: "Soft or hard reline material is bonded to your existing denture." },
      { title: "Afternoon collection", description: "Pick up the same day — fitted and ready to wear." },
    ],
    benefits: [
      "Restores comfortable, stable fit",
      "Same-day turnaround in most cases",
      "Less expensive than a new denture",
      "Reduces sore spots and rubbing",
    ],
    faqs: [
      {
        q: "What is a reline?",
        a: "It's the addition of material to the surface of the denture that contacts your oral tissue. This restores the fit as your gums and jawbone change shape.",
      },
      {
        q: "Soft or hard reline?",
        a: "Soft reline uses a flexible, more forgiving material — comfortable, shorter adjustment, ideal for sensitive gums. Hard reline uses acrylic — lasts longer and needs fewer follow-up adjustments.",
      },
      {
        q: "How often will I need a reline?",
        a: "Most patients need one every 1–2 years, depending on how their gums change.",
      },
    ],
  },
  {
    slug: "emergency-repair",
    name: "Emergency Denture Repair",
    shortName: "Emergency repair",
    tagline: "Cracked, broken, in two pieces?",
    oneLine:
      "Same-day denture repair, professionally restored. Don't reach for the superglue.",
    description:
      "Fast, professional same-day denture repair service. Most broken dentures can be restored to original function and appearance. In rare cases, a new set may be the best path forward.",
    imageUrl:
      "/images/service-emergency-repair.jpg",
    badge: "Same-day service",
    highlights: [
      "Most repairs completed same day",
      "Some repairs done while you wait",
      "Two clinics across the Sunshine Coast",
    ],
    whatItIs:
      "Our emergency denture repair restores a cracked, snapped or chipped denture to its original state. Repairs are completed in our in-house lab, often the same day. If a denture is beyond economical repair, we'll be straight with you and recommend the best alternative.",
    whoItsFor: [
      "Anyone with a cracked, broken or damaged denture",
      "Patients who have lost a tooth from their denture",
      "Anyone whose denture has snapped in half",
      "DVA patients and emergency walk-ins (call first if possible)",
    ],
    process: [
      { title: "Call or walk in", description: "We'll assess the damage and confirm same-day feasibility." },
      { title: "In-lab repair", description: "Professional repair using dental materials — never DIY glue." },
      { title: "Quick collection", description: "Most repairs ready the same day; some completed while you wait." },
    ],
    benefits: [
      "Same-day turnaround on most repairs",
      "Restored function and appearance",
      "Professional, dental-grade materials",
      "Honest assessment if a new denture is needed",
    ],
    faqs: [
      {
        q: "Can I superglue my denture as a quick fix?",
        a: "Please don't. Household glues are not dental-grade — they can cause gum inflammation, and the contaminated surface often makes a proper repair harder. Wrap your denture and bring it in.",
      },
      {
        q: "How long does a repair take?",
        a: "Same-day service is standard. Some smaller repairs can be done while you wait — usually a couple of hours.",
      },
      {
        q: "Will the repair last?",
        a: "Most professional repairs return your denture to original strength. If it's the third or fourth break in the same spot, we'll honestly discuss whether a new denture is a better investment.",
      },
    ],
  },
  {
    slug: "immediate-dentures",
    name: "Immediate Dentures",
    shortName: "Immediate",
    tagline: "Don't leave the dentist with a gap",
    oneLine:
      "Custom dentures designed before extraction and fitted the same day — walk out smiling.",
    description:
      "Immediate dentures are fitted the very day your natural teeth are extracted, so you don't need to appear in public with missing teeth. They work in coordination with your local Sunshine Coast dentist.",
    imageUrl:
      "/images/service-immediate-dentures.jpg",
    highlights: [
      "Designed before extraction, fitted the same day",
      "Acts as a healing 'band-aid' over the gums",
      "Free assessment to determine suitability",
    ],
    whatItIs:
      "Immediate dentures are designed and fabricated while your natural teeth are still present, then fitted immediately after extraction. They serve as a temporary solution while your gums heal and your bone settles — protecting the tissue, reducing bleeding, and letting you start adjusting to speech and chewing straight away.",
    whoItsFor: [
      "Patients about to undergo multiple tooth extractions",
      "Anyone who wants to avoid appearing in public with missing teeth",
      "Patients whose dentist has recommended extractions",
      "People who would benefit from early speech and bite adaptation",
    ],
    process: [
      { title: "Pre-extraction impressions", description: "We take impressions while your natural teeth are still in place." },
      { title: "Denture fabrication", description: "Your denture is built to match the shape, size and alignment of your original teeth." },
      { title: "Extraction day fit", description: "Your dentist extracts; we fit the denture immediately." },
      { title: "Healing reline", description: "As gums shrink over the first 3–6 months, a temporary liner keeps the fit comfortable." },
      { title: "Permanent solution", description: "Once healing stabilises, we transition you to a permanent denture or full reline." },
    ],
    benefits: [
      "Never appear in public without teeth",
      "Replicates your original tooth shape, size and alignment",
      "Acts as a band-aid — reduces bleeding, protects tissue",
      "Helps adapt speech and chewing patterns early",
      "Minimises facial distortion after multiple extractions",
    ],
    faqs: [
      {
        q: "Will the fit change as I heal?",
        a: "Yes. Gums shrink over the first 3–6 months. We use a temporary liner to keep the fit comfortable, and once healing stabilises we'll plan a permanent reline or a new permanent denture.",
      },
      {
        q: "Do I need a referral from my dentist?",
        a: "No referral needed. We work closely with local Sunshine Coast dentists and can coordinate timing with whoever is doing your extractions.",
      },
    ],
  },
  {
    slug: "mouthguards",
    name: "Custom Sports Mouthguards",
    shortName: "Mouthguards",
    tagline: "Custom-fit protection",
    oneLine:
      "Custom-moulded sports mouthguards made in our lab — far better protection than boil-and-bite.",
    description:
      "Custom-fitted sports mouthguards made in our in-house lab for athletes of all levels. Superior comfort and impact protection compared to over-the-counter options.",
    imageUrl:
      "/images/service-mouthguards.jpg",
    highlights: [
      "Maximum protection from dental injury and jaw trauma",
      "Custom colours · name and phone number personalisation",
      "Team mouthguards in club colours available",
    ],
    whatItIs:
      "A custom mouthguard is taken from a precise impression of your teeth and made in our lab to fit you alone. It absorbs and distributes impact, reduces the severity of concussion and protects against dental trauma — and unlike boil-and-bite, it stays in place and lets you speak clearly.",
    whoItsFor: [
      "Contact-sport athletes at any level",
      "Children playing junior football, rugby or hockey",
      "Adults playing recreational or competitive sport",
      "Teams wanting matching mouthguards in club colours",
    ],
    process: [
      { title: "Impression", description: "Quick, comfortable impression by a registered prosthetist." },
      { title: "In-lab fabrication", description: "Made in our Buderim lab to Australian standards." },
      { title: "Fast turnaround", description: "Ready in days — personalised colours and labelling on request." },
    ],
    benefits: [
      "Maximum protection from dental and jaw injury",
      "Absorbs shock — reduces concussion severity",
      "Comfortable; allows clear speech",
      "Personalised with colours, name or phone number",
      "Australian-standard dental materials",
    ],
    faqs: [
      {
        q: "When do I need a mouthguard?",
        a: "Any contact or stick sport — football, rugby, hockey, boxing, martial arts. If there's any chance of impact to the face, a mouthguard is sensible.",
      },
      {
        q: "How is it better than a boil-and-bite?",
        a: "Boil-and-bite guards are generic. A custom guard fits only your teeth, stays in place, is thicker where you need protection and thinner where you don't, and absorbs impact far better.",
      },
    ],
  },
  {
    slug: "copy-dentures",
    name: "Copy Dentures",
    shortName: "Copy",
    tagline: "An exact replica of dentures you already love",
    oneLine:
      "When your current dentures fit perfectly, we duplicate them — same shape, same feel, fresh materials.",
    description:
      "Our copy denture service provides an exact replica of your existing dentures. If your current set fits well and feels familiar, we can recreate it with fresh, high-quality materials — no relearning, no adjustment period.",
    imageUrl:
      "/images/service-copy-dentures.jpg",
    highlights: [
      "Exact replica of dentures you already wear comfortably",
      "Same shape, bite, and arrangement",
      "Fresh materials for renewed strength and aesthetics",
    ],
    whatItIs:
      "A copy denture is a near-identical reproduction of your existing denture. If your current set works well — comfortable bite, familiar shape — but is showing wear, we can reproduce it almost exactly using fresh dental materials, saving you the adjustment period that comes with a brand-new design.",
    whoItsFor: [
      "Patients with a worn but well-fitting set",
      "Anyone wanting a backup, identical pair",
      "Patients who don't want to adjust to a new shape",
      "Long-term denture wearers familiar with their current bite",
    ],
    process: [
      { title: "Bring your current denture", description: "We take detailed impressions of the existing set." },
      { title: "Duplication", description: "Your denture is reproduced almost identically." },
      { title: "Fitting", description: "Try-in and minor refinements only where needed." },
    ],
    benefits: [
      "Familiar feel — minimal adjustment period",
      "Restored strength and appearance",
      "Useful as a backup pair",
      "Faster than designing from scratch",
    ],
    faqs: [
      {
        q: "Is a copy denture the same as a new denture?",
        a: "It is reproduced to closely match your existing set rather than designed from scratch. Most patients appreciate that the bite and shape feel familiar from day one.",
      },
      {
        q: "Can I have improvements made?",
        a: "Yes — small changes to shade, tooth shape or fit can be incorporated during the duplication process. Just tell us what you'd like different.",
      },
    ],
  },
  {
    slug: "overdentures",
    name: "Implant Overdentures",
    shortName: "Overdentures",
    tagline: "Snap-on stability",
    oneLine:
      "Removable dentures that lock onto your remaining teeth or implants — far more stable, far more confidence.",
    description:
      "Overdentures fit over your remaining natural teeth or dental implants. They offer superior stability, prevent further bone loss, and feel far more secure than a conventional removable denture.",
    imageUrl:
      "/images/service-overdentures.jpg",
    highlights: [
      "Far greater stability than conventional dentures",
      "Helps prevent bone loss",
      "Removable — easy to clean",
    ],
    whatItIs:
      "Overdentures sit over remaining natural teeth or implants, snapping or locking into place. The retained teeth or implants act as anchors — so chewing, speech and confidence all improve dramatically compared to a standard removable denture. We collaborate with local Sunshine Coast dentists for implant placement when needed.",
    whoItsFor: [
      "Patients with a few healthy natural teeth that can be retained",
      "Patients considering or already with dental implants",
      "Anyone wanting more stability than a conventional denture",
      "Patients concerned about long-term jaw bone loss",
    ],
    process: [
      { title: "Assessment", description: "We assess your remaining teeth, oral health and suitability for implants." },
      { title: "Collaboration", description: "If implants are needed, we coordinate with a trusted local dentist." },
      { title: "Custom denture design", description: "Built to fit precisely over your anchors." },
      { title: "Fitting", description: "Snap-on or locator-style fit, with refinement." },
      { title: "Aftercare", description: "Cleaning routine and ongoing review." },
    ],
    benefits: [
      "Superior chewing and speaking stability",
      "Prevents bone loss in retained sites",
      "Easy to clean — fully removable",
      "More confidence in social situations",
      "Long-lasting solution",
    ],
    faqs: [
      {
        q: "Do I need implants for an overdenture?",
        a: "Not always. If you have healthy natural teeth that can be retained, those can be used as anchors. If implants are the better option, we'll coordinate with a local dentist.",
      },
      {
        q: "Are overdentures removable?",
        a: "Yes — they snap on for stability during the day and come off easily for cleaning.",
      },
    ],
  },
];

export const associations = [
  {
    abbr: "AHPRA",
    name: "Australian Health Practitioner Regulation Agency",
    url: "https://www.ahpra.gov.au/",
  },
  {
    abbr: "ADPA",
    name: "Australian Dental Prosthetist Association",
    url: "https://www.adpa.com.au/",
  },
  {
    abbr: "SEMCD",
    name: "Suction Effective Mandibular Complete Denture Institute",
    url: "https://www.semcd.org/",
  },
  { abbr: "HICAPS", name: "Health-fund instant claim processing", url: "https://www.hicaps.com.au/" },
  {
    abbr: "TGA",
    name: "Therapeutic Goods Administration",
    url: "https://www.tga.gov.au/",
  },
  {
    abbr: "DVA",
    name: "Department of Veterans' Affairs — registered provider",
    url: "https://www.dva.gov.au/",
  },
  {
    abbr: "Sunshine Dental Lab",
    name: "In-house dental laboratory",
    url: "https://www.sunshinedentallab.com/",
  },
] as const;

export const whyChooseUs = [
  {
    title: "Two locations",
    description: "Clinics in Buderim and Caloundra — easy to reach from anywhere on the Coast.",
  },
  {
    title: "Experienced prosthetists",
    description: "Fully AHPRA-registered with a combined 50+ years' experience. Gentle, patient, never rushed.",
  },
  {
    title: "100% Australian-made",
    description: "Every denture crafted in our in-house Sunshine Dental Lab, using only quality materials.",
  },
  {
    title: "Family-owned since 2015",
    description: "Founded and still run by brothers Andre and Pierre — the same faces every visit.",
  },
  {
    title: "Customer service & follow-up",
    description: "Aftercare and adjustments included. We're here long after your dentures are issued.",
  },
  {
    title: "Mobile service",
    description: "Can't make it to the clinic? We can come to you — bookings essential.",
  },
  {
    title: "No referral needed",
    description: "New patients welcome any time. Just call or book online.",
  },
  {
    title: "Competitive pricing",
    description: "Free assessment, transparent no-obligation quote, HICAPS and payment plans available.",
  },
];

export const processSteps = [
  {
    title: "Free assessment",
    description: "Sit down with a prosthetist for an honest, no-obligation consultation. We explain options and quote upfront.",
  },
  {
    title: "Custom design",
    description: "Digital scan or traditional impressions. We design with your bite, face shape and shade in mind.",
  },
  {
    title: "In-lab manufacture",
    description: "Built next door at Sunshine Dental Lab. We control every step in-house.",
  },
  {
    title: "Fitting",
    description: "Multiple try-ins to perfect the bite, comfort and appearance before final issue.",
  },
  {
    title: "Follow-up care",
    description: "Aftercare check, adjustments and cleaning guidance — always included.",
  },
];

export const stats = [
  { value: "25+", label: "Years' experience each from Andre and Pierre" },
  { value: "Only", label: "SEMCD-certified prosthetists on the Sunshine Coast" },
  { value: "Same-day", label: "Emergency repairs and relines" },
];

export const generalFaqs = [
  {
    q: "Do I need a referral for dentures on the Sunshine Coast?",
    a: "No referral is needed. You can call us directly or book online — new patients are welcome any time.",
  },
  {
    q: "Why should I choose Custom Denture Clinic?",
    a: "We're family-owned, AHPRA-registered, the only SEMCD-certified clinic on the Coast, and we manufacture in our in-house lab so we control quality at every step.",
  },
  {
    q: "What denture services do you provide?",
    a: "Full and partial dentures, flexible dentures, implant overdentures, digital dentures, suction (SEMCD) dentures, copy dentures, immediate dentures, relines, emergency repairs, and custom mouthguards.",
  },
  {
    q: "I'm worried about cost — what's the price?",
    a: "Every assessment is free with a no-obligation quote. We accept HICAPS, ZipPay, government vouchers and DVA claims. Payment plans are available — just ask.",
  },
  {
    q: "Do dentures feel like natural teeth?",
    a: "Modern dentures look and feel remarkably natural. There's a short adjustment period, but most patients find them very comfortable within a week.",
  },
  {
    q: "Can dentures be repaired?",
    a: "Yes — most damage can be professionally repaired the same day. Please don't try to glue them yourself. Bring them to us in any condition.",
  },
  {
    q: "How long do dentures last?",
    a: "With care, 5–10 years. A reline every 1–2 years keeps them comfortable as your gums change naturally.",
  },
  {
    q: "How long does it take to adjust to wearing dentures?",
    a: "Speech and eating can feel different for a couple of days. Most patients are comfortable in under a week. A free check visit fine-tunes the fit.",
  },
  {
    q: "What is a dental prosthetist?",
    a: "A dental prosthetist is a registered AHPRA practitioner licensed to design, fabricate, fit and adjust removable dental appliances — dentures and mouthguards. You don't need a referral to see one.",
  },
  {
    q: "What languages do you speak?",
    a: "English and fluent French. We also understand and speak limited Mauritian Creole and Afrikaans.",
  },
  {
    q: "What areas does your clinic service?",
    a: "We see patients from across the Sunshine Coast — Buderim, Caloundra, Maroochydore, Sippy Downs, Mountain Creek, Mooloolaba, Mons, Palmwoods, Forest Glen, Landsborough, Beerwah and surrounds. Mobile service available for those who can't travel.",
  },
];

export const paymentMethods = [
  { name: "HICAPS", description: "Instant private-health-fund claim — most major funds." },
  { name: "ZipPay", description: "Buy-now-pay-later split payments. Ask staff for current terms." },
  { name: "DVA", description: "Registered Department of Veterans' Affairs provider." },
  { name: "SC Oral Health vouchers", description: "Government vouchers accepted." },
  { name: "Cash · EFTPOS · Card", description: "All major credit and debit cards." },
  { name: "Cheque", description: "Still happily accepted." },
];

// PLACEHOLDER reviews — clearly fake to remind the client to supply real Google reviews
export const placeholderTestimonials = [
  {
    quote:
      "PLACEHOLDER — client to supply real Google review. This is sample text to show layout: a kind, warm comment about the team and the comfortable fit of the new dentures.",
    name: "Jane D.",
    location: "Buderim",
    rating: 5,
  },
  {
    quote:
      "PLACEHOLDER — client to supply real Google review. Sample text showing how a longer testimonial wraps in the card, mentioning the SEMCD suction technique and the family-business feel.",
    name: "Robert M.",
    location: "Caloundra",
    rating: 5,
  },
  {
    quote:
      "PLACEHOLDER — client to supply real Google review. A short note about same-day emergency repair would land beautifully in this position.",
    name: "Margaret S.",
    location: "Maroochydore",
    rating: 5,
  },
  {
    quote:
      "PLACEHOLDER — client to supply real Google review. Sample text about how the digital denture process was comfortable, modern, and surprisingly quick.",
    name: "Peter L.",
    location: "Mooloolaba",
    rating: 5,
  },
  {
    quote:
      "PLACEHOLDER — client to supply real Google review. A line or two about Aileen, Andre or Pierre — a personal touch helps prospective patients trust the team.",
    name: "Helen W.",
    location: "Sippy Downs",
    rating: 5,
  },
  {
    quote:
      "PLACEHOLDER — client to supply real Google review. Sample testimonial about the mobile service for a patient who couldn't travel.",
    name: "Brian P.",
    location: "Palmwoods",
    rating: 5,
  },
];

export const blogPosts = [
  {
    title: "Mouthguard Cleaner: How To Keep Your Dental Appliance Clean And Safe",
    date: "May 7, 2026",
    url: "https://www.customdentureclinic.com/mouthguard-cleaner/",
  },
  {
    title: "Can You Use Denture Tablets on Real Teeth or Do They Create Problems?",
    date: "Apr 21, 2026",
    url: "https://www.customdentureclinic.com/can-you-use-denture-tablets-on-real-teeth/",
  },
  {
    title: "Will Vinegar Remove Plaque From Dentures?",
    date: "Apr 7, 2026",
    url: "https://www.customdentureclinic.com/will-vinegar-remove-plaque-from-dentures/",
  },
  {
    title: "Full Dentures Before and After: What Changes and What to Expect",
    date: "Mar 18, 2026",
    url: "https://www.customdentureclinic.com/full-dentures-before-and-after/",
  },
  {
    title: "Full Dentures and How They Fit Into Everyday Life",
    date: "Mar 4, 2026",
    url: "https://www.customdentureclinic.com/full-dentures/",
  },
  {
    title: "What Are Snap-In Dentures and How Do They Stay Secure",
    date: "Feb 27, 2026",
    url: "https://www.customdentureclinic.com/what-are-snap-in-dentures/",
  },
  {
    title: "What Are Flexible Dentures: How Design, Comfort, and Care Come Together",
    date: "Feb 20, 2026",
    url: "https://www.customdentureclinic.com/what-are-flexible-dentures/",
  },
  {
    title: "Snap-In Dentures Before and After",
    date: "Feb 13, 2026",
    url: "https://www.customdentureclinic.com/snap-in-dentures-before-and-after/",
  },
  {
    title: "Snap-On Dentures Pros and Cons Explained",
    date: "Feb 6, 2026",
    url: "https://www.customdentureclinic.com/snap-on-dentures-pros-and-cons/",
  },
  {
    title: "Smoking After Immediate Dentures",
    date: "Jan 31, 2026",
    url: "https://www.customdentureclinic.com/smoking-after-immediate-dentures/",
  },
];

export const navLinks = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({
      label: s.name,
      href: `/services/${s.slug}`,
    })),
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Locations", href: "/locations" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const serviceAreas = [
  "Buderim",
  "Caloundra",
  "Maroochydore",
  "Sippy Downs",
  "Mountain Creek",
  "Mooloolaba",
  "Mons",
  "Palmwoods",
  "Forest Glen",
  "Landsborough",
  "Beerwah",
];

// Real hero imagery from the clinic's own site (works in dev + on Vercel via remotePatterns).
const IMG = "/images";

export const heroSlides = [
  {
    src: `${IMG}/hero-brothers.jpg`,
    alt: "Andre and Pierre Thevenau — owners of Custom Denture Clinic",
    caption: "Andre & Pierre Thevenau",
    sub: "Owners · Dental Prosthetists since 2015",
    position: "68% 30%", // brothers sit right-of-centre in this photo
  },
  {
    src: `${IMG}/hero-lab.jpg`,
    alt: "A prosthetist crafting a custom denture in our in-house lab",
    caption: "Crafted in our own lab",
    sub: "Sunshine Dental Lab, Buderim",
    position: "center",
  },
  {
    src: `${IMG}/hero-care.jpg`,
    alt: "A Custom Denture Clinic prosthetist caring for a patient",
    caption: "Gentle, unhurried care",
    sub: "Free assessment, no referral needed",
    position: "center",
  },
  {
    src: `${IMG}/hero-result.jpg`,
    alt: "Custom dentures finished in our Sunshine Coast lab",
    caption: "Made on the Coast",
    sub: "Quality you can see and feel",
    position: "center",
  },
];

// Gallery: drop 12 photos named gallery-1.jpg ... gallery-12.jpg into public/images.
export const galleryImages = [
  { src: `${IMG}/gallery-1.jpg`, alt: "Inside Custom Denture Clinic" },
  { src: `${IMG}/gallery-2.jpg`, alt: "Prosthetist at work" },
  { src: `${IMG}/gallery-3.jpg`, alt: "Crafting a custom denture" },
  { src: `${IMG}/gallery-4.jpg`, alt: "Denture detailing in the lab" },
  { src: `${IMG}/gallery-5.jpg`, alt: "Patient consultation" },
  { src: `${IMG}/gallery-6.jpg`, alt: "Clinic care moment" },
  { src: `${IMG}/gallery-7.jpg`, alt: "Friendly clinic team" },
  { src: `${IMG}/gallery-8.jpg`, alt: "Denture craftsmanship" },
  { src: `${IMG}/gallery-9.jpg`, alt: "Precision lab work" },
  { src: `${IMG}/gallery-10.jpg`, alt: "Welcoming clinic environment" },
  { src: `${IMG}/gallery-11.jpg`, alt: "Custom denture finishing" },
  { src: `${IMG}/gallery-12.jpg`, alt: "Quality denture results" },
];

export const intraoralFeature = {
  src: `${IMG}/intraoral-scanner.jpg`,
  alt: "Intraoral scanner for precise digital dental impressions",
};