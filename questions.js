/*
 * FM231 Selling Lab — question bank.
 * Every question is drawn only from the course content in content.js.
 *
 * Shared shape:
 *   { id, week, topic, mode, prompt, choices, answer, explanation }
 *   mode: "quiz" | "method" | "approach" | "smart" | "fab" | "objection" | "order"
 *   answer: index into choices, or an array of indexes (smart)
 *   order mode: choices = items in the correct order (answer omitted)
 *
 * Extra fields by mode:
 *   approach : category ("Statement" | "Question" | "Demonstration")
 *   fab      : buyer (who the FABs are pitched to)
 *   objection: context?, response?, type ("Practical" | "Psychological" | null = can't tell yet),
 *              typeNote, choices = techniques, answer = technique index or null (no response given),
 *              model = six lines, one per step of the handling process
 *   order    : title, listId
 */
window.FM231 = window.FM231 || {};

(function () {
  var METHODS = ["Memorized", "Formula", "Need-Satisfaction", "Problem-Solution"];
  var APPROACHES = ["Introductory", "Complimentary", "Referral", "Premium", "Customer Benefit", "Curiosity", "Shock", "Product", "Showmanship"];
  var TECHNIQUES = ["Third-Party", "Compensating", "Boomerang", "Pass Up", "Indirect Denial", "Direct Denial"];
  var SMART = ["Specific", "Measurable", "Achievable", "Realistic", "Timed"];

  var q = [];

  /* ═════════════════════════ QUIZ (multiple choice) ═════════════════════════ */
  function quiz(id, week, topic, prompt, choices, answer, explanation) {
    q.push({ id: id, week: week, topic: topic, mode: "quiz", prompt: prompt, choices: choices, answer: answer, explanation: explanation });
  }

  // Topic 1 — Sales Call Purpose / Plan
  quiz("w8-t1-01", 8, "1", "In sales call planning, what is the “purpose”?",
    ["The “why” behind what you do — broad in scope, and it produces passion", "The step-by-step method you’ll follow on the call", "The number of units you want to sell", "The script you memorize before the call"], 0,
    "Purpose is the “why”: broad and passion-producing (e.g., helping someone else). The plan is the method of achieving it.");
  quiz("w8-t1-02", 8, "1", "Which statement about a successful sales call is correct?",
    ["A call is only successful if it ends in a sale", "A call can be successful without a sale, but there’s never a reason not to meet the purpose of the meeting", "If the customer has no need, the call failed", "Success is objective and measured only in revenue"], 1,
    "A call can succeed without a sale (no need, timing, the customer’s company situation), but you should always meet the purpose of the meeting. Success is subjective.");
  quiz("w8-t1-03", 8, "1", "How do you overcome the misperception that salespeople are self-centered?",
    ["Offer lower prices", "Talk more about your company’s history", "Use honesty and trust-building actions", "Skip small talk and get to the product"], 2,
    "The course says to overcome the misperception with honesty and trust-building actions.");
  quiz("w8-t1-04", 8, "1", "What separates effective salespeople from less effective ones when it comes to planning?",
    ["Effective salespeople plan, implement, and evaluate results", "Effective salespeople plan once a month", "Less effective salespeople plan too much", "Effective salespeople rely on instinct instead of plans"], 0,
    "Effective salespeople plan, implement and evaluate; less effective ones think about planning but seldom execute.");

  // Topic 2 — Creating Trust
  quiz("w8-t2-01", 8, "2", "Which is NOT one of the six trust-building elements?",
    ["Expertise", "Reducing conflict", "Offering the lowest price", "Investing resources"], 2,
    "The six are communication, similarity and compatibility, expertise, investing resources, providing benefits, and reducing conflict. Lowest price isn’t one of them.");
  quiz("w8-t2-02", 8, "2", "Long-term relationships are founded on trust based on…",
    ["Discounts", "Truth", "Call frequency", "Persistence"], 1,
    "Long-term relationships are founded on trust based on truth. Trust is the “glue.”");
  quiz("w8-t2-03", 8, "2", "“Providing benefits” as a trust-building element includes…",
    ["Saving the buyer time and helping them decide", "Matching the buyer’s style of dress", "Avoiding every disagreement", "Talking about your own hobbies"], 0,
    "Providing benefits = e.g., saving time and helping the buyer decide.");

  // Topic 3 — The Pre-Approach
  quiz("w8-t3-01", 8, "3", "What is the pre-approach?",
    ["The first minutes after meeting the buyer", "Finding new prospects", "Planning the sales call once you know which customer to call", "Following up after the sale"], 2,
    "The pre-approach is planning the sales call (the presentation) once you know which customer to call. The first minutes with the buyer are the approach.");
  quiz("w8-t3-02", 8, "3", "Which is NOT one of the four reasons to plan a sales call?",
    ["Builds confidence", "Develops goodwill", "Reflects professionalism", "Lets you skip the approach"], 3,
    "The four reasons: builds confidence, develops goodwill, reflects professionalism, generally increases sales.");
  quiz("w8-t3-03", 8, "3", "In the 10-step selling process, the pre-approach is step…",
    ["1", "2", "3", "4"], 1,
    "Step 1 is prospect/customer, step 2 is the pre-approach (planning), step 3 is the approach.");

  // Topic 4 — Consultative Selling
  quiz("w8-t4-01", 8, "4", "What is the correct order of the four elements of consultative selling?",
    ["Develop creative solutions → uncover strategic needs → create value → mutually beneficial agreement", "Uncover strategic needs → develop creative solutions → mutually beneficial agreement → create value", "Create value → uncover strategic needs → mutually beneficial agreement → develop creative solutions", "Mutually beneficial agreement → uncover strategic needs → develop creative solutions → create value"], 1,
    "Uncovering strategic needs → developing creative solutions → mutually beneficial agreement → create value.");
  quiz("w8-t4-02", 8, "4", "In consultative selling, who defines value?",
    ["The salesperson", "The company’s price list", "The buyer — value is perceptual", "The competitor"], 2,
    "Value is perceptual and defined by the buyer: what they receive is greater than what they invested (time, effort, money).");
  quiz("w8-t4-03", 8, "4", "What is the three-stage creative problem-solving process?",
    ["Finding the problem → solving the problem → implementing the solution", "Listening → asking → answering", "Attention → interest → desire", "Analysis → proposal → presentation"], 0,
    "Finding the problem → solving the problem → implementing the solution.");

  // Topic 5 — Types of Needs
  quiz("w8-t5-01", 8, "5", "“Increase speed of selling (inventory turnover)” is an example of a…",
    ["B2B (company) need", "Human need of the B2B buyer", "B2C need", "Psychological objection"], 0,
    "It is one of the six B2B needs of the company.");
  quiz("w8-t5-02", 8, "5", "“Feel competent with my team, colleagues and supervisors” is a…",
    ["B2B (company) need", "Human (personal) need of the B2B buyer", "B2C need", "SMART objective"], 1,
    "It is a human (personal) need of the B2B buyer — what the person buying needs, not the company.");
  quiz("w8-t5-03", 8, "5", "Which of these is a B2C need?",
    ["Increase gross margin", "Adapt to competition", "Save time", "Generate influence in my organization"], 2,
    "Save time is a B2C need. Gross margin and adapting to competition are B2B company needs; generating influence is a human need of the B2B buyer.");

  // Topic 6 — SMART Call Objectives
  quiz("w8-t6-01", 8, "6", "What does the “T” in SMART stand for?",
    ["Trusted", "Targeted", "Timed", "Tested"], 2,
    "SMART = Specific, Measurable, Achievable, Realistic, Timed.");
  quiz("w8-t6-02", 8, "6", "Why is “to get an order” a weak call objective?",
    ["It’s not specific", "It’s too realistic", "It has too many numbers", "It’s already timed"], 0,
    "The course gives “to get an order” as the example of an objective that is not specific.");
  quiz("w8-t6-03", 8, "6", "When should a sales call objective be set?",
    ["During the approach", "Before the call (pre-call objective)", "After the call, when you know the outcome", "Only on the first call with a prospect"], 1,
    "The objective is set before the call. Every call should move systematically toward a sale or the next step.");
  quiz("w8-t6-04", 8, "6", "Writing call objectives down increases…",
    ["Focus and flexibility", "Pressure on the buyer", "The length of the call", "The number of objections"], 0,
    "Written objectives increase focus and flexibility — be ready to switch objectives.");

  // Topic 7 — Customer Benefit Plan
  quiz("w8-t7-01", 8, "7", "The customer benefit plan is described as…",
    ["The follow-up after the sale", "The nucleus of the presentation", "The approach technique", "A list of expected objections"], 1,
    "The customer benefit plan is the nucleus of the presentation.");
  quiz("w8-t7-02", 8, "7", "What is the correct order of the customer benefit plan?",
    ["Marketing plan → select FABs → suggested purchase order → business proposition", "Select FABs → marketing plan → business proposition → suggested purchase order", "Business proposition → marketing plan → select FABs → suggested purchase order", "Select FABs → business proposition → suggested purchase order → marketing plan"], 1,
    "Select FABs → develop the marketing plan discussion → develop the business proposition discussion → develop a suggested purchase order.");
  quiz("w8-t7-03", 8, "7", "For a reseller, margins, inventory turnover and slotting allowances belong to which step?",
    ["Select FABs", "Marketing plan discussion", "Business proposition discussion", "Suggested purchase order"], 2,
    "These are financial metrics, so they belong to the business proposition discussion.");
  quiz("w8-t7-04", 8, "7", "For a reseller, POP displays and in-store signage belong to which step?",
    ["Marketing plan discussion", "Business proposition discussion", "Suggested purchase order", "Select FABs"], 0,
    "They are sales promotion — part of how the reseller will resell the product (the marketing plan).");

  // Topic 8 — Prospect’s Mental Steps
  quiz("w9-t8-01", 9, "8", "What is the correct order of the prospect’s mental steps?",
    ["Interest → attention → desire → purchase → conviction", "Attention → interest → desire → conviction → purchase", "Attention → desire → interest → conviction → purchase", "Attention → interest → conviction → desire → purchase"], 1,
    "A-I-D-C-P: Attention → Interest → Desire → Conviction → Purchase.");
  quiz("w9-t8-02", 9, "8", "At which mental step must the prospect be sure it’s the best choice and that you’re the right supplier?",
    ["Interest", "Desire", "Conviction", "Attention"], 2,
    "Conviction: they are sure it’s the best choice and you’re the right supplier — all doubts gone.");
  quiz("w9-t8-03", 9, "8", "What do you use to turn interest into strong desire?",
    ["FAB", "A memorized pitch", "The pass-up technique", "A shock question"], 0,
    "At the desire step, use FAB to turn interest into strong desire.");

  // Topic 9 — Sales Presentation Methods
  quiz("w9-t9-01", 9, "9", "What is the main distinction among the four presentation methods?",
    ["The price of the product", "The percentage of conversation controlled by the salesperson", "The number of visual aids used", "Whether the buyer is B2B or B2C"], 1,
    "The main distinction is the percentage of conversation controlled by the salesperson.");
  quiz("w9-t9-02", 9, "9", "In which method does the salesperson talk 80–90% of the time?",
    ["Memorized", "Formula", "Need-Satisfaction", "Problem-Solution"], 0,
    "In the memorized (canned) method, the salesperson talks 80–90%.");
  quiz("w9-t9-03", 9, "9", "What is the correct planning order?",
    ["Choose the approach → plan the presentation → choose the method", "Plan the presentation → choose the method → choose the approach", "Choose the method → plan the presentation → choose the approach", "Choose the method → choose the approach → plan the presentation"], 2,
    "Choose the method → plan the presentation → choose the approach.");
  quiz("w9-t9-04", 9, "9", "Bringing company resource people to work on a buyer’s major problem is called…",
    ["Seminar selling", "Conference selling", "Showmanship", "Formula selling"], 1,
    "Conference selling brings company resource people for a major problem. Seminar selling is an educational seminar.");
  quiz("w9-t9-05", 9, "9", "What does the 20:80 rule mean?",
    ["Spend 20% of the call on small talk", "Let the buyer do most of the talking", "Present 20% features and 80% benefits", "Close after 20 minutes"], 1,
    "Combine questioning and listening — the 20:80 rule means letting the buyer talk most.");

  // Topic 10 — The Approach
  quiz("w10-t10-01", 10, "10", "When does the approach end?",
    ["When the buyer agrees to buy", "When you start discussing the product", "After the first trial close", "After small talk"], 1,
    "The approach runs from first seeing the buyer until the discussion of the product begins.");
  quiz("w10-t10-02", 10, "10", "What are the two parts of the approach?",
    ["Small talk / rapport building, then a planned formal selling technique", "Product discussion, then the business proposition", "A trial close, then the close", "Prospecting, then pre-approach"], 0,
    "Part 1 is small talk / rapport building; part 2 is a planned, formal selling technique as a lead-in to the product discussion.");
  quiz("w10-t10-03", 10, "10", "Why do many consider the approach the most important step?",
    ["It’s the longest part of the call", "If it fails, you may not get to present", "It’s where you close the sale", "It’s where the price is set"], 1,
    "If the approach fails, you may not get to present — so keep several proven approaches ready.");

  // Topic 11 — The First Impression
  quiz("w10-t11-01", 10, "11", "How early should you arrive for a sales call?",
    ["Exactly on time", "5–15 minutes early", "30–45 minutes early", "It doesn’t matter if you call ahead"], 1,
    "Arrive 5–15 minutes early, learn to pronounce the prospect’s name, and confirm you have all materials.");
  quiz("w10-t11-02", 10, "11", "What does “Dress +1” mean?",
    ["Wear one bright accessory", "Dress one step above the corporate culture", "Always wear a suit", "Dress like the buyer"], 1,
    "Dress +1 = one step above the corporate culture, with neat grooming.");
  quiz("w10-t11-03", 10, "11", "In the first seconds and minutes, the customer judges whether you…",
    ["Have the lowest price", "Can be trusted, can provide needed help, and have expertise", "Went to a good school", "Have met their competitors"], 1,
    "They judge trust, ability to provide needed help, and expertise.");

  // Topic 12 — Topics for Building Rapport
  quiz("w10-t12-01", 10, "12", "Which rapport topic fits an ongoing meeting rather than a first meeting?",
    ["Their work history", "Their hobbies", "Progress on a project they shared before", "Their view of a business trend"], 2,
    "Ongoing meetings follow up on something shared before, like progress on a project.");
  quiz("w10-t12-02", 10, "12", "When building rapport, you should show…",
    ["Differences, to stand out", "Similarity, not differences", "Only product knowledge", "Your sales targets"], 1,
    "Show similarity, not differences, and find shared elements you can align with a product benefit.");
  quiz("w10-t12-03", 10, "12", "What is the role of transitions in the approach?",
    ["To end the call politely", "To link rapport → agenda, and agenda → needs discovery", "To introduce the price", "To replace the trial close"], 1,
    "Transitions keep the conversation flowing: rapport → agenda, agenda → needs discovery.");

  // Topic 13 — Approach Techniques and Categories
  quiz("w10-t13-01", 10, "13", "Which approach is the most common but least powerful?",
    ["Referral", "Introductory", "Shock", "Showmanship"], 1,
    "The introductory approach is the most common and least powerful, so it’s usually combined with another approach.");
  quiz("w10-t13-02", 10, "13", "Which presentation methods open with questions?",
    ["Memorized and formula", "Need-satisfaction and problem-solving", "Formula and need-satisfaction", "All four, always"], 1,
    "Need-satisfaction and problem-solving open with questions; memorized and formula can use all three categories.");
  quiz("w10-t13-03", 10, "13", "If the prospect isn’t listening, what should you do?",
    ["Talk faster", "Use a question or demonstration (hand them something)", "Skip to the close", "Repeat your introduction"], 1,
    "Use a question or demonstration — hand them something — to recapture attention.");
  quiz("w10-t13-04", 10, "13", "The premium approach works partly through…",
    ["Reciprocity", "Shock value", "Referral power", "Price pressure"], 0,
    "Giving something free creates a positive environment and reciprocity.");

  // Topic 14 — Three Essential Steps
  quiz("w11-t14-01", 11, "14", "What are the three essential steps within the presentation?",
    ["Approach → presentation → close", "Product → marketing plan → business proposition", "Attention → interest → desire", "Acknowledge → answer → trial close"], 1,
    "Product → marketing plan → business proposition.");
  quiz("w11-t14-02", 11, "14", "The SELL sequence is…",
    ["Feature + Advantage + Benefit + trial-close question", "Smile + Eye contact + Listen + Lead", "Statement + Example + Logic + Link", "Feature + Benefit + close"], 0,
    "SELL = Feature + Advantage + Benefit + a trial-close question.");
  quiz("w11-t14-03", 11, "14", "Which is a FAB best practice?",
    ["Use vague claims so the buyer can imagine", "Use specific language such as numbers", "Keep it scripted and robotic", "End with a closed statement"], 1,
    "FAB best practices: logical, specific language (numbers), conversational, end with a trial close, add proof statements.");
  quiz("w11-t14-04", 11, "14", "Which step answers the buyer’s question “What’s in it for me?”",
    ["Product", "Marketing plan", "Business proposition", "Approach"], 2,
    "The business proposition: B2B financial/quantitative benefits; B2C economic or psychological needs.");

  // Topic 15 — Sales Presentation Mix
  quiz("w11-t15-01", 11, "15", "Which is NOT one of the six elements of the sales presentation mix?",
    ["Proof statements", "Dramatization", "Prospecting", "Participation"], 2,
    "The six: persuasive communication, participation, proof statements, visual aids, dramatization, demonstration.");
  quiz("w11-t15-02", 11, "15", "Customer testimonials and independent research are examples of…",
    ["Proof statements", "Dramatization", "Participation", "Persuasive suggestion"], 0,
    "Proof statements build credibility: past sales history, guarantees, testimonials, company proof results, independent research.");
  quiz("w11-t15-03", 11, "15", "When should you use dramatization?",
    ["In every presentation", "Only when you’re 100% sure it works", "Only with new salespeople", "Only by telephone"], 1,
    "Dramatization — presenting the product in a striking, showy way — only when 100% sure it works.");
  quiz("w11-t15-04", 11, "15", "In persuasive communication, “be a diplomat” means…",
    ["Respect opinions; never tell someone they’re wrong", "Agree to every request", "Avoid talking about price", "Let the buyer control the presentation"], 0,
    "Being a diplomat = respect opinions and never tell someone they’re wrong.");

  // Topic 16-A — What Is a Sales Objection
  quiz("w12-t16a-01", 12, "16-A", "When can an objection occur?",
    ["Only after the close", "Only during the presentation", "At any time — approach, presentation, after a trial close, or during the close", "Only during the approach"], 2,
    "Objections can occur at any time.");
  quiz("w12-t16a-02", 12, "16-A", "A trial close asks for…",
    ["The prospect’s opinion, not a decision to buy", "The final decision to buy", "A signed purchase order", "A referral"], 0,
    "A trial close asks the prospect’s opinion; a close asks for the decision.");
  quiz("w12-t16a-03", 12, "16-A", "Why should you handle an objection as soon as it arises?",
    ["Postponing may make the prospect feel you’re hiding something or don’t know the answer", "So you can finish the call faster", "Because objections only happen once", "So you can skip the trial close"], 0,
    "Postponing may make the prospect stop listening, feel you’re hiding something, think you see it as a problem, think you don’t know the answer, or feel you don’t care.");
  quiz("w12-t16a-04", 12, "16-A", "Why should salespeople welcome objections?",
    ["They mean the buyer won’t buy", "They show interest and reveal where the prospect is in the buying cycle", "They give you a reason to end the call", "They let you skip the presentation"], 1,
    "Objections show interest and reveal where the prospect is in the buying cycle.");

  // Topic 16-B — Practical vs Psychological
  quiz("w12-t16b-01", 12, "16-B", "“Price” is which type of objection?",
    ["Practical", "Psychological", "Hidden", "Not an objection"], 0,
    "Price is practical. “Resistance to spending money” is the psychological one.");
  quiz("w12-t16b-02", 12, "16-B", "“Resistance to spending money” is which type of objection?",
    ["Practical", "Psychological", "Delivery", "Overstock"], 1,
    "Resistance to spending money is psychological — easy to confuse with price, which is practical.");
  quiz("w12-t16b-03", 12, "16-B", "Which is a psychological objection?",
    ["Delivery schedules", "Overstock", "Resistance to change", "Level of profitability"], 2,
    "Resistance to change is psychological; the others are practical.");

  // Topic 16-C — Objection Handling Process and Techniques
  quiz("w12-t16c-01", 12, "16-C", "What is the correct order of the six-step objection handling process?",
    ["Answer → acknowledge → listen → empathize → ask → trial close", "Acknowledge → empathize → listen → ask questions → answer → trial close", "Listen → acknowledge → answer → empathize → ask → trial close", "Acknowledge → listen → answer → ask → empathize → trial close"], 1,
    "Acknowledge → Empathize → Listen → Ask questions → Answer the concern → Use a trial close.");
  quiz("w12-t16c-02", 12, "16-C", "Which technique turns the objection into a reason to buy?",
    ["Compensating", "Boomerang", "Pass up", "Direct denial"], 1,
    "Boomerang turns the objection into a reason to buy. Compensating admits the weakness and outweighs it with other benefits.");
  quiz("w12-t16c-03", 12, "16-C", "Why use a trial close after answering an objection?",
    ["To ask for the order immediately", "To see if you have answered the objection", "To change the subject", "To end the meeting"], 1,
    "A trial close after answering checks whether you have answered the objection.");
  quiz("w12-t16c-04", 12, "16-C", "If you can’t overcome an objection, you should…",
    ["Say “I guess this isn’t for you” before the buyer does", "Still close, ask for the order, and let the buyer say “no”", "Keep pushing until they agree", "Leave without closing"], 1,
    "Still close and always ask for the order; let the buyer say “no” — don’t say it yourself.");
  quiz("w12-t16c-05", 12, "16-C", "Indirect denial begins by…",
    ["Correcting the buyer’s facts", "Agreeing with the buyer", "Asking about their concerns", "Sharing a case study"], 1,
    "Indirect denial opens by agreeing (“Yes, but…”) and then softly denies the core issue.");

  /* ═════════════════════════ METHOD MATCHER ═════════════════════════ */
  function method(id, prompt, answer, explanation) {
    q.push({ id: id, week: 9, topic: "9", mode: "method", prompt: prompt, choices: METHODS, answer: answer, explanation: explanation });
  }
  method("w9-met-01", "You sell door-to-door. The product is simple and you have about two minutes.", 0,
    "Memorized fits when time is short and the product is simple (door-to-door, telephone).");
  method("w9-met-02", "You visit a buyer for the second time to sell a familiar consumer product as a straight rebuy.", 1,
    "Formula fits when you’ve called on the prospect before and it’s a repeat purchase / straight rebuy. Need-satisfaction on the first call, formula on the second.");
  method("w9-met-03", "First call on a prospect; you don’t yet know their needs.", 2,
    "Need-satisfaction fits a first call when you need to gather information — questions uncover needs.");
  method("w9-met-04", "You sell a complex industrial system that needs several calls, an in-depth analysis and a written proposal.", 3,
    "Problem-solution fits highly complex, high-cost products with multiple calls, analysis and a proposal.");
  method("w9-met-05", "You’re selling by telephone. Time is short and the product is simple.", 0,
    "Memorized fits short, simple sales such as telephone selling.");
  method("w9-met-06", "You call on pharmacy buyers you’ve met before. They’re similar prospects in similar situations.", 1,
    "Formula fits similar prospects in similar situations when you already know something about them — pharmaceuticals are a listed example.");
  method("w9-met-07", "You sell financial services. It’s your first meeting with this client and you need to learn about their situation.", 2,
    "Need-satisfaction fits a first call where you need to gather information; financial services are a listed example.");
  method("w9-met-08", "A highly technical, high-cost product. Your first job is to convince the prospect to let you analyze their operation.", 3,
    "“Convince the prospect to allow an analysis” is step 1 of the problem-solution method.");

  /* ═════════════════════════ APPROACH PICKER ═════════════════════════ */
  var APPROACH_CATEGORY = ["Statement", "Statement", "Statement", "Statement", "Question", "Question", "Question", "Demonstration", "Demonstration"];
  function approach(id, prompt, answer, explanation) {
    q.push({ id: id, week: 10, topic: "13", mode: "approach", prompt: prompt, choices: APPROACHES, answer: answer, category: APPROACH_CATEGORY[answer], explanation: explanation });
  }
  approach("w10-app-01", "“Hello, Ms. Crompton, my name is John Gladstone, representing the Pierce Chemical Company.”", 0,
    "Introductory: your name and business. Most common, least powerful — usually combined with another approach.");
  approach("w10-app-02", "“I’ve heard your team improved customer satisfaction a lot this year — that’s impressive.”", 1,
    "Complimentary: a sincere positive point about the buyer’s results or business.");
  approach("w10-app-03", "“When I talked to your brother last week, he wanted me to show you our line of paper products.”", 2,
    "Referral: uses another person’s name the prospect respects.");
  approach("w10-app-04", "“Please try this complimentary set of automotive tools at one of your stations.”", 3,
    "Premium: something free creates a positive environment and reciprocity.");
  approach("w10-app-05", "“Would you be interested in a new storage container that reduces your transfer costs by 10 to 20 percent?”", 4,
    "Customer benefit: a question implying the product will benefit the prospect.");
  approach("w10-app-06", "“Did you know your phone screen has more bacteria than a public toilet seat?”", 6,
    "Shock: a surprising fact that makes the prospect think seriously. Use carefully — it can feel like pressure.");
  approach("w10-app-07", "The salesperson hands the buyer the new product and waits for a reaction.", 7,
    "Product: hand over the product and wait. Good for new, unique, colorful or noticeably changed products.");
  approach("w10-app-08", "The salesperson does something unusual and dramatic to grab attention.", 8,
    "Showmanship: something unusual to catch attention — be careful it doesn’t backfire.");
  approach("w10-app-09", "“Have you seen the latest industry research on how shoppers in your category are changing what they buy?”", 5,
    "Curiosity: a question that makes the prospect curious using trends, unique research or insights.");
  approach("w10-app-10", "“Your displays are some of the best organized I’ve seen — your team clearly knows this category.”", 1,
    "Complimentary: a sincere positive point about the buyer’s expertise or business.");
  approach("w10-app-11", "“Ms. Ortiz at Riverside Foods suggested I stop by — she thought you’d want to see what we did for her stores.”", 2,
    "Referral: uses the name of someone the prospect respects.");
  approach("w10-app-12", "“Would cutting your cleaning-supply costs this year help your department reach its budget goal?”", 4,
    "Customer benefit: the question implies the product will benefit the prospect.");

  /* ═════════════════════════ SMART FIXER ═════════════════════════ */
  function smart(id, prompt, missing, explanation) {
    q.push({ id: id, week: 8, topic: "6", mode: "smart", prompt: prompt, choices: SMART, answer: missing, explanation: explanation });
  }
  smart("w8-smt-01", "Meet the Joe’s Retail Grocery cleaning-category buyer on March 15 and sign an agreement to buy 55 cases of the new Kragni product, distributed in 50 of their 100 stores by June 1.", [],
    "Nothing is missing: specific (who, what product), measurable (55 cases, 50 stores), achievable and realistic (50 of 100 stores), timed (March 15, June 1).");
  smart("w8-smt-02", "Set a meeting sometime in the next few months, talk about some of our products, and hope they buy many in the next year or so.", [0, 1, 2, 3, 4],
    "Every element is missing: no specific buyer or product, nothing quantifiable (“many”), no basis for achievable or realistic (“hope”), and no clear timing (“sometime,” “next year or so”).");
  smart("w8-smt-03", "Get an order from the Joe’s Retail Grocery buyer on March 15.", [0, 1],
    "“To get an order” is not specific, and there is no quantity to measure. It is timed (March 15).");
  smart("w8-smt-04", "Meet the Joe’s cleaning-category buyer on March 15 and get them to buy a good amount of the new Kragni product.", [1],
    "“A good amount” isn’t quantifiable, so it isn’t measurable. Buyer, product and date are all stated.");
  smart("w8-smt-05", "Sign an agreement with the Joe’s cleaning-category buyer to buy 55 cases of the new Kragni product for 50 of their stores.", [4],
    "There’s no date or deadline, so it isn’t timed.");
  smart("w8-smt-06", "On March 15, get the Joe’s buyer to put the new Kragni product in all 100 stores and make it the best-selling brand in the category by March 16.", [2, 3],
    "One day to become the category leader across all 100 stores isn’t achievable or realistic, even though it is specific, measurable and timed.");

  /* ═════════════════════════ FAB FIXER ═════════════════════════ */
  function fab(id, buyer, a, b, answer, explanation) {
    q.push({ id: id, week: 11, topic: "14", mode: "fab", buyer: buyer, prompt: "Which FAB is better for this buyer?", choices: [a, b], answer: answer, explanation: explanation });
  }
  fab("w11-fab-01", "A diner restaurant buyer (reseller)",
    "15g protein per serving → helps build muscle → you’ll reach your fitness goals faster.",
    "15g protein per serving → a high-protein option most diners don’t offer → attract gym-goers and sell a premium-priced Protein Pancake.", 1,
    "B connects the benefit to the buyer’s (reseller’s) business. A talks to the end consumer’s fitness goals.");
  fab("w11-fab-02", "A grocery chain buyer (reseller)",
    "$3M TV campaign → 8 of the next 12 months of exposure raises awareness → drives customers into your stores and increases your cleaning-section revenue 2%.",
    "$3M TV campaign → lots of ads → shoppers will enjoy a fun commercial.", 0,
    "A links the feature to the reseller’s revenue with specific numbers. B is vague and talks about shoppers, not the buyer’s business.");
  fab("w11-fab-03", "A grocery chain buyer (reseller)",
    "List price $1.29 → cheaper than many brands → shoppers save money at checkout.",
    "List price $1.29 → suggested retail $1.99, a 70-cent margin and 54.3% markup on cost → 14 points above the category average.", 1,
    "B is a business proposition FAB: it shows the reseller’s margin in specific numbers. A’s benefit goes to the shopper.");
  fab("w11-fab-04", "A hardware store buyer (reseller) of lawn mowers",
    "Three-year guarantee on all parts and labor → homeowners don’t worry about repairs → they enjoy their weekends more.",
    "Three-year guarantee on all parts and labor → customers buy with confidence → increase your customer satisfaction and speed of selling.", 1,
    "B ties the guarantee to B2B needs (customer satisfaction, speed of selling). A is a consumer benefit.");
  fab("w11-fab-05", "A pharmacy buyer (reseller)",
    "Child-resistant lids → children can’t get into the medicine → parents feel secure.",
    "Child-resistant lids → a safety feature parents look for → helps your store increase customer satisfaction and sell more of the line.", 1,
    "B links the feature to the pharmacy’s business. A’s benefit (“feel secure”) is a B2C need of the parent.");
  fab("w11-fab-06", "A dealer (reseller) choosing between two product lines",
    "Exclusive distributorship → no nearby competitor carries or discounts it → protects your margin and helps you adapt to competition.",
    "Exclusive distributorship → the brand feels special → shoppers will love owning it.", 0,
    "A connects to the dealer’s B2B needs (margin, adapting to competition). B is vague and consumer-focused.");

  /* ═════════════════════════ OBJECTION DOJO ═════════════════════════ */
  function objection(o) {
    o.week = 12;
    o.topic = o.topic || "16-C";
    o.mode = "objection";
    o.choices = TECHNIQUES;
    q.push(o);
  }
  objection({
    id: "w12-obj-01",
    prompt: "The lids look nice, but they seem hard to remove.",
    response: "Yes, they are — we designed them so children can’t get into the medicine. Isn’t that a great safety measure?",
    type: "Practical",
    typeNote: "It’s about the product itself — something tangible.",
    answer: 2,
    explanation: "Boomerang: the “weakness” (hard to remove) becomes the reason to buy (child safety).",
    model: [
      "“That’s a fair point about the lids.”",
      "“I understand — ease of use matters to your customers.”",
      "Nod, open posture, let them finish.",
      "“Who usually buys this product in your store?”",
      "“They are hard to remove — we designed them so children can’t get into the medicine.”",
      "“Isn’t that a great safety measure?”"
    ]
  });
  objection({
    id: "w12-obj-02",
    prompt: "I can make 5% more profit with the Stainless line.",
    response: "You’re right, it’s quality merchandise. But with Supreme you get an exclusive distributorship — no nearby competitor will discount it.",
    type: "Practical",
    typeNote: "Level of profitability is a practical objection.",
    answer: 1,
    explanation: "Compensating: the seller admits the objection is valid (more profit with Stainless) and outweighs it with another benefit (exclusive distributorship).",
    model: [
      "“You’re right — 5% is a real difference.”",
      "“I understand profit is what this decision comes down to.”",
      "Listen fully; green signals.",
      "“How often do nearby stores discount the Stainless line?”",
      "“With Supreme you get an exclusive distributorship — no nearby competitor will discount it.”",
      "“How would that protection compare to the 5%?”"
    ]
  });
  objection({
    id: "w12-obj-03",
    prompt: "Another salesperson said your mowers break down after a few months.",
    response: "I’m afraid they weren’t aware of the facts. We now offer a three-year guarantee on all parts and labor.",
    type: "Practical",
    typeNote: "Product quality — a tangible concern about the product.",
    answer: 5,
    explanation: "Direct denial: the information is incorrect, so the seller gives the correct facts directly — with tact.",
    model: [
      "“Thanks for telling me what you heard.”",
      "“I understand — nobody wants to sell a mower that comes back.”",
      "Listen without interrupting.",
      "“What exactly were you told about the breakdowns?”",
      "“I’m afraid they weren’t aware of the facts. We now offer a three-year guarantee on all parts and labor.”",
      "“Does that answer your question?”"
    ]
  });
  objection({
    id: "w12-obj-04",
    prompt: "Your price is higher.",
    response: "I agree, our price is a little higher, but so is our quality. Are you interested in saving $12,000 a year on maintenance?",
    type: "Practical",
    typeNote: "Price is practical (not to be confused with resistance to spending money, which is psychological).",
    answer: 4,
    explanation: "Indirect denial: it opens by agreeing (“I agree…”) and then softly denies the core issue.",
    model: [
      "“You’re right to look closely at price.”",
      "“I understand — every dollar counts in your budget.”",
      "Listen; let them explain the comparison.",
      "“What are you comparing our price to?”",
      "“I agree, our price is a little higher, but so is our quality — and it can save $12,000 a year on maintenance.”",
      "“Are you interested in saving $12,000 a year on maintenance?”"
    ]
  });
  objection({
    id: "w12-obj-05",
    context: "Right after the introduction",
    prompt: "I’m really not interested in a service like yours.",
    response: "Can you explain your concerns to me?",
    type: null,
    typeNote: "It came right after the introduction — you don’t know the real objection yet. Asking about their concerns helps uncover a hidden objection.",
    answer: 3,
    explanation: "Pass up: the seller doesn’t address the statement directly and instead asks about their concerns. It’s used infrequently.",
    model: [
      "“I appreciate you telling me that right away.”",
      "“I understand — you get a lot of requests for your time.”",
      "Listen; watch their nonverbal cues.",
      "“Can you explain your concerns to me?”",
      "Answer the real concern once it surfaces.",
      "“Does that answer your question?”"
    ]
  });
  objection({
    id: "w12-obj-06",
    prompt: "I’m not sure this will work.",
    response: "Here’s what our research has shown — and my best customer raised the same point before buying and was completely satisfied.",
    type: "Practical",
    typeNote: "It questions the product’s ability to meet the buyer’s goals — a practical objection.",
    answer: 0,
    explanation: "Third-party: the seller answers with information from others — research and a customer’s experience.",
    model: [
      "“That’s an important question to ask.”",
      "“I understand — you want to be sure before you commit.”",
      "Listen; let them describe the doubt.",
      "“Which part are you most unsure about?”",
      "“Here’s what our research has shown — and my best customer raised the same point before buying and was completely satisfied.”",
      "“Does that answer your question?”"
    ]
  });
  objection({
    id: "w12-obj-07",
    prompt: "I’m hesitant to stock this quantity; we normally sell about half that of your competitor’s product.",
    type: "Practical",
    typeNote: "Overstock (excess inventory) is a practical objection.",
    answer: null,
    explanation: "No single seller response is given here — this is the course’s worked example of the six-step process.",
    model: [
      "Acknowledge the hesitation about the quantity.",
      "“I understand it’s very important to align your inventory with your sales.”",
      "Nod, open posture, green signals — “the objection is a gift.”",
      "“How often is the competitor’s product supported with advertising?” — “Only during the holidays.”",
      "“We run five months of national advertising and distribute coupons every four months.”",
      "“What are your thoughts on how this plan could drive faster turnover?”"
    ]
  });
  objection({
    id: "w12-obj-08",
    topic: "16-B",
    prompt: "I’m worried about what my manager will think of this decision.",
    type: "Psychological",
    typeNote: "Concern about how others in the organization will perceive the decision is psychological.",
    answer: null,
    explanation: "No seller response is given — focus on recognizing the psychological objection and walking through the six steps.",
    model: [
      "“That’s a very reasonable thing to think about.”",
      "“I understand — you want your team to see this as a good decision.”",
      "Listen; let them share what their manager cares about.",
      "“What results does your manager look for in a decision like this?”",
      "Answer with the facts that matter to them; offer visual aids they can reuse to sell the idea to their supervisor.",
      "“Would this help you show your manager why it’s a good choice?”"
    ]
  });
  objection({
    id: "w12-obj-09",
    prompt: "I’ve always bought from my current supplier. I don’t really like changing things.",
    response: "I understand. Here’s the customer sales data from three stores like yours that switched last year.",
    type: "Psychological",
    typeNote: "Resistance to change is psychological.",
    answer: 0,
    explanation: "Third-party: the seller answers with customer sales data from others.",
    model: [
      "“Loyalty to a supplier says a lot about how you do business.”",
      "“I understand — change brings risk.”",
      "Listen; don’t rush to answer.",
      "“What would you need to see to feel comfortable with a change?”",
      "“Here’s the customer sales data from three stores like yours that switched last year.”",
      "“How do those results compare to what you’re seeing now?”"
    ]
  });
  objection({
    id: "w12-obj-10",
    prompt: "Your delivery schedule is slower than my current supplier’s.",
    response: "That’s true, our delivery takes a bit longer. But you get five months of national advertising behind the product, which brings more shoppers to your shelf.",
    type: "Practical",
    typeNote: "Delivery schedules are a practical objection.",
    answer: 1,
    explanation: "Compensating: the seller admits the objection is valid (slower delivery) and outweighs it with another benefit (advertising support).",
    model: [
      "“You’re right to ask about delivery.”",
      "“I understand — empty shelves cost you sales.”",
      "Listen; take notes on their timing needs.",
      "“How far ahead do you usually place orders?”",
      "“Our delivery takes a bit longer, but you get five months of national advertising behind the product.”",
      "“How would that advertising support help your sales in this category?”"
    ]
  });

  /* ═════════════════════════ ORDER IT ═════════════════════════ */
  function order(id, listId, week, topic, title, items) {
    q.push({ id: id, listId: listId, week: week, topic: topic, mode: "order", title: title, prompt: "Put these in the correct order.", choices: items, explanation: "" });
  }
  order("ord-01", "selling-process", 8, "3", "Selling process — 10 steps",
    ["Prospect / Customer", "Pre-approach (Planning)", "Approach", "Presentation", "Trial close", "Determine objections", "Meet objections", "Trial close (again)", "Close", "Follow-up and service"]);
  order("ord-02", "mental-steps", 9, "8", "Prospect’s mental steps — 5 steps",
    ["Attention", "Interest", "Desire", "Conviction", "Purchase"]);
  order("ord-03", "cbp", 8, "7", "Customer benefit plan — 4 steps",
    ["Select FABs", "Develop the marketing plan discussion", "Develop the business proposition discussion", "Develop a suggested purchase order"]);
  order("ord-04", "consultative", 8, "4", "Consultative selling — 4 elements",
    ["Uncovering strategic needs", "Developing creative solutions", "Mutually beneficial agreement", "Create value"]);
  order("ord-05", "problem-solution", 9, "9", "Problem-solution method — 6 steps",
    ["Convince the prospect to allow an analysis", "Make the analysis", "Agree on the problems and that the buyer wants to solve them", "Prepare the proposal", "Prepare the presentation from the analysis and proposal", "Make the presentation"]);
  order("ord-06", "objection-handling", 12, "16-C", "Objection handling — 6 steps",
    ["Acknowledge", "Empathize", "Listen", "Ask questions", "Answer the concern", "Use a trial close"]);
  order("ord-07", "three-steps", 11, "14", "Three essential steps within the presentation",
    ["Product", "Marketing plan", "Business proposition"]);

  window.FM231.questions = q;
})();
