export const SITE = {
  name: "HI Companies Ltd",
  short: "HI",
  email: "hello@example.com",
  phone: "+44 0000 000000",
  whatsapp: "440000000000", // digits only, with country code, no + or spaces
  facebook: "https://facebook.com/your-page",
  instagram: "https://instagram.com/your-page",
  // Immigration advice in the UK must be given by a regulated adviser. Fill in the real number.
  oisc: "OISC registration no. [add yours here]",
};

export const services = [
  {
    slug: "phd-applications", icon: "🎓", title: "PhD Applications",
    blurb: "Find the right programme and supervisor, then submit a strong application from inside the UK.",
    points: ["University and supervisor shortlisting", "CV, personal statement and reference guidance", "Interview preparation", "Deadline and offer tracking"],
  },
  {
    slug: "research-proposal", icon: "📝", title: "Research Proposal Support",
    blurb: "Turn your idea into a clear, fundable proposal that supervisors want to read.",
    points: ["Topic refinement and gap analysis", "Structure, methodology and timeline", "Feedback rounds before you submit", "Support for all disciplines"],
  },
  {
    slug: "funding-scholarships", icon: "💷", title: "Funding & Scholarships",
    blurb: "Identify studentships, doctoral loans and scholarships so a PhD is financially realistic.",
    points: ["Research council and university studentships", "Charity and external funding", "Applications and deadlines calendar", "Budget planning with visa costs"],
  },
  {
    slug: "visa-extension", icon: "🛂", title: "Visa Extension & Switching",
    blurb: "Plan the move from your current visa onto a Student route for your PhD before your leave expires.",
    points: ["Visa timeline review", "CAS and enrolment coordination", "Document and maintenance-fund checklist", "Application support by a regulated adviser"],
  },
  {
    slug: "graduate-to-phd", icon: "🔄", title: "Graduate Route to PhD",
    blurb: "On the Graduate route or finishing your degree? Map the steps to start doctoral study in time.",
    points: ["Choosing the right start date", "Switching rules explained clearly", "Back-up options if an offer is delayed", "Planning around leave expiry"],
  },
  {
    slug: "dependants-family", icon: "👨‍👩‍👧", title: "Dependants & Family",
    blurb: "Understand what your PhD plans mean for your partner and children.",
    points: ["Dependant eligibility checks", "Combined family timelines", "Documents and costs overview", "Referral to regulated advisers"],
  },
];

export const steps = [
  { title: "Profile & visa review", text: "Tell us your visa type and expiry date. We find out how much time you really have." },
  { title: "Shortlist", text: "We match your background to PhD programmes and supervisors." },
  { title: "Proposal & application", text: "We help you write and submit applications that stand out." },
  { title: "Offer & CAS", text: "We coordinate with the university for your offer and Student route sponsorship." },
  { title: "Visa application", text: "Document checks and filing support before your current leave ends." },
  { title: "Start your PhD", text: "Enrolment, accommodation and settling-in guidance." },
];

export const testimonials = [
  { quote: "My visa had three months left and I thought I would have to leave. They made a clear plan and I started my PhD on time.", name: "Graduate, MSc" },
  { quote: "The proposal feedback was the difference. I received two offers and a funded place.", name: "PhD student, Engineering" },
  { quote: "Honest advice about my options, including what not to do. Very reassuring.", name: "Researcher, Social Sciences" },
];


export const whatsappLink = (text = "Hello, I would like help with my visa and PhD options.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
