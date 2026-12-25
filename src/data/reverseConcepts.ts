import type { Facet, ReverseConcept } from "@/lib/clueJudge";
import { compact } from "@/lib/text";
import { DECA_PROMPTS } from "./decaPrompts";

/** A facet backed by a real prompt, so its rarity can follow live play. */
export interface ConceptFacet extends Facet {
  source?: { promptId: string; key: string };
}

export interface Concept extends ReverseConcept {
  facets: ConceptFacet[];
}

type Extra = [label: string, match: string, weight: number];

/**
 * Every prompt that lists the answer becomes a valid clue category automatically.
 * `extras` add categories the dataset does not cover. `leaks` are stems that give the answer away.
 */
function concept(answer: string, leaks: string[], ...extras: Extra[]): Concept {
  const target = compact(answer);
  const facets: ConceptFacet[] = [];
  let definition = "";
  let cluster: Concept["cluster"] | undefined;
  for (const prompt of DECA_PROMPTS) {
    const hit = prompt.answers.find((a) => [a.text, ...a.aliases].some((spelling) => compact(spelling) === target));
    if (!hit) continue;
    definition ||= hit.definition;
    cluster ??= prompt.cluster;
    facets.push({
      label: prompt.text.replace(/^Name (?:an? |the |something )?/, ""),
      match: prompt.clue,
      weight: hit.weight,
      source: { promptId: prompt.id, key: hit.key },
    });
  }
  if (!cluster) throw new Error(`Reverse concept not in the dataset: ${answer}`);
  facets.push(...extras.map(([label, match, weight]) => ({ label, match, weight })));
  return { id: `rev-${target}`, answer, cluster, definition, leaks, facets };
}

