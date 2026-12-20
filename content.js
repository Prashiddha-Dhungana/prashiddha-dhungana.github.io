/* ============================================================
   YOUR CONTENT. This is the only file you need to change.

   Every entry can have:
   text:      the short version, always visible
   more:      extra points, shown when someone clicks "See more"
   photos:    { file: "photos/delhi.jpg", caption: "What it shows" }
   documents: { file: "documents/python.pdf", name: "Certificate (PDF)" }
   link and linkText: a link to another website

   Conferences and otherNews need a date, like "2026-11".
   Both appear in News by themselves, newest first.
   Leave out anything you do not need.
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
      about: "A young, fast-growing life insurer. A small actuarial team covered valuation, capital, pricing and reinsurance, working alongside external consulting actuaries, so I saw how all of these fit together. I was promoted three times in two and a half years.",
      pieces: [
        {
          title: "A faster annual valuation",
          text: "I led the valuation process, redesigned the steps, automated the repetitive ones and agreed clear handovers with each team. Within two years it took about a third of the time.",
          more: [
            "Led two full statutory valuation cycles from the company side while Nepal moved to risk-based capital rules.",
            "Prepared and checked the policy data, worked with the external actuaries on the liability valuation, and brought the results together for the regulator and for capital planning.",
            "Cut the time by about a quarter in the first year and by about two thirds by the second.",
            "Worked with more than 20 colleagues across Finance, Risk, IT, Marketing, Reinsurance and Underwriting, and with 12 external advisers, and met every regulatory deadline."
          ]
        },
        {
          title: "Valuing assets and testing solvency",
          text: "I owned the asset side of the solvency calculation, from valuing the investments to running the stress tests.",
          more: [
            "Valued bonds, fixed deposits and loans on a market-consistent basis, by projecting their cash flows and discounting them at the risk-free rates the regulator prescribes.",
            "Ran interest rate, market and credit stresses, then combined the results with the liability valuation to reach the capital requirement.",
            "Built 3 to 5 scenarios with adverse economic and policyholder assumptions, so management could see the risk to capital before key decisions."
          ]
        },
        {
          title: "A group endowment product that can grow with the customer",
          text: "I designed and launched a group endowment product that lets customers increase their sum assured during the policy term, which had not been offered in Nepal before.",
          more: [
            "Explained the pricing, the risks and the value to customers, and won support from senior management and approval from the regulator.",
            "Designed and led the development of three further products for low-income and underserved customers: a risk cover plan, a structured benefits plan and a credit term product.",
            "The credit term product was designed for people borrowing from cooperatives and microfinance institutions."
          ]
        },
        {
          title: "3 to 4 working days saved every month",
          text: "I automated valuation and reporting work in Excel, VBA, R and Python.",
          more: [
            "Moved valuation data preparation into Python.",
            "Used the time saved for analysis and checking."
          ]
        },
        {
          title: "Reinsurance, seen from the insurer's side",
          text: "I supported the company's reinsurance arrangements, from treaty terms to checking the figures.",
          more: [
            "Analysed the terms of past treaties to help set up new ones for new products.",
            "Discussed treaty terms with external actuarial consultants and communicated with reinsurers.",
            "Reviewed reinsurance bordereaux and summary reports, checking how the sum at risk and other figures had been worked out before they went into the valuation."
          ]
        },
        {
          title: "Clear reporting for the CEO, the board and the regulator",
          text: "I turned technical results into reports that people who are not actuaries could use.",
          more: [
            "Prepared monthly and quarterly reports for the CEO.",
            "Prepared more than 10 board presentations on company performance, product approvals and valuation results.",
            "Worked with the regulator on more than 8 projects, preparing the actuarial documents and answering questions through to approval.",
            "Mentored interns and junior team members."
          ]
        }
      ]
    },
    {
      place: "Sathmero, Nepal",
      role: "Co-founder",
      when: "September 2025 to August 2026",
      pieces: [
        {
          title: "A donation platform people could trust",
          text: "After the Gen Z Movement in Nepal, I co-founded a platform linking donors with verified beneficiaries. We helped raise about £75,000 in 6 months, supporting 157 people.",
          more: [
            "Raised NPR 12.8 million from 198 donations.",
            "Designed how beneficiaries were verified and how donations were tracked and reported, so every donor could see where their money went.",
            "Managed our social media, mainly Instagram, creating posts and reviewing content before it went up.",
            "It was a painful time for many families, so we thought carefully about what to post and what not to."
          ],
          link: "https://sathmero.com",
          linkText: "Visit Sathmero"
        }
      ]
    },
    {
      place: "Citizen Life Insurance, Kathmandu",
      role: "Actuarial Research Intern",
      when: "November 2023 to January 2024",
      pieces: [
        {
          title: "A day of calculations, done in an hour",
          text: "I built and automated 3 models in Excel and VBA. The marketing team used one of them to compare returns across the industry, and it cut the calculation from a day to an hour.",
          more: [
            "The models covered commutation functions, internal rates of return and surrender values. The surrender value model supported 2 product lines.",
            "Prepared more than 10 data reports to audit standard.",
            "Researched 32 insurers with colleagues, 14 in Nepal, 10 in India and 8 global. The findings shaped a new product launch."
          ]
        }
      ]
    }
  ],

  conferences: [
    {
      date: "2026-10",
      title: "IFoA Scottish Conference",
      place: "Royal College of Physicians, Edinburgh",
      text: "The point that stayed with me was that data, not pricing, now sets the pace from buy-in to buyout. Afterwards I asked one of the speakers how a young annuity market like Nepal's could avoid the data problems the UK is now solving.",
      more: [
        "Bulk annuities: what slows the move from buy-in to buyout, including data cleansing, GMP equalisation and the case for standard benefit structures.",
        "AI in bulk annuities: what cloud computing, analytics and low-code tools can change.",
        "AI agents in actuarial work: how much an agent should be allowed to do alone, and the controls needed before, during and after it acts.",
        "Retirement outcomes: pension adequacy, defined benefit funding, collective defined contribution schemes and good default options.",
        "I talked with senior actuaries about how Nepal's risk-based capital rules compare with the UK approach, and shared what I learned on LinkedIn.",
        "What I am studying next because of it: Solvency UK and the matching adjustment, GMP equalisation and collective defined contribution design."
      ]
    },
    {
      date: "2025-12",
      title: "IFoA India Conference: Weaving the Actuarial Tapestry",
      place: "New Delhi"
    },
    {
      date: "2025-11",
      title: "Actuarial Excellence: Risk and Liability Valuation",
      place: "BIMTECH and BFIN"
    },
    {
      date: "2024-12",
      title: "Inclusive Insurance and Customer-Centric Design",
      place: "Insurance Institute of Nepal and UNDP",
      text: "I completed Module 1 of the Inclusive Insurance Certification."
    }
  ],

  leadership: [
    {
      title: "Class Representative, MSc Actuarial Management",
      place: "Heriot-Watt University, September 2026 to now",
      text: "Elected by my cohort of 46 students to speak for them.",
      more: [
        "Represent my classmates to the programme team and at the Student-Staff Liaison Committee.",
        "Gather their views and take them to the Programme Director with practical suggestions.",
        "Pass updates back to the class quickly, so everyone knows what is happening."
      ]
    },
    {
      title: "Team lead, case study competition",
      place: "Actuarial Society of Nepal, December 2024",
      text: "Led a team of 5 through a one-day case study and presented our solution to a panel of IFoA Fellows."
    },
    {
      title: "Volunteer mentor",
      place: "Actuarial Society of Nepal, July 2024",
      text: "Mentored students and professionals on actuarial careers.",
      more: [
        "Explained the IFoA, SOA, CAS and IAI routes to qualification.",
        "Shared how I prepared for my own exams."
      ]
    },
    {
      title: "Private mathematics tutor",
      place: "Kathmandu, 2018 to 2026",
      text: "Taught 10 school students, one to one and in small groups, adapting each explanation to the student."
    },
    {
      title: "Event host and organising committee member",
      place: "Tribhuvan University, 2019 to 2023",
      text: "Hosted 2 annual Welcome and Farewell programmes, helped secure sponsorship, and coordinated performers and volunteers."
    }
  ],

  education: [
    {
      title: "MSc Actuarial Management",
      place: "Heriot-Watt University, Edinburgh, 2026 to 2027",
      text: "Working towards 7 further IFoA exemptions, subject to results.",
      more: [
        "CS2: risk modelling and survival analysis",
        "CP1, CP2 and CP3: actuarial practice, modelling practice and communications practice",
        "SP2: life insurance",
        "SP5: investment and finance",
        "SP7: general insurance reserving and capital modelling"
      ]
    },
    {
      title: "Masters in Economics",
      place: "Tribhuvan University, Kathmandu, started 2023",
      text: "All exams passed, thesis remaining. I studied part time alongside full-time work.",
      more: [
        "Macroeconomics, microeconomics, econometrics and development economics.",
        "It helped me understand how inflation, interest rates and income shape the demand for insurance."
      ]
    },
    {
      title: "BSc Mathematical Sciences (Actuarial Science)",
      place: "Tribhuvan University, Kathmandu, 2019 to 2023",
      text: "Probability, statistics, financial mathematics and life contingencies.",
      more: [
        "Passed four IFoA exams through self-study during the degree: CB1, CB2, CS1 and CM1.",
        "Passed CM2 and CB3 later, while working full time."
      ]
    },
    {
      title: "Advanced Certificate in Python Programming for Actuarial Science",
      place: "London College of Foreign Trade, January 2026"
    },
    {
      title: "Inclusive Insurance Certification, Module 1",
      place: "Insurance Institute of Nepal and UNDP, December 2024"
    }
  ],

  skills: [
    ["Actuarial", "Statutory valuation, risk-based capital and solvency, product pricing and design, stress testing, reinsurance"],
    ["Programming", "Python, R, SQL, VBA, C, C++"],
    ["Reporting", "Excel, Power BI, Microsoft Access, PowerPoint"],
    ["Languages", "English (fluent), Nepali (native), Hindi (fluent)"],
    ["Interests", "Trekking (Annapurna Base Camp, October 2023), chess and table tennis"]
  ],

  /* News that is not a conference,
     for example a certificate, an award or a new course. */
  otherNews: [
    { date: "2026-09", title: "Elected Class Representative by my MSc cohort of 46 at Heriot-Watt", link: "#leadership" },
    { date: "2026-01", title: "Completed an Advanced Certificate in Python Programming for Actuarial Science", link: "#education" },
    { date: "2025-09", title: "Co-founded Sathmero, a digital donation platform", link: "https://sathmero.com" },
    { date: "2024-12", title: "Led a team of 5 in the Actuarial Society of Nepal case study competition", link: "#leadership" },
    { date: "2024-07", title: "Volunteered as a mentor with the Actuarial Society of Nepal", link: "#leadership" }
  ]
};
