import { definePrompt, names, rule } from "../define";

export const MANAGEMENT = [
  definePrompt(
    {
      id: "bm-fortune-500", cluster: "BM", blitz: true,
      text: "Name a company on the Fortune 500",
      clue: "fortune 500|fortune|compan|corporation|business|employer & large|big|fortune|famous|us|american|public|revenue|top|major|500",
      optional: "company, corporation, inc, corp, group, stores",
      dynamic: [names("Cisco, Oracle, Adobe, Salesforce, Qualcomm, HP, Hewlett Packard Enterprise, AMD, Broadcom, Micron, Texas Instruments, PayPal, eBay, Uber, Airbnb, Intuit, ServiceNow, Applied Materials, Corning, Western Digital, Booking Holdings, DoorDash, Palantir, Fiserv, Lam Research", "Technology company on the list in recent years.", "Technology", 0.008),
        names("Kohl's, Macy's, TJX, Ross, Dollar General, Dollar Tree, AutoZone, O'Reilly, Publix, Albertsons, BJ's, Gap, Nordstrom, Foot Locker, Dick's Sporting Goods, GameStop, Tractor Supply, Ulta, Williams-Sonoma, CarMax, AutoNation, Penske, Burlington, Wayfair, Chewy, Bath & Body Works, Casey's, Murphy USA", "Retailer on the list in recent years.", "Retail", 0.008),
        names("American Express, Capital One, Citigroup, Goldman Sachs, Morgan Stanley, Visa, Mastercard, Progressive, Allstate, MetLife, Prudential, AIG, Liberty Mutual, Nationwide, New York Life, MassMutual, Northwestern Mutual, USAA, Travelers, Charles Schwab, BlackRock, US Bancorp, PNC, Truist, Fannie Mae, Freddie Mac, TIAA, Aflac, The Hartford, StoneX, Farmers", "Financial firm on the list in recent years.", "Financials", 0.007),
        names("Kraft Heinz, General Mills, Kellanova, Tyson, Mondelez, Hershey, Campbell's, Conagra, Smucker's, Colgate-Palmolive, Kimberly-Clark, Clorox, Estee Lauder, Mattel, Hasbro, Philip Morris, Altria, Land O'Lakes, Dr Pepper, Keurig Dr Pepper, Levi Strauss, Ralph Lauren, PVH, Molson Coors, Constellation Brands, Hormel, US Foods, Performance Food Group, Whirlpool", "Consumer goods company on the list in recent years.", "Consumer goods", 0.007),
        names("Merck, AbbVie, Eli Lilly, Bristol-Myers Squibb, Abbott, Amgen, Gilead, HCA, Centene, Humana, Thermo Fisher, Medtronic, Moderna, Stryker, Becton Dickinson, Danaher, Tenet, Molina, Quest Diagnostics, LabCorp, Baxter, Regeneron, Boston Scientific", "Health care company on the list in recent years.", "Health care", 0.005),
        names("3M, Honeywell, General Electric, GE Aerospace, Raytheon, RTX, General Dynamics, Northrop Grumman, Emerson, Cummins, Union Pacific, CSX, Waste Management, Republic Services, Dow, DuPont, International Paper, Nucor, US Steel, Sherwin-Williams, PPG, Alcoa, Goodyear, Paccar, Textron, L3Harris, Parker Hannifin, Illinois Tool Works, Stanley Black & Decker, Carrier, Otis, ManpowerGroup, Aramark, Jacobs, Fluor", "Industrial company on the list in recent years.", "Industrials", 0.005),
        names("ConocoPhillips, Phillips 66, Duke Energy, Southern Company, Exelon, Dominion Energy, NextEra, Halliburton, Occidental, Energy Transfer, Enterprise Products, Plains, World Kinect, Cheniere, Baker Hughes, Kinder Morgan, PG&E, Consolidated Edison", "Energy company on the list in recent years.", "Energy", 0.004),
        names("United Airlines, American Airlines, Southwest Airlines, JetBlue, Alaska Airlines, Hertz, Avis, JB Hunt, CH Robinson, XPO, Marriott, Hilton, Hyatt, MGM Resorts, Las Vegas Sands, Caesars, Carnival, Royal Caribbean, Expedia", "Travel or transportation company on the list in recent years.", "Transportation", 0.006),
        names("Darden, Yum Brands, Chipotle, Aramark, Domino's", "Restaurant company on the list in recent years.", "Restaurants", 0.004),
        names("Warner Bros. Discovery, Paramount, Fox, Live Nation, Charter, News Corp, Electronic Arts, Interpublic, Omnicom", "Media company on the list in recent years.", "Media", 0.004),
        names("T-Mobile, Lumen, Dish Network, EchoStar", "Telecom on the list in recent years.", "Telecom", 0.01)],
    },
    `
#C
Amazon | | No. 1 in 2026, ending Walmart's 13-year run | Retail
Walmart | wal-mart | No. 2 in 2026; the largest private employer | Retail
Apple | | iPhone maker in Cupertino | Technology
Microsoft | | Windows, Office and Azure | Technology
Google | alphabet | Search and ads; listed as Alphabet | Technology
#A
Target | | Minneapolis general merchandiser | Retail
Coca-Cola | coke; coca cola company | Atlanta beverage maker | Consumer goods
Tesla | | Electric vehicle maker | Automotive
Costco | | Membership warehouse retailer | Retail
Nike | | Athletic footwear and apparel | Consumer goods
#R
Home Depot | the home depot | Largest home improvement retailer | Retail
Ford | ford motor; ford motor company | Dearborn automaker | Automotive
JPMorgan Chase | chase; jp morgan; jpmorgan | Largest US bank | Financials
Meta | facebook; meta platforms | Facebook, Instagram and WhatsApp | Technology
General Motors | GM | Chevrolet, GMC, Buick, Cadillac | Automotive
Disney | walt disney; the walt disney company | Entertainment and parks | Media
PepsiCo | pepsi | Beverages plus Frito-Lay | Consumer goods
Starbucks | | Global coffeehouse chain | Restaurants
McDonald's | | Global restaurant franchisor | Restaurants
Exxon Mobil | exxon; exxonmobil | Largest US oil company | Energy
#S
UnitedHealth Group | united health; unitedhealthcare; united healthcare | No. 3; largest US health insurer | Health care
CVS Health | CVS | Pharmacy and insurer; owns Aetna | Health care
Berkshire Hathaway | berkshire | Warren Buffett's conglomerate | Financials
Lowe's | lowes | Home improvement retailer | Retail
Bank of America | BofA | Charlotte-based bank | Financials
AT&T | ATT; AT and T | Dallas telecom | Telecom
Verizon | | New York telecom | Telecom
Kroger | | Largest traditional US grocer | Retail
FedEx | fed ex; federal express | Memphis package carrier | Transportation
UPS | united parcel service | Atlanta package carrier | Transportation
Netflix | | Streaming service | Media
Nvidia | | AI and graphics chipmaker | Technology
Johnson & Johnson | J&J | Medicines and medical devices | Health care
Procter & Gamble | P&G; proctor and gamble; proctor & gamble | Tide, Pampers and Gillette | Consumer goods
Best Buy | | Electronics retailer | Retail
Boeing | | Aircraft and defense manufacturer | Industrials
#I
Intel | | Silicon Valley chipmaker | Technology
Delta Air Lines | delta | Atlanta airline | Transportation
Chevron | | Integrated oil company | Energy
IBM | international business machines | Enterprise technology and consulting | Technology
Wells Fargo | | National bank | Financials
Comcast | | Xfinity and NBCUniversal owner | Media
Dell | dell technologies | Texas computer maker | Technology
State Farm | | Mutual insurer in Illinois | Financials
Pfizer | | New York drugmaker | Health care
Caterpillar | cat | Construction equipment maker | Industrials
Lockheed Martin | | Largest US defense contractor | Industrials
#D
McKesson | | Drug distributor in the top 10 | Health care
Cencora | amerisourcebergen | Drug distributor in the top 10 | Health care
Cardinal Health | | Ohio drug distributor | Health care
Archer Daniels Midland | ADM | Grain processor | Consumer goods
Sysco | | Largest food-service distributor | Consumer goods
Marathon Petroleum | marathon | Largest US refiner | Energy
Elevance Health | anthem; elevance | Blue Cross insurer formerly named Anthem | Health care
Deere & Company | john deere; deere | Farm equipment maker | Industrials
Valero | valero energy | San Antonio refiner | Energy
Cigna | the cigna group | Health insurer that owns Express Scripts | Health care
`),
  definePrompt(
    {
      id: "bm-leadership", cluster: "BM",
      text: "Name a leadership style, management style or management theory",
      clue: "leader|manage & style|theory|type|approach|kind|philosoph|way",
      optional: "leadership, leader, style, management, theory, manager",
    },
    `
#C
Democratic leadership | democratic; participative; participative leadership | Leader invites input before deciding
Autocratic leadership | autocratic; authoritarian; dictator | Leader decides alone
Laissez-faire leadership | laissez faire; hands-off; free rein | Leader delegates and steps back
Transformational leadership | transformational | Inspires change through a shared vision
Servant leadership | servant; servant leader | Leader puts team needs first
#A
Transactional leadership | transactional | Rewards and penalties for performance
Micromanagement | micromanaging; micromanager; micro-management | Controlling every small detail
Coaching leadership | coaching; coach | Develops each person's strengths
Charismatic leadership | charismatic; charisma | Influence through personal charm
Delegation | delegative; delegating; delegative leadership | Assigning authority to others
#R
Maslow's hierarchy of needs | maslow; hierarchy of needs | Needs met from basic to self-actualization
Situational leadership | situational; situational theory | Style adapts to people and task
Bureaucratic leadership | bureaucratic; bureaucracy | Follows rules and hierarchy
Visionary leadership | visionary; strategic leadership | Sets a clear long-term direction
Theory X | | McGregor: people dislike work and need control
Theory Y | | McGregor: people are self-motivated
Collaborative leadership | collaborative; team leadership; teamwork | Shares power across the group
Paternalistic leadership | paternalistic | Acts as a protective parent figure
Affiliative leadership | affiliative | Puts harmony and relationships first
#S
Theory Z | ouchi's theory z | Ouchi: long-term employment and shared decisions
Scientific management | taylorism; frederick taylor | Taylor: study tasks to raise efficiency
Herzberg's two-factor theory | two factor theory; herzberg; motivation-hygiene theory; motivator-hygiene theory | Motivators differ from hygiene factors
Management by objectives | MBO | Drucker: agree on goals, then measure
Pacesetting leadership | pacesetting; pacesetter; pace-setting | Leader sets and models high standards
Open-door policy | open door | Employees may speak to leaders anytime
Consultative leadership | consultative; consultative management; persuasive | Asks for opinions but keeps the decision
Total quality management | TQM | Everyone works on continuous improvement
Commanding leadership | coercive; coercive leadership; commanding; directive; directive leadership | Demands immediate compliance
#I
Hawthorne effect | hawthorne studies; hawthorne | Attention itself raises productivity
Management by walking around | MBWA; managing by walking around | Leaders spend time where work happens
Trait theory | great man theory; trait theory of leadership | Leaders are defined by inborn traits
Contingency theory | fiedler contingency; fiedler; fiedler's contingency model | Best style depends on the situation
Path-goal theory | path goal | Leader clears the path to the goal
Emotional intelligence | authentic leadership; empathetic leadership | Leading by understanding emotions
#D
Vroom's expectancy theory | expectancy theory; vroom | Effort follows expected reward
Blake-Mouton managerial grid | managerial grid; blake mouton; blake mouton grid | Plots concern for people against production
Leader-member exchange | LMX; leader member exchange theory; LMX theory | Quality of each leader–follower bond
Equity theory | adams equity theory | People compare their inputs and rewards
Holacracy | flat management; self-managed teams | Self-managing circles with no managers
Fayol's administrative theory | fayol; henri fayol; fayol's 14 principles; administrative theory; fourteen principles of management | Fourteen principles of management
Quiet leadership | quiet; adaptive leadership | Influence by example rather than words
`),
  definePrompt(
    {
      id: "bm-job-titles", cluster: "BM",
      text: "Name an executive or management job title in a company",
      clue: "executive|c-suite|c suite|manage|leader|boss|corporate|company|business & title|job|position|role|career|people",
      optional: "manager, officer, chief, the",
      dynamic: [rule("manager, director", "branch, district, area, assistant, shift, warehouse, plant, program, digital, brand, category, community, content, customer success, customer service, facilities, communications, creative, regional sales, training, logistics", "Supervises one function, site or team.")],
    },
    `
#C
Chief executive officer | CEO; chief executive | Highest-ranking executive
Chief financial officer | CFO | Leads finance and accounting
Chief operating officer | COO; chief operations officer | Runs daily operations
President | company president | Leads the company, often under the CEO
Manager | general manager; GM | Supervises a team or unit
#A
Chief marketing officer | CMO | Leads marketing
Vice president | VP | Senior executive below the president
Human resources manager | HR manager; HR; human resources | Oversees hiring and employee relations
Chief technology officer | CTO | Leads technology and engineering
Supervisor | team lead; team leader; shift lead | First-line manager
#R
Director | managing director; department director | Heads a department or division
Project manager | | Delivers work on time and budget
Sales manager | sales director; director of sales | Leads the sales force
Marketing manager | marketing director; director of marketing | Plans and runs campaigns
Chief information officer | CIO | Leads information systems
Owner | founder; business owner; co-founder | Holds title to the business
Chairman of the board | chairman; chairperson; board chair; chair | Leads the board of directors
Assistant manager | | Supports the manager
Operations manager | operations director; director of operations | Oversees production or service delivery
Store manager | shop manager | Runs a retail location
#S
Chief human resources officer | CHRO; chief people officer; CPO | Leads people strategy
Product manager | brand manager | Guides a product through its life cycle
Executive vice president | EVP; senior vice president; SVP | Vice president over other vice presidents
Regional manager | district manager | Oversees several locations
Board member | board of directors; board director | Represents shareholders
Office manager | administrative manager | Runs office services
Accountant | controller; accounting manager; comptroller; finance manager | Oversees accounting
Executive assistant | secretary; corporate secretary; administrative assistant | Supports senior leaders
Chief legal officer | CLO; general counsel | Top company lawyer
Treasurer | | Manages cash and funding
#I
Chief information security officer | CISO; chief security officer; CSO | Leads cybersecurity
Chief of staff | | Coordinates an executive's priorities
Chief compliance officer | CCO; compliance officer; compliance manager | Ensures laws and policies are followed
Chief revenue officer | CRO | Leads all revenue teams
Chief strategy officer | director of strategy; strategy officer | Guides long-term plans
Supply chain manager | logistics manager; purchasing manager; procurement manager | Manages sourcing and delivery
#D
Chief sustainability officer | sustainability manager | Leads environmental goals
Chief diversity officer | diversity officer; DEI director | Leads inclusion efforts
Chief data officer | CDO; chief analytics officer | Leads data strategy
Chief AI officer | CAIO; chief artificial intelligence officer | Leads artificial intelligence strategy
Chief experience officer | CXO; chief customer officer | Leads the customer experience
Chief medical officer | | Top physician executive
Chief happiness officer | chief fun officer; chief wellness officer | Leads workplace morale
Ombudsman | ombudsperson; ombuds | Neutral party who resolves complaints
Chief risk officer | | Leads enterprise risk management
`),
  definePrompt(
    {
      id: "bm-benefits", cluster: "BM",
      text: "Name an employee benefit or perk",
      clue: "benefit|perk|compensation|fringe|incentive|reward & employee|job|work|compan|staff|employer",
      optional: "benefits, benefit, insurance, plan, free, paid, employee",
      dynamic: [rule("discount, leave, stipend, day, days", "gym, phone, internet, home office, wellness, birthday, volunteer, snow, summer, bereavement, military, travel, book, childcare, jury duty, personal, mental health, floating holiday, commuter, meal", "A targeted perk offered on top of wages.")],
    },
    `
#C
Health insurance | medical insurance; healthcare; health benefits; medical | Helps pay medical costs
Paid time off | PTO; vacation; paid vacation; vacation days; vacation time | Paid days away from work
401(k) | 401k; retirement plan; 401k match; retirement; retirement savings | Employer-sponsored retirement savings
Dental insurance | dental | Helps pay for dental care
Bonus | bonuses; year-end bonus; holiday bonus; signing bonus | Extra pay for results
#A
Sick leave | sick days; paid sick leave; sick pay | Paid time off when ill
Life insurance | | Pays beneficiaries at death
Vision insurance | vision; eye care | Helps pay for eye care
Maternity leave | parental leave; paternity leave; family leave; paid parental leave | Time off for a new child
Employee discount | discounts; store discount; merchandise discount | Reduced price on company products
#R
Flexible schedule | flextime; flex time; flexible hours; flexible work schedule | Choice of working hours
Remote work | work from home; telecommuting; hybrid work; WFH | Working away from the office
Company car | car; car allowance; company vehicle | Vehicle for work use
Stock options | stock; shares; company stock; equity; stock option | Right to buy shares at a set price
Free food | free lunch; snacks; free meals; free snacks; free coffee | Meals or snacks at work
Gym membership | gym; fitness membership; on-site gym | Paid fitness access
Tuition reimbursement | tuition assistance; tuition; education assistance; college tuition | Help paying for school
Paid holidays | holidays; holiday pay; days off | Paid days on recognized holidays
Child care | daycare; childcare; on-site daycare; on-site child care | Help with care for children
Pension | pension plan; defined benefit plan | Fixed monthly retirement income
#S
Disability insurance | disability; short-term disability; long-term disability | Replaces income when unable to work
Profit sharing | profit-sharing; profit sharing plan | Employees receive part of profits
Workers' compensation | workers comp; workmans comp | Pays for on-the-job injury
Overtime pay | overtime; time and a half | Higher rate past 40 hours
Commission | commissions; sales commission | Pay based on sales
Professional development | training; conference attendance; career development | Paid learning opportunities
Travel allowance | travel reimbursement; mileage reimbursement; per diem; free travel | Covers business travel costs
Health savings account | HSA; flexible spending account; FSA | Pre-tax money for medical costs
Company phone | cell phone; laptop; company laptop; phone | Equipment provided by the employer
Four-day work week | 4 day work week; compressed workweek; four day week | Full pay for fewer days
#I
Employee assistance program | EAP; counseling; mental health support; therapy | Confidential counseling service
Commuter benefits | transit pass; parking; free parking; transportation; commuter pass | Help with commuting costs
Sabbatical | paid sabbatical | Extended leave for long service
Relocation assistance | relocation; moving expenses; relocation package | Help with moving costs
Wellness program | wellness; massage; massages; yoga | Activities that support health
Job sharing | job share | Two people split one position
#D
Employee stock purchase plan | ESPP; employee stock ownership plan; ESOP | Buying company stock at a discount
Pet insurance | pet-friendly office; bring your dog to work; pawternity leave | Coverage for employees' pets
Student loan repayment | student loan assistance; student loan help; loan repayment | Help paying student debt
Fertility benefits | adoption assistance; IVF; egg freezing; fertility treatment | Help with family building
Cafeteria plan | section 125 plan; cafeteria benefits | Menu of pre-tax benefits to choose from
Severance package | severance; severance pay; golden parachute | Pay after job loss
Legal insurance | legal services; legal plan; prepaid legal; identity theft protection | Prepaid legal help
Concierge services | dry cleaning; on-site dry cleaning; on-site medical clinic | Personal errands handled at work
`),
  definePrompt(
    {
      id: "bm-frameworks", cluster: "BM", level: "advanced",
      text: "Name a strategic analysis framework or business model tool",
      clue: "framework|analysis|strateg|model|planning|decision & tool|business|analy|strateg|compan|manage|planning|type",
      optional: "analysis, model, framework, matrix, chart, the, diagram",
    },
    `
#C
SWOT analysis | SWOT | Strengths, weaknesses, opportunities, threats
Marketing mix | 4 Ps; four Ps; 4Ps; four ps of marketing | Product, price, place, promotion
SMART goals | SMART; smart goal; smart objectives | Specific, measurable, achievable, relevant, time-bound
Business Model Canvas | BMC; business model | One-page map of how a firm creates value
PESTLE analysis | PEST; PESTEL; PEST analysis; PESTLE | Political, economic, social, technological, legal, environmental
#A
Porter's Five Forces | five forces; porters 5 forces; 5 forces | Measures industry competition
Cost-benefit analysis | cost benefit; CBA | Compares total costs with total gains
Break-even analysis | break even; breakeven | Finds the no-profit, no-loss volume
Business plan | strategic plan; marketing plan | Written plan for a venture
Competitive analysis | competitor analysis; competitive matrix | Compares rivals' strengths
#R
BCG matrix | growth-share matrix; boston matrix; boston consulting group matrix; growth share matrix | Stars, cash cows, question marks, dogs
Gantt chart | gantt | Bar chart of tasks over time
Balanced scorecard | | Financial, customer, process and learning measures
Value chain analysis | value chain; porter's value chain | Finds where activities add value
Risk assessment | risk matrix; risk analysis | Rates likelihood and impact
Product life cycle | PLC; product lifecycle | Introduction, growth, maturity, decline
Lean Canvas | lean startup; lean startup model | Startup version of the Business Model Canvas
Decision tree | decision tree analysis | Branching map of choices and outcomes
Key performance indicators | KPIs; KPI; KPI dashboard; scorecard | Measures that track progress to goals
#S
Ansoff matrix | product-market matrix; ansoff; product market expansion grid | Four growth strategies by product and market
Gap analysis | | Compares current with desired performance
Benchmarking | benchmark | Compares practices with the best performers
Six Sigma | DMAIC; lean six sigma | Reduces defects through data
OKRs | OKR; objectives and key results | Ambitious goals with measurable results
Blue ocean strategy | blue ocean | Creates uncontested market space
Fishbone diagram | ishikawa; ishikawa diagram; cause and effect diagram; fishbone | Maps root causes of a problem
Stakeholder analysis | stakeholder map; stakeholder mapping | Rates influence and interest
Flowchart | flow chart; process map; process mapping | Steps of a process in order
Porter's generic strategies | generic strategies; cost leadership; differentiation strategy | Cost leadership, differentiation or focus
Scenario planning | what-if analysis; scenario analysis; contingency planning | Prepares for several futures
#I
VRIO | VRIO analysis; VRIN | Valuable, rare, hard to imitate, organized
Five Whys | 5 whys; root cause analysis; 5 why | Asks why until the root cause appears
McKinsey 7S | 7S; mckinsey 7s framework; 7s model | Seven aligned internal elements
Pareto analysis | 80/20 rule; pareto principle; pareto chart; pareto; 80 20 rule | 80% of effects come from 20% of causes
STP model | STP; segmentation targeting positioning | Segmentation, targeting, positioning
Perceptual map | perceptual mapping; positioning map | Plots brands on two attributes
#D
GE-McKinsey matrix | nine-box matrix; 9 box; GE matrix; mckinsey matrix; nine box | Rates attractiveness against strength
Hoshin Kanri | hoshin planning; policy deployment | Cascades strategy through every level
Eisenhower matrix | urgent important matrix; eisenhower box | Sorts tasks by urgency and importance
Kano model | kano | Classifies features by customer delight
Core competence model | core competencies; core competency; core competence | Focuses on what the firm does best
Hedgehog concept | hedgehog | Jim Collins: passion, best-in-world, economics
TOWS matrix | TOWS; TOWS analysis | Turns SWOT findings into strategies
MoSCoW method | moscow; moscow prioritization | Must, should, could, won't have
Change management model | lewin's change model; force field analysis; kotter's 8 steps; ADKAR; kotter; lewin | Planned stages for moving an organization to a new state
`),
  definePrompt(
    {
      id: "bm-business-law", cluster: "BM", level: "advanced",
      text: "Name a business law term or legal concept",
      clue: "law|legal|contract|court & business|term|concept|vocabulary|issue|word|principle",
      optional: "law, laws, agreement",
    },
    `
#C
Contract | contracts; contract law; written contract | Legally enforceable agreement
Copyright | copyrights; copyright law | Protects original creative works
Trademark | trademarks; trademark law | Protects brand names and symbols
Patent | patents; patent law | Protects inventions
Lawsuit | suing; litigation; sue | Case brought to court
#A
Liability | liable; legal liability | Legal responsibility for harm or debt
Limited liability | LLC; limited liability company | Owners risk only what they invest
Breach of contract | breach | Failing to perform a promised duty
Negligence | negligent | Failing to use reasonable care
Non-disclosure agreement | NDA; confidentiality agreement; nondisclosure agreement | Promise to keep information secret
#R
Intellectual property | IP; intellectual property law | Legal rights in creations of the mind
Fraud | | Intentional deception for gain
Insider trading | | Trading on material nonpublic information
Antitrust | antitrust law; antitrust laws; monopoly; sherman act | Protects competition
Plaintiff | | Party who starts a lawsuit
Defendant | | Party being sued
Warranty | express warranty; implied warranty; warranties | Promise about a product's quality
Discrimination | equal employment opportunity; EEOC; employment discrimination | Unlawful unequal treatment
Bankruptcy | chapter 11; chapter 7; bankruptcy law | Court process for unpayable debts
Embezzlement |  | Theft by someone trusted with funds
Settlement | out of court settlement; settle out of court | Agreement that ends a dispute
#S
Tort | torts; tort law; intentional tort | Civil wrong that causes harm
Consideration | | Value each side gives in a contract
Trade secret | trade secrets | Confidential information with business value
Offer and acceptance | offer; acceptance; mutual assent; meeting of the minds | Two parts that form an agreement
Non-compete agreement | noncompete; non-compete clause; non compete | Limits working for rivals
Alternative dispute resolution | arbitration; mediation; ADR | Settling a dispute outside court
Compliance | regulations; regulation; regulatory compliance | Following laws and rules
Product liability | product liability law | Maker's responsibility for harmful goods
Uniform Commercial Code | UCC | Standard rules for sale of goods
At-will employment | employment at will; at will | Either side may end the job anytime
Agency | agency law; principal and agent; power of attorney | One party acts for another
#I
Strict liability | | Responsibility without proof of fault
Fiduciary duty | fiduciary; fiduciary responsibility | Duty to act in another's best interest
Statute of limitations | | Deadline for filing a claim
Defamation | libel; slander | False statement that harms reputation
Due process | | Fair treatment through the legal system
Damages | compensatory damages; punitive damages; liquidated damages | Money awarded for loss
Contractual capacity | capacity; legal capacity; competent parties | Legal ability to enter a contract
#D
Force majeure | act of god; force majeure clause | Excuses performance after an extreme event
Statute of Frauds | | Requires certain contracts in writing
Piercing the corporate veil | pierce the corporate veil; corporate veil | Holds owners personally liable
Promissory estoppel | estoppel; detrimental reliance | Enforces a promise someone relied on
Caveat emptor | let the buyer beware; buyer beware | Buyer bears the risk
Indemnification | indemnity; indemnity clause; hold harmless; hold harmless clause | One party covers another's loss
Respondeat superior | vicarious liability | Employer liable for employees' acts
Quid pro quo | bribery; kickback | Something given in exchange for something
Eminent domain |  | Government takes property with fair payment
`),
  definePrompt(
    {
      id: "bm-operations", cluster: "BM", level: "advanced",
      text: "Name an operations, supply chain or quality-management term",
      clue: "operation|supply chain|quality|production|manufactur|logistic|inventory|process & term|concept|method|manage|system|tool|technique|idea",
      optional: "management, system, method, manufacturing, production, inventory",
    },
    `
#C
Inventory | inventory management; inventory control; stock | Goods held for sale or production
Supply chain | supply chain management; SCM | Network that moves goods to the customer
Quality control | QC; quality assurance; QA; inspection | Checking output against standards
Logistics | transportation; distribution | Movement and storage of goods
Assembly line | mass production; production line | Work moves past stations in sequence
#A
Just-in-time | JIT; just in time inventory | Materials arrive as needed
Outsourcing | outsource; offshoring | Hiring another firm to do work
Warehouse | warehousing; storage | Building for storing goods
Efficiency | productivity | Output relative to input
Manufacturing | production; factory | Turning materials into goods
#R
Six Sigma | lean six sigma | Limits defects to 3.4 per million
Lean manufacturing | lean; lean production; lean management | Removing waste from processes
Automation | robotics; robots | Machines doing human tasks
Procurement | purchasing; sourcing; vendor selection | Buying goods and services
Bottleneck | bottlenecks | Slowest step that limits output
Total quality management | TQM | Company-wide continuous improvement
Shipping and receiving | shipping; receiving; delivery | Sending goods out and checking them in
Economies of scale | economy of scale | Lower unit cost at higher volume
Lead time | turnaround time | Time from order to delivery
Vendor | supplier; suppliers; vendor management | Seller in the supply chain
#S
Kaizen | continuous improvement | Small ongoing improvements
Safety stock | buffer stock; buffer inventory | Extra inventory held against surprises
Reorder point | reordering; reorder level | Stock level that triggers an order
Perpetual inventory | perpetual inventory system; periodic inventory; physical inventory | Counts updated with every transaction
Stockout | out of stock; backorder; stock out | Demand cannot be met from stock
RFID | barcode; bar code; barcodes; SKU; UPC | Radio tags that track items
Forecasting | demand forecasting; demand planning; sales forecast | Predicting future demand
Capacity planning | capacity; capacity management | Matching output ability to demand
Kanban | kanban board; kanban system | Visual cards that signal more work
ISO 9000 | ISO 9001; ISO; ISO certification | International quality standards
Vertical integration | horizontal integration; backward integration | Owning other stages of the supply chain
#I
Economic order quantity | EOQ | Order size with the lowest total cost
Enterprise resource planning | ERP; SAP; ERP system | Software uniting core processes
Batch production | batch processing; job production; mass customization; continuous production | Making goods in groups
Standard operating procedure | SOP; standard operating procedures; SOPs | Written steps for routine work
Statistical process control | SPC; control chart; control charts | Using charts to watch variation
Third-party logistics | 3PL; fulfillment center; order fulfillment | Outside firm handles distribution
Bill of lading | packing slip; purchase order; invoice | Shipping contract and receipt
#D
Gemba walk | gemba | Leaders observe where work is done
Poka-yoke | poka yoke; mistake proofing; error proofing | Design that prevents errors
Bullwhip effect | bullwhip | Small demand changes grow upstream
Cross-docking | cross docking; crossdocking | Inbound goods ship out without storage
Takt time | cycle time; throughput | Production pace that matches demand
5S | five s; 5s methodology | Sort, set in order, shine, standardize, sustain
Bill of materials | BOM; material requirements planning; MRP | List of parts for one product
Critical path method | critical path; CPM; PERT; PERT chart | Longest chain of dependent tasks
ABC analysis | ABC inventory analysis; ABC classification | Ranks inventory by value
Andon | andon cord; jidoka | Signal that stops the line for a problem
`),
  definePrompt(
    {
      id: "bm-communication", cluster: "BM",
      text: "Name a form or channel of business communication",
      clue: "communicat|message|contact|talk|correspond & business|form|channel|type|way|method|work|coworker|employee",
      optional: "communication, business",
    },
    `
#C
Email | e-mail; emails | Written digital message
Phone call | phone; telephone; calling; call | Live voice conversation
Meeting | meetings; staff meeting; team meeting; in-person meeting | Group discussion of work topics
Letter | business letter; letters; mail | Formal document on letterhead
Text message | texting; text; SMS; texts | Short mobile message
#A
Memo | memorandum; memos | Brief internal written notice
Zoom | video call; video conference; video conferencing; microsoft teams; facetime; teams | Live meeting by video
Presentation | presentations; powerpoint; slideshow; slide deck | Prepared talk with visuals
Face-to-face conversation | face to face; talking; in person; conversation; verbal; oral | Direct spoken exchange
Social media | instagram; linkedin; facebook; twitter | Public or private posts online
#R
Report | reports; business report; written report; annual report | Organized findings or data
Slack | instant messaging; instant message; chat; group chat; discord | Quick typed messages in channels
Nonverbal communication | body language; nonverbal; gestures; facial expressions | Meaning without words
Newsletter | company newsletter; employee newsletter | Regular news for a group
Interview | job interview | Structured question-and-answer talk
Website | company website; intranet; blog | Published information online
Voicemail | voice mail | Recorded phone message
Fax | facsimile; fax machine | Document sent over a phone line
Speech | public speaking; address; keynote | Talk to an audience
#S
Press release | news release; media release | Announcement for journalists
Conference call | teleconference; group call; conference calls | Phone meeting for several people
Bulletin board | bulletin; posters; poster; notice board; flyer | Posted notices
Performance review | feedback; evaluation; one-on-one; one on one; performance evaluation | Discussion of an employee's work
Proposal | business proposal; bid; pitch | Document seeking approval or a sale
Advertisement | ads; advertising; commercial | Paid promotional message
Survey | questionnaire; suggestion box | Questions that gather opinions
Employee handbook | policy manual; manual; handbook | Written rules and policies
Shared document | google docs; shared documents; google doc; collaborative document | File several people edit
Agenda | meeting agenda; meeting minutes; minutes | List of topics for a meeting
#I
Town hall | all-hands meeting; town hall meeting; all hands | Company-wide question session
Webinar | training session; online training; workshop | Online seminar
Grapevine | gossip; rumor; rumors; informal communication; water cooler talk; word of mouth | Informal office talk
Press conference | media interview; news conference | Live statement to reporters
Dashboard | infographic; charts; graphs | Data shown visually
Morning huddle | huddle; stand-up meeting; standup; daily standup | Short daily team check-in
#D
Executive summary | brief; white paper; abstract; briefing | Short overview of a longer document
Upward or downward communication | upward communication; downward communication; horizontal communication; lateral communication; vertical communication | Messages moving between levels of an organization
Letter of transmittal | cover letter; letter of intent; transmittal letter | Introduces an enclosed document
Podcast | internal podcast; video message; loom | Recorded audio for staff or customers
Request for proposal | RFP; request for quote; RFQ | Invitation for vendors to bid
Elevator pitch | elevator speech | 30–60 second introduction
Intercom | walkie talkie; PA system; radio; pager; two-way radio; walkie-talkie | On-site voice device
`),
  definePrompt(
    {
      id: "bm-project-management", cluster: "BM",
      text: "Name a tool, step or term used in project management",
      clue: "project|task|team|plan & manage|tool|step|term|planning|software|process",
      optional: "project, plan, planning, management, chart",
    },
    `
#C
Timeline | schedule; project schedule; project timeline | Planned sequence of work
Budget | budgeting; project budget; cost | Approved spending plan
Deadline | due date; deadlines; due dates | Date work must be finished
Gantt chart | gantt; gant chart | Bar chart of tasks over time
Planning | project planning; plan; planning phase | Defining goals, tasks and resources
#A
Team | team members; project team; teamwork; collaboration | People assigned to the work
Goals | goal setting; objectives; goal; SMART goals; objective | Results the project should achieve
Project manager | manager; leader; team leader | Person responsible for delivery
Milestones | milestone; benchmarks | Checkpoints that mark major progress
Task list | to-do list; tasks; checklist; assigning tasks | List of work items
Execution | implementation; executing; executing phase; launch | Carrying out the plan
#R
Scope | project scope; scope statement; scope of work; statement of work | Boundaries of the work
Project management app | trello; asana; monday.com; notion; jira; clickup | Software for assigning and tracking tasks
Agile | agile methodology; agile project management | Short, adaptive work cycles
Monitoring | monitoring and controlling; tracking progress; tracking; monitor and control; progress tracking | Comparing progress with the plan
Communication | communication plan; status updates; meetings | Keeping people informed
Evaluation | review; closing; project closure; closure; post-project evaluation; closeout | Judging results at the end
Resources | resource allocation; materials; resource management; resource planning | People, money and equipment
Delegation | delegating; roles and responsibilities; assigning roles; delegate | Assigning work to others
Risk management | risk assessment; risk register; risks; risk analysis | Planning for what could go wrong
#S
Stakeholders | stakeholder; stakeholder analysis; client; sponsor; project sponsor | People affected by the project
Initiation | initiating; initiation phase; project initiation | First phase: define and approve
Scrum | scrum master; daily scrum | Agile method with fixed roles
Deliverables | deliverable; output; outputs | Tangible results produced
Kanban board | kanban | Columns showing work status
Kickoff meeting | kick-off; kickoff; kick off meeting | First meeting that aligns everyone
Scope creep | | Uncontrolled growth of the work
Project charter | charter | Document that authorizes the project
Flowchart | flow chart; process map | Diagram of steps
Spreadsheet | excel; google sheets; microsoft excel | Grid for tracking tasks and costs
Calendar | google calendar; shared calendar; planner | Shared view of dates
#I
Critical path | critical path method; CPM; critical path analysis | Longest chain of dependent tasks
Sprint | sprints; sprint planning; iteration | Fixed short work period
Waterfall | waterfall method; waterfall model; waterfall methodology | Phases completed in strict order
Contingency plan | backup plan; contingency; plan B; contingency planning | Alternative if things go wrong
Lessons learned | post-mortem; retrospective; debrief; after action review | Review of what to improve
Microsoft Project | MS project; smartsheet; basecamp | Dedicated scheduling software
#D
Work breakdown structure | WBS | Hierarchy that splits work into parts
RACI matrix | RACI; RACI chart; responsibility assignment matrix | Responsible, accountable, consulted, informed
PERT chart | PERT; program evaluation and review technique | Network diagram with time estimates
Triple constraint | iron triangle; project management triangle | Scope, time and cost
Earned value management | earned value; EVM; earned value analysis | Compares work done with cost
Slack time | float; slack; total float | Delay allowed without moving the end date
Burndown chart | burn down chart; burndown | Work remaining over time
Dependencies | dependency; predecessor; task dependencies | Tasks that rely on other tasks
Gold plating | crashing; fast tracking; crash the schedule | Adding extras nobody requested
`),
  definePrompt(
    {
      id: "bm-hr-functions", cluster: "BM",
      text: "Name something a human resources department does",
      clue: "human resource|hr & function|do|task|duty|responsib|activity|job|department|role|handle",
      optional: "employees, employee, staff, management, conduct, handle, new",
    },
    `
#C
Hiring | hire; recruiting; recruitment; recruit; hire people | Filling open positions
Firing | terminate; termination; fire; layoffs; fire people; lay off | Ending employment
Training | train; employee training; training and development; staff training | Building job skills
Payroll | pay employees; paychecks; paying employees | Issuing wages
Interviewing | interviews; interview; job interviews; interview candidates | Meeting candidates
#A
Benefits administration | benefits; employee benefits; manage benefits; health insurance; benefits management | Managing insurance and leave plans
Conflict resolution | resolve conflicts; mediation; solving conflicts; conflict management; workplace conflict | Settling workplace disputes
Onboarding | orientation; new hire orientation; new employee orientation | Introducing new hires
Handling complaints | complaints; harassment complaints; employee complaints; grievances; harassment | Receiving and resolving concerns
Performance reviews | performance evaluations; evaluations; performance appraisal; performance management; employee evaluation | Rating work and giving feedback
#R
Background checks | background check; reference checks; checking references | Verifying a candidate's history
Employee relations | employee satisfaction; morale; employee morale; employee engagement; company culture | Keeping the workplace positive
Writing job descriptions | job descriptions; job posting; job postings; job description; posting jobs; job listings | Defining duties and requirements
Compensation | setting salaries; wages; salaries; compensation planning; pay scale; raises | Deciding pay levels
Scheduling | staffing; schedules; work schedules; workforce scheduling | Assigning people to shifts
Workplace safety | safety; OSHA compliance; safety training; health and safety | Preventing injury and illness
Discipline | disciplinary action; write-ups; progressive discipline; discipline employees | Correcting misconduct
Creating policies | company policies; policies; employee handbook; policy; handbook; enforce policies | Setting workplace rules
Reviewing resumes | screening applicants; screening; resume screening; reviewing applications; applications | Narrowing the applicant pool
#S
Legal compliance | compliance; labor law compliance; employment law; labor laws | Following employment laws
Promotions | promoting; transfers; promote employees; promotion | Moving people to new roles
Record keeping | employee records; personnel files; recordkeeping; maintaining records; paperwork | Maintaining personnel files
Diversity and inclusion | DEI; diversity; diversity training; inclusion; diversity equity and inclusion | Building a fair workplace
Exit interviews | exit interview; offboarding; off-boarding | Learning why people leave
Team building | team building activities; company events; employee recognition; recognition; employee of the month | Strengthening working relationships
Leave management | time off requests; PTO; approving time off; family leave; vacation requests | Tracking absences
Career development | professional development; employee development; talent development; mentoring; leadership development | Preparing people to advance
Retention | employee retention; reducing turnover; turnover | Keeping good employees
#I
Workforce planning | human resource planning; HR planning; staffing needs; workforce analysis | Forecasting staffing needs
Labor relations | union negotiations; collective bargaining; unions; negotiating with unions; labor negotiations | Working with unions
Salary negotiation | job offers; making job offers; job offer; extend job offers | Agreeing on pay with a candidate
Drug testing | drug tests; drug test; pre-employment testing; skills test | Screening for substances
Wellness programs | wellness; employee assistance program; EAP; mental health | Supporting employee health
Verifying work eligibility | I-9; I-9 forms; E-Verify; I9 verification; visa sponsorship; form I-9 | Confirming the right to work
#D
Succession planning | succession plan; succession | Preparing future leaders
Job analysis | job evaluation; job design; job enrichment | Studying the duties of a role
HRIS management | HRIS; HR software; workday; HR information system | Running people-data software
Outplacement services | outplacement; severance; severance packages | Helping laid-off workers find jobs
Investigations | workplace investigations; internal investigations; investigate harassment | Fact-finding on misconduct
Employer branding | campus recruiting; job fairs; job fair; college recruiting; career fairs | Promoting the firm as a workplace
Pay equity audit | HR audit; compensation analysis; salary survey; salary benchmarking | Checking pay for fairness
`),
  definePrompt(
    {
      id: "bm-employment-law", cluster: "BM", level: "advanced",
      text: "Name a law, agency or court case that affects U.S. businesses or workers",
      clue: "law|act|agenc|regulat|legislation|government|court case & business|worker|employ|labor|compan|consumer|affect",
      optional: "act, law, the, laws",
      dynamic: [names("Clean Air Act, Clean Water Act, Robinson-Patman Act, Right-to-work laws, Do Not Call Registry, Telemarketing Sales Rule, CCPA, GDPR, Munn v. Illinois, Truth in Lending Act, Fair Credit Reporting Act, Equal Credit Opportunity Act, Glass-Steagall Act, Securities Act of 1933, Securities Exchange Act of 1934, Uniform Commercial Code, NAFTA, USMCA, Smoot-Hawley Tariff Act, Tax Cuts and Jobs Act, CHIPS Act, Inflation Reduction Act, JOBS Act, Hart-Scott-Rodino Act, Celler-Kefauver Act, Magnuson-Moss Warranty Act, Nutrition Labeling and Education Act, Pure Food and Drug Act, Interstate Commerce Act, Davis-Bacon Act, Walsh-Healey Act, Norris-LaGuardia Act, Landrum-Griffin Act, Immigration Reform and Control Act, Digital Millennium Copyright Act, Copyright Act, Department of Justice, Department of Commerce, Department of Transportation, Federal Reserve, FDIC, Federal Aviation Administration, FAA, TSA, ATF, Lochner v. New York, Muller v. Oregon, Dartmouth College v. Woodward, Gibbons v. Ogden, McCulloch v. Maryland, Workers' compensation laws, Unemployment insurance, Civil Rights Act of 1991, Rehabilitation Act, Fair Housing Act, FERPA, Gramm-Leach-Bliley Act, Affirmative action, Consumer Product Safety Act, Fair Packaging and Labeling Act", "Federal or state rule, agency or case affecting business.", undefined, 0.006)],
    },
    `
#C
Occupational Safety and Health Administration | OSHA; occupational safety and health act | Sets workplace safety rules
Minimum wage | minimum wage law; federal minimum wage | Lowest legal hourly pay
Americans with Disabilities Act | ADA | 1990 law barring disability discrimination
Equal Employment Opportunity Commission | EEOC; equal employment opportunity | Enforces job discrimination laws
Internal Revenue Service | IRS | Federal tax agency
#A
Civil Rights Act of 1964 | civil rights act; title VII; title 7 | Bans discrimination by race, color, religion, sex, origin
Family and Medical Leave Act | FMLA; family medical leave act | Up to 12 weeks of unpaid protected leave
Food and Drug Administration | FDA | Regulates food, drugs and cosmetics
Federal Trade Commission | FTC | Stops unfair and deceptive practices
Fair Labor Standards Act | FLSA | Set minimum wage, overtime and child labor rules
#R
Sherman Antitrust Act | sherman act; antitrust laws; antitrust | First federal antitrust law, 1890
Equal Pay Act | equal pay act of 1963 | Requires equal pay for equal work
Securities and Exchange Commission | SEC | Regulates securities markets
Environmental Protection Agency | EPA | Enforces pollution law
Child labor laws | child labor; child labor law | Limit work by minors
Affordable Care Act | ACA; obamacare | 2010 health insurance reform
Sarbanes-Oxley Act | SOX; sarbanes oxley | 2002 financial reporting reform
Department of Labor | DOL; labor department; US department of labor | Oversees wage and hour law
Small Business Administration | SBA | Supports small firms and guarantees loans
#S
National Labor Relations Act | wagner act; NLRA | Protects the right to organize
Clayton Act | clayton antitrust act | 1914 law strengthening antitrust
Age Discrimination in Employment Act | ADEA; age discrimination act; age discrimination | Protects workers 40 and older
HIPAA | health insurance portability and accountability act | Protects medical privacy
COBRA | consolidated omnibus budget reconciliation act | Continues health coverage after a job ends
Consumer Product Safety Commission | CPSC | Recalls dangerous products
Federal Communications Commission | FCC | Regulates broadcast and telecom
Dodd-Frank Act | dodd frank | 2010 financial reform
National Labor Relations Board | NLRB | Runs union elections
Social Security Act | social security; social security administration | 1935 retirement and jobless benefits
US Patent and Trademark Office | USPTO; patent and trademark office; patent office | Grants patents and trademarks
Department of Agriculture | USDA; US department of agriculture | Inspects meat and supports farms
#I
Employee Retirement Income Security Act | ERISA | Protects pension and benefit plans
Taft-Hartley Act | taft hartley; labor management relations act | 1947 law limiting unions
CAN-SPAM Act | can spam | Rules for commercial email
Pregnancy Discrimination Act | pregnant workers fairness act; PWFA | Bars pregnancy discrimination
Consumer Financial Protection Bureau | CFPB | Oversees consumer finance
#D
WARN Act | worker adjustment and retraining notification act | 60 days' notice of mass layoffs
Lilly Ledbetter Fair Pay Act | lilly ledbetter act; lilly ledbetter | 2009 law extending time to sue over pay
Lanham Act | lanham | Federal trademark statute of 1946
Foreign Corrupt Practices Act | FCPA | Bans bribery of foreign officials
Citizens United v. FEC | citizens united | 2010 case on corporate political spending
Uniformed Services Employment and Reemployment Rights Act | USERRA | Protects jobs of service members
Children's Online Privacy Protection Act | COPPA | Limits data collection from under-13s
Genetic Information Nondiscrimination Act | GINA | Bars use of genetic data in hiring
Standard Oil v. United States | standard oil case; standard oil | 1911 case that broke up Standard Oil
`),
  definePrompt(
    {
      id: "bm-soft-skills", cluster: "BM",
      text: "Name a skill or quality employers look for",
      clue: "skill|quality|qualit|trait|attribute|characteristic & employ|work|job|hire|career|professional|leader|good",
      optional: "skills, skill, being, good, ability, strong",
    },
    `
#C
Communication | communication skills; communicating; good communicator; speaking | Sharing ideas clearly
Teamwork | team player; working with others; collaboration; collaborative | Working well with others
Leadership | leader; leadership skills | Guiding others toward a goal
Hard-working | work ethic; hard worker; hardworking; strong work ethic; hard work | Steady effort
Time management | punctuality; punctual; on time; being on time | Using time well
#A
Problem solving | problem solver; problem-solving skills | Finding workable solutions
Organization | organized; organizational skills; organizational | Keeping work in order
Responsibility | responsible; accountable; accountability | Owning your duties
Reliability | reliable; dependable; dependability | Doing what you promise
Honesty | honest; integrity; trustworthy; trustworthiness; ethical | Being truthful and fair
#R
Critical thinking | analytical skills; analytical; analytical thinking; analysis | Judging information carefully
Creativity | creative; innovation; innovative; creative thinking | Producing new ideas
Adaptability | flexible; flexibility; adaptable | Adjusting to change
Positive attitude | positivity; optimistic; enthusiasm; enthusiastic; friendly; optimism | Staying upbeat
Experience | work experience; previous experience | Time spent in similar work
Confidence | confident; self-confidence | Belief in your ability
Education | degree; college degree; knowledge; intelligence; smart | Schooling and knowledge
Motivation | self-motivated; motivated; driven; ambition; ambitious; drive; self motivation | Inner push to achieve
Computer skills | technology skills; computer literacy; excel; microsoft office; technical skills; tech savvy | Comfort with software
#S
Customer service | customer service skills; people skills; interpersonal skills; social skills | Meeting customer needs
Attention to detail | detail-oriented; detail oriented; accuracy | Catching small errors
Initiative | self-starter; proactive; self starter; takes initiative | Acting without being told
Professionalism | professional; professional appearance; appearance; good appearance | Appropriate conduct and dress
Active listening | listening; listening skills; good listener | Full attention to a speaker
Decision making | decision-making; decisive; decisiveness | Choosing well under pressure
Patience | patient; calm; composure; calm under pressure | Staying calm
Multitasking | multitask; ability to multitask; prioritization; prioritizing | Handling several tasks
Respect | respectful; courteous; politeness; polite; manners | Valuing other people
Loyalty | loyal; commitment; dedication; dedicated; committed | Staying committed
#I
Emotional intelligence | EQ; empathy; empathetic; self-awareness; compassion | Understanding emotions
Bilingual | foreign language; speaks multiple languages; multilingual; languages; second language | Speaking more than one language
Public speaking | presentation skills; presenting; presentation | Speaking to groups
Negotiation | persuasion; persuasive; negotiation skills; negotiating | Reaching agreement
Conflict resolution | conflict management; mediation | Settling disagreements
Resilience | perseverance; persistence; grit; determination; determined | Recovering from setbacks
#D
Cultural awareness | cultural competence; cultural sensitivity; global awareness; cultural intelligence | Respecting other cultures
Coachability | coachable; willingness to learn; eager to learn; teachable; open to feedback; quick learner | Accepting and using feedback
Data literacy | data analysis; numeracy; math skills; AI literacy; prompt engineering | Reading and using data
Strategic thinking | visionary; big picture thinking; strategic planning; vision | Planning for the long term
Resourcefulness | resourceful | Doing much with little
Stress management | work under pressure; working under pressure; works well under pressure; stress tolerance | Performing under pressure
Curiosity | curious; intellectual curiosity; inquisitive | Wanting to learn why
Discretion | confidentiality; tact; diplomacy; tactful | Handling sensitive matters carefully
Networking | networking skills; relationship building; building relationships; well-connected | Building useful contacts
`),
];
