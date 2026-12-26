/* ============================================================
   YOUR CONTENT. This is the only file you need to change.

   news:      one line for each thing that happened. Put a link
              inside the sentence like this: [words](address)
   Every other entry can have:
   text:      the short version, always visible
   more:      extra points, shown when someone clicks "See more"
   documents: { file: "documents/python.pdf", name: "Certificate (PDF)" }
   Leave out anything you do not need.

   photos:    shown only on the home page. Add a line to the photos
              list with file, date and caption.
   News, conferences and photos are put in date order on the page,
   latest first, so a new item can go anywhere in its list.
   ============================================================ */
const SITE = {
  name: "Prashiddha Dhungana",
  role: "Actuarial analyst in life insurance",
  photo: "",
  cv: "",
  degrees: [
    "MSc Actuarial Management, Heriot-Watt University, Edinburgh (2026 to 2027)",
    "BSc Mathematical Sciences (Actuarial Science), Tribhuvan University, Nepal (2019 to 2023)",
    "Student Member of the Institute and Faculty of Actuaries, six exams passed"
  ],
  intro: "I am an actuarial analyst with nearly three years in life insurance in Nepal. I led the annual valuation process, helped launch a product feature that was new to the Nepali market, and have passed six IFoA exams. I am now studying for an MSc in Actuarial Management at Heriot-Watt University in Edinburgh, and I would like to bring that experience to a UK life, reinsurance or capital team.",
  about: [
    "Behind every policy I worked on in Nepal was a family trusting that the money would be there when they needed it. That is why this work matters to me. I want to become an actuary who deserves that trust, and to help the people coming up behind me do the same.",
    "I started my career at a young, fast-growing life insurer. The actuarial team was small, so I worked across valuation, capital, pricing and reinsurance, areas that are often separate teams in the UK. External consulting actuaries owned the core valuation models, and I was the link between them and the company. I learned the technical side, and I learned that results only matter when people understand them and can act on them.",
    "Not everything came easily. I passed two IFoA exams and my Masters in Economics exams while working full time. The company's first valuation under the new risk-based capital rules meant learning a new framework while delivering it. Over two cycles, redesigning the steps and automating the repetitive ones cut the time to about half. After the second, we sat down to review what had worked and what had not, so the next cycle would start from a better place.",
    "Helping others learn has always been part of my life. I tutored maths for eight years, mentored students exploring actuarial careers, and worked on insurance for low-income families who had never been offered cover before. When the Gen Z Movement left many families in need in 2025, I co-founded Sathmero so that people could give with confidence and see exactly where their money went. At Heriot-Watt, my classmates elected me as their Class Representative.",
    "Leaving home to become a student again was a big step, but I wanted to understand the work more deeply. In Edinburgh I am learning how a mature insurance market works, and I am getting more comfortable saying \"I don't know yet\" and then finding out. I am grateful to my family, my colleagues in Nepal, my teachers at Tribhuvan University and the Actuarial Society of Nepal for getting me here."
  ],
  bring: [
    "Hands-on experience of valuation, capital, products and reinsurance, and how they connect.",
    "Work that is checked and explained before it reaches a manager.",
    "A habit of raising problems early, with a suggested solution."
  ],
  heading: [
    ["Now", "Complete the MSc and earn the IFoA exemptions."],
    ["Next", "Join a UK life, reinsurance or capital team from September 2027."],
    ["Later", "Qualify as an actuary, lead work and support newer analysts, as others supported me."]
  ],
  contactLine: "Hiring, or starting the actuarial exams and want to talk it through? I would be glad to hear from you.",
  email: "prashiddha.d26@gmail.com",
  linkedin: "https://www.linkedin.com/in/prashiddha-dhungana-496554232",
  github: "https://github.com/Prashiddha-Dhungana",
  photos: [
    { file: "photos/blockchain-tokens.jpg", date: "17 December 2026", caption: "The Fundamentals of Tokens at the Blockchain Scotland meetup." },
    { file: "photos/blockchain-proof.jpg", date: "17 December 2026", caption: "A talk on proof layers at the Blockchain Scotland meetup." },
    { file: "photos/giro-wall.jpg", date: "27 November 2026", caption: "At the registration desk of the IFoA GIRO Conference." },
    { file: "photos/ifoa-giro.jpg", date: "27 November 2026", caption: "In front of the IFoA wall at GIRO." },
    { file: "photos/giro-badge.jpg", date: "27 November 2026", caption: "My badge for the More than Just Maths careers showcase at GIRO." },
    { file: "photos/heriot-watt.jpg", date: "October 2026", caption: "At Heriot-Watt University after starting the MSc in Actuarial Management." },
    { file: "photos/ceo-mentor.jpg", date: "August 2026", caption: "With my CEO and mentor at PrabhuMahalaxmi's BMC 2026/27." },
    { file: "photos/bmc-team.jpg", date: "August 2026", caption: "A group session at PrabhuMahalaxmi's BMC 2026/27." },
    { file: "photos/ifrs17-bdo.jpg", date: "May 2026", caption: "With visiting consultants at our Kathmandu head office during IFRS 17 work." },
    { file: "photos/gi-seminar.jpg", date: "April 2026", caption: "Receiving my certificate at the Pricing and Reserving in General Insurance seminar." },
    { file: "photos/gi-certificate.jpg", date: "April 2026", caption: "My certificate of attendance from the same seminar." }
  ],

  news: [
    { date: "August 2025", text: "Attended a session on the [future of the actuarial profession in Nepal](conferences.html), hosted by Himalayan Reinsurance with the Actuarial Society of Nepal." },
    { date: "October 2024", text: "Attended the [International Conference on Inclusive Insurance](conferences.html) in Kathmandu, which included a UNDP and Milliman workshop on pricing health and life insurance products." },
    { date: "December 2026", text: "Went to a [Blockchain Scotland meetup](conferences.html), with talks on the basics of tokens and on proof layers." },
    { date: "November 2026", text: "Attended the [IFoA GIRO Conference](conferences.html) in Edinburgh through the IFoA's More than Just Maths careers showcase." },
    { date: "October 2026", text: "Attended the [IFoA Scottish Conference](conferences.html) at the Royal College of Physicians in Edinburgh, with sessions on bulk annuities, AI in actuarial work and retirement outcomes." },
    { date: "25 September 2026", text: "Elected [Class Representative](leadership.html) by my MSc Actuarial Management cohort of 46 students." },
    { date: "September 2026", text: "Started the [MSc in Actuarial Management](education.html) at Heriot-Watt University in Edinburgh." },
    { date: "July 2026", text: "Promoted to Officer at [PrabhuMahalaxmi Life Insurance](experience.html), my third promotion in two and a half years." },
    { date: "April 2026", text: "Attended a two-day seminar, [Pricing and Reserving in General Insurance](conferences.html), run by the Actuarial Society of Nepal and Actuaires du Monde." },
    { date: "February 2026", text: "Passed CB3 Business Management, my sixth [IFoA exam](education.html)." },
    { date: "January 2026", text: "Completed an [Advanced Certificate in Python Programming for Actuarial Science](education.html) with the London College of Foreign Trade." },
    { date: "December 2025", text: "Attended the [IFoA India Conference](conferences.html) in New Delhi, with workshops on IFRS 17, risk-based capital, pricing and parametric insurance." },
    { date: "November 2025", text: "Completed a two-day programme in Kathmandu, [Actuarial Excellence: Risk and Liability Valuation](conferences.html), run by BIMTECH and BFIN." },
    { date: "September 2025", text: "Co-founded [Sathmero](https://sathmero.com), a donation platform that went on to help raise about £75,000 for 157 people in six months." },
    { date: "July 2025", text: "Promoted to Deputy Officer at PrabhuMahalaxmi, leading the actuarial team." },
    { date: "January 2025", text: "Promoted to Supervisor at PrabhuMahalaxmi, working on the company's first valuation under risk-based capital rules." },
    { date: "December 2024", text: "Led a team of 5 in the [Actuarial Society of Nepal case study competition](leadership.html) and presented to a panel of IFoA Fellows." },
    { date: "December 2024", text: "Completed Module 1 of the [Inclusive Insurance Certification](education.html) with the Insurance Institute of Nepal and UNDP." },
    { date: "September 2024", text: "Passed CM2 Economic Modelling, while working full time." },
    { date: "July 2024", text: "Volunteered as a [mentor](leadership.html) with the Actuarial Society of Nepal." },
    { date: "February 2024", text: "Joined [PrabhuMahalaxmi Life Insurance](experience.html) as a Senior Actuarial Assistant." },
    { date: "November 2023", text: "Completed courses in [life insurance valuation in R and data science with Python](education.html)." },
    { date: "November 2023", text: "Started my first actuarial role, as a research intern at [Citizen Life Insurance](experience.html)." },
    { date: "April 2023", text: "Passed CM1 Actuarial Mathematics and CB2 Business Economics in the same sitting." },
    { date: "April 2022", text: "Passed CB1 Business Finance." },
    { date: "September 2021", text: "Passed my first IFoA exam, CS1 Actuarial Statistics, during my BSc." }
  ],

  examsPassed: ["CB1", "CB2", "CB3", "CM1", "CM2", "CS1"],
  examsNext: ["CS2", "CP1", "CP2", "CP3", "SP2", "SP5", "SP7"],

  work: [
    {
      place: "PrabhuMahalaxmi Life Insurance, Nepal",
      role: "Actuarial Analyst and Team Lead",
      when: "February 2024 to September 2026",
      about: "A young, fast-growing life insurer. The actuarial team was small, so I worked across valuation, capital, pricing and reinsurance, areas that are often separate teams in the UK, alongside external consulting actuaries. I was promoted three times in two and a half years: Senior Actuarial Assistant in February 2024, Supervisor in January 2025, Deputy Officer in July 2025 and Officer in July 2026.",
      pieces: [
        {
          title: "A faster annual valuation",
          text: "The annual valuation depended on six departments and a lot of repeated manual work. I led the process, redesigned the steps, automated the repetitive ones and agreed clear handovers, so everyone knew who was doing what. Over two cycles it came down to about half the time.",
          more: [
            "Led the process for two statutory valuations from the company side: the company's first under Nepal's new risk-based capital rules, and the one after it.",
            "External consulting actuaries owned the core valuation models. I was the link between them and the company, from the contract stage through to the regulator's questions.",
            "Explained how the company worked to the actuaries: product features, past valuation practice, what data existed and where it fell short.",
            "Cleaned and validated the policy data, calculated sums at risk, prepared the reinsurance data and checked that vested bonuses were consistent with previous years.",
            "Helped project expense cash flows over three years to support the expense assumptions, and worked on the lapse and surrender assumptions.",
            "Prepared and reviewed the regulatory risk reporting templates and the solvency balance sheet with the appointed actuary.",
            "Coordinated more than 20 colleagues across Sales, Finance, Internal Control, Underwriting, Policy Servicing and IT, and 12 external advisers, and met every regulatory deadline.",
            "Discussed the results with the CEO and CFO, then led a review of what had worked and what to improve, covering data readiness, efficiency and communication."
          ]
        },
        {
          title: "Valuing assets and testing solvency",
          text: "I owned the asset side of the solvency calculation, from valuing the investments to running the stress tests.",
          more: [
            "Valued bonds, fixed deposits and loans on a market-consistent basis, by projecting their cash flows and discounting them at the risk-free rates the regulator prescribes.",
            "Ran upward and downward stresses using spread rates over the risk-free rate, assessed concentration risk and calculated credit risk adjustments for reinsurance reserves.",
            "Combined the results with the liability valuation to reach the capital requirement, and explained year-on-year movements in the solvency position.",
            "Built 3 to 5 stress scenarios with adverse economic and policyholder assumptions, so management could see the effect on capital before deciding."
          ]
        },
        {
          title: "A group endowment product that can grow with the customer",
          text: "I worked on the design and launch of a group endowment product that lets customers increase their sum assured during the policy term, a feature that had not been offered in Nepal before.",
          more: [
            "Explained the pricing, the risks and the value to customers, which helped win support from senior management and approval from the regulator.",
            "Also worked on products for low-income and underserved customers, including a credit term product for people borrowing from cooperatives and microfinance institutions.",
            "Analysed policyholder behaviour, lapse rates and mortality to guide changes to products."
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
            "Prepared monthly and quarterly reports for the CEO, and summaries of what was driving changes in the solvency position.",
            "Prepared more than 10 board presentations on company performance, product approvals and valuation results.",
            "Supported more than 8 regulatory projects, preparing the actuarial documents and answering questions through to approval.",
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
          text: "After the Gen Z Movement in 2025, many families in Nepal needed help quickly, and people who wanted to give needed to know their money would reach the right hands. I co-founded Sathmero to connect donors with verified beneficiaries. We helped raise about £75,000 in 6 months, supporting 157 people.",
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
            "Studied industry data on policyholder behaviour and lapse rates.",
            "Researched 32 insurers with colleagues, 14 in Nepal, 10 in India and 8 global. The findings shaped a new product launch."
          ]
        }
      ]
    }
  ],

  projects: [
    {
      title: "Data quality audit of the policy portfolio",
      place: "PrabhuMahalaxmi Life Insurance, April to June 2026, built in Python and SQL",
      text: "A two-round audit of the policy and claims data that feeds the valuation. I wrote the checks in Python and SQL, sent the exceptions to the departments that own the data, re-ran everything two months later to measure progress, and wrote up the findings for the CEO and senior management as a handover before I left.",
      sections: [
        { title: "How it works", points: [
          "Ran twelve groups of checks in Python and SQL against the policy administration and valuation extract, covering identification data, dates, premiums, sums assured, lapse status and claims.",
          "Each check tests one business rule. For example: for child products the risk start date should fall within 90 days of commencement; recorded age should match date of birth; the maturity date should equal commencement plus term; total premium should equal basic plus rider premiums less any discount; entry and maturity ages should sit within the approved product limits; lapse dates should follow the 30-day grace period; and a rider should have both a sum assured and a premium, or neither.",
          "Added claims checks, and a comparison of field changes between the previous and current year's valuation data.",
          "Used the same cycle for every check: extract, validate, escalate to the owning department, then re-verify and classify each case as resolved, not resolved or newly found.",
          "Kept a structured error register with one sheet per check, so each department could see exactly which cases were theirs."
        ] },
        { title: "Challenges and how I handled them", points: [
          "Many flagged cases were not errors at all. They followed business rules that nobody had written down: the extract shows current age while the premium uses age at entry, ages are rounded up close to a birthday, and child products carry a built-in rider with no separate premium. I learned each rule from colleagues, separated genuine errors from false positives, and wrote the rule down.",
          "There was no data dictionary, so much of the work was finding out what each field meant before I could test it.",
          "Correcting records one at a time did not hold for the largest checks. By the second round some of them had grown, because the system kept creating new exceptions. That showed the cause was in how the system generates certain fields, not in data entry."
        ] },
        { title: "What worked and what did not", points: [
          "Worked: the smaller checks, such as maturity dates and product limits, were fully or largely fixed after one round of escalation.",
          "Did not work: case-by-case correction for the three largest checks, which kept growing.",
          "So I recommended that management build a data dictionary and written business rules, commission a system-level review of how those fields are generated, set up standing exception reports owned by each department, and re-run the checks before every valuation.",
          "I also explained why it matters: these fields feed the reserves, the risk-based capital position and the experience studies, so errors flow straight into the numbers reported to the regulator.",
          "I wrote it as a handover so the work could continue after I left for Edinburgh."
        ] }
      ]
    },
    {
      title: "Pricing model for a with-profits endowment",
      place: "PrabhuMahalaxmi Life Insurance, built in Excel",
      text: "A monthly profit-testing model to price a with-profits endowment with an annual bonus and a loyalty addition at maturity. I built it up over three versions.",
      sections: [
        { title: "How it works", points: [
          "Turned annual mortality, from the industry table with a rating factor, and annual lapse rates into monthly rates, then projected the chance of each policy staying in force, dying or lapsing in every month.",
          "Built the benefits month by month: bonus added and accrued, death benefit, surrender value with a floor and a cap, and the maturity benefit with its loyalty addition.",
          "Added premiums, commission from a commission table, expenses with inflation, service fee and tax, then discounted the profit at a risk discount rate.",
          "Ran six model points, set the premium to meet a target profit margin, and produced premium tables.",
          "Reported the NPV of profit, the profit margin, the breakeven month and the new business strain."
        ] },
        { title: "Challenges and how I handled them", points: [
          "A profit test without reserves shows profit too early and hides the money needed at the start. In the second version I projected reserves on a separate valuation basis, so the result showed the real new business strain and breakeven point.",
          "Small timing choices moved the answer, such as whether lapses happen at the start or the end of a month. In the third version I split the reserving and pricing projections and wrote each timing assumption down where it is used.",
          "Kept every assumption on one sheet, so a change flowed through the whole model and was easy to check."
        ] },
        { title: "What worked and what I would improve", points: [
          "Building in versions worked well: each one answered a question the last one could not.",
          "Next I would run the model points and sensitivities in Python or R, so many scenarios could be compared at once."
        ] }
      ]
    },
    {
      title: "Renewal premium projection for the coming year",
      place: "PrabhuMahalaxmi Life Insurance, FY 2083/84, built in Excel",
      text: "A policy-by-policy projection of next year's renewal premium income, month by month in the Nepali calendar, to support business planning.",
      sections: [
        { title: "How it works", points: [
          "Started from the in-force policy master and kept the regular-premium policies that were still paying.",
          "Turned each modal premium into an annual premium and placed the renewal in the Nepali month it actually falls, using each policy's transaction history.",
          "Grouped policies by duration band from their commencement date, and weighted each renewal by the persistency for its band.",
          "Added a revival layer for premium expected back from lapsed policies, calibrated to the previous year's actual revivals."
        ] },
        { title: "Challenges and how I handled them", points: [
          "Not every status code was documented. Rather than guess, I counted only in-force policies as paying and listed the other codes as an open question.",
          "The data cut-off left out the latest new business, so their first renewals were missing. I flagged that this understates the end of the year.",
          "Maturities and completed premium terms were still in the data. I built the exclusion ready to switch on once maturity dates arrived, and noted that the figure is too high until then.",
          "For first renewals I used the full first-year persistency rate, a deliberately cautious choice."
        ] },
        { title: "What worked and what I would improve", points: [
          "The starting data tied exactly to the company's own premium totals, so the projection began from agreed numbers.",
          "Writing the caveats inside the workbook meant users knew where the figure could be too high or too low.",
          "Next I would spread half-yearly, quarterly and monthly premiums across the months they are paid, instead of placing the whole year in one month."
        ] }
      ]
    },
    {
      title: "Surrender projection for the coming year",
      place: "PrabhuMahalaxmi Life Insurance, FY 2083/84, built in Excel",
      text: "A model that projects how many policies will surrender, and how much the company will pay, in each month of the coming year.",
      sections: [
        { title: "How it works", points: [
          "Set the rules for when a policy can surrender: minimum years since commencement, minimum premiums paid for each payment mode, eligible statuses and participating plans only.",
          "Built three years of surrender history by plan and turned it into an annual rate, surrenders divided by years times eligible policies, then into a monthly rate.",
          "Rolled the eligible pool forward month by month: newly eligible policies join and surrenders leave.",
          "Multiplied expected surrenders by the average surrender value for each plan, and summarised the count and amount by plan and month."
        ] },
        { title: "Challenges and how I handled them", points: [
          "The Nepali fiscal year does not line up with calendar months, so I mapped each Nepali month to its exact start and end dates.",
          "With formulas on every policy the workbook became too slow to use. I precomputed the eligibility columns with a script and kept the calculation sheets as plain formulas, so colleagues could still change a rate and see the effect."
        ] },
        { title: "What worked and what I would improve", points: [
          "Separating settings, data and calculations made the model easy to rerun with new data.",
          "Next I would split the rates by policy duration as well as by plan, since surrenders are not spread evenly over a policy's life."
        ] }
      ]
    },
    {
      title: "Maturity projection",
      place: "PrabhuMahalaxmi Life Insurance, built in Excel",
      text: "A projection of the maturity benefits falling due in each month of the fiscal year, so the company could see when large payouts were coming.",
      sections: [
        { title: "How it works", points: [
          "Pulled policy-level data with status, payment mode and maturity benefit.",
          "Summarised the benefits due by Nepali month with pivot tables."
        ] },
        { title: "Challenges and how I handled them", points: [
          "Some groups looked wrong, such as lapsed policies with only a few instalments paid. I drilled into them before finalising and updated the instalment data where needed, so only benefits actually due were counted."
        ] }
      ]
    },
    {
      title: "Persistency experience study",
      place: "PrabhuMahalaxmi Life Insurance, built in Excel",
      text: "A reusable workbook that measures how many policies stay in force at the 13th month and later checkpoints, following the IRDA Appendix B method used in India.",
      sections: [
        { title: "How it works", points: [
          "Colleagues paste six columns: policy ID, issue date, last paid date, status, payment frequency and product.",
          "The workbook works out instalments paid, duration band and issue quarter, then checks each policy against the instalments required to count as persisting at each checkpoint.",
          "It reports persistency by issue quarter and by product, with a product filter, and lapse experience by duration band against an indicative industry benchmark."
        ] },
        { title: "Challenges and how I handled them", points: [
          "The company used many status codes. I mapped each one: in-force and revived policies count as persisting; lapsed, surrendered, forfeited, expired and paid-up lapsed count as lapses; deaths, maturities and free-look cancellations are left out of both sides.",
          "A group of policies that has not yet had time to reach a checkpoint would drag the rate down, so each checkpoint counts only the groups old enough to reach it."
        ] },
        { title: "What worked and what I would improve", points: [
          "The step-by-step guide and clearly marked calculation columns meant colleagues could run the study without me. It took three versions to get there."
        ] }
      ]
    }
  ],

  conferences: [
    {
      date: "17 August 2025",
      title: "The future of the actuarial profession in Nepal",
      place: "Himalayan Reinsurance, with the Actuarial Society of Nepal, Kathmandu",
      text: "A session led by Preeti Chandrashekhar, President of the Institute of Actuaries of India, on how the actuary's role in Nepal's insurance and risk management sector is changing.",
      more: [
        "The roles of the appointed actuary, the mentor actuary and the actuarial analyst.",
        "Mentoring and developing the next generation of actuaries.",
        "How regulators, insurers and actuaries can work together as Nepal's insurance market grows."
      ]
    },
    {
      date: "21 to 25 October 2024",
      title: "International Conference on Inclusive Insurance 2024",
      place: "Munich Re Foundation, Microinsurance Network and Nepal's insurance associations and regulator, Kathmandu",
      text: "The 20th edition of the conference, held in Nepal, on making insurance work for low-income and vulnerable people. It included a UNDP and Milliman workshop on pricing health and life insurance products with the GAIN toolkit.",
      more: [
        "Climate risk insurance for low-income and vulnerable groups.",
        "Digital innovation in microinsurance, including mobile technology, data and AI.",
        "What stops inclusive insurance from scaling: regulation, distribution and low awareness."
      ]
    },
    {
      date: "17 December 2026",
      title: "Blockchain Scotland meetup",
      photos: [
        { file: "photos/blockchain-tokens.jpg", caption: "The Fundamentals of Tokens at the Blockchain Scotland meetup." },
        { file: "photos/blockchain-proof.jpg", caption: "A talk on proof layers at the same meetup." }
      ],
      text: "An evening meetup on blockchain, outside my usual field. One talk covered the basics of tokens and another asked what a proof layer is and why it is needed."
    },
    {
      date: "27 November 2026",
      title: "IFoA GIRO Conference",
      place: "Edinburgh",
      photos: [
        { file: "photos/giro-wall.jpg", caption: "At the registration desk of the IFoA GIRO Conference." },
        { file: "photos/ifoa-giro.jpg", caption: "In front of the IFoA wall at GIRO." },
        { file: "photos/giro-badge.jpg", caption: "My badge for the More than Just Maths careers showcase." }
      ],
      text: "I attended the IFoA's general insurance conference as part of its actuarial careers showcase for students."
    },
    {
      date: "6 October 2026",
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
      date: "24 to 25 April 2026",
      title: "Pricing and Reserving in General Insurance",
      place: "Actuarial Society of Nepal and Actuaires du Monde, Lalitpur",
      photos: [
        { file: "photos/gi-seminar.jpg", caption: "Receiving my certificate at the seminar." },
        { file: "photos/gi-certificate.jpg", caption: "My certificate of attendance." }
      ],
      text: "A two-day professional seminar on general insurance, a step beyond my life insurance work."
    },
    {
      date: "December 2025",
      title: "IFoA India Conference: Weaving the Actuarial Tapestry",
      place: "New Delhi",
      photos: [
        { file: "photos/ifoa-india-2025.webp", caption: "At the IFoA India Conference 2025 in New Delhi." }
      ],
      text: "Workshops on IFRS 17, risk-based capital, product pricing, valuation, parametric insurance and emerging risks.",
      more: [
        "It gave me a clearer view of how the actuary's role is growing beyond traditional modelling.",
        "I met other actuaries there and built new connections."
      ]
    },
    {
      date: "14 to 15 November 2025",
      title: "Actuarial Excellence: Risk and Liability Valuation",
      place: "BIMTECH and BFIN, Kathmandu",
      text: "A two-day programme on risk assessment, liability valuation and actuarial practice in insurance."
    },
    {
      date: "18 to 20 December 2024",
      title: "Inclusive Insurance and Customer-Centric Design",
      place: "Insurance Institute of Nepal and UNDP",
      photos: [
        { file: "photos/inclusive-insurance-certificate.webp", caption: "Receiving my certificate for Module 1 of the Inclusive Insurance Certification." },
        { file: "photos/inclusive-insurance-group.webp", caption: "With fellow participants on the course." },
        { file: "photos/inclusive-insurance-session.webp", caption: "During a session on the course." }
      ],
      text: "A three-day course on designing insurance around the people who use it, and Module 1 of the Inclusive Insurance Certification.",
      more: [
        "Designing products that more people can reach and afford.",
        "Product innovation, risk assessment and a better experience for customers.",
        "Learning from people in the industry about what works in inclusive insurance."
      ]
    }
  ],

  leadership: [
    {
      title: "Class Representative, MSc Actuarial Management",
      place: "Heriot-Watt University, 25 September 2026 to now",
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
      text: "Taught more than 10 school students over eight years, one to one and in small groups.",
      more: [
        "Learned to change the explanation, not blame the listener. I use the same approach when I explain results to colleagues who are not actuaries."
      ]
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
      category: "academic",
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
      title: "Institute and Faculty of Actuaries",
      category: "non-academic",
      place: "Student Member",
      text: "Six exams passed, and Stage 1 Professionalism completed.",
      more: [
        "Through self-study during my BSc: CS1 in September 2021, CB1 in April 2022, and CB2 and CM1 in April 2023.",
        "While working full time: CM2 in September 2024 and CB3 in February 2026."
      ]
    },
    {
      title: "Advanced Certificate in Python Programming for Actuarial Science",
      category: "non-academic",
      place: "London College of Foreign Trade, January 2026",
      text: "Python for actuarial modelling, machine learning, time series, and financial and risk analytics.",
      more: [
        "Python fundamentals, object-oriented programming and advanced techniques.",
        "Data analysis, statistical analysis, machine learning and time series analysis.",
        "Financial modelling, actuarial applications and risk management.",
        "Databases, web scraping and text mining."
      ]
    },
    {
      title: "Inclusive Insurance Certification, Module 1",
      category: "non-academic",
      place: "Insurance Institute of Nepal and UNDP, December 2024"
    },
    {
      title: "Masters in Economics",
      category: "academic",
      place: "Tribhuvan University, Kathmandu, started 2023",
      text: "All exams passed, thesis remaining. I studied part time alongside full-time work.",
      more: [
        "Macroeconomics, microeconomics, econometrics and development economics.",
        "It helped me understand how inflation, interest rates and income shape the demand for insurance."
      ]
    },
    {
      title: "Online courses in R, Python and data",
      category: "non-academic",
      place: "DataCamp and Simplilearn, 2023",
      text: "Short courses I took to build my programming and data skills.",
      more: [
        "Life Insurance Products Valuation in R, DataCamp, November 2023",
        "Data Science with Python, Simplilearn, November 2023",
        "Data Manipulation with dplyr, DataCamp, November 2023",
        "Introduction to R, DataCamp, November 2023",
        "AI Ethics, DataCamp, October 2023",
        "Introduction to ChatGPT, DataCamp, July 2023",
        "Introduction to the Tidyverse, DataCamp, June 2023"
      ]
    },
    {
      title: "BSc Mathematical Sciences (Actuarial Science)",
      category: "academic",
      place: "Tribhuvan University, Kathmandu, 2019 to 2023",
      text: "Probability, statistics, financial mathematics and life contingencies."
    },
    {
      title: "Research project: what keeps insurance agents satisfied",
      category: "academic",
      place: "Tribhuvan University, part of my BSc",
      text: "Surveyed more than 300 insurance agents across Nepal and used statistical analysis to find what drives their satisfaction."
    }
  ],

  skills: [
    ["Actuarial", "Statutory valuation, risk-based capital and solvency, product pricing and design, stress testing, reinsurance"],
    ["Programming", "Python, R, SQL, VBA, C, C++, MATLAB"],
    ["Data and reporting", "Excel, Power BI, PowerPoint, Canva, SPSS, SmartPLS, Microsoft Access, Microsoft Azure"],
    ["Languages", "English (fluent), Nepali (native), Hindi (fluent)"],
    ["Interests", "Trekking (Annapurna Base Camp, October 2023), chess, table tennis and reading"]
  ]
};