export const REVERSE_CONCEPTS: Concept[] = [
  concept("Loss leader pricing", ["loss", "leader"],
    ["ways to bring shoppers into a store", "traffic|shopper|foot traffic|into store|into a store|lure|attract & store|customer|shopper|retail|supermarket|grocer", 0.022],
    ["pricing practices limited by some state laws", "illegal|restrict|banned|regulat|law & pric|sell|retail", 0.004]),
  concept("SWOT analysis", ["swot", "strength", "weakness"],
    ["four-part business tools", "four|quadrant|2x2|matrix|acronym & tool|business|strateg|analy|part|planning", 0.05],
    ["business acronyms", "acronym|abbreviation|initial & business|marketing|deca|strateg", 0.03]),
  concept("Penetration pricing", ["penetrat"],
    ["market entry tactics", "market entry|enter|launch|new product & tactic|strateg|way|market|pric", 0.035]),
  concept("Decoy pricing", ["decoy"],
    ["menu design tricks", "menu|movie popcorn|popcorn|three option|subscription tier & trick|design|pric|tactic|psycholog", 0.012]),
  concept("Break-even point", ["break", "even"],
    ["numbers every new owner should calculate", "calculate|number|formula|math & owner|startup|entrepreneur|new business|business", 0.05],
    ["points on a cost-volume-profit graph", "graph|chart|cost volume & point|cost|profit|line", 0.09]),
  concept("Net promoter score", ["promoter", "net", "score"],
    ["customer loyalty measures", "loyal|satisf|recommend & measure|metric|survey|customer|way", 0.035],
    ["survey results on a scale", "survey|zero to ten|0 to 10|scale & metric|result|customer|question", 0.02]),
  concept("Burn rate", ["burn"],
    ["signs a startup is in trouble", "sign|warning|trouble|fail|danger & startup|start-up|start up|business|venture|company", 0.03],
    ["cash flow measures", "cash|spending & measure|metric|term|number|rate|startup", 0.025]),
  concept("Gantt chart", ["gantt"],
    ["visual planning tools", "visual|chart|graph|diagram & plan|schedul|project|tool|time", 0.05],
    ["business tools named after a person", "named after|eponym|person & tool|chart|business|people|person", 0.02]),
  concept("RevPAR", ["revpar", "per available"],
    ["hospitality acronyms", "acronym|abbreviation|initial & hotel|hospitality|lodging|travel|tourism", 0.06]),
  concept("Sweepstakes", ["sweep"],
    ["promotions with legal rules", "legal|law|rule|regulat|no purchase & promotion|contest|marketing|giveaway|prize", 0.03],
    ["ways to win a prize", "prize|win|chance|luck & way|promotion|game|brand|company|customer", 0.05]),
  concept("Just-in-time", ["just in", "time"],
    ["Japanese management ideas", "japan|toyota & manage|business|idea|method|concept|production|manufactur|operation", 0.04],
    ["ways to cut storage costs", "storage|warehouse|holding|inventory|waste & cost|cut|reduc|save|lower|method|control", 0.025]),
  concept("Kaizen", ["kaizen"],
    ["Japanese business words", "japan|foreign & business|word|term|manage|concept", 0.07],
    ["continuous improvement methods", "improv|efficien & method|continuous|process|way|quality|concept", 0.03]),
  concept("Angel investors", ["angel"],
    ["people a founder pitches", "people|person|who|someone & pitch|founder|startup|entrepreneur|money|business", 0.06]),
  concept("Deductible", ["deduct"],
    ["out-of-pocket costs", "out of pocket|cost|pay & insur|health|medical|car|policy|accident", 0.05]),
  concept("Roth IRA", ["roth", "ira"],
    ["tax-advantaged accounts", "tax & account|advantage|free|saving|retire|invest", 0.04],
    ["things named after a senator", "senator|politician|named after & account|thing|finance|person", 0.004]),
  concept("Compound interest", ["compound", "interest"],
    ["reasons to start saving early", "early|young|reason|why & sav|invest|start|money|teen", 0.03],
    ["math in personal finance", "math|formula|exponent|calculation & money|financ|bank|sav|invest", 0.03]),
  concept("Opportunity cost", ["opportunit", "cost"],
    ["economic decision-making ideas", "econom|decision|choice|trade off|tradeoff & idea|concept|term|principle|making|theory", 0.045],
    ["things people forget when choosing college", "college|choice|choosing|decision & forget|hidden|cost|price|consider|give up", 0.01]),
  concept("Venture capital", ["ventur"],
    ["Silicon Valley industries", "silicon valley|high growth|tech|private & industr|money|invest|source|startup|financ", 0.03]),
  concept("Franchise", ["franchis"],
    ["ways to become your own boss", "own boss|own business|become|owner|buy a business & way|business|owner|boss|start", 0.04],
    ["business relationships with royalties", "royalt|licens|contract & business|agreement|relationship|fee|model", 0.03]),
  concept("Trademark", ["trademark", "trade mark"],
    ["types of intellectual property", "intellectual|ip|protect & type|property|protect|idea|legal|brand", 0.2],
    ["things registered with a federal office", "register|registration|federal|government|uspto & thing|office|brand|business|name|agency", 0.03]),
  concept("Limited liability company", ["liabil", "llc", "limited"],
    ["forms of business ownership", "ownership|business structure|structure|form|entity & business|owner|type|form|legal|company", 0.3],
    ["filings with the state", "state|file|filing|paperwork|register & business|state|start|company|new", 0.05]),
  concept("Cognitive dissonance", ["cognitiv", "dissonan"],
    ["feelings after a big purchase", "after|regret|remorse|post purchase|feeling & purchase|buy|bought|sale|spend", 0.03],
    ["psychology vocabulary", "psycholog|mental|mind|brain & term|word|concept|vocabulary|theory|idea", 0.02]),
  concept("Scarcity", ["scarc"],
    ["basic economic problems", "econom & basic|problem|concept|term|principle|fundamental", 0.08],
    ["pressure tactics in ads", "pressure|urgency|trick|limited time & ad|sale|market|tactic|shop|online", 0.05]),
  concept("Influencer marketing", ["influenc"],
    ["jobs that did not exist 20 years ago", "did not exist|didnt exist|new|modern|recent|20 year & job|career|market|industry|tactic", 0.02]),
  concept("Focus group", ["focus", "group"],
    ["qualitative research methods", "qualitative|discussion|opinion & research|method|data|way|customer|gather", 0.12],
    ["ways to earn money giving your opinion", "opinion|feedback|paid to talk & earn|money|paid|way|company|share", 0.02]),
  concept("Mystery shopping", ["myster", "shop", "secret"],
    ["fun side jobs", "side job|part time|gig|fun|odd|weird & job|gig|work|money|way", 0.006],
    ["ways to check employee performance", "employee|service quality|customer service & check|evaluat|measure|monitor|way|test|improv", 0.02]),
  concept("Concierge", ["concierge"],
    ["French words used in business", "french|foreign & word|term|business|hotel|english", 0.02],
    ["people who get you dinner reservations", "reservation|ticket|recommend|local tip & people|person|who|hotel|travel|get|help", 0.05]),
  concept("Yield management", ["yield", "manag"],
    ["reasons airfare changes", "airfare|airline|plane ticket|flight|ticket price & reason|why|change|pric|practice|strateg", 0.03],
    ["perishable inventory strategies", "perishable|empty room|unsold|capacity & strateg|inventory|sell|room|seat|pric|manag", 0.05]),
  concept("Ecotourism", ["eco", "tour"],
    ["sustainable vacation ideas", "sustainab|green|environment|nature|responsib & vacation|travel|trip|industry|way|idea|holiday", 0.05],
    ["things Costa Rica is known for", "costa rica|rainforest|galapagos|wildlife & known|thing|travel|famous|trip|industry", 0.03]),
  concept("Timeshare", ["timeshar", "time shar"],
    ["purchases people regret", "regret|bad|worst|mistake|waste & purchase|buy|money|invest|people", 0.03],
    ["things sold with high-pressure pitches", "pressure|pitch|free lunch|presentation|salesp & sold|sell|sale|thing|product|vacation", 0.02]),
  concept("Ghost kitchen", ["ghost", "kitchen", "cloud"],
    ["trends since food delivery took off", "deliver|pandemic|uber eats|doordash|app & trend|restaurant|food|change|new|concept", 0.03]),
  concept("Servant leadership", ["servant", "serv"],
    ["people-first management ideas", "people first|employee first|humble|empower & manag|lead|boss|idea|style|approach", 0.035]),
  concept("Laissez-faire leadership", ["laissez", "fair"],
    ["French phrases in business class", "french|foreign & phrase|term|word|business|class|econom", 0.06],
    ["ways to manage experts", "expert|creative|skilled|experienced|independent & manag|lead|team|way|boss", 0.03]),
  concept("Six Sigma", ["sigma", "six"],
    ["programs with colored belts", "belt|martial|karate & program|certif|business|level|thing|system", 0.03],
    ["terms with a number in them", "number|digit|numeral & term|business|name|phrase|word|thing", 0.012]),
  concept("Exit interview", ["exit", "interview"],
    ["ways to learn why employees quit", "quit|leav|turnover|resign & way|employee|worker|learn|reason|people|hr", 0.05]),
  concept("Collateral", ["collateral"],
    ["the five Cs of credit", "five c|5 c|c of credit|cs of credit & credit|loan|lend|bank|factor", 0.18],
    ["things banks want before lending", "bank|lender|lend & want|require|need|ask|before|loan|thing", 0.05]),
  concept("Ponzi scheme", ["ponzi", "schem"],
    ["famous frauds", "famous|historic|biggest|madoff|notorious & fraud|crime|scam|scandal|con", 0.06],
    ["crimes named after a person", "named after|eponym & crime|person|scam|fraud|thing|people", 0.06]),
  concept("Credit utilization", ["utiliz", "utilis"],
    ["percentages lenders check", "percent|ratio|number|30 & lender|bank|credit|loan|check|borrow", 0.06]),
  concept("Subscription", ["subscri"],
    ["things billed monthly", "month|recurring|automatic & bill|pay|charge|expense|thing|cost", 0.12],
    ["reasons people overspend without noticing", "overspend|forget|waste|notice|hidden|leak & money|spend|reason|expense|people|way", 0.04]),
  concept("Diversification", ["diversif"],
    ["ways to lower investment risk", "risk|safer|protect|reduce & invest|portfolio|stock|lower|way|money", 0.15]),
  concept("Tariff", ["tariff"],
    ["trade barriers", "trade barrier|barrier|protectionis|import|international trade & trade|type|good|global|govern|barrier|limit", 0.25],
    ["reasons prices rise on foreign goods", "foreign|import|overseas|china & price|cost|expensive|reason|why|raise|increase", 0.07]),
  concept("Glass trophy", ["glass", "troph"],
    ["things DECA members dream of winning", "win|dream|award|prize|earn & deca|icdc|member|student|compet", 0.16],
    ["breakable things carried home from a trip", "break|fragile|carry|carried|suitcase|home & thing|trip|item|travel|airport|flight|win", 0.004]),
  concept("Delta Epsilon Chi", ["delta", "epsilon", "chi"],
    ["names that sound like a fraternity", "greek|fraternit|sororit|letter & name|sound|organization|club|group|deca", 0.006]),
  concept("Anaheim", ["anaheim"],
    ["cities in Southern California", "california|orange county|west coast|southern & cit|place|town", 0.05],
    ["cities with a Disney park", "disney|theme park|amusement & cit|place|town|where|location", 0.2]),
  concept("Product placement", ["placement", "product plac"],
    ["ways brands appear in movies", "movie|film|tv show|television|music video|show & brand|way|appear|ad|company|product", 0.05]),
  concept("Private label", ["privat", "label"],
    ["reasons Costco is profitable", "costco|kirkland|target|walmart|grocer|retailer|store & profit|reason|brand|cheap|sell|product|margin", 0.05]),
  concept("Outsourcing", ["outsourc", "out sourc"],
    ["ways to cut labor costs", "labor|payroll|cost|wage|cheaper & cut|reduc|save|lower|way|business|compan", 0.06],
    ["controversial business practices", "controvers|ethic|unpopular|critic & business|practice|compan|decision|issue", 0.03]),
  concept("Upselling", ["upsell", "up sell"],
    ["things a fast-food cashier says or does", "cashier|fast food|drive thru|waiter|server|fries & thing|say|do|employee|worker|ask|job", 0.03],
    ["ways to raise the average order value", "average order|order value|per customer|ticket|transaction|bigger & way|raise|increase|grow|sale|spend|value", 0.05]),
  concept("Bait and switch", ["bait", "switch"],
    ["unethical retail tactics", "unethical|illegal|dishonest|shady|decept|mislead & retail|sale|advertis|tactic|store|market|business|practice", 0.06]),
];

const byId = new Map(REVERSE_CONCEPTS.map((entry) => [entry.id, entry]));

export function getConcept(id: string): Concept {
  const entry = byId.get(id);
  if (!entry) throw new Error(`Unknown concept: ${id}`);
  return entry;
}
