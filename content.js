/* ============================================================
   YOUR CONTENT. This is the only part you need to change.

   To add something new, copy one whole { ... }, block, paste it
   at the top of its list and change the words.

   date:   year and month, like "2026-11". Anything with a date
           also appears in News automatically.
   when:   use this instead of date for a period of time, like
           "February 2024 to September 2026". It stays out of News.
   photos: put the picture in a folder called "photos", then add
           { file: "photos/my-picture.jpg", caption: "What it shows" }
           A photo with file: "" is a reminder to you. You see it on
           your own computer, but visitors to the website do not.
   Leave anything you do not need as "" and it will not show.
   ============================================================ */
const SITE = {
  name: "Prashiddha Dhungana",
  intro: "Actuarial analyst with nearly three years in life insurance in Nepal. I led the annual valuation process, helped cut it to about a third of the time, and launched a product feature that was new to the Nepali market. I have passed six IFoA exams and am studying for an MSc in Actuarial Management at Heriot-Watt University in Edinburgh. From September 2027 I would like to bring this to a UK life, reinsurance or capital team.",
  email: "prashiddha.d26@gmail.com",
  linkedin: "https://www.linkedin.com/in/prashiddha-dhungana-496554232",
  github: "https://github.com/Prashiddha-Dhungana",
  cv: "",

  conferencesIntro: "",
  conferences: [
    {
      date: "2026-10",
      title: "IFoA Scottish Conference",
      place: "Royal College of Physicians, Edinburgh",
      text: "Four sessions on bulk annuities, AI in actuarial work and retirement outcomes. The point that stayed with me was that data, not pricing, now sets the pace from buy-in to buyout. Afterwards I asked one of the speakers how a young annuity market like Nepal's could avoid the data problems the UK is now solving, and I shared what I learned on LinkedIn.",
      link: "",
      photos: [
        { file: "", caption: "Photo from the conference" },
        { file: "", caption: "You at the venue" }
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

  workIntro: "PrabhuMahalaxmi was a young, fast-growing life insurer. A small actuarial team covered valuation, capital, pricing and reinsurance, working alongside external consulting actuaries, so I saw how all of these fit together.",
  work: [
    {
      when: "February 2024 to September 2026",
      title: "A faster annual valuation",
      place: "PrabhuMahalaxmi Life Insurance, Nepal",
      text: "The yearly valuation depended on many teams and a lot of repeated manual work. I led the process, redesigned the steps, automated the repetitive ones and agreed clear handovers with each team. Within two years it took about a third of the time.",
      link: "",
      photos: [
        { file: "", caption: "You with the team" },
        { file: "", caption: "At your desk" }
      ]
    },
    {
      when: "February 2024 to September 2026",
      title: "A group endowment product that can grow with the customer",
      place: "PrabhuMahalaxmi Life Insurance, Nepal",
      text: "I designed and launched a group endowment product that lets customers increase their sum assured during the policy term, which had not been offered in Nepal before. I explained the pricing, the risks and the value to customers to win support from senior management and approval from the regulator.",
      link: "",
      photos: [
        { file: "", caption: "Product launch or brochure" }
      ]
    },
    {
      when: "February 2024 to September 2026",
      title: "Giving the team back 3 to 4 days a month",
      place: "PrabhuMahalaxmi Life Insurance, Nepal",
      text: "I automated valuation and reporting work in Excel, VBA, R and Python, which saved 3 to 4 working days every month.",
      link: "",
      photos: []
    },
    {
      when: "September 2025 to August 2026",
      title: "Sathmero, a donation platform people could trust",
      place: "Co-founder, Nepal",
      text: "After the Gen Z Movement in Nepal, I co-founded a platform linking donors with verified beneficiaries. We helped raise NPR 12.8 million (about £75,000) from 198 donations in 6 months, supporting 157 people. I designed the checking, tracking and reporting so every donor could see where their money went.",
      link: "https://sathmero.com",
      photos: [
        { file: "", caption: "The Sathmero team" }
      ]
    },
    {
      when: "November 2023 to January 2024",
      title: "A day of calculations, done in an hour",
      place: "Citizen Life Insurance, Kathmandu",
      text: "As an actuarial research intern I built and automated 3 models in Excel and VBA. The marketing team used one of them to compare returns across the industry, and it cut the calculation from a day to an hour.",
      link: "",
      photos: []
    }
  ],

  /* News that is not a conference or a piece of work,
     for example a certificate, an award or a new course. */
  otherNews: [
    { date: "2026-09", title: "Elected Class Representative by my MSc cohort of 46 at Heriot-Watt", link: "" },
    { date: "2026-01", title: "Completed an Advanced Certificate in Python Programming for Actuarial Science", link: "" },
    { date: "2025-09", title: "Co-founded Sathmero, a digital donation platform", link: "https://sathmero.com" },
    { date: "2024-12", title: "Led a team of 5 in the Actuarial Society of Nepal case study competition", link: "" },
    { date: "2024-07", title: "Volunteered as a mentor with the Actuarial Society of Nepal", link: "" }
  ]
};
