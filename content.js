/*
 * FM231 Selling Lab — course content (single source for Learn + Flashcards).
 * Everything here comes from the course content for Weeks 8–12.
 *
 * Text supports two inline marks: **bold** and *italic*.
 *
 * Block types used in topic.blocks:
 *   { type: "p", text }
 *   { type: "list", title?, ordered?, items: [string] }
 *   { type: "table", caption, headers: [..], rows: [[..]], rowHeaders?: bool }
 *   { type: "example", title?, text }
 *   { type: "note", text }
 */
window.FM231 = window.FM231 || {};

window.FM231.content = {
  course: {
    code: "FM231",
    name: "Strategies of Selling",
    professor: "Prof. Aram Sim",
    term: "Fall 2026",
    range: "Weeks 8–12"
  },

  credits:
    "Built by Juha Kim as a personal study project for FM231 Strategies of Selling, taught by Prof. Aram Sim. Content based on course lectures and Futrell, *ABC's of Relationship Selling through Service* (13th ed.).",

  // Big picture — the 10-step selling process. `weeks` = where it is covered in Weeks 8–12.
  sellingProcess: [
    { n: 1, label: "Prospect / Customer", weeks: [] },
    { n: 2, label: "Pre-approach (Planning)", weeks: [8], focus: true },
    { n: 3, label: "Approach", weeks: [10], focus: true },
    { n: 4, label: "Presentation", weeks: [9, 11], focus: true },
    { n: 5, label: "Trial close", weeks: [], focus: true },
    { n: 6, label: "Determine objections", weeks: [12], focus: true },
    { n: 7, label: "Meet objections", weeks: [12], focus: true },
    { n: 8, label: "Trial close", weeks: [] },
    { n: 9, label: "Close", weeks: [] },
    { n: 10, label: "Follow-up and service", weeks: [] }
  ],
  sellingProcessNote: "Steps 3–9 are the presentation itself.",

  weeks: [
    { n: 8, title: "Planning a Sales Call Is a Must", chapter: "Ch. 7", step: "Step 2 · Pre-approach" },
    { n: 9, title: "Carefully Select Which Sales Presentation Method to Use", chapter: "Ch. 8", step: "Step 4 · Presentation" },
    { n: 10, title: "Begin Your Presentation Strategically", chapter: "Ch. 9", step: "Step 3 · Approach" },
    { n: 11, title: "Elements of a Great Sales Presentation", chapter: "Ch. 10", step: "Step 4 · Presentation" },
    { n: 12, title: "Welcome Your Prospect's Objection", chapter: "Ch. 11", step: "Steps 6–7 · Objections" }
  ],

  // Shared reference lists used by practice modes.
  methods: ["Memorized", "Formula", "Need-Satisfaction", "Problem-Solution"],

  approachCategories: [
    { name: "Statement", techniques: ["Introductory", "Complimentary", "Referral", "Premium"] },
    { name: "Question", techniques: ["Customer Benefit", "Curiosity", "Shock"] },
    { name: "Demonstration", techniques: ["Product", "Showmanship"] }
  ],

  techniques: ["Third-Party", "Compensating", "Boomerang", "Pass Up", "Indirect Denial", "Direct Denial"],

  objectionSteps: ["Acknowledge", "Empathize", "Listen", "Ask questions", "Answer the concern", "Trial close"],

  smartLetters: [
    { key: "S", word: "Specific" },
    { key: "M", word: "Measurable" },
    { key: "A", word: "Achievable" },
    { key: "R", word: "Realistic" },
    { key: "T", word: "Timed" }
  ],

  topics: [
    /* ───────────────────────── WEEK 8 ───────────────────────── */
    {
      id: "1",
      slug: "t1",
      week: 8,
      title: "Sales Call Purpose / Plan",
      takeaway: "Purpose is the *why*; the plan is *how* you achieve it — and both center on helping the customer.",
      blocks: [
        {
          type: "table",
          caption: "Purpose vs. plan",
          headers: ["", "Purpose", "Plan"],
          rowHeaders: true,
          rows: [
            ["What it is", "The “why” behind what you do", "The method of achieving your purpose"],
            ["Scope", "Broad; produces passion", "What you want to accomplish + how you’ll do it"],
            ["Example", "Helping someone else", "Plan each day, carry it out, adjust, evaluate"]
          ]
        },
        { type: "p", text: "Planning is part of **ethical service** and builds the relationship." },
        {
          type: "list",
          title: "When to plan — concentrate on today",
          ordered: true,
          items: ["Plan each day", "Carry out the plan", "Adjust as you go", "Evaluate at the end of the day"]
        },
        { type: "p", text: "Effective salespeople **plan, implement, and evaluate** results. Less effective ones think about planning but seldom execute." },
        { type: "p", text: "With purpose comes a plan; with a plan comes success. Success is subjective — purpose, plan and goal all center on **helping the customer**." },
        { type: "p", text: "A call can be successful **without a sale** (no need, timing, the customer’s company situation) — but there’s never a reason not to meet the purpose of the meeting." },
        { type: "note", text: "**Misperception:** many people see salespeople as self-centered, selling only for their own benefit. Overcome it with honesty and trust-building actions." }
      ],
      confuse: [
        "**Purpose ≠ plan.** Purpose is the broad *why* (e.g., to help someone). The plan is the concrete method: what you want to accomplish and how.",
        "**Success ≠ sale.** A call with no sale can still succeed if it met the purpose of the meeting."
      ],
      practice: "#/practice/flashcards?topic=t1",
      cards: [
        { front: "Purpose (of a sales call)", back: "The “why” behind what you do. Broad in scope; produces passion. Example: to help someone else." },
        { front: "Plan (of a sales call)", back: "The method of achieving your purpose: what you want to accomplish + how you’ll do it." },
        { front: "When to plan", back: "Concentrate on today: plan each day → carry out the plan → adjust as you go → evaluate at the end of the day." },
        { front: "Can a call succeed without a sale?", back: "Yes (no need, timing, the customer’s company situation) — but there’s never a reason not to meet the purpose of the meeting." },
        { front: "The salesperson misperception", back: "People see salespeople as self-centered. Overcome it with honesty and trust-building actions." }
      ]
    },
    {
      id: "2",
      slug: "t2",
      week: 8,
      title: "Creating Trust",
      takeaway: "Trust based on truth is the “glue” of long-term relationships — it lets buyer and seller share key information.",
      blocks: [
        { type: "p", text: "Long-term relationships are founded on **trust based on truth**. Trust is the glue: it allows communication and the sharing of key information." },
        {
          type: "list",
          title: "Six trust-building elements",
          items: [
            "**Communication**",
            "**Similarity and compatibility**",
            "**Expertise**",
            "**Investing resources** — time, effort",
            "**Providing benefits** — e.g., saving time, helping the buyer decide",
            "**Reducing conflict**"
          ]
        }
      ],
      practice: "#/practice/flashcards?topic=t2",
      cards: [
        { front: "Six trust-building elements", back: "Communication · Similarity and compatibility · Expertise · Investing resources (time, effort) · Providing benefits (saving time, helping decide) · Reducing conflict" },
        { front: "Why trust matters", back: "Long-term relationships are founded on trust based on truth. Trust is the “glue”: it allows communication and sharing of key information." }
      ]
    },
    {
      id: "3",
      slug: "t3",
      week: 8,
      title: "The Pre-Approach",
      takeaway: "The pre-approach is planning the sales call once you know which customer to call — the key to success.",
      blocks: [
        { type: "p", text: "Pre-approach = **planning the sales call** (planning the sales presentation) once you know which customer to call. It is step 2 of the selling process and the key to success." },
        {
          type: "list",
          title: "Four reasons to plan",
          items: ["Builds confidence", "Develops goodwill", "Reflects professionalism", "Generally increases sales"]
        }
      ],
      confuse: [
        "**Pre-approach (step 2) vs. approach (step 3).** The pre-approach is the planning you do *before* the call; the approach is what happens when you first meet the buyer."
      ],
      practice: "#/practice/flashcards?topic=t3",
      cards: [
        { front: "Pre-approach", back: "Planning the sales call (planning the sales presentation) once you know which customer to call. Step 2; the key to success." },
        { front: "Four reasons to plan", back: "Builds confidence · Develops goodwill · Reflects professionalism · Generally increases sales" }
      ]
    },
    {
      id: "4",
      slug: "t4",
      week: 8,
      title: "Consultative Selling",
      takeaway: "Uncover needs → create a solution → agree win-win → create value the buyer can feel.",
      blocks: [
        {
          type: "list",
          title: "Four elements, in order",
          ordered: true,
          items: [
            "**Uncovering strategic needs** — buyers may not fully know their needs.",
            "**Developing creative solutions** — a custom solution built through creative problem solving. Forms: a customized product/service, or a mix of goods and services (even competitors’ products if appropriate).",
            "**Mutually beneficial agreement** — win-win; work together to understand issues; may include confidential information.",
            "**Create value** — value is perceptual and defined by the buyer: what they receive is greater than what they invested (time, effort, money)."
          ]
        },
        {
          type: "list",
          title: "Three-stage creative problem-solving process",
          ordered: true,
          items: ["Finding the problem", "Solving the problem", "Implementing the solution"]
        },
        { type: "p", text: "The salesperson acts as a **“creative problem solver.”** A meaningful solution creates value." }
      ],
      confuse: [
        "**Who defines value?** The buyer — not the seller. Value is perceptual: what the buyer receives must outweigh what they invested (time, effort, money)."
      ],
      practice: "#/practice/order-it?list=consultative",
      cards: [
        { front: "Consultative selling — 4 elements (in order)", back: "1 Uncovering strategic needs → 2 Developing creative solutions → 3 Mutually beneficial agreement → 4 Create value" },
        { front: "Creative problem-solving process (3 stages)", back: "Finding the problem → Solving the problem → Implementing the solution" },
        { front: "Value (in consultative selling)", back: "Perceptual and defined by the buyer: what they receive is greater than what they invested (time, effort, money)." },
        { front: "Forms of a creative solution", back: "A customized product/service, or a mix of goods and services — even competitors’ products if appropriate." }
      ]
    },
    {
      id: "5",
      slug: "t5",
      week: 8,
      title: "Types of Needs",
      takeaway: "Know three layers of needs: the company’s (B2B), the B2B buyer’s own human needs, and the consumer’s (B2C).",
      blocks: [
        {
          type: "list",
          title: "B2B needs (the company)",
          items: [
            "Increase revenue / net profit",
            "Increase gross margin",
            "Increase speed of selling (inventory turnover)",
            "Increase customer satisfaction",
            "Reduce expenses",
            "Adapt to competition"
          ]
        },
        {
          type: "list",
          title: "Human (personal) needs of the B2B buyer",
          items: [
            "Reach my business objectives",
            "Feel competent with my team, colleagues and supervisors",
            "Reduce my concerns about change",
            "Become more insightful about my industry / competition",
            "Advance professionally",
            "Generate influence in my organization"
          ]
        },
        {
          type: "list",
          title: "B2C needs",
          items: [
            "Reach personal / professional goals",
            "Feel secure (financially, emotionally, relationally)",
            "Save time",
            "Feel better about myself",
            "Enjoy important aspects of life"
          ]
        }
      ],
      confuse: [
        "**Company need vs. the buyer’s human need.** “Increase gross margin” is what the *company* needs. “Feel competent with my supervisors” is what the *person* buying needs. A B2B buyer has both."
      ],
      practice: "#/practice/flashcards?topic=t5",
      cards: [
        { front: "B2B needs (the company)", back: "Increase revenue/net profit · Increase gross margin · Increase speed of selling (inventory turnover) · Increase customer satisfaction · Reduce expenses · Adapt to competition" },
        { front: "Human (personal) needs of the B2B buyer", back: "Reach my business objectives · Feel competent with my team, colleagues and supervisors · Reduce my concerns about change · Become more insightful about my industry/competition · Advance professionally · Generate influence in my organization" },
        { front: "B2C needs", back: "Reach personal/professional goals · Feel secure (financially, emotionally, relationally) · Save time · Feel better about myself · Enjoy important aspects of life" }
      ]
    },
    {
      id: "6",
      slug: "t6",
      week: 8,
      title: "SMART Call Objectives",
      takeaway: "Set a SMART objective before every call so each call moves toward a sale or the next step.",
      blocks: [
        { type: "p", text: "A **sales call objective** is the main goal of contact with a prospect. Set it **before the call** (pre-call objective). Every call should move systematically toward a sale or the next step." },
        {
          type: "list",
          title: "Ask before every call",
          items: ["What am I going in for?", "What result am I trying to make happen?", "If given the chance, what will I recommend?"]
        },
        { type: "p", text: "Writing objectives down increases **focus and flexibility** — be ready to switch objectives." },
        {
          type: "table",
          caption: "SMART",
          headers: ["Letter", "Meaning"],
          rowHeaders: true,
          rows: [
            ["S", "Specific — “to get an order” is not specific"],
            ["M", "Measurable — quantifiable"],
            ["A", "Achievable"],
            ["R", "Realistic"],
            ["T", "Timed"]
          ]
        },
        { type: "example", title: "Effective", text: "“Meet the Joe’s Retail Grocery cleaning-category buyer on March 15 and sign an agreement to buy 55 cases of the new Kragni product, distributed in 50 of their 100 stores by June 1.”" },
        { type: "example", title: "Ineffective", text: "“Set a meeting sometime in the next few months, talk about some of our products, and hope they buy many in the next year or so.”" }
      ],
      confuse: ["**“To get an order” is not specific.** A SMART objective names what, how much, and by when."],
      practice: "#/practice/smart-fab?tab=smart",
      cards: [
        { front: "Sales call objective", back: "The main goal of contact with a prospect; set before the call (pre-call objective). Every call should move systematically toward a sale or the next step." },
        { front: "SMART", back: "Specific · Measurable · Achievable · Realistic · Timed" },
        { front: "Three questions to ask before every call", back: "What am I going in for? What result am I trying to make happen? If given the chance, what will I recommend?" },
        { front: "Why write objectives down?", back: "It increases focus and flexibility (be ready to switch objectives)." }
      ]
    },
    {
      id: "7",
      slug: "t7",
      week: 8,
      title: "Customer Benefit Plan",
      takeaway: "The nucleus of the presentation: FABs → marketing plan → business proposition → suggested purchase order.",
      blocks: [
        {
          type: "list",
          title: "Four steps",
          ordered: true,
          items: [
            "**Select FABs** to present — why the buyer should buy.",
            "**Develop the marketing plan discussion.**",
            "**Develop the business proposition discussion** — financial metrics.",
            "**Develop a suggested purchase order** — what, how much, what assortment, when to ship; supported by visual aids."
          ]
        },
        {
          type: "table",
          caption: "Steps 2 and 3 by type of buyer",
          headers: ["", "Resellers", "End users"],
          rowHeaders: true,
          rows: [
            [
              "Marketing plan",
              "How they’ll resell it: advertising and its geographic reach; sales promotion such as samples, POP displays, in-store signage; salesforce training; trade shows; trade promotion",
              "Availability, delivery, installation, training, integration, ongoing service, guarantees, warranty, maintenance agreements"
            ],
            [
              "Business proposition",
              "Projected sales and profits, list price, margins (gross margin, markup on cost/price), discounts, financing, incremental category growth, inventory turnover, market share, slotting allowances",
              "List price, ROI, payback period, discounts, shipping, financing, value analysis, cost of ownership, carrying cost, expense reduction, productivity, quality impact"
            ]
          ]
        }
      ],
      confuse: [
        "**Marketing plan vs. business proposition.** The marketing plan is *how* the buyer will resell or use it. The business proposition is the *money*: financial metrics like margins, ROI, turnover."
      ],
      practice: "#/practice/order-it?list=cbp",
      cards: [
        { front: "Customer benefit plan — 4 steps", back: "1 Select FABs → 2 Marketing plan discussion → 3 Business proposition discussion → 4 Suggested purchase order" },
        { front: "Marketing plan — resellers", back: "How they’ll resell it: advertising & geographic reach, sales promotion (samples, POP displays, in-store signage), salesforce training, trade shows, trade promotion" },
        { front: "Marketing plan — end users", back: "Availability, delivery, installation, training, integration, ongoing service, guarantees, warranty, maintenance agreements" },
        { front: "Business proposition — resellers", back: "Projected sales & profits, list price, margins (gross margin, markup on cost/price), discounts, financing, incremental category growth, inventory turnover, market share, slotting allowances" },
        { front: "Business proposition — end users", back: "List price, ROI, payback period, discounts, shipping, financing, value analysis, cost of ownership, carrying cost, expense reduction, productivity, quality impact" },
        { front: "Suggested purchase order", back: "What, how much, what assortment, when to ship — supported by visual aids." }
      ]
    },

    /* ───────────────────────── WEEK 9 ───────────────────────── */
    {
      id: "8",
      slug: "t8",
      week: 9,
      title: "Prospect’s Mental Steps",
      takeaway: "Lead the prospect through A-I-D-C-P: Attention → Interest → Desire → Conviction → Purchase.",
      blocks: [
        {
          type: "list",
          title: "The five mental steps",
          ordered: true,
          items: [
            "**Attention** — capture it from the start despite distractions, time limits, low interest. Plan what and how you say it; move quickly to interest.",
            "**Interest** — identify buying motives in advance or by asking early; connect benefits to needs.",
            "**Desire** — use FAB to turn interest into strong desire; handle questions and objections; keep giving useful information.",
            "**Conviction** — they must be sure it’s the best choice and that you’re the right supplier; all doubts gone.",
            "**Purchase** — plan how to ask for the purchase. If earlier steps went well, closing is the easiest part."
          ]
        }
      ],
      confuse: [
        "**Desire vs. conviction.** Desire = they *want* it (built with FAB). Conviction = they’re *sure* it’s the best choice and you’re the right supplier."
      ],
      practice: "#/practice/order-it?list=mental-steps",
      cards: [
        { front: "Prospect’s mental steps (A-I-D-C-P)", back: "Attention → Interest → Desire → Conviction → Purchase" },
        { front: "Mental step: Desire", back: "Use FAB to turn interest into strong desire; handle questions and objections; keep giving useful information." },
        { front: "Mental step: Conviction", back: "The prospect is sure it’s the best choice and that you’re the right supplier; all doubts gone." }
      ]
    },
    {
      id: "9",
      slug: "t9",
      week: 9,
      title: "Sales Presentation Methods",
      takeaway: "Each method is best when matched to the situation — the key difference is how much of the talking the salesperson controls.",
      blocks: [
        { type: "p", text: "The presentation fully and clearly explains the proposition as it relates to the buyer’s needs. The chosen method determines **how you open**." },
        {
          type: "list",
          title: "Forms of presentation",
          items: [
            "Salesperson to buyer",
            "Salesperson to a buyer group",
            "Sales team to buyer group",
            "**Conference selling** — bring company resource people for a major problem",
            "**Seminar selling** — an educational seminar on state-of-the-art developments"
          ]
        },
        { type: "p", text: "Choose a method based on: **prior knowledge about the customer · sales call objective · customer benefit plan**. Order: choose the method → plan the presentation → choose the approach." },
        { type: "p", text: "**Main distinction:** the percentage of conversation controlled by the salesperson. In a consultative role, the salesperson talks less and asks critical questions." },
        {
          type: "table",
          caption: "Comparing the four presentation methods",
          headers: ["", "Memorized (canned)", "Formula (persuasive)", "Need-Satisfaction", "Problem-Solution"],
          rowHeaders: true,
          rows: [
            ["Who talks", "Salesperson 80–90%", "Salesperson mostly controls", "Shared; buyer talks a lot", "Shared"],
            ["Core idea", "Same pitch for everyone; little effort to understand the customer", "Opener → FAB → trial closes → handle questions/objections → close", "Questions uncover needs; flexible and interactive; most challenging and creative", "Several calls, in-depth analysis, proposal"],
            ["Use when", "Time is short and the product is simple (door-to-door, telephone)", "Similar prospects in similar situations; you know something about or have called on the prospect; repeat purchase / straight rebuy", "First call on a prospect; you need to gather information", "Highly complex or technical, high-cost products; system selling with multiple calls and a proposal"],
            ["Examples", "Simple products", "Consumer goods (Quaker Oats, Revlon, P&G), pharmaceuticals", "Systems, high-priced goods (computer systems, industrial equipment), financial services", "Complex technical products"],
            ["Pros", "Well-planned; consistent information; builds new salespeople’s confidence", "Logical; smooth handling of anticipated objections; reasonable interaction", "Flexible, interactive", "Customized, thorough"],
            ["Cons / avoid when", "May present unimportant FABs; little participation, impersonal; poor for technical products; rushes to close; multiple closes feel high-pressure", "You don’t know the needs; prospect needs to talk more; complex selling (technical product, group)", "You need more control; shouldn’t ask many questions; you’re new to sales", "—"]
          ]
        },
        { type: "p", text: "**Memorized** assumes needs can be stimulated by exposure to the product, or the prospect is already interested." },
        {
          type: "list",
          title: "Formula — five steps",
          ordered: true,
          items: [
            "Summarize the situation (attention / interest)",
            "State the marketing plan (interest)",
            "Explain the marketing plan (interest / desire)",
            "Buyer reaches conviction",
            "Suggest an easy next step (close)"
          ]
        },
        { type: "p", text: "Need-satisfaction / problem-solution phases: **need development → need awareness → need fulfillment**. Use need-satisfaction on the first call; on a second call, use formula." },
        {
          type: "list",
          title: "Problem-solution — six steps",
          ordered: true,
          items: [
            "Convince the prospect to allow an analysis",
            "Make the analysis",
            "Agree on the problems and that the buyer wants to solve them",
            "Prepare the proposal",
            "Prepare the presentation from the analysis and proposal",
            "Make the presentation"
          ]
        },
        { type: "p", text: "**Best method?** Each is best when matched to the situation." },
        {
          type: "list",
          title: "Critical elements in any presentation",
          items: [
            "Questioning",
            "Listening — notes, nonverbal cues, feelings, restating, interpreting",
            "Combining both — the **20:80 rule**: let the buyer talk most",
            "Storytelling"
          ]
        }
      ],
      confuse: [
        "**First call vs. second call.** Use need-satisfaction on the first call (you need information). On a second call, use formula.",
        "**Need-satisfaction vs. problem-solution.** Both share the talking. Problem-solution adds several calls, an in-depth analysis and a written proposal for complex, high-cost products."
      ],
      practice: "#/practice/method-matcher",
      cards: [
        { front: "Main distinction among presentation methods", back: "The percentage of conversation controlled by the salesperson." },
        { front: "Memorized (canned) method", back: "Salesperson talks 80–90%; same pitch for everyone. Use when time is short and the product is simple (door-to-door, telephone)." },
        { front: "Formula (persuasive) method", back: "Opener → FAB → trial closes → handle questions/objections → close. Use for similar prospects in similar situations, repeat purchase / straight rebuy." },
        { front: "Need-satisfaction method", back: "Questions uncover needs; flexible, interactive, most challenging and creative. Use on a first call when you need to gather information." },
        { front: "Problem-solution method", back: "Several calls, in-depth analysis, proposal. Use for highly complex or technical, high-cost products; system selling." },
        { front: "Formula — five steps", back: "Summarize the situation → State the marketing plan → Explain the marketing plan → Buyer reaches conviction → Suggest an easy next step" },
        { front: "Problem-solution — six steps", back: "Convince the prospect to allow an analysis → Make the analysis → Agree on the problems → Prepare the proposal → Prepare the presentation → Make the presentation" },
        { front: "Conference selling vs. seminar selling", back: "Conference: bring company resource people for a major problem. Seminar: an educational seminar on state-of-the-art developments." },
        { front: "20:80 rule", back: "Combine questioning and listening — let the buyer do most of the talking." },
        { front: "Choosing a presentation method is based on…", back: "Prior knowledge about the customer · Sales call objective · Customer benefit plan" }
      ]
    },

    /* ───────────────────────── WEEK 10 ───────────────────────── */
    {
      id: "10",
      slug: "t10",
      week: 10,
      title: "The Approach",
      takeaway: "The approach runs from first sight of the buyer until product discussion begins — fail here and you may never get to present.",
      blocks: [
        { type: "p", text: "The approach is the time from when the salesperson **first sees the buyer until the discussion of the product begins**. It is step 3 of the selling process and the first step of the presentation." },
        { type: "p", text: "It lasts seconds or minutes: meeting, greeting, rapport building. **It ends when you start discussing the product.**" },
        { type: "p", text: "Many consider it the **most important step**: if it fails, you may not get to present. Keep several proven approaches ready." },
        {
          type: "list",
          title: "Two parts",
          ordered: true,
          items: ["Small talk / rapport-building phase", "A planned, formal selling technique as a lead-in to the product discussion"]
        },
        { type: "p", text: "**Summary flow:** meets → greets → builds rapport → approach → discusses the product → marketing plan → business proposition → closes (asks for the order)." },
        {
          type: "list",
          title: "Core principles",
          items: [
            "Begin with the end in mind",
            "Seek first to understand, then to be understood",
            "Don’t exaggerate",
            "Trust, integrity and character win in the long run"
          ]
        }
      ],
      practice: "#/practice/flashcards?topic=t10",
      cards: [
        { front: "The approach", back: "From when the salesperson first sees the buyer until the discussion of the product begins. Step 3; the first step of the presentation." },
        { front: "Two parts of the approach", back: "1 Small talk / rapport-building phase · 2 A planned, formal selling technique as a lead-in to the product discussion" },
        { front: "Core principles of the approach", back: "Begin with the end in mind · Seek first to understand, then to be understood · Don’t exaggerate · Trust, integrity and character win in the long run" }
      ]
    },
    {
      id: "11",
      slug: "t11",
      week: 10,
      title: "The First Impression",
      takeaway: "You get one chance — and preparation is the key to the confidence a good first impression needs.",
      blocks: [
        { type: "p", text: "One chance. **Thin-slice judgments** happen automatically; 90% of decisions are not conscious." },
        { type: "p", text: "In the first seconds and minutes, the customer judges whether you **can be trusted, can provide needed help, and have expertise**." },
        {
          type: "list",
          title: "Preparation",
          items: ["Arrive 5–15 minutes early", "Learn to pronounce the prospect’s name", "Confirm you have all materials"]
        },
        {
          type: "list",
          title: "Nonverbal",
          items: ["Positive and enthusiastic", "Eye contact", "Smile", "Positive posture"]
        },
        { type: "p", text: "**Dress +1:** one step above the corporate culture; neat grooming." },
        { type: "example", title: "Example of failure", text: "A self-described “perfectionist” arrives 10 minutes late for an interview." },
        { type: "p", text: "Stay positive and confident whatever the prospect’s mood — **preparation is the key to confidence**." }
      ],
      practice: "#/practice/flashcards?topic=t11",
      cards: [
        { front: "What the customer judges in the first seconds", back: "Whether you can be trusted, can provide needed help, and have expertise." },
        { front: "First-impression preparation", back: "Arrive 5–15 minutes early · Learn to pronounce the prospect’s name · Confirm you have all materials" },
        { front: "Dress +1", back: "Dress one step above the corporate culture; neat grooming." }
      ]
    },
    {
      id: "12",
      slug: "t12",
      week: 10,
      title: "Topics for Building Rapport",
      takeaway: "Show similarity, not differences — and use transitions to move from rapport to agenda to needs.",
      blocks: [
        { type: "p", text: "Show **similarity, not differences**. Find shared elements you can align with a product benefit, and adapt to the customer’s style." },
        {
          type: "table",
          caption: "Rapport topics",
          headers: ["First meetings", "Ongoing meetings"],
          rows: [
            ["Their interests (hobbies, sports, activities)", "Progress on a project they shared before"],
            ["Their work history", "Progress on their objectives or responsibilities"],
            ["Their view of a business topic or trend", "An interest they shared with you before"],
            ["Recent activities (vacation, last weekend)", "A vacation, trip or activity they shared before"]
          ]
        },
        { type: "example", title: "Example", text: "Golf small talk → transition (“…which brings me to why we’re meeting today”) → agenda (“Are there other areas we should add?”)." },
        { type: "p", text: "**Transitions** keep the conversation flowing: they link rapport → agenda, and agenda → needs discovery." }
      ],
      confuse: [
        "**First vs. ongoing meetings.** First meetings explore *new* ground (interests, work history). Ongoing meetings follow up on something they *shared before*."
      ],
      practice: "#/practice/flashcards?topic=t12",
      cards: [
        { front: "Rapport topics — first meetings", back: "Their interests · Their work history · Their view of a business topic or trend · Recent activities" },
        { front: "Rapport topics — ongoing meetings", back: "Progress on a project they shared before · Progress on their objectives or responsibilities · An interest they shared before · A vacation, trip or activity they shared before" },
        { front: "Role of transitions", back: "Keep the conversation flowing: link rapport → agenda, and agenda → needs discovery." }
      ]
    },
    {
      id: "13",
      slug: "t13",
      week: 10,
      title: "Approach Techniques and Categories",
      takeaway: "After small talk, open with a statement, a question, or a demonstration — and be ready to switch.",
      blocks: [
        { type: "p", text: "Three categories after small talk: **statement · demonstration · question(s)**." },
        { type: "p", text: "By presentation method: **Memorized and Formula** can use all three; **Need-satisfaction and Problem-solving** open with questions. Be flexible — be ready to change your planned approach." },
        {
          type: "table",
          caption: "Nine approach techniques",
          headers: ["Category", "Technique", "What it is"],
          rows: [
            ["Statement", "Introductory", "Most common, least powerful; your name and business; needed on a first meeting; usually combined with another approach"],
            ["Statement", "Complimentary", "A sincere positive point about the buyer’s expertise, results, or business"],
            ["Statement", "Referral", "Uses another person’s name the prospect respects"],
            ["Statement", "Premium", "Something free (samples, novelty items); positive environment; reciprocity"],
            ["Question", "Customer benefit", "A question implying the product will benefit the prospect; useful by telephone; can also be a statement when time is short and needs are known"],
            ["Question", "Curiosity", "A question or action that makes the prospect curious; trends, unique research, insights"],
            ["Question", "Shock", "A surprising, valuable fact related to the product that makes the prospect think seriously; use carefully — it can feel like pressure"],
            ["Demonstration", "Product", "Hand over the product and wait, or lead a demonstration; good for new, unique, colorful or noticeably changed products"],
            ["Demonstration", "Showmanship", "Something unusual to catch attention; be careful it doesn’t backfire; focus on a customer-centered benefit"]
          ]
        },
        { type: "p", text: "**Statement** openings are effective when needs are uncovered in advance. **Question** openings uncover needs and problems — have the prospect tell you their needs, problems, and intention to act. **Demonstration** openings force participation." },
        { type: "p", text: "Questions get information, create two-way communication and increase participation. The ideal question is one the prospect is **willing and able to answer**." },
        { type: "note", text: "If the prospect isn’t listening, use a **question or demonstration** (hand them something) to recapture attention." }
      ],
      confuse: [
        "**Curiosity vs. shock.** Both are questions. Curiosity sparks interest (trends, research, insights). Shock uses a surprising fact to make the prospect think seriously — and can feel like pressure.",
        "**Product vs. showmanship.** Product hands over the product itself. Showmanship is something unusual and dramatic to catch attention."
      ],
      practice: "#/practice/approach-picker",
      cards: [
        { front: "Three approach categories", back: "Statement · Question · Demonstration" },
        { front: "Statement approaches (4)", back: "Introductory · Complimentary · Referral · Premium" },
        { front: "Question approaches (3)", back: "Customer benefit · Curiosity · Shock" },
        { front: "Demonstration approaches (2)", back: "Product · Showmanship" },
        { front: "Introductory approach", back: "Most common, least powerful; your name and business; needed on a first meeting; usually combined with another approach." },
        { front: "Premium approach", back: "Give something free (samples, novelty items); creates a positive environment; reciprocity." },
        { front: "Shock approach", back: "A surprising, valuable fact related to the product that makes the prospect think seriously. Use carefully — it can feel like pressure." },
        { front: "Which methods open with questions?", back: "Need-satisfaction and problem-solving. (Memorized and formula can use all three categories.)" }
      ]
    },

    /* ───────────────────────── WEEK 11 ───────────────────────── */
    {
      id: "14",
      slug: "t14",
      week: 11,
      title: "Three Essential Steps Within the Presentation",
      takeaway: "Product → marketing plan → business proposition, each told with FAB and ended with a trial close.",
      blocks: [
        { type: "p", text: "The presentation is step 4, **“the heart of the sale.”** Your job is not to make them drink but to make them thirsty. Truthful discussion shows integrity; a hint of exaggeration and the buyer may not buy." },
        {
          type: "list",
          title: "Three essential steps",
          ordered: true,
          items: [
            "**Product** — fully discuss features, advantages, benefits.",
            "**Marketing plan** — how to resell (resellers) or how to use (consumers, industrial users).",
            "**Business proposition** — “What’s in it for me?” B2B: financial/quantitative benefits; B2C: economic or psychological needs."
          ]
        },
        { type: "p", text: "FAB sequences communicate value concisely. Discuss the product and benefits **before** the marketing plan or business proposition. FAB applies to all three steps." },
        {
          type: "list",
          title: "FAB best practices",
          items: [
            "Logical",
            "Specific language — numbers, not vague claims",
            "Conversational, not robotic",
            "End with a trial close (open-ended question)",
            "Add proof statements"
          ]
        },
        { type: "p", text: "**SELL sequence** = Feature + Advantage + Benefit + trial-close question. Usable in the product, marketing plan and business proposition steps." },
        {
          type: "table",
          caption: "SELL sequence examples",
          headers: ["", "Marketing plan", "Business proposition"],
          rowHeaders: true,
          rows: [
            ["Feature", "$3M TV campaign", "List price $1.29"],
            ["Advantage", "8 of the next 12 months of exposure raises awareness", "Suggested retail $1.99, 70-cent margin, 54.3% markup on cost"],
            ["Benefit", "Drives customers in and increases cleaning-section revenue 2%", "14 points above the category average"],
            ["Trial close", "“How does this level of support compare to other new products?”", "“How would this margin help your annual profit objective?”"]
          ]
        }
      ],
      confuse: [
        "**Benefit for whom?** When you sell to a reseller, the benefit should connect to the *reseller’s* business (revenue, margin, turnover) — not just to the end consumer."
      ],
      practice: "#/practice/smart-fab?tab=fab",
      cards: [
        { front: "Three essential steps within the presentation", back: "Product → Marketing plan → Business proposition" },
        { front: "SELL sequence", back: "Feature + Advantage + Benefit + trial-close question" },
        { front: "FAB best practices", back: "Logical · Specific language (numbers) · Conversational, not robotic · End with a trial close (open-ended question) · Add proof statements" },
        { front: "Business proposition", back: "“What’s in it for me?” — B2B: financial/quantitative benefits; B2C: economic or psychological needs." }
      ]
    },
    {
      id: "15",
      slug: "t15",
      week: 11,
      title: "Sales Presentation Mix",
      takeaway: "Six elements — P-P-P-V-D-D — mixed according to the call objective, customer profile and customer benefit plan.",
      blocks: [
        {
          type: "list",
          title: "Six elements (P-P-P-V-D-D)",
          ordered: true,
          items: [
            "**Persuasive communication**",
            "**Participation** — appeal to multiple senses; use questions, product use, visuals, demonstrations.",
            "**Proof statements** — credibility: past sales history, guarantees, customer testimonials, company proof results, independent research.",
            "**Visual aids** — salespeople “tell” (communication, participation, proof) and “show” (visuals).",
            "**Dramatization** — presenting the product in a striking, showy way; only when 100% sure it works; watch TV commercials for ideas.",
            "**Demonstration** — let the prospect do something simple, work an important feature, do something routine, and answer questions throughout."
          ]
        },
        { type: "p", text: "Choose how much of each from the **call objective, customer profile and customer benefit plan**." },
        {
          type: "table",
          caption: "Persuasive communication",
          headers: ["Factors", "Forms"],
          rows: [
            [
              "Questions · empathy · simple message · mutual trust · listening · positive attitude and enthusiasm · believability",
              "Logical reasoning · suggestion · communicate your personal value (“You have me”) · build trust · positive body language (“green signals,” smile) · control the presentation · be a diplomat · make it interesting"
            ]
          ]
        },
        {
          type: "list",
          title: "Persuasive forms in detail",
          items: [
            "**Build trust** — be honest, do what you say; if the product disappoints, apologize and take it back or trade it.",
            "**Control the presentation** — stay with the plan, use questions, control visual aids; too much information frustrates.",
            "**Be a diplomat** — respect opinions; never tell someone they’re wrong.",
            "**Make it interesting** — build suspense, not a monotone memorized talk."
          ]
        },
        { type: "p", text: "**Visual aids** increase retention, reinforce the message, reduce misunderstanding, create a lasting impression and show professionalism. Examples: slides, the product or models, charts, photos and videos, equipment, catalogs, order forms, testimonial letters, guarantees, posters, sample ads, research whitepapers. The buyer may reuse them to sell the idea to a supervisor — keep them succinct and logical." },
        {
          type: "list",
          title: "Why use the mix",
          items: ["Capture attention and interest", "Two-way communication", "Participation", "Clearer explanation", "Positive commitments on single FABs"]
        },
        {
          type: "list",
          title: "Guidelines",
          items: [
            "Rehearse",
            "Customize to the call objective",
            "Keep it simple",
            "Control the demonstration",
            "Make it true to life",
            "Encourage participation",
            "Don’t forget the trial close"
          ]
        }
      ],
      confuse: [
        "**Dramatization vs. demonstration.** Dramatization *shows* the product in a striking, showy way (only if 100% sure it works). Demonstration lets the *prospect do* something with it."
      ],
      practice: "#/practice/flashcards?topic=t15",
      cards: [
        { front: "Sales presentation mix (6 elements)", back: "Persuasive communication · Participation · Proof statements · Visual aids · Dramatization · Demonstration (P-P-P-V-D-D)" },
        { front: "Proof statements", back: "Credibility: past sales history, guarantees, customer testimonials, company proof results, independent research." },
        { front: "Dramatization", back: "Presenting the product in a striking, showy way — only when 100% sure it works. Watch TV commercials for ideas." },
        { front: "Demonstration (in the mix)", back: "Let the prospect do something simple, work an important feature, do something routine, and answer questions throughout." },
        { front: "Why visual aids?", back: "Increase retention, reinforce the message, reduce misunderstanding, create a lasting impression, show professionalism." },
        { front: "“Be a diplomat”", back: "Respect opinions; never tell someone they’re wrong." },
        { front: "Presentation mix guidelines", back: "Rehearse · Customize to the call objective · Keep it simple · Control the demonstration · Make it true to life · Encourage participation · Don’t forget the trial close" }
      ]
    },

    /* ───────────────────────── WEEK 12 ───────────────────────── */
    {
      id: "16-A",
      slug: "t16a",
      week: 12,
      title: "What Is a Sales Objection, and When Can It Happen?",
      takeaway: "Objections are natural, can come at any time, and should be welcomed — then handled right away.",
      blocks: [
        { type: "p", text: "**Objection** = opposition or resistance to information or to the salesperson’s request. It’s natural, because you ask buyers to change a product, action, belief or process." },
        {
          type: "list",
          title: "It can occur at any time",
          items: ["During the approach", "During the presentation", "After a trial close", "During the close"]
        },
        { type: "p", text: "**Welcome objections:** they show interest and reveal where the prospect is in the buying cycle (attention, interest, desire, conviction, readiness to close)." },
        { type: "p", text: "**Trial close** = asking the prospect’s *opinion*, not a decision to buy. Flow: determine the objection → handle it and transition back into the presentation → trial close → close." },
        {
          type: "list",
          title: "Handle objections as soon as they arise — postponing may make the prospect…",
          items: [
            "Stop listening",
            "Feel you’re hiding something",
            "Think you see it as a problem",
            "Think you don’t know the answer",
            "Feel you don’t care about their opinion"
          ]
        },
        {
          type: "list",
          title: "Prepare",
          items: [
            "Plan for objections",
            "Anticipate and forestall them",
            "Build answers into the conversation",
            "Discuss disadvantages before the prospect does",
            "Be positive",
            "Listen"
          ]
        }
      ],
      confuse: [
        "**Trial close vs. close.** A trial close asks for the prospect’s *opinion*. A close asks for the *decision* to buy."
      ],
      practice: "#/practice/flashcards?topic=t16a",
      cards: [
        { front: "Sales objection", back: "Opposition or resistance to information or to the salesperson’s request." },
        { front: "When can objections occur?", back: "At any time: during the approach, during the presentation, after a trial close, during the close." },
        { front: "Why welcome objections?", back: "They show interest and reveal where the prospect is in the buying cycle." },
        { front: "Trial close", back: "Asking the prospect’s opinion — not a decision to buy." },
        { front: "Risks of postponing an objection", back: "Prospect may stop listening, feel you’re hiding something, think you see it as a problem, think you don’t know the answer, or feel you don’t care about their opinion." }
      ]
    },
    {
      id: "16-B",
      slug: "t16b",
      week: 12,
      title: "Practical vs Psychological Objections",
      takeaway: "Every objection is either practical (tangible) or psychological (about the person) — find the real one.",
      blocks: [
        { type: "p", text: "Any objection, major or minor, is **practical or psychological**. A real objection is tangible; uncover **hidden** objections." },
        {
          type: "table",
          caption: "Types of objections",
          headers: ["Practical", "Psychological"],
          rows: [
            ["Price", "Resistance to spending money"],
            ["Product is not needed", "Resistance to domination"],
            ["Overstock (excess inventory)", "Predetermined beliefs"],
            ["Delivery schedules", "Negative image of salesperson"],
            ["Level of profitability", "Dislikes making a buying decision"],
            ["Ability to integrate into current processes", "Resistance to change"],
            ["Ability to meet the buyer’s goals", "Concern about how others in the organization will perceive the decision"]
          ]
        }
      ],
      confuse: ["**“Price” is practical; “resistance to spending money” is psychological.**"],
      practice: "#/practice/objection-dojo",
      cards: [
        { front: "Practical objections", back: "Price · Product is not needed · Overstock · Delivery schedules · Level of profitability · Ability to integrate into current processes · Ability to meet the buyer’s goals" },
        { front: "Psychological objections", back: "Resistance to spending money · Resistance to domination · Predetermined beliefs · Negative image of salesperson · Dislikes making a buying decision · Resistance to change · Concern about how others will perceive the decision" },
        { front: "Price vs. resistance to spending money", back: "Price = practical. Resistance to spending money = psychological." }
      ]
    },
    {
      id: "16-C",
      slug: "t16c",
      week: 12,
      title: "Objection Handling Process and Techniques",
      takeaway: "Acknowledge → Empathize → Listen → Ask → Answer → Trial close — then pick the technique that fits.",
      blocks: [
        { type: "p", text: "An objection may ask for information, show resistance or hesitation, or express concern. Handled badly, you seem rude; handled well, you seem professional. **All solutions have drawbacks.**" },
        {
          type: "list",
          title: "Six-step process",
          ordered: true,
          items: ["Acknowledge", "Empathize", "Listen", "Ask questions", "Answer the concern", "Use a trial close"]
        },
        {
          type: "table",
          caption: "Worked example — buyer hesitates to stock the suggested quantity (they sell about half that of a competitor’s product)",
          headers: ["Step", "What the salesperson does"],
          rowHeaders: true,
          rows: [
            ["Acknowledge / Empathize", "“I understand it’s very important to align your inventory with your sales.”"],
            ["Listen", "Nod, open posture, green signals — “the objection is a gift.”"],
            ["Ask", "“How often is the competitor’s product supported with advertising?” — “Only during the holidays.”"],
            ["Answer", "“We run five months of national advertising and distribute coupons every four months.”"],
            ["Trial close", "“What are your thoughts on how this plan could drive faster turnover?”"]
          ]
        },
        { type: "p", text: "**Summary:** don’t delay · be positive · acknowledge · listen, listen, listen · ask before answering · answer · trial close." },
        {
          type: "table",
          caption: "Six objection-handling techniques",
          headers: ["Technique", "When / how"],
          rowHeaders: true,
          rows: [
            ["Third-party", "Give information from others — case studies, market data, industry research, customer sales data"],
            ["Compensating", "The objection is valid; counterbalance it with other benefits (higher price justified by better service or performance)"],
            ["Boomerang", "Turn the objection into a reason to buy"],
            ["Pass up", "Infrequent; don’t address the statement directly — e.g., ask about their concerns"],
            ["Indirect denial", "Start by agreeing (“Yes, but…”, “I agree”, “Sure”, “Your point is well taken”) and then softly deny the core issue"],
            ["Direct denial", "The objection is incomplete or incorrect; acknowledge their view, give the correct facts; tact is critical"]
          ]
        },
        { type: "p", text: "**Why a trial close after answering?** To see if you have answered the objection." },
        {
          type: "list",
          title: "Good times for a trial close",
          items: ["After a strong selling point", "After the presentation, before the close", "After answering an objection", "Right before you close"]
        },
        {
          type: "list",
          title: "A trial close tells you whether…",
          items: ["They like the FAB", "The objection is answered", "Objections remain", "They’re ready to close"]
        },
        { type: "example", title: "Trial close examples", text: "“Does that answer your question?” · “With that out of the way, we can go ahead — don’t you think?”" },
        {
          type: "list",
          title: "After answering",
          items: ["Transition back (“As we were discussing…”)", "Close if the presentation is complete", "Close again if the objection came after a close"]
        },
        {
          type: "list",
          title: "If you can’t overcome it",
          items: [
            "Still close and always ask for the order",
            "Let the buyer say “no” — don’t say it yourself",
            "Competitors may not overcome it either",
            "Be professional, not pushy",
            "Leave the door open for a return visit"
          ]
        },
        { type: "note", text: "**Core principles:** welcome objections; handling them truthfully is ethical service; your product may not be for everyone — if not, thank them and leave politely." }
      ],
      confuse: [
        "**Compensating vs. boomerang.** Compensating *admits* the weakness and outweighs it with other benefits. Boomerang turns the weakness *itself* into a benefit.",
        "**Indirect vs. direct denial.** Indirect denial opens by *agreeing*. Direct denial *corrects wrong information* directly (still politely)."
      ],
      practice: "#/practice/objection-dojo",
      cards: [
        { front: "Six-step objection handling process", back: "Acknowledge → Empathize → Listen → Ask questions → Answer the concern → Use a trial close" },
        { front: "Third-party technique", back: "Give information from others — case studies, market data, industry research, customer sales data." },
        { front: "Compensating technique", back: "The objection is valid; counterbalance it with other benefits (higher price justified by better service or performance)." },
        { front: "Boomerang technique", back: "Turn the objection into a reason to buy." },
        { front: "Pass-up technique", back: "Infrequent; don’t address the statement directly — e.g., ask about their concerns." },
        { front: "Indirect denial", back: "Start by agreeing (“Yes, but…”, “I agree”) and then softly deny the core issue." },
        { front: "Direct denial", back: "The objection is incomplete or incorrect; acknowledge their view, give the correct facts. Tact is critical." },
        { front: "Good times for a trial close", back: "After a strong selling point · After the presentation, before the close · After answering an objection · Right before you close" },
        { front: "If you can’t overcome an objection", back: "Still close and ask for the order · Let the buyer say “no” · Competitors may not overcome it either · Be professional, not pushy · Leave the door open" }
      ]
    }
  ]
};
