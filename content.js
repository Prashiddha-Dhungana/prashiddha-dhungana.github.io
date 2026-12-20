/* ============================================================
   YOUR CONTENT. This is the only file you need to change.

   To add something new, copy one whole { ... }, block, paste it
   at the top of its list and change the words.

   Conferences and otherNews need a date: year and month, like
   "2026-11". Both appear in News by themselves, newest first.

   photos: put the picture in a folder called "photos", then add
           { file: "photos/my-picture.jpg", caption: "What it shows" }
           A photo with file: "" is only a reminder. Visitors to
           the website do not see it.
   Leave anything you do not need as "" and it will not show.
   ============================================================ */
const SITE = {
  name: "Prashiddha Dhungana",
  role: "Actuarial analyst in life insurance",
  intro: "I have nearly three years of experience in Nepal, where I led the annual valuation process, helped cut it to about a third of the time, and launched a product feature that was new to the market. I am now studying for an MSc in Actuarial Management at Heriot-Watt University in Edinburgh, and from September 2027 I would like to bring this to a UK life, reinsurance or capital team.",
  contactLine: "Hiring, or starting the actuarial exams yourself? I would be glad to hear from you.",
  email: "prashiddha.d26@gmail.com",
  linkedin: "https://www.linkedin.com/in/prashiddha-dhungana-496554232",
  github: "https://github.com/Prashiddha-Dhungana",
  cv: "",

  examsPassed: ["CB1", "CB2", "CB3", "CM1", "CM2", "CS1"],
  examsNext: ["CS2", "CP1", "CP2", "CP3", "SP2", "SP5", "SP7"],

  work: [
    {
      place: "PrabhuMahalaxmi Life Insurance, Nepal",
      role: "Actuarial Analyst and Team Lead",
      when: "February 2024 to September 2026",
      about: "A young, fast-growing life insurer. A small actuarial team covered valuation, capital, pricing and reinsurance, working alongside external consulting actuaries, so I saw how all of these fit together.",
      pieces: [
        {
          title: "A faster annual valuation",
          text: "The yearly valuation depended on many teams and a lot of repeated manual work. I led the process, redesigned the steps, automated the repetitive ones and agreed clear handovers with each team. Within two years it took about a third of the time.",
          photos: [
            { file: "", caption: "You with the team" }
          ]
        },
        {
          title: "A group endowment product that can grow with the customer",
          text: "I designed and launched a group endowment product that lets customers increase their sum assured during the policy term, which had not been offered in Nepal before. I explained the pricing, the risks and the value to customers to win support from senior management and approval from the regulator.",
          photos: [
            { file: "", caption: "Product launch or brochure" }
          ]
        },
        {
          title: "3 to 4 working days saved every month",
          text: "I automated valuation and reporting work in Excel, VBA, R and Python.",
          photos: []
        }
      ]
    },
    {
      place: "Sathmero, Nepal",
      role: "Co-founder",
      when: "September 2025 to August 2026",
      about: "",
      pieces: [
        {
          title: "A donation platform people could trust",
          text: "After the Gen Z Movement in Nepal, I co-founded a platform linking donors with verified beneficiaries. We helped raise NPR 12.8 million (about £75,000) from 198 donations in 6 months, supporting 157 people. I designed the checking, tracking and reporting so every donor could see where their money went.",
          link: "https://sathmero.com",
          linkText: "Visit Sathmero",
          photos: [
            { file: "", caption: "The Sathmero team" }
          ]
        }
      ]
    },
    {
      place: "Citizen Life Insurance, Kathmandu",
      role: "Actuarial Research Intern",
      when: "November 2023 to January 2024",
      about: "",
      pieces: [
        {
          title: "A day of calculations, done in an hour",
          text: "I built and automated 3 models in Excel and VBA. The marketing team used one of them to compare returns across the industry, and it cut the calculation from a day to an hour.",
          photos: []
        }
      ]
    }
  ],

  conferences: [
    {
      date: "2026-10",
      title: "IFoA Scottish Conference",
      place: "Royal College of Physicians, Edinburgh",
      text: "Four sessions on bulk annuities, AI in actuarial work and retirement outcomes. The point that stayed with me was that data, not pricing, now sets the pace from buy-in to buyout. Afterwards I asked one of the speakers how a young annuity market like Nepal's could avoid the data problems the UK is now solving, and I shared what I learned on LinkedIn.",
      link: "",
      photos: [
        { file: "", caption: "Photo from the conference" }
      ]
    },
    {
      date: "2025-12",
      title: "IFoA India Conference: Weaving the Actuarial Tapestry",
      place: "New Delhi",
      text: "",
      link: "",
      photos: [
        { file: "", caption: "Photo from New Delhi" }
      ]
    },
    {
      date: "2025-11",
      title: "Actuarial Excellence: Risk and Liability Valuation",
      place: "BIMTECH and BFIN",
      text: "",
      link: "",
      photos: [
        { file: "", caption: "Photo from the programme" }
      ]
    },
    {
      date: "2024-12",
      title: "Inclusive Insurance and Customer-Centric Design",
      place: "Insurance Institute of Nepal and UNDP",
      text: "I completed Module 1 of the Inclusive Insurance Certification.",
      link: "",
      photos: [
        { file: "", caption: "Your certificate" }
      ]
    }
  ],

  skills: [
    ["Actuarial", "Statutory valuation, risk-based capital and solvency, product pricing and design, stress testing, reinsurance"],
    ["Programming", "Python, R, SQL, VBA, C, C++"],
    ["Reporting", "Excel, Power BI, PowerPoint"],
    ["Languages", "English, Nepali, Hindi"],
    ["MSc", "Actuarial Management, Heriot-Watt University, 2026 to 2027"],
    ["BSc", "Mathematical Sciences (Actuarial Science), Tribhuvan University, 2019 to 2023"]
  ],

  /* News that is not a conference,
     for example a certificate, an award or a new course. */
  otherNews: [
    { date: "2026-09", title: "Elected Class Representative by my MSc cohort of 46 at Heriot-Watt", link: "" },
    { date: "2026-01", title: "Completed an Advanced Certificate in Python Programming for Actuarial Science", link: "" },
    { date: "2025-09", title: "Co-founded Sathmero, a digital donation platform", link: "https://sathmero.com" },
    { date: "2024-12", title: "Led a team of 5 in the Actuarial Society of Nepal case study competition", link: "" },
    { date: "2024-07", title: "Volunteered as a mentor with the Actuarial Society of Nepal", link: "" }
  ]
};
