// WOW Fitness Gym — brand constants

export const BRAND = {
  name: "WOW Fitness Gym",
  short: "WOW",
  tagline: "Transform Your Body. Transform Your Life.",
  hero: "Become the Strongest Version of Yourself.",
};

export const CONTACT = {
  phone: "+91 90197 10234",
  phoneDigits: "919019710234", // for wa.me / tel:
  address:
    "BMTC Bus Stop, Near Kumaraswamy Layout 2nd Stage, ISRO Layout, Bengaluru, Karnataka 560111",
  addressLines: [
    "BMTC Bus Stop,",
    "Near Kumaraswamy Layout 2nd Stage,",
    "ISRO Layout,",
    "Bengaluru – 560111",
  ],
  timings: "Open Daily · 5:30 AM – 10:30 PM",
  rating: "4.8",
  reviewCount: "550+",
  mapsQuery:
    "WOW+Fitness+Gym+ISRO+Layout+Kumaraswamy+Layout+2nd+Stage+Bengaluru+560111",
};

export const WHATSAPP_URL = `https://wa.me/${CONTACT.phoneDigits}?text=${encodeURIComponent(
  "Hi WOW Fitness — I'd like to book a free trial and know more about memberships.",
)}`;

export const CALL_URL = `tel:+${CONTACT.phoneDigits}`;

