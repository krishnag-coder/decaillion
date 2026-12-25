import { definePrompt, rule } from "../define";

/** Facts verified December 2026; sources are listed in CLAUDE.md. */
export const DECA_CULTURE = [
  definePrompt(
    {
      id: "dc-host-cities", cluster: "DECA", blitz: true,
      text: "Name a city that has hosted, or is booked to host, a DECA conference (ICDC, Collegiate ICDC, national or regional)",
      clue: "cit|host|location|place|destination & deca|icdc|conference|competition|nationals",
    },
    `
#C
Orlando | orlando florida; orlando fl | ICDC host in 2023 and 2025; booked for 2028 and 2031 | Southeast
Atlanta | atlanta georgia; atlanta ga; ATL | ICDC host in 2014, 2018, 2022 and 2026 | Southeast
Anaheim | anaheim california; anaheim ca | ICDC host in 2024; booked for 2027 and 2030 | West
Nashville | nashville tennessee; nashville tn | ICDC host in 2016 | Southeast
#A
Louisville | louisville kentucky; louisville ky | ICDC 2010; Collegiate ICDC and Power Trip 2026 | Southeast
Salt Lake City | salt lake; SLC; salt lake city utah | ICDC host in 2002 and 2012 | West
San Francisco | san francisco california; SF; san fran | Booked for ICDC 2029; Collegiate ICDC 2025 | West
Washington, D.C. | washington dc; DC; washington; district of columbia | Collegiate ICDC host in 2016 and 2018 | Northeast
#R
New York City | new york; NYC; new york new york; manhattan | Home of DECA's career conferences since 1982 | Northeast
Charlotte | charlotte north carolina; charlotte nc | Ultimate DECA Power Trip 2024 | Southeast
Austin | austin texas; austin tx | Collegiate ICDC 2024 and 2027; Power Trip 2028 | Southwest
Dallas | dallas texas; dallas tx | ICDC host in 2006 | Southwest
Phoenix | phoenix arizona; phoenix az | Emerging Leader Summit 2025; WRLC 2013 and 2017 | Southwest
#S
Memphis | memphis tennessee; memphis tn | First Interstate Conference, April 1947 | Southeast
Denver | denver colorado; denver co | National conference host in 1991 | West
Seattle | seattle washington; seattle wa | Western Region conference host in 2016 | West
St. Louis | saint louis; st louis missouri; st louis mo | 1948 conference that adopted the DECA name; also 1995 | Midwest
Baltimore | baltimore maryland; baltimore md | Collegiate ICDC host in 2022 | Northeast
Arlington | arlington virginia; arlington va | Ultimate DECA Power Trip 2025 | Northeast
#I
Detroit | detroit michigan; detroit mi | National conference host in 1994 | Midwest
Minneapolis | minneapolis minnesota; minneapolis mn | Record Central Region conference in 1996 | Midwest
Milwaukee | milwaukee wisconsin; milwaukee wi | Central Region conference host in 2022 | Midwest
San Diego | san diego california; san diego ca | Western Region conference host | West
San Jose | san jose california; san jose ca | National conference host in 1990 | West
#D
Scottsdale | scottsdale arizona; scottsdale az | Western Region conference host in 2021 | Southwest
Bellevue | bellevue washington; bellevue wa | Hosted the last Western Region conference, 2024 | West
Columbus | columbus ohio; columbus oh | National conference host in 1958 | Midwest
Madison | madison wisconsin; madison wi | Central Region conference host in 2014 | Midwest
Tysons | tysons virginia; tysons corner; tysons va | Emerging Leader Summit 2026 | Northeast
St. Paul | saint paul; st paul minnesota; st paul mn | First Central Region conference, 1968 | Midwest
`),
  definePrompt(
    {
      id: "dc-events", cluster: "DECA", blitz: true,
      text: "Name a high school DECA competitive event",
      clue: "event|series|competition|contest|role-play|role play|compet & deca|high school|competitive|icdc|conference|student|name",
      optional: "event, series, plan, the, team, decision, making",
    },
    `
#C
Principles of Marketing | PMK; POM | First-year role-play in marketing | Principles
Principles of Business Management and Administration | PBM; principles of business; principles of business management; principles of management | First-year role-play in management | Principles
Principles of Finance | PFN | First-year role-play in finance | Principles
Principles of Hospitality and Tourism | PHT; principles of hospitality | First-year role-play in hospitality | Principles
Sports and Entertainment Marketing Series | SEM; sports and entertainment marketing; sports marketing; sports entertainment | Individual role-play in sports and events | Individual series
#A
Personal Financial Literacy | PFL; personal finance | Role-play on managing personal money | Personal financial literacy
Marketing Management Team Decision Making | MTDM; marketing management; marketing team decision making; marketing management team | Two-person marketing case | Team decision making
Entrepreneurship Series | ENT; entrepreneurship | Individual role-play on running a venture | Individual series
Hospitality Services Team Decision Making | HTDM; hospitality services; hospitality team decision making; hospitality services team | Two-person hospitality case | Team decision making
Sports and Entertainment Marketing Team Decision Making | STDM; sports team decision making; sports and entertainment team decision making | Two-person sports and entertainment case | Team decision making
Retail Merchandising Series | RMS; retail merchandising; retail | Individual retail role-play | Individual series
#R
Principles of Entrepreneurship | PEN | First-year role-play in entrepreneurship | Principles
Business Finance Series | BFS; business finance | Individual finance role-play | Individual series
Accounting Applications Series | ACT; accounting applications; accounting | Individual accounting role-play | Individual series
Human Resources Management Series | HRM; human resources management; human resources; human resource management | Individual HR role-play | Individual series
Apparel and Accessories Marketing Series | AAM; apparel and accessories; apparel and accessories marketing; fashion | Individual fashion marketing role-play | Individual series
Food Marketing Series | FMS; food marketing | Individual food industry role-play | Individual series
Quick Serve Restaurant Management Series | QSRM; quick serve restaurant management; quick serve; quick serve restaurant | Individual fast-food management role-play | Individual series
Hotel and Lodging Management Series | HLM; hotel and lodging; hotel and lodging management | Individual hotel management role-play | Individual series
Restaurant and Food Service Management Series | RFSM; restaurant and food service; restaurant and food service management | Individual restaurant role-play | Individual series
Automotive Services Marketing Series | ASM; automotive services; automotive services marketing; automotive | Individual automotive role-play | Individual series
#S
Marketing Communications Series | MCS; marketing communications | Individual promotion role-play | Individual series
Business Services Marketing Series | BSM; business services marketing; business services | Individual services marketing role-play | Individual series
Business Law and Ethics Team Decision Making | BLTDM; business law and ethics; business law; business law team decision making | Two-person law and ethics case | Team decision making
Travel and Tourism Team Decision Making | TTDM; travel and tourism; travel and tourism team | Two-person travel case | Team decision making
Entrepreneurship Team Decision Making | ETDM; entrepreneurship team | Two-person venture case | Team decision making
Financial Services Team Decision Making | FTDM; financial services; financial team decision making; financial services team | Two-person finance case | Team decision making
Buying and Merchandising Team Decision Making | BTDM; buying and merchandising; buying and merchandising team | Two-person retail buying case | Team decision making
Professional Selling | PSE; professional selling event | Prepared sales presentation | Selling and consulting
Start-Up Business Plan | ESB; startup business plan; start up; start-up | Proposal for a new business | Entrepreneurship plans
Independent Business Plan | EIB; independent business | Comprehensive plan for a new business | Entrepreneurship plans
Innovation Plan | EIP; innovation | Concept pitch for a new idea | Entrepreneurship plans
Integrated Marketing Campaign-Product | IMCP; integrated marketing campaign product; IMC product | Campaign for a product | Marketing campaigns
#I
Franchise Business Plan | EFB; franchise business; franchise | Proposal to open a franchise unit | Entrepreneurship plans
International Business Plan | IBP; international business | Plan for a venture abroad | Entrepreneurship plans
Business Growth Plan | EBG; business growth | Expansion plan for a member-owned business | Entrepreneurship plans
Financial Consulting | FCE; financial consulting event | Prepared advice to a finance client | Selling and consulting
Hospitality and Tourism Professional Selling | HTPS; hospitality professional selling; hospitality and tourism selling | Prepared hospitality sales presentation | Selling and consulting
Integrated Marketing Campaign-Event | IMCE; integrated marketing campaign event; IMC event | Campaign for an event | Marketing campaigns
Integrated Marketing Campaign-Service | IMCS; integrated marketing campaign service; IMC service | Campaign for a service | Marketing campaigns
Community Giving Project | PMCG; community giving | Project that raises money or resources for a cause | Project management
Community Awareness Project | PMCA; community awareness | Project that raises awareness of an issue | Project management
Stock Market Game | SMG; the stock market game | Online investing simulation | Online events
Financial Literacy Project | PMFL; financial literacy | Project that teaches money skills | Project management
Business Solutions Project | PMBS; business solutions | Project that solves a company's problem | Project management
Career Development Project | PMCD; career development | Project that promotes careers | Project management
Sales Project | PMSP; sales | Project that raises funds through sales | Project management
Virtual Business Challenge-Sports | VBCSP; virtual business challenge; VBC; VBC sports; virtual business challenge sports | Online stadium simulation | Online events
#D
Business Services Operations Research | BOR; business operations research; operations research | Research study of a service business | Operations research
Buying and Merchandising Operations Research | BMOR; buying and merchandising research | Research study of a retail business | Operations research
Finance Operations Research | FOR; finance research | Research study of a finance business | Operations research
Hospitality and Tourism Operations Research | HTOR; hospitality operations research | Research study of a hospitality business | Operations research
Sports and Entertainment Marketing Operations Research | SEOR; sports and entertainment operations research; sports operations research | Research study of a sports business | Operations research
Virtual Business Challenge-Accounting | VBCAC; VBC accounting | Online accounting simulation | Online events
Virtual Business Challenge-Entrepreneurship | VBCEN; VBC entrepreneurship | Online venture simulation | Online events
Virtual Business Challenge-Fashion | VBCFA; VBC fashion | Online fashion business simulation | Online events
Virtual Business Challenge-Hotel Management | VBCHM; VBC hotel; VBC hotel management; virtual business challenge hotel | Online hotel simulation | Online events
Virtual Business Challenge-Personal Finance | VBCPF; VBC personal finance | Online personal finance simulation | Online events
Virtual Business Challenge-Restaurant | VBCRS; VBC restaurant | Online restaurant simulation | Online events
Virtual Business Challenge-Retail | VBCRT; VBC retail | Online retail simulation | Online events
`),
  definePrompt(
    {
      id: "dc-associations", cluster: "DECA", blitz: true,
      text: "Name a U.S. state, U.S. territory or Canadian province with a DECA chartered association",
      clue: "state|territor|province|association|place|location|region & deca|chapter|charter|us|united states|north america|association",
      optional: "deca, association, state",
    },
    `
#C
California | CA; cali; calif | Western Region association | West
Texas | TX | Charter member in 1948 | South
New York | NY | North Atlantic association | Northeast
Florida | FL | Southern association | South
#A
Georgia | GA | Charter member in 1948 | South
Colorado | CO | Western association | West
Washington | WA; washington state | Charter member in 1948 | West
New Jersey | NJ | North Atlantic association | Northeast
Massachusetts | MA; mass | North Atlantic association | Northeast
Arizona | AZ | Western association | West
#R
Michigan | MI | Charter member in 1948 | Midwest
Virginia | VA | Charter member; home of DECA headquarters | South
North Carolina | NC | Charter member in 1948 | South
Ohio | OH | Charter member in 1948 | Midwest
Pennsylvania | PA | North Atlantic association | Northeast
Illinois | IL | Central association | Midwest
Minnesota | MN | Central association | Midwest
Ontario | | Large Canadian association | Canada and territories
Tennessee | TN | Charter member in 1948 | South
Wisconsin | WI | Central association | Midwest
#S
Utah | UT | Charter member in 1948 | West
Missouri | MO | Charter member in 1948 | Midwest
Indiana | IN | Charter member in 1948 | Midwest
Nevada | NV | Western association | West
Oregon | OR | Western association | West
Maryland | MD | Southern-area association | South
Connecticut | CT; conn | North Atlantic association | Northeast
South Carolina | SC | Charter member in 1948 | South
Kentucky | KY | Charter member in 1948 | South
Iowa | IA | Central association | Midwest
Kansas | KS | Charter member in 1948 | Midwest
Alabama | AL | Southern association | South
Louisiana | LA | Charter member in 1948 | South
Nebraska | NE | Chartered in 1957 | Midwest
Oklahoma | OK | Charter member in 1948 | South
#I
Arkansas | AR | Charter member in 1948 | South
Mississippi | MS | Southern association | South
Idaho | ID | Western association | West
Hawaii | HI | Pacific island association | West
New Mexico | NM | Western association | West
Maine | ME | North Atlantic association | Northeast
New Hampshire | NH | North Atlantic association | Northeast
Rhode Island | RI | North Atlantic association | Northeast
British Columbia | BC | Western Canadian association | Canada and territories
Delaware | DE | Small Atlantic association | South
Montana | MT | Western association | West
Alaska | AK | Northernmost US association | West
North Dakota | ND | Central association | Midwest
#D
South Dakota | SD | Central association | Midwest
Vermont | VT | North Atlantic association | Northeast
West Virginia | WV | Appalachian association | South
Wyoming | WY | Western association | West
Puerto Rico | PR | Caribbean US territory | Canada and territories
Guam | GU | Pacific US territory | Canada and territories
Alberta | AB | Western Canadian association | Canada and territories
`),
  definePrompt(
    {
      id: "dc-role-play", cluster: "DECA",
      text: "Name something a competitor should do during a DECA role-play",
      clue: "role-play|role play|judge|compet|present|roleplay & tip|do|way|thing|success|win|impress|strateg|advice|score|step|deca|technique",
      optional: "your, the, a, with, good, use, using, be, being, judge, to",
    },
    `
#C
Make eye contact | eye contact; look at the judge; maintain eye contact | Signals confidence and respect
Shake hands | handshake; firm handshake; shake the judge's hand; hand shake | Professional greeting
Introduce yourself | introduction; say your name; introduce; greet the judge; introducing yourself; greeting | Opens the meeting in character
Speak clearly | speak loudly; clear voice; project your voice; good voice; talk clearly; enunciate; speaking clearly; articulate | Easy to hear and follow
Hit the performance indicators | performance indicators; PIs; cover the performance indicators; address performance indicators; cover all performance indicators; mention performance indicators; talk about the performance indicators; cover all the PIs | Most points come from these
#A
Dress professionally | wear a suit; professional attire; business attire; professional dress; wear a blazer; wear professional attire; look professional; suit; blazer | First impression of professionalism
Smile | smiling; friendly; stay positive; positive attitude | Warm, approachable tone
Be confident | confidence; confident; act confident; show confidence | Trust in your solution
Be creative | creativity; creative ideas; creative solution; innovation; creative; unique ideas; think outside the box; unique solution | Original ideas score higher
Answer questions | answer the judge's questions; answer judges questions; respond to questions; answering questions; answer follow-up questions; answer all questions | Shows depth of understanding
#R
Take notes during prep | notes; write notes; use your prep time; prep time; prepare; read the prompt carefully; plan your presentation; take notes; practice; read the scenario; read the prompt; preparation | Ten minutes of prep for most individual events
Use visuals | draw a chart; make a visual; draw a graph; visual aid; visual aids; draw visuals; create a visual; visuals; show a graph; draw a picture; charts and graphs | Makes the plan concrete
Give examples | real-world examples; use real examples; examples; use statistics; use data; statistics; real life examples; use facts; specific examples | Supports each recommendation
Thank the judge | say thank you; thank you; thank them for their time; thank the judge for their time; thanks; thank judge | Polite close
Stay in character | act in your role; play the role; stay in the role; act like the role; be professional; professionalism; act the part | Treat the judge as your client or boss
Ask questions | ask the judge questions; engage the judge; ask the judge if they have questions; interact with the judge; engage; asking questions; make it a conversation | Turns a speech into a conversation
Explain your solution | solve the problem; recommend a solution; give a solution; present a solution; solution; provide a solution; offer solutions; provide solutions; give solutions | Answers the business problem
Use good posture | posture; sit up straight; good body language; body language; hand gestures; gestures; stand up straight; don't fidget; sit up; use hand gestures | Nonverbal confidence
#S
Summarize at the end | conclusion; recap; strong conclusion; closing statement; summary; summarize; close strong; conclude; give a conclusion; summarize your points | Restates key points
Watch the time | time management; manage time; stay within the time limit; use all your time; manage your time; keep track of time; use the full time; use time wisely; pace yourself | Ten minutes maximum in most events
Define key terms | define terms; explain definitions; explain the performance indicators; define the performance indicators; definitions; define performance indicators; define PIs; define concepts | Proves knowledge before applying it
Use business vocabulary | business terms; business language; marketing terms; key terms; vocabulary; professional language; use business terms; industry terms; terminology; professional vocabulary | Shows cluster knowledge
Discuss costs | budget; return on investment; ROI; mention the budget; explain costs; discuss the budget; include a budget; talk about cost; financials; talk about money; include financials | Makes the plan realistic
Identify the target market | target market; target audience; customer needs; mention target market; talk about the target market; discuss the target market | Shows who the plan serves
Give a timeline | implementation plan; timeline; action plan; next steps; create a timeline; implementation; implementation timeline; provide a timeline | Shows how the plan happens
Stay calm | relax; take a deep breath; don't be nervous; keep calm; breathe; keep your composure; remain calm; don't panic; be calm | Keeps thinking clear
Show enthusiasm | be enthusiastic; enthusiasm; energy; passion; be energetic; be passionate; show passion; have energy; personality; show personality | Makes the judge want your plan
#I
Use an acronym | acronym; catchy slogan; create a slogan; slogan; mnemonic; make an acronym; catchy name; name your plan | Helps the judge remember
Outline your agenda | roadmap; preview your points; give an agenda; overview; agenda; give an overview; provide an overview; outline; organize your ideas; be organized; structure; organization | Tells the judge what is coming
Hand the judge something | give the judge your notes; business card; leave behind; hand the judge your paper; handout; give them your paper; give the judge a copy | A tangible summary
Remember the judge's name | use the judge's name; learn their name; use their name; ask their name; repeat the judge's name; say the judge's name | Builds rapport
Tell a story | personal story; storytelling; share a story; anecdote; make a joke; humor; use humor; personal experience; share personal experience | Makes ideas memorable
#D
Present a SWOT analysis | SWOT; SWOT analysis; do a SWOT analysis; cost-benefit analysis; compare alternatives; alternatives | Shows strategic thinking
Address 21st century skills | 21st century skills; communicate and collaborate; critical thinking; reason effectively; career competencies | Scored on many evaluation forms
Measure results | KPIs; key performance indicators; metrics; measure success; how you'll measure success; evaluate results; set goals; SMART goals; track results | Defines what success looks like
Ask for approval | call to action; ask for the sale; close the deal; ask for their decision; ask for their business; ask for a commitment; close the sale; get approval | Moves the client to a decision
Consider ethics | social responsibility; sustainability; mention risks; address risks; legal considerations; contingency plan; risks; discuss risks; ethics; sustainable | Anticipates objections
Mirror the judge's body language | mirroring; active listening; listen; read the judge; listen to the judge; nod; listen carefully; adapt to the judge | Responds to the other person
Offer a follow-up meeting | schedule a follow-up; follow up; follow-up; set up a follow up meeting; offer to follow up; schedule a meeting | Continues the business relationship
`),
  definePrompt(
    {
      id: "dc-packing", cluster: "DECA",
      text: "Name something a DECA member would bring or wear to a conference",
      clue: "pack|bring|wear|suitcase|bag|carry|luggage|outfit|dress & deca|conference|icdc|competition|compet|trip|travel|state|business",
      optional: "a, your, professional, business, extra, dress",
    },
    `
#C
Suit | suit jacket; pantsuit; professional attire; business attire; professional clothes; business professional; business clothes; formal clothes; suits; business suit | Standard professional dress
Blazer | deca blazer; jacket; navy blazer; sport coat; blue blazer; blazers | Long-time symbol of DECA competition
Tie | ties; necktie; bow tie | Common with a dress shirt
Dress shoes | heels; shoes; loafers; flats; high heels; oxfords; comfortable shoes | Closed-toe professional shoes
Phone | cell phone; smartphone; cellphone; iphone | Schedule, photos and contacts
#A
Calculator | calculators | Allowed for the exam and role-plays
Name badge | badge; name tag; lanyard; nametag; conference badge; badge and lanyard; ID badge | Required for entry to sessions
Trading pins | pins; state pins; pin; deca pins; trade pins; lapel pins; deca pin | Swapped between associations at ICDC
Pencil | pencils; pen; pens; pens and pencils | For exams and prep notes
Money | cash; wallet; credit card; debit card; spending money; purse | Meals and souvenirs
#R
Dress shirt | button-down shirt; blouse; button up; collared shirt; white shirt; button up shirt; button down; polo; shirt | Worn under a jacket
Laptop | computer; ipad; tablet; chromebook | For prepared event presentations
Phone charger | charger; portable charger; power bank; chargers; battery pack; charging cable | Keeps devices running on long days
Dress pants | slacks; skirt; pencil skirt; trousers; pants; khakis | Professional bottoms
Water bottle | water; hydro flask; stanley | Hydration on long days
Business cards | business card; resume; resumes; portfolio | Networking tools
Notebook | notepad; paper; padfolio; planner; folder; note cards; notes; index cards; clipboard; binder | For session and prep notes
Snacks | food; granola bars; gum; mints; candy; granola bar | Energy between sessions
Belt | watch; belts; wristwatch; cufflinks | Finishes the outfit
Pajamas | casual clothes; sweatpants; change of clothes; comfy clothes; pjs; hoodie; sweatshirt; jeans; underwear; clothes | For the hotel
#S
Written entry | written report; written event; prepared event; printed paper; presentation; written plan; written project; business plan | Document for prepared events
Presentation board | poster board; trifold; tri-fold; props; samples; visual aids; prototype; visuals; poster; display board | Visuals for a prepared presentation
Study materials | flashcards; study guide; performance indicator sheet; practice tests; practice exams; practice role plays; practice test; flash cards; performance indicators | Last-minute review
Photo ID | ID; student ID; drivers license; driver's license; school ID; identification | Needed for testing and travel
Toiletries | toothbrush; deodorant; makeup; hairspray; toothpaste; hair products; hygiene products; shampoo; cologne; perfume; hairbrush | Personal care items
Chapter t-shirt | deca shirt; chapter shirt; state t-shirt; deca t-shirt; t-shirt; t-shirts; state shirt; spirit wear; state apparel; deca merch | Worn to opening sessions
Suitcase | luggage; backpack; bag; garment bag; duffel bag; carry-on; tote bag; suit case; bags | Carries everything
Headphones | airpods; earbuds; earphones; music | For travel and focus
Socks | dress socks; tights; pantyhose; stockings; black socks; nylons | Completes professional attire
#I
Sticky notes | highlighter; highlighters; post-its; markers; colored pencils; post it notes; pencil sharpener; eraser | Mark up practice cases
Permission slip | medical form; consent form; conference forms; paperwork; code of conduct form; medical release; permission form; insurance card | Required by most chapters
Medication | medicine; band-aids; first aid kit; allergy medicine; tylenol; advil; bandaids; contacts; glasses; ibuprofen | Health needs on the road
Swimsuit | sunglasses; sunscreen; bathing suit; shorts; swim suit; hat; beach towel | Host cities are often warm
Iron | steamer; lint roller; wrinkle release spray; ironing board; lint brush; travel steamer; wrinkle spray | Keeps a suit sharp
Conference program | agenda; schedule; conference app; deca app; map; conference schedule; itinerary; deca events app | Times and rooms
#D
Confidence | positive attitude; good attitude; smile; enthusiasm; team spirit; good luck charm; lucky charm | The judge notices first
Safety pins | sewing kit; tide pen; tide to go; stain remover; bobby pins; hair ties; fashion tape; needle and thread; emergency kit; stain stick | Quick wardrobe fixes
HDMI adapter | extension cord; USB drive; flash drive; dongle; adapter; clicker; presentation remote; HDMI cable; power strip; thumb drive; USB; presentation clicker | Backup for a presentation
State flag | pompoms; spirit gear; cowbell; thundersticks; light-up accessories; noise makers; beads; glow sticks; costume; flag; noisemakers; cowboy hat | Shows association spirit
Pin towel | pin lanyard; pin bag; pin board; pin book; pin album; pin case; pin banner | Displays a pin collection
Thank-you notes | thank you cards; gifts for judges; thank you card; stationery; gift for advisor; advisor gift; thank you note | Appreciation for judges and advisors
Moleskin blister pads | sneakers; flip flops; slippers; blister pads; insoles; tennis shoes; foldable flats; running shoes; walking shoes | Saves feet between sessions
Playing cards | board games; deck of cards; uno; speaker; card games; games; cards; camera; bluetooth speaker | Downtime at the hotel
`),
  definePrompt(
    {
      id: "dc-people", cluster: "DECA",
      text: "Name an officer, role or person you'd find in DECA",
      clue: "officer|role|position|people|person|leader|member|title|job|who & deca|chapter|conference|icdc|organization|student",
      optional: "deca, chapter, officer, member, the, of, state",
    },
    `
#C
President | chapter president; club president | Leads the chapter
Vice president | VP; chapter vice president | Supports the president
Advisor | chapter advisor; teacher; adviser; deca advisor; teachers | Teacher who guides the chapter
Judge | judges; business judge; volunteer judge | Business professional who scores events
Treasurer | VP of finance; vice president of finance; finance officer | Manages chapter money
#A
Secretary | recording secretary | Keeps minutes and records
Competitor | contestant; participant; competitors; student competitor | Member who competes
Member | members; students; student; chapter member; student member | Paid student member
State officer | state officers; state president; state vice president; association officer; association president | Elected leader of an association
Chaperone | parent; parents; chaperones; parent volunteer; volunteer; volunteers | Adult who supervises trips
#R
Vice president of marketing | VP of marketing; marketing officer; social media officer; public relations officer; VP of communications; reporter; vice president of communications; social media manager; director of marketing; public relations; historian | Promotes the chapter
Vice president of career development | VP of career development; VP of competition; competition officer; VP of competitive events; competitive events officer; director of competitive events; career development | Prepares members to compete
Vice president of hospitality | VP of hospitality; hospitality officer; event coordinator; VP of events; events coordinator; director of hospitality; social chair | Plans chapter events
Vice president of leadership | VP of leadership; leadership officer | Runs leadership development
Glass winner | international champion; ICDC winner; ICDC champion; champion; first place winner; winner; national champion; winners; glass trophy winner | First place at ICDC
Finalist | ICDC finalist; top ten finalist; top 10; top ten; finalists; semifinalist | Advances to the final round
Speaker | keynote speaker; guest speaker; motivational speaker; emcee; keynote; host; speakers | Addresses general sessions
Alumni | alumnus; alumni member; former member; alum; deca alumni | Graduates who stay involved
Guest | business partner; business partners; sponsors; corporate partner; recruiter; national partner; business professional; business leader | Company that supports DECA
#S
Executive officer | international officer; national officer; national officers; executive president; national president; international president; high school division president; executive council; international officers | Elected leader of a DECA division
Regional officer | district officer; region vice president; district president; regional vice president; district representative; regional representative; region vice president; area officer; district vice president | Leads a region or district
Executive director | frank peterson; CEO; chief executive | Leads DECA Inc.'s staff
State advisor | state director; association director; state adviser; executive director of the state; association advisor; state executive director | Manages an association
Vice president of community service | community service officer; community service chair; fundraising officer; VP of fundraising; VP of community service; fundraising chair; service chair; philanthropy officer | Leads service projects
Vice president of membership | membership director; membership officer; recruitment officer; VP of membership; membership chair; recruitment chair | Recruits members
Parliamentarian | sergeant at arms; sergeant-at-arms | Keeps meetings orderly
Teammate | partner; team member; role-play partner; TDM partner; event partner; teammates | Shares a team event
School store manager | SBE manager; school-based enterprise manager; school store employee; store manager; SBE worker; SBE CEO | Runs the school-based enterprise
#I
Voting delegate | delegate; delegates; voting delegates | Votes in officer elections
Event director | series director; event manager; competition director; competitive events director; exam proctor; proctor; test proctor | Runs one competitive event
Collegiate member | college student; collegiate DECA member; collegiate deca; college member; collegiate officer | Member of the college division
Mentor | peer mentor; coach; competition coach; role play coach; tutor | Helps newer members
Principal | school administrator; CTE director; superintendent; administrator; counselor; CTE coordinator | Supports the program at school
Board of Directors member | board of directors; board member; board president; board chair; trustee | Governs DECA Inc.
#D
National Advisory Board member | NAB member; national advisory board; NAB | Corporate partners advising DECA
Emerging Leader Honor Award recipient | honor award recipient; scholarship winner; scholarship recipient; honor award winner; scholarship recipients | Graduating senior recognized nationally
Congressional Advisory Board member | senator; congressman; US senator; congressional advisory board; politician; representative | Lawmaker who supports CTE
Room judge's assistant | timekeeper; runner; room monitor; tabulator; tabulation staff; holding room monitor; timer; usher | Keeps events on time
Action team member | committee chair; committee member; executive board; committee; officer team; action team | Leads one chapter project
Officer candidate | campaign manager; candidate; nominating committee; state officer candidate; nominee; campaign team | Member running for office
Professional member | professional division member; honorary member; honorary life member; professional division; hall of fame member | Adult or business supporter
Exhibitor | college recruiter; vendor; exhibitors; pin vendor; college representative; college rep | Staffs a booth at conferences
`),
  definePrompt(
    {
      id: "dc-programs", cluster: "DECA", level: "advanced",
      text: "Name a DECA conference, campaign, program or award",
      clue: "conference|campaign|program|award|recognition|activity|opportunit|event|offering & deca|chapter|member|organization|student",
      optional: "deca, conference, program, the, award, campaign",
    },
    `
#C
International Career Development Conference | ICDC; internationals; nationals; international conference; international career development | Annual finals for top competitors
State Career Development Conference | SCDC; state; states; state conference; state competition; association career development conference; state CDC; ACDC | Association-level finals
District conference | districts; district competition; regionals; regional competition; regional conference; district; regional; district career development conference; DCDC; area conference; districts competition | First round of competition
Glass trophy | glass; deca glass; trophy; first place glass; trophies; international trophy | Top award at ICDC
Community Service Campaign | community service; community service project | Chapter campaign for service
#A
Fall Leadership Conference | FLC; leadership conference; association fall leadership conference; fall conference; fall leadership; leadership conferences; state fall leadership conference | Association leadership training
School-based enterprise certification | school-based enterprise; school store; SBE; SBE certification; SBE gold certification; gold certified SBE; school based enterprises; gold certification; gold re-certification | Recognizes student-run stores
Collegiate DECA | college DECA; collegiate division; collegiate; delta epsilon chi | College and university division
Scholarships | scholarship; deca scholarships; scholarship program; deca scholarship; college scholarships | Partner-funded awards
#R
Sports and Entertainment Marketing Conference | SEMC; sports conference; sports and entertainment conference; sports marketing conference | January conference in Orlando
Ultimate DECA Power Trip | power trip; the ultimate deca power trip; UDPT; ultimate power trip | Fall leadership conference across regions
Promotional Campaign | promotional; chapter promotion campaign; promotion campaign | Three school and three community outreach activities
Membership Campaign | membership; membership drive; recruitment campaign | Rewards chapter growth
DECA Month | november; DECA week; deca month activities | Celebrated each November
Medals | medallion; medal; competency award; finalist medal; test medal; top ten medal; exam medal; overall medal; role play medal; written medal | Awarded for role-play and exam scores
Certificate of excellence | certificate; proficiency certificate; certificates; proficiency award; proficiency; certificate of proficiency | Recognizes a passing overall score
Online competitions | virtual business challenge; VBC; online events; stock market game; virtual business | Simulation-based events
Corporate Challenges | corporate challenge; challenges; deca challenges; company challenge; video challenge; corporate video challenge | Creative contests run by partners
Emerging Leader Series | emerging leaders series; ELS; leadership academy; academies; academy; leadership development academy | ICDC leadership workshops
#S
DECA Direct | deca direct magazine; dimensions; dimensions magazine; magazine; deca dimensions; deca direct online | DECA's member publication
Emerging Leader Summit | emerging leaders summit; summer leadership summit; leadership summit; state officer leadership institute | Summer training for officers
Advocacy Campaign | advocacy; advocacy campaign CTE month; CTE month; career and technical education month | February outreach to policymakers
Innovations and Entrepreneurship Campaign | global entrepreneurship week; innovations campaign; GEW; entrepreneurship campaign; idea challenge; innovations + entrepreneurship | Campaign with an innovation activity
Emerging Leader Honor Award | honor award; senior award; senior honor award; EL honor award; honor cord; honor cords | Recognizes graduating seniors
Officer elections | executive officer campaigns; officer campaign; officer election; national officer elections; state officer elections | Held at ICDC each spring
Grand Awards Session | awards ceremony; opening session; grand opening session; closing session; general session; awards; opening ceremony; awards session | Closing awards at ICDC
Chapter campaigns | thrive level; achievement level; chapter award; campaign pennant; pennant; plaque; chapter of the year; chapter awards | Chapter-wide recognition
#I
Ethical Leadership Campaign | ethical leadership | Earlier campaign on workplace ethics
New York Experience | new york city trip; NYE; the new york experience; NYC trip; NYC conference | Former New York City conference
School-based Enterprise Academy | SBE academy; SBE competition; school based enterprise competition | ICDC academy for store managers
Thrive Academy | chapter leadership academy; chapter management academy; leadership delegate academy | ICDC academy for campaign-winning chapters
Collegiate ICDC | CICDC; collegiate international career development conference; collegiate deca ICDC | Finals for the college division
#D
Leadership Passport | passport program; collegiate leadership passport | Collegiate leadership recognition
Collegiate DECA Engage | engage; engage conference; collegiate engage; collegiate leadership conference | Collegiate fall conference
Region leadership conference | WRLC; western region leadership conference; central region leadership conference; CRLC; NARCON; north atlantic region leadership conference; SRLC; regional leadership conference | Western, Central, Southern and North Atlantic conferences, later replaced by the Power Trip
Advisor Academy | summer advisor academy; advisor summer academy; teacher training; advisor professional learning; chartered association management conference | Professional learning for advisors
Honorary Life Membership | outstanding service award; advisor of the year; hall of fame; honorary life member award; advisor service award; hall of fame award; years of service award | Honors long-term supporters
Apparel and Accessories Conference | fashion conference; apparel conference; NYC apparel conference | New York career conference begun in 1982
College and Career Exhibits | career fair; exhibits; expo; exhibit hall; college fair; exhibitors; exhibitions | Over 100 exhibits at ICDC
`),
  definePrompt(
    {
      id: "dc-fundraising", cluster: "DECA",
      text: "Name a fundraiser a DECA chapter could run",
      clue: "fundrais|raise money|raise funds|earn money|money & deca|chapter|club|school|student|organization|activit|idea|way",
      optional: "sale, sales, selling, sell, fundraiser, night, event, a, tournament",
      dynamic: [rule("sale, sales, fundraiser", "pretzel, popcorn, cookie dough, pizza, hot chocolate, smoothie, water, water bottle, bagel, taco, soup, ice cream, popsicle, bbq, barbecue, chicken, rose, carnation, poinsettia, mulch, wreath, sock, blanket, poster, bracelet, keychain, lanyard, pie, chili, sub, hoagie, beef jerky, gum, soda, snack, food, mum, book, garage, yard, rummage, ornament, plant", "Buying at wholesale and reselling to students, families or neighbors."), rule("tournament", "basketball, volleyball, video game, esports, cornhole, golf, pickleball, kickball, soccer, softball, chess, poker, ping pong, bowling, spikeball, tennis, football, fortnite, mario kart, super smash bros, fifa, madden, flag football, wiffle ball, ultimate frisbee", "Entry fees and concessions raise money.")],
    },
    `
#C
Bake sale | baked goods; cookies; selling cookies; bake sales; cookie sale; cupcakes; brownies; cookie sales | Homemade treats sold at school
Candy sale | selling candy; chocolate bars; candy bars; candy; chocolate; candy grams; world's finest chocolate; chocolate sales; candy bar sales; sell candy; candygrams | Boxed candy sold one by one
Car wash | car washes; washing cars | Donation-based weekend event
Selling t-shirts | t-shirts; shirts; spirit wear; clothing sales; school merch; t-shirt sale; apparel; hoodies; t shirt sales; merch; school spirit wear; merchandise; sweatshirts; school apparel | Custom printed apparel
School store | school-based enterprise; SBE; snack cart; student store; snacks; selling snacks; coffee cart; coffee shop; snack bar; coffee | Year-round student business
#A
Restaurant night | chipotle fundraiser; restaurant fundraiser; dine to donate; spirit night; chick-fil-a night; dine out; chipotle night; restaurant partnership; restaurant spirit night; panda express fundraiser; chipotle; dine-out night; dining out fundraiser | Restaurant shares part of sales
Raffle | raffle tickets; raffles; basket raffle; raffle ticket sales; gift basket raffle; basket raffles | Ticket sales for a prize; check local law
Doughnut sale | krispy kreme; donuts; doughnuts; donut sale; krispy kreme donuts; donut sales; selling donuts; krispy kreme fundraiser; doughnut sales | Dozens resold at a markup
Food truck night | food trucks; food truck; food truck festival; food truck rally; food festival; taste of the town | Vendors pay a share or fee
Sponsorships | corporate sponsors; business sponsors; sponsor; sponsorship; sponsors; local business sponsors; business donations; corporate sponsorship; donation letters; local business donations | Companies give in exchange for exposure
#R
GoFundMe | crowdfunding; online donations; donations; donation page; donation drive; asking for donations; snap raise; donation; online fundraiser; collecting donations | Online donation campaign
Talent show | school talent show; lip sync battle; mr deca pageant; pageant; variety show; battle of the bands; lip sync; karaoke night; open mic night; mr. deca | Ticketed show by students
Concession stand | concessions; working concessions; game concessions; selling concessions; football game concessions; concession sales; football concessions | Food sales at games
Carnival | school carnival; festival; fair; game night; fall festival; winter carnival; bingo; trivia night; bingo night; movie night; haunted house | Ticketed games and food
School dance | dance; dances; winter formal; prom fundraiser; glow dance; valentine's dance; dance party; homecoming dance; glow party | Ticketed social event
Silent auction | auction; auctions; art auction; gala; dinner auction; live auction; charity auction; teacher auction; service auction | Bids on donated items
5K run | fun run; 5k; color run; walk-a-thon; walkathon; run; race; marathon; jog-a-thon; charity run; turkey trot; dance marathon; bike-a-thon; read-a-thon | Entry fees and pledges
Discount cards | coupon books; discount card; coupon book; discount card sales; gold cards; coupon cards; savings cards | Cards with local deals
Dodgeball tournament | sports tournament; charity game; 3-on-3 tournament; powderpuff game; powderpuff; gaming tournament; faculty basketball game; student vs faculty game; sports tournaments; student vs staff basketball game | Teams pay to enter
Valentine's grams | valentine's day grams; flower sale; roses; flowers; selling flowers; carnations; selling roses; valentines; singing valentines; candy cane grams; candy canes; flower sales; rose sales; boo grams; holiday grams | Seasonal deliveries at school
#S
Pie in the face | pie a teacher; dunk tank; tape a teacher to the wall; pie the teacher; kiss a pig; pie a teacher in the face; pieing teachers; tape the principal to the wall; pie face | Pay to surprise a teacher
Penny war | penny wars; coin war; change wars; miracle minute; coin drive; class competition; loose change drive; coin wars; change drive; bucket drive; pass the bucket | Classes compete with loose change
Fashion show | prom fashion show; prom dress show; mock wedding; runway show; fashion shows | Ticketed show with local stores
Popcorn sale | cookie dough; popcorn; pizza sale; butter braids; frozen food sale; beef jerky; cookie dough sales; pizza sales; selling popcorn; pizza kits; little caesars pizza kits; selling pizza; cheesecake sale | Catalog food sold by preorder
Gift wrapping | holiday gift wrapping; holiday shop; christmas wrapping; christmas tree sale; christmas trees; santa photos; pictures with santa; santa shop; wrapping presents | Seasonal service for tips
Yard work | raking leaves; snow shoveling; odd jobs; lawn mowing; babysitting; babysitting night; parents night out; parent's night out; rake and run; mowing lawns; car detailing; pet sitting | Paid labor for neighbors
Yard sale | garage sale; rummage sale; thrift sale; used book sale; book sale; craft fair; vendor fair; flea market; craft show; holiday market; clothing swap; mattress sale; mattress fundraiser | Donated goods resold
#I
Parking spot painting | parking spot auction; senior parking spots; reserved parking spots; parking space sales; selling parking spots; parking; parking spot sales; painted parking spots; parking passes; parking spot raffle | Seniors pay to decorate a space
Selling ads | program ads; business directory ads; yearbook ads; ad sales; banner sales; advertising; selling advertising; football program; calendar sales; calendars; advertising sales; sports program ads; planners | Local firms buy space
Grant applications | grants; perkins grant; school board funding; CTE funding; applying for grants; grant writing; grant; booster club; perkins funding; local grants | Requests to foundations
Recycling drive | can drive; bottle drive; shoe drive; aluminum cans; recycling; electronics recycling; can collection; recycling cans; shoe collection; clothes drive; bottle and can drive; collecting cans | Collected goods sold for cash
Pancake breakfast | spaghetti dinner; dinner; chili cook-off; breakfast; BBQ; pancake feed; barbecue; taco dinner; chili dinner; spaghetti feed; community dinner; cookout; fish fry; cook-off | Ticketed community meal
#D
Cow pie bingo | duck race; rubber duck race; cow plop bingo; chicken poop bingo; cow patty bingo; golf ball drop | Bet on where the cow goes
Flamingo flocking | flamingo yard; yard flamingos; flocking; pink flamingos; flamingos; you've been flocked; yard signs; yard card rental; toilet flocking | Pay to flock a neighbor's lawn
Escape room | murder mystery dinner; scavenger hunt; geocaching challenge; amazing race; murder mystery; casino night; poker night; escape room night; mystery dinner; casino party | Ticketed puzzle event
Shark Tank night | pitch competition; business plan competition; role-play coaching clinic; mock DECA conference; hosting a deca competition; practice competition; host a tournament; invitational; mini deca competition; middle school DECA camp; summer business camp; business camp | Entry fees from young pitchers
Custom trading pin sale | pin sales; selling pins; sticker sale; stickers; laser engraving; custom cups; selling stickers; trading pins; tumblers; button sale; buttons; keychains; engraved tumblers | Collectible pins made by members
Senior citizen prom | car show; golf scramble; golf outing; drive-in movie; car smash; charity golf tournament; tractor pull; golf tournament; car bash; senior prom; car shows | Community event with tickets
Percentage partnership | amazon smile; box tops; gift card program; scrip; box tops for education; affiliate links; scrip cards; double good popcorn; gift card sales; double good; kroger community rewards | Retailer pays a share of purchases
`),
  definePrompt(
    {
      id: "dc-event-topics", cluster: "DECA", level: "advanced",
      text: "Name an industry or subject that a high school or Collegiate DECA event is built around",
      clue: "industr|subject|topic|field|area|career|sector|theme|focus & deca|event|compet|collegiate|business",
      optional: "management, series, industry, and, event, business",
    },
    `
#C
Marketing | principles of marketing; marketing management; MKT | High school and collegiate role-plays and cases
Finance | business finance; corporate finance; financial services; banking | BFS, FTDM and collegiate Corporate Finance
Hospitality | hospitality and tourism; hospitality services | PHT and HTDM
Entrepreneurship | starting a business; start-up; startup; small business | ENT, ETDM and business plan events
Sports and entertainment | sports marketing; sports; entertainment marketing; sports and entertainment marketing; entertainment | SEM, STDM and collegiate Sports Marketing
#A
Accounting | accounting applications; financial accounting | ACT and collegiate Financial Accounting
Human resources | human resources management; human resource management; HR | HRM and its collegiate counterpart
Restaurants | restaurant and food service management; restaurant; restaurant and food service; food service | RFSM and its collegiate counterpart
Hotels | hotel and lodging; lodging; hotel; hotel and lodging management | HLM and its collegiate counterpart
Fashion | apparel and accessories; clothing; fashion merchandising; apparel and accessories marketing; fashion merchandising and marketing; apparel; fashion marketing | AAM and collegiate Fashion Merchandising
#R
Retail | retail merchandising; retail management; merchandising | RMS and collegiate Retail Management
Personal finance | personal financial literacy; financial literacy; money management | PFL and VBC Personal Finance
Travel and tourism | travel; tourism | TTDM and collegiate Travel and Tourism
Business law and ethics | business law; law; business ethics; ethics | BLTDM and collegiate Business Ethics
Fast food | quick serve restaurant management; quick serve; quick serve restaurants; quick-serve restaurant; quick serve restaurant | QSRM
Food marketing | food; grocery; food industry; grocery stores | FMS
Automotive services | automotive; cars; auto; automotive marketing; car sales; automotive services marketing | ASM
Advertising | advertising campaign; integrated marketing campaign; integrated marketing campaigns; ad campaign | IMC events and collegiate Advertising Campaign
Selling | professional selling; sales; professional sales; personal selling | PSE, HTPS and collegiate Professional Sales
Business administration | business management; principles of business management and administration; management; administration; business management and administration | PBM
#S
Marketing communications | communications; promotion | MCS and its collegiate counterpart
Business services | business services marketing; services; service marketing | BSM and BOR
Buying and merchandising | buying; retail buying | BTDM and BMOR
Franchising | franchise business plan; franchise | EFB
International business | international business plan; global business; importing; international marketing; international trade; exporting | IBP and collegiate International Marketing
Stock market | investing; stock market game; stocks; investments | Stock Market Game
Community service | community giving; community awareness; charity; community giving project; community awareness project; philanthropy | PMCG and PMCA projects
Financial consulting | financial planning; consulting; financial advising | FCE
Event planning | events; event management; event marketing; meeting planning | Collegiate Event Planning
Innovation | inventions; innovation plan; product innovation; new product development | EIP
#I
Digital marketing | digital marketing strategies; social media; social media marketing | Collegiate Digital Marketing Strategies
Business research | operations research; market research; marketing research; business operations research | Operations research and collegiate Business Research
Project management | business solutions; business solutions project; project management events | Six project management events
Career development | career development project; careers; job preparation | PMCD
Business growth | business growth plan; growing your business; expansion; growing a business | EBG and collegiate Growing Your Business
#D
Business-to-business marketing | B2B; B2B marketing; business to business | Collegiate team case
Sales management | sales management and leadership; sales leadership | Collegiate Sales Management and Leadership
Financial statement analysis | financial analysis; financial statements | Collegiate presentation for two or three people
Entrepreneurship operations | small business operations; venture operations; operations | Collegiate Entrepreneurship Operations
Hotel simulation | virtual business hotel; online hotel management; virtual business challenge hotel; virtual business | VBC Hotel Management
`),
  definePrompt(
    {
      id: "dc-written-event", cluster: "DECA",
      text: "Name a section or element of a DECA prepared (written) event",
      clue: "written|prepared|paper|report|project|plan|manual & section|part|element|deca|component|includ|page|event",
      optional: "the, a, of, section, analysis, page, and, project, proposed",
    },
    `
#C
Executive summary | summary; exec summary | One-page description of the whole project
Introduction | intro; description of the business; business description; company description; introduction to the business | Describes the business or project
Budget | cost; costs; expenses; financials; proposed budget; finances; costs associated with proposed strategies; budget section | Itemized costs of the plan
Target market | target audience; target markets; customer analysis; description of target market; customer profile; customers | Who the plan serves
Bibliography | works cited; references; citations; sources; reference page; cited sources; citation page | List of sources used
#A
Title page | cover page; cover; cover sheet | Event name, chapter, school and members
Research | research methods; market research; primary research; research methods used in the study; surveys; secondary research; survey; research methods used; interviews; data collection | How data was gathered
SWOT analysis | SWOT; SWOT chart | Strengths, weaknesses, opportunities and threats
Goals | objectives; goals and objectives; objective; campaign objectives; SMART goals; goal; purpose; project goals | What the plan will accomplish
Conclusion | summary and conclusion; conclusions; closing; ending | Final case for the project
#R
Table of contents | contents; index | Lists sections and page numbers
Appendix | appendices; appendixes; exhibits; supporting documents | Extra exhibits such as surveys
Findings | results; findings and conclusions; research findings; data analysis; findings and conclusions of the study; data; survey results; research results | What the research showed
Timeline | schedule; proposed timeline; calendar; schedule of events; gantt chart; campaign schedule; project timeline | When each activity happens
Marketing plan | promotion plan; campaign activities; promotional activities; proposed campaign activities; advertising; marketing strategy; promotional plan; marketing strategies; marketing; campaign strategies | How customers are reached
Oral presentation | presentation; pitch; judge presentation; the presentation; presentation to the judge; speech; presenting to a judge | Up to 15 minutes in most prepared events
Visuals | graphs; charts; pictures; graphics; images; photos; tables; graphs and charts; visual aids; infographics; diagrams; charts and graphs; pictures and graphs | Clarifies data
Key metrics | KPIs; key performance indicators; return on investment; metrics; ROI; proposed metrics; evaluation; metrics to measure results; measuring success; expected results | How success is measured
Competitive analysis | competition; competitor analysis; competitors; industry analysis; analysis of the business situation; market analysis; analysis of competition | How rivals compare
Financial plan | financial projections; income statement; projected income; balance sheet; break-even analysis; cash flow; financial statements; projected income statement; projected budget; financing; profit and loss | Projected income and cash flow
#S
Proposed strategic plan | strategic plan; proposed plan; recommendations; recommended strategies; strategies; proposed solution; proposed strategies; action plan; recommendation; proposed activities; solution; suggestions | Recommended actions
Statement of Assurances and Academic Integrity | statement of assurances; signed statement; statement of assurance; academic integrity; integrity statement; academic integrity form; statement of assurances form | Signed pledge of original work
Page numbers | page limit; numbered pages; 20 pages; twenty page limit; 20 page limit; page number; pages | Pages are numbered and limited
Problem statement | problem; statement of the problem; statement of problem; description of the problem; hypothesis; opportunity; initiating; the problem; need; reason for the project | Issue the project solves
Business model canvas | business model; lean canvas; revenue streams; value proposition; key partners; customer segments; unique value proposition; cost structure; channels; distribution channels | Used in entrepreneurship plans
Implementation | execution; planning and organizing; planning; executing; planning and organization; implementation plan; organization; steps taken; carrying out the plan | How the project was carried out
Product description | product or service; description of the product; products and services; description of product; description of event; event description; service description; description of the campaign; product; description of the product or service | What is being promoted
#I
Management function | organizational chart; job descriptions; staffing; management; roles; management team; personnel; management plan; operations; org chart | Who does what
Evaluation form | rubric; judge's evaluation form; scoring rubric; grading rubric; evaluation sheet; judge evaluation form; score sheet; scoring sheet | Official scoring guide
Quality monitoring plan | monitoring; monitoring and controlling; risk management plan; monitoring and control; risk plan; lessons learned; risk management; quality; risk assessment | Project management control step
Rationale | justification; rationale and expected outcomes; supporting information; reasoning; reasons; evidence; justification of plan; literature review | Why the strategy will work
#D
Penalty point checklist | written entry checklist; penalty points; checklist; written statement checklist; written event checklist | Self-check to avoid deductions
Folio cover | official written event folio; blue folio; folio; portfolio cover; binder; official folio; report cover; deca folio | Former official blue binder
Letter of support | permission letter; interview with a business owner; letter of permission; letters of support; business contact; business partner; thank-you letter; acknowledgements; acknowledgments; business partnership | Partner confirms cooperation
Campaign theme | creative samples; advertising samples; sample ads; campaign slogan; theme; sample advertisements; examples of ads; big idea; logo; ad samples; campaign examples; slogan | Unifying creative idea
Prototype | props; product sample; website demo; mockup; demo; product demonstration; model; app prototype | Shown during the presentation
Benefits to the community | community impact; impact; social responsibility; community benefits; impact goal; ethics; sustainability; benefits to the chapter; charity; impact on community | Results for the people served
Trends | industry trends; market trends; market segmentation; customer demographics; demographic information; demographics; geographic information; psychographics; target market demographics; socioeconomic factors | External factors shaping the plan
`),
  definePrompt(
    {
      id: "dc-identity", cluster: "DECA", level: "advanced",
      text: "Name a word, value, place, date or symbol tied to DECA's identity or history",
      clue: "history|identity|symbol|value|mission|fact|trivia|tradition|founded|word|associated & deca|organization|club|association",
      optional: "deca, the, being, a, in",
    },
    `
#C
Diamond | blue diamond; diamond logo; deca diamond; the diamond; logo | DECA's logo shape
Marketing | marketers; marketing students; marketing education | One of four career fields in the mission
Leaders | leadership; emerging leaders; leader; future leaders; emerging leader | "Prepares emerging leaders and entrepreneurs"
Blue | royal blue; navy; navy blue; the color blue; blue and white; dark blue | DECA's signature color
Distributive Education Clubs of America | distributive education; distributive | Original meaning of the acronym
#A
Entrepreneurs | entrepreneurship; entrepreneur | Named in the mission statement
Finance | financial literacy | One of four career fields in the mission
Hospitality | hospitality and tourism | One of four career fields in the mission
Management | business; business management; business administration | One of four career fields in the mission
Competition | competing; promotes competition; compete; competitive; competitive events; competitions; competitors | "Promotes competition" is a program component
#R
1946 | founded in 1946; nineteen forty six | Year DECA traces its founding to
Community Oriented | community service; community; community-oriented; service; community minded | One of four attributes of a member
Academically Prepared | academics; education; academic; academically; academic preparation; academic excellence; learning | One of four attributes of a member
Professionally Responsible | professionalism; professional; professional responsibility; responsibility; responsible; professionals | One of four attributes of a member
Experienced Leaders | experienced leader; experienced; experience | One of four attributes of a member
ICDC | international career development conference; nationals | Annual finals conference
High school | college; high schools; high schools and colleges; students; collegiate; high school and college; colleges | Mission: "in high schools and colleges around the globe"
Around the globe | global; international; worldwide; around the world; globe; globally | Closing words of the mission
Glass trophy | glass; crystal trophy; trophy; deca glass; trophies; medals | First-place ICDC award
Blazers | blazer; business suit; suit; professional dress; navy blazers; deca blazer; suits | Traditional competition attire
#S
Reston, Virginia | reston; virginia; deca headquarters; headquarters; reston va | Headquarters, dedicated in 1976
Memphis, Tennessee | memphis; tennessee; memphis tn | Site of the first conference in 1947
Career and Technical Student Organization | CTSO; CTE; career and technical education; career technical student organization; career and technical | Federal category DECA belongs to
Connects to Business | connects to business and community; business partnerships; connecting to business; business connections; connect to business | Component of the learning program
Integrates into Classroom Instruction | classroom instruction; integrates classroom instruction; classroom; integrates into the classroom; integrates; curriculum | Component of the learning program
Applies Learning | applied learning; apply learning; application; hands-on learning; project-based learning; real world application | Component of the learning program
Role-plays | role play; performance indicators; roleplay; roleplays; case studies; exams; role playing; exam; testing | Core of most events
Chapter | chapters; chartered association; chartered associations; membership; members; club; association; school chapters; local chapters | Local unit of members
College and career | careers; career; career ready; careers in marketing; college and career ready; career development; prepared for careers; career readiness | What activities prepare members for
#I
Delta Epsilon Chi | delta epsilon chi association; DEX | Collegiate division's name until 2010
1947 | first national conference; first interstate conference; first officer team; april 1947 | First conference and officer team
FFA | future farmers of america | Agriculture group that inspired DECA's founders
Integrity | ethics; values; ethical; honesty; teamwork; innovation; poise; ethical leadership; excellence | Quality promoted through member events
1948 | charter members; seventeen charter states; 17 states; 17 charter members; seventeen states; constitution | Year the name was adopted by 17 charter states
Not-for-profit | nonprofit; 501(c)(3); non-profit; 501c3; not for profit; non profit; nonprofit organization | Legal status of DECA Inc.
Four points | points of the diamond; four diamond points; vocational understanding; civic consciousness; social intelligence; leadership development; four points of the diamond | Meanings in the original diamond
#D
Wrapped package | package; wrapped package in the logo; the package | Symbol in the original logo for a job well done
DE-Gateway to Success | gateway to success; first theme; DE gateway to success | First DECA theme, 1959–60
DECA Creed | creed; the creed; deca pledge; pledge | "I believe in the future which I am planning for myself..."
Future Retailers | future merchants; future distributors; distributors club; future distributors clubs; future retailers of america | Early local club names of the 1940s
An Association of Marketing Students | association of marketing students; 1991; marketing association; association of marketing | DECA's descriptor from 1991
American Vocational Association | AVA; ACTE | Helped set up the first national office in 1953
U.S. Department of Education | department of education; us department of education; US office of education; office of education | Its predecessor invited states to plan DECA in 1946
U.S. Congress | congress; authorized by congress | Authorizes the programs of career and technical student organizations
`),
  definePrompt(
    {
      id: "dc-exam-areas", cluster: "DECA", level: "advanced",
      text: "Name an instructional area or major topic tested on DECA cluster exams",
      clue: "instructional area|exam|test|cluster exam|topic|subject|study & deca|area|exam|topic|cluster|test|business",
      optional: "management, area, instructional, business, the, of, and",
    },
    `
#C
Marketing | marketing concepts; market | Core marketing functions
Economics | economy; supply and demand; micro and macro economics | Supply, demand, competition and systems
Business law | law; legal; laws; legal issues | Contracts, ownership and regulation
Promotion | advertising; promotional mix; communication channels in promotion | Advertising, publicity and sales promotion
Selling | sales; personal selling; selling process | Process of helping customers buy
#A
Pricing | price; prices; pricing strategies | Setting and adjusting prices
Financial analysis | finance; financial; accounting; financial statements; financial information | Statements, credit and personal finance
Human resources management | human resources; HR; HRM; human resource management | Staffing and leading employees
Communications | communication; communication skills; communication skill | Reading, writing, speaking and listening
Entrepreneurship | starting a business; entrepreneurs; startups | Starting and planning ventures
#R
Operations | operations management; production; purchasing; business operations | Daily activities, safety and purchasing
Customer relations | customer service; customer relationship management; customers; customer relation | Building positive customer relations
Emotional intelligence | leadership; emotional intelligence and leadership; teamwork; EI | Self-awareness, ethics and teamwork
Market planning | marketing plan; target market; SWOT analysis; segmentation; marketing planning; market segmentation | Segmenting and planning
Product/service management | product management; product and service management; branding; product mix; product service management; product planning; products | Developing and maintaining products
Professional development | career development; careers; job interviews; career planning; resumes; interviewing; trade associations; interviews | Careers and self-improvement
Channel management | distribution; channels of distribution; distribution channels; supply chain; channels; supply chain management | Moving products to buyers
Marketing-information management | marketing information management; market research; marketing research; MIM; research; market information management | Gathering and using marketing data
Strategic management | strategy; management; business plan; planning; strategic planning; management functions | Planning, organizing and controlling
Information management | technology; records; information technology; computer applications; record keeping; business trends; data | Handling data, technology and records
#S
Risk management | risk; insurance; business risk; risks | Managing chance of loss
Quality management | total quality management; quality; quality control; continuous improvement | Meeting standards consistently
Project management | projects; project planning | Planning and completing projects
Financial-information management | financial information management; cash flow; budgeting; managerial accounting; accounting standards; cost accounting; budgets | Using financial data for decisions
Ethics | business ethics; social responsibility; corporate social responsibility; ethical | Right conduct in business
Hospitality and tourism | tourism; hospitality; hotel operations; lodging; travel and tourism; hospitality industry; restaurants | Industry topics on the hospitality exam
Personal finance | personal financial literacy; credit; managing money; taxes; saving; saving and investing; investing; financial literacy; managing credit; spending and saving | Earning, spending, saving, investing and credit
#I
Knowledge management | intellectual property; knowledge; patents and trademarks | Capturing and sharing expertise
International trade | global business; international business; exchange rates; globalization; trade; tariffs; importing and exporting | Business across borders
Public relations | publicity; press releases; press release; news release | Building goodwill and image
Banking services | banking; financial services; banks; financial markets; securities and investments; stock market | Finance cluster pathway content
Business ownership | types of business ownership; forms of business ownership; sole proprietorship; corporations; types of ownership; partnerships | Proprietorships, partnerships and corporations
#D
Corporate governance | governance; board of directors; board of directors responsibilities; sarbanes-oxley; sarbanes oxley; compliance | Administrative control of a corporation
Merchandising | visual merchandising; retail buying; displays; inventory; inventory management; store layout; inventory control | Buying and displaying goods
Motivational theory | consumer behavior; buying motives; motivation; Maslow's hierarchy; maslow; buyer behavior; customer buying decisions; motivation theories | Why people buy and work
Security precautions | safety; workplace safety; OSHA; safety and security; health and safety regulations; safety procedures; security; emergency procedures | Protecting people and property
Negotiable instruments | types of currency; time value of money; medium of exchange; functions of money; financial exchange; money | Checks and other forms of payment
Organized labor | labor unions; unions; labor relations; collective bargaining; union | Impact of unions on business
Government and business | business cycles; fiscal policy; role of government; government regulation; economic indicators; GDP; gross domestic product; inflation; economic systems | How policy affects markets
`),
  definePrompt(
    {
      id: "dc-chapter-activities", cluster: "DECA",
      text: "Name an activity a DECA chapter does during the school year",
      clue: "activit|do|thing|event|project|tradition & deca|chapter|club|school|member|organization|student|year",
      optional: "a, the, chapter, deca, activities, activity, for, to, with, members",
    },
    `
#C
Compete | competitions; competition; competing; go to competitions; compete in events; competitive events; deca competition; go to conferences | Regional, association and international events
Fundraise | fundraising; fundraisers; fundraiser; raise money; bake sale; car wash; hold fundraisers; sell things; doing fundraisers | Pays for travel and activities
Community service | volunteering; volunteer; service project; volunteer work; community service projects; service projects; volunteer in the community; helping the community | Gives back to the community
Chapter meeting | meetings; club meetings; meeting; weekly meetings; monthly meetings; have meetings; hold meetings; club meeting | Regular planning and updates
Practice role-plays | role plays; role play practice; practice for competition; practice; role-play; practicing role plays; practice roleplays; mock role plays; roleplay; roleplays; rehearse role plays | Prepares members to compete
#A
Officer elections | elect officers; elections; officer campaign; voting; electing officers; vote for officers; vote | Members choose leaders each year
Field trip | field trips; business tour; company tour; business tours; tour a business; visit a business; company tours; visit businesses | See businesses in action
Recruit members | membership drive; recruiting; recruitment; club fair; membership campaign; new member recruitment; recruit; recruit new members; activities fair; get new members | Grows the chapter
Run the school store | school store; school-based enterprise; SBE; work in the school store; student store; operating a school store; operate the school store; working at the school store | Student-run business
Food drive | canned food drive; clothing drive; coat drive; toy drive; toys for tots; donation drive; can drive; book drive; toy drives; food drives; coat drives | Collects goods for people in need
#R
Guest speaker | guest speakers; business speaker; host a speaker; invite a speaker; speakers; business guest speakers; listen to guest speakers; bring in guest speakers; host guest speakers | Local professionals share experience
Take practice exams | study; practice tests; practice test; testing; take tests; study sessions; study session; kahoot; exam practice; studying; practice exam; taking practice tests; study performance indicators; study for exams | Builds exam knowledge
Awards banquet | end-of-year banquet; banquet; awards night; end of year party; deca banquet; awards ceremony; year end banquet; end of the year banquet; recognition banquet; end-of-year party | Celebrates the year
Attend ICDC | ICDC; go to nationals; go to ICDC; international conference; internationals; travel to ICDC; go to internationals; nationals; international career development conference | Trip for top finishers
Go to state | state conference; SCDC; state competition; attend state; attend SCDC; state career development conference; attend state conference; districts; district competition; regionals; compete at state; compete at districts; regional competition | Association finals
Celebrate DECA Month | deca month; deca week; DECA spirit week; spirit week; deca month activities; november activities; deca week activities | Promotion each November
Team building | bonding; ice breakers; icebreakers; games; team-building; team building games; ice breaker; bonding activities; play games; icebreaker games; bowling night; team bonding; ice breaker games | Members get to know each other
Social media posts | run social media; instagram; social media; promote deca; post on social media; instagram account; promotion; promotional campaign; make posters; hang posters; advertising; instagram posts; social media campaign; promote the club | Publicizes the chapter
Holiday party | christmas party; pizza party; halloween party; party; parties; potluck; socials; social; social events; welcome party; ice cream social; back to school social | Seasonal social event
Write prepared events | written events; write a paper; written event; work on written projects; write papers; working on written events; work on written events; writing papers; write business plans; projects; written projects | Research and writing for prepared events
#S
Leadership conference | fall leadership conference; leadership training; FLC; attend leadership conference; leadership workshop; attend fall leadership conference; leadership conferences; officer training; officer retreat; leadership workshops; summer officer retreat | Skill building beyond competition
Officer installation | induction ceremony; induction; officer induction; new member induction; member induction; installation ceremony; initiation; initiation ceremony; install new officers; pinning ceremony; officer installation ceremony | Formal ceremony for new officers
Mock interviews | resume workshop; job interviews; career fair; job shadowing; resume writing; mock interview; job shadow; job fair; college fair; internships; interview practice; career day; resume building | Career preparation
Program of work | plan the year; set goals; goal setting; officer meeting; officer meetings; plan events; planning events; program of leadership; plan activities; plan meetings; planning meetings; budget planning; create a budget | Yearly plan with goals and budget
Order shirts | design t-shirts; chapter t-shirts; design shirts; t-shirt design; make shirts; make t-shirts; buy t-shirts; deca shirts; get shirts; order t-shirts; order blazers; design a shirt; design pins; sell t-shirts | Chapter spirit wear
Teach financial literacy | teach elementary students; financial literacy workshop; teach younger students; financial literacy project; teach financial literacy to kids; mentor younger students; mentor middle schoolers; mentoring; mentor; teach kids; peer mentoring; tutor; tutoring | Members share what they know
Online simulations | virtual business challenge; stock market game; VBC; play stock market game; online competition; online events; stock market simulation; virtual business; online challenges; play the stock market game | Timed online business games
Judge or host an event | host a competition; mock competition; mini competition; chapter competition; host an event; mini-deca competition; practice competition; mock role play competition; in-house competition; school competition; host events; mock conference; chapter conference; shark tank competition | Practice event run by members
#I
Meet with legislators | advocacy; advocacy campaign; school board presentation; CTE month; present to the school board; talk to legislators; advocacy day; contact legislators; legislative visit; speak at a school board meeting; meet with lawmakers; advocate for CTE | Advocates for career education
Alumni night | alumni event; alumni panel; reach out to alumni; alumni outreach; alumni networking; networking; alumni speakers; alumni success stories; networking event; alumni reunion; networking events; alumni mixer | Connects members with graduates
Homecoming float | parade; homecoming parade; parade float; tailgate; pep rally; tailgating; float; football game; attend sporting events; go to a game; sports event; attend a sporting event | Promotes the chapter at school events
Global Entrepreneurship Week | innovation challenge; innovations and entrepreneurship campaign; idea challenge; entrepreneurship week; pitch competition; innovations campaign; pitch contest; idea challenge project | November innovation activities
Teacher appreciation | teacher appreciation breakfast; staff appreciation; teacher breakfast; teacher luncheon; teacher gifts; thank-you cards; teacher appreciation week; write thank you notes; teacher of the month; thank you letters | Builds goodwill at school
#D
Pin design contest | trade pins; design a trading pin; pin trading; state pin design; collect pins; t-shirt design contest; trading pins; pin design; pin trading night | Members create the association pin
SBE certification project | SBE certification; school-based enterprise certification; gold certification; gold certify the school store; store inventory; certify the school store; SBE manual; marketing campaign for the school store; school based enterprise certification | Documents the store's practices
Parliamentary procedure | robert's rules of order; take minutes; parli pro; roberts rules; write meeting minutes; write bylaws; constitution; amend bylaws; debate | Rules for running meetings
Business etiquette dinner | etiquette dinner; dress for success workshop; etiquette lesson; etiquette workshop; professional dress day; dress for success; blazer day; dress up day; tie tying workshop; etiquette training; professional dress fashion show | Practices professional manners
Partner with a local business | business partnership; consult for a business; work with local businesses; chamber of commerce; business consulting; business partnerships; local business partnership; consulting; join the chamber of commerce; chamber of commerce meeting; partner with businesses; market research for a business | Real project for a real client
Charity walk or drive | miracle minute; mini-MDA; muscular dystrophy association; relay for life; march of dimes; 5k; walk for MDA; make-a-wish; charity walk; fundraise for charity; MDA; charity event; st jude; wish week; special olympics; cancer walk; breast cancer walk | Raises money for a health cause
Merit Award Program | leadership passport; member recognition; member of the month; honor cords; scholarship applications; apply for scholarships; apply for honor cords; member of the week; senior recognition; officer applications | Recognizes individual achievement
`),
];