export const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${CONTACT.mapsQuery}`;

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${CONTACT.mapsQuery}&output=embed`;

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "membership", label: "Membership" },
  { id: "trainers", label: "Trainers" },
  { id: "gallery", label: "Gallery" },
  { id: "testimonials", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export const PROGRAMS = [
  { title: "Strength Training", icon: "Dumbbell", desc: "Progressive overload. Real results. Coach-led form checks." },
  { title: "Weight Loss", icon: "Flame", desc: "Fat-loss programs designed around your body & lifestyle." },
  { title: "Personal Training", icon: "UserCheck", desc: "1-on-1 coaching, nutrition, and recovery — fully personalised." },
  { title: "Functional Training", icon: "Activity", desc: "Move better, live stronger. Athletic conditioning for daily life." },
  { title: "CrossFit", icon: "Zap", desc: "High-intensity constantly-varied WODs in a competitive box." },
  { title: "Cardio Zone", icon: "HeartPulse", desc: "Treadmills, ellipticals, bikes & rowers in a dedicated zone." },
  { title: "Yoga", icon: "Sparkles", desc: "Mobility, mindfulness, and flow — for every experience level." },
  { title: "Zumba", icon: "Music2", desc: "Dance your calories away with our energetic group sessions." },
  { title: "Kick Boxing", icon: "Swords", desc: "Power, precision, and cardio in one high-adrenaline sport." },
  { title: "Boot Camp", icon: "Tent", desc: "Small group, big burn. Military-style circuit conditioning." },
  { title: "Nutrition Guidance", icon: "Apple", desc: "Custom meal plans matched to your goals & Indian palate." },
  { title: "Steam & Sauna", icon: "Waves", desc: "Recover faster. Detoxify. Wind down like an athlete." },
];

export const WHY_US = [
  { title: "Certified Trainers", icon: "BadgeCheck" },
  { title: "Modern Imported Equipment", icon: "Cpu" },
  { title: "Spacious Workout Area", icon: "Maximize" },
  { title: "Separate Cardio Zone", icon: "HeartPulse" },
  { title: "Personalized Plans", icon: "ClipboardList" },
  { title: "Flexible Memberships", icon: "Wallet" },
  { title: "Hygiene & Safety", icon: "ShieldCheck" },
  { title: "Friendly Community", icon: "Users" },
  { title: "Daily Group Classes", icon: "CalendarCheck" },
];

export const PLANS = [
  {
    id: "monthly",
    name: "Monthly",
    duration: "1 Month",
    price: "1,499",
    perMonth: "1,499",
    save: null,
    features: [
      "Full gym access",
      "Cardio + Strength zone",
      "Locker facility",
      "1 trial group class",
    ],
    highlight: false,
  },
  {
    id: "quarterly",
    name: "Quarterly",
    duration: "3 Months",
    price: "3,999",
    perMonth: "1,333",
    save: "Save 12%",
    features: [
      "Everything in Monthly",
      "All group classes",
      "Steam & sauna",
      "1 free InBody scan",
    ],
    highlight: false,
  },
  {
    id: "half-year",
    name: "Half Year",
    duration: "6 Months",
    price: "6,999",
    perMonth: "1,166",
    save: "Save 22%",
    features: [
      "All Quarterly perks",
      "2 personal training sessions",
      "Nutrition consultation",
      "Priority class booking",
    ],
    highlight: true,
  },
  {
    id: "annual",
    name: "Annual",
    duration: "12 Months",
    price: "11,999",
    perMonth: "999",
    save: "Save 33%",
    features: [
      "All Half-Year perks",
      "6 personal training sessions",
      "Custom diet plan",
      "Guest passes × 4",
    ],
    highlight: false,
  },
];

export const TRAINERS = [
  {
    name: "Arjun Reddy",
    role: "Head Coach · Strength & Conditioning",
    experience: "8+ yrs",
    specialization: "Powerlifting · Hypertrophy · Athletic Performance",
    image:
      "https://images.unsplash.com/photo-1610312856669-2cee66b2949c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHw0fHxmaXRuZXNzJTIwdHJhaW5lciUyMHBvcnRyYWl0JTIwYmxhY2slMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc4Mjg5MDU5M3ww&ixlib=rb-4.1.0&q=85",
    socials: { instagram: "#", linkedin: "#" },
  },
  {
    name: "Priya Sharma",
    role: "Group Class Lead · Yoga & Zumba",
    experience: "6+ yrs",
    specialization: "Yoga · Zumba · Prenatal Fitness",
    image:
      "https://images.unsplash.com/photo-1627890477227-eaf544b04e2d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwyfHxmaXRuZXNzJTIwdHJhaW5lciUyMHBvcnRyYWl0JTIwYmxhY2slMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc4Mjg5MDU5M3ww&ixlib=rb-4.1.0&q=85",
    socials: { instagram: "#", linkedin: "#" },
  },
  {
    name: "Rohit Menon",
    role: "PT · Fat-Loss & Functional",
    experience: "7+ yrs",
    specialization: "Weight Loss · Functional · CrossFit L1",
    image:
      "https://images.unsplash.com/photo-1703837543381-5545225438a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwzfHxmaXRuZXNzJTIwdHJhaW5lciUyMHBvcnRyYWl0JTIwYmxhY2slMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc4Mjg5MDU5M3ww&ixlib=rb-4.1.0&q=85",
    socials: { instagram: "#", linkedin: "#" },
  },
];

export const GALLERY = [
  {
    url: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwzfHxwcmVtaXVtJTIwZ3ltJTIwd29ya291dCUyMGRhcmt8ZW58MHx8fHwxNzgyODkwNTkzfDA&ixlib=rb-4.1.0&q=85",
    alt: "Deadlift session",
    span: "row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1637430308606-86576d8fef3c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwZ3ltJTIwd29ya291dCUyMGRhcmt8ZW58MHx8fHwxNzgyODkwNTkzfDA&ixlib=rb-4.1.0&q=85",
    alt: "Dumbbell rack",
  },
  {
    url: "https://images.unsplash.com/photo-1728486145245-d4cb0c9c3470?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwyfHxwcmVtaXVtJTIwZ3ltJTIwd29ya291dCUyMGRhcmt8ZW58MHx8fHwxNzgyODkwNTkzfDA&ixlib=rb-4.1.0&q=85",
    alt: "Functional zone",
  },
  {
    url: "https://images.pexels.com/photos/35540076/pexels-photo-35540076.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Modern equipment floor",
    span: "row-span-2",
  },
  {
    url: "https://images.pexels.com/photos/29825228/pexels-photo-29825228.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Athlete training",
  },
  {
    url: "https://images.unsplash.com/photo-1689877020200-403d8542d95d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHw0fHxwcmVtaXVtJTIwZ3ltJTIwd29ya291dCUyMGRhcmt8ZW58MHx8fHwxNzgyODkwNTkzfDA&ixlib=rb-4.1.0&q=85",
    alt: "Cardio zone",
  },
];

export const TRANSFORMATIONS = [
  {
    name: "Karthik R.",
    result: "Lost 18 kg in 6 months",
    before:
      "https://images.pexels.com/photos/6740754/pexels-photo-6740754.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    after:
      "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    quote: "The coaches actually care. I found a stronger version of me.",
  },
  {
    name: "Sneha P.",
    result: "Gained 6 kg lean mass",
    before:
      "https://images.pexels.com/photos/6551069/pexels-photo-6551069.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    after:
      "https://images.pexels.com/photos/3757956/pexels-photo-3757956.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    quote: "The personalised plan changed how I see training and food.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Vikram Iyer",
    role: "Software Engineer · Bengaluru",
    rating: 5,
    text:
      "By far the cleanest, best-equipped gym in ISRO Layout. Trainers correct your form without being pushy. My strength has doubled in 4 months.",
  },
  {
    name: "Anjali Rao",
    role: "Product Manager",
    rating: 5,
    text:
      "The Zumba and yoga classes are next level. Priya ma'am is incredible. The steam room after workouts is a lovely bonus.",
  },
  {
    name: "Naveen Kumar",
    role: "Entrepreneur",
    rating: 5,
    text:
      "Tried Cult and Anytime — WOW is on another level. Real coaches, real equipment, real community. Worth every rupee.",
  },
  {
    name: "Shreya M.",
    role: "Doctor",
    rating: 5,
    text:
      "As a woman training solo, I feel safe and respected. The women-only slots are a big plus. Highly recommend.",
  },
  {
    name: "Arun Bhat",
    role: "Founder",
    rating: 4,
    text:
      "Excellent facility. Wish they had a bigger stretching area, but the equipment and coaching more than make up for it.",
  },
  {
    name: "Divya S.",
    role: "Designer",
    rating: 5,
    text:
      "The transformation program is legit. Nutrition guidance is practical — Indian meals, not just chicken and broccoli.",
  },
];

export const FACILITIES = [
  "Air Conditioned Gym",
  "Free Parking",
  "Locker Facility",
  "Steam Room",
  "Sauna",
  "RO Drinking Water",
  "Shower",
  "Premium Music System",
  "Cardio Machines",
  "Strength Machines",
  "Free Weights",
  "Women-Only Slots",
];

export const FAQS = [
  {
    q: "Do you offer a free trial session?",
    a: "Yes. Every new member gets one complimentary trial workout + facility tour. Just tap 'Book Free Trial' or WhatsApp us and we'll set it up within 24 hours.",
  },
  {
    q: "What are your gym timings?",
    a: "We're open every single day from 5:30 AM to 10:30 PM. Holidays and Sundays included — because progress doesn't take days off.",
  },
  {
    q: "How much do memberships cost?",
    a: "Plans start at ₹1,499/month. Longer plans (3/6/12 months) save you up to 33%. See the Membership section above or ping us on WhatsApp for the latest offers.",
  },
  {
    q: "Do you provide personal training?",
    a: "Absolutely. Our certified PTs run 1-on-1 programs covering strength, fat loss, functional, and rehab-friendly training. Nutrition guidance is included.",
  },
  {
    q: "Is parking available?",
    a: "Yes — free two-wheeler and car parking is available on-site for all members.",
  },
  {
    q: "Which group classes do you run?",
    a: "Yoga, Zumba, Kick Boxing, CrossFit, Boot Camp, and Functional Training — with 15+ slots per week. All included in Quarterly and above plans.",
  },
  {
    q: "Can I freeze my membership if I travel?",
    a: "Yes, memberships of 3 months and above can be frozen for up to 15 days per quarter. Just inform us at least 3 days in advance.",
  },
];
