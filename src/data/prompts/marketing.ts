import { definePrompt, rule } from "../define";

export const MARKETING = [
  definePrompt(
    {
      id: "mk-pricing-strategies", cluster: "MK", blitz: true,
      text: "Name a pricing strategy or pricing tactic",
      clue: "pric & strateg|tactic|method|approach|technique|way|type|kind",
      optional: "pricing, price, strategy, tactic, method",
      dynamic: [rule("pricing, price strategy", "discount, everyday, weekend, holiday, clearance, member, membership, student, senior, volume, quantity, wholesale, retail, contract, negotiated, menu, event, day of week, happy hour, early bird, last minute, matinee", "A recognized adjustment to the base price for a buyer group, time or quantity.", "Adjustment")],
    },
    `
#C
Penetration pricing | market penetration | Low launch price to win market share quickly | New product
Price skimming | skimming; skim pricing | High launch price, lowered over time | New product
Competitive pricing | competition-based pricing; competitor-based pricing; going-rate pricing | Price set relative to rivals | Competition
Psychological pricing | psych pricing | Prices chosen for how buyers feel about them | Psychology
Bundle pricing | bundling; product bundling | Several items sold together for one price | Product mix
#A
Dynamic pricing | surge pricing; real-time pricing | Price changes with live demand | Demand
Value-based pricing | value pricing; perceived value pricing | Price set by what the benefit is worth to the buyer | Demand
Cost-plus pricing | markup pricing; cost-based pricing | Unit cost plus a fixed markup | Cost
Odd-even pricing | odd pricing; charm pricing; even pricing; 99 cent pricing | $9.99 signals a bargain; $10 signals quality | Psychology
Premium pricing | luxury pricing; image pricing | High price that signals quality | Psychology
#R
Prestige pricing | status pricing | High price used to attract status-seeking buyers | Psychology
Loss leader pricing | loss leader; leader pricing | Item sold below cost to draw traffic | Promotion
Everyday low pricing | EDLP | Consistently low prices with few sales | Promotion
High-low pricing | hi-lo pricing | Regular high prices with frequent deep sales | Promotion
Economy pricing | budget pricing; no-frills pricing | Low price from minimal cost and marketing | Cost
Freemium pricing | freemium | Free basic tier, paid upgrades | Digital
Subscription pricing | recurring pricing | Recurring fee for ongoing access | Digital
Geographic pricing | geographical pricing; zone pricing; regional pricing | Price varies by location or shipping zone | Adjustment
#S
Price lining | product line pricing | Set price points separate quality levels in a line | Product mix
Seasonal pricing | off-season pricing; peak pricing | Price shifts with predictable demand seasons | Demand
Break-even pricing | breakeven pricing | Price that exactly covers total costs | Cost
Target return pricing | target pricing; target profit pricing; rate-of-return pricing | Price set to earn a chosen return | Cost
Captive product pricing | razor and blade pricing; captive pricing | Cheap base product, profitable required refills | Product mix
Promotional pricing | sale pricing | Temporary price cut to lift short-term sales | Promotion
Tiered pricing | good better best pricing | Several packages at rising prices | Digital
#I
Decoy pricing | decoy effect pricing | A weak option makes another look like a deal | Psychology
Anchor pricing | price anchoring; reference pricing | A high reference price makes the real price look low | Psychology
Predatory pricing | | Below-cost pricing meant to drive out rivals; illegal under antitrust law | Competition
Optional product pricing | add-on pricing; a la carte pricing | Low base price with priced extras | Product mix
Yield management pricing | yield pricing; revenue management pricing | Fixed perishable capacity priced by demand | Demand
Pay what you want pricing | name your price; pay what you can | Buyer decides the amount | Demand
#D
By-product pricing | byproduct pricing | Selling production leftovers to lower the main item's price | Product mix
FOB origin pricing | FOB pricing; free on board pricing | Buyer pays freight from the shipping point | Adjustment
Basing-point pricing | base point pricing | Freight charged from a set city, wherever goods ship from | Adjustment
Van Westendorp pricing | price sensitivity meter; van westendorp price sensitivity meter | Survey method that finds an acceptable price range | Demand
Two-part tariff | two part pricing | Entry fee plus a per-unit charge | Product mix
`),
  definePrompt(
    {
      id: "mk-advertising-media", cluster: "MK", blitz: true,
      text: "Name a type of advertising media or a place a business can run an ad",
      clue: "ad|advertis|promotion & media|place|medium|channel|format|where|type|way",
      optional: "advertising, advertisement, ad, ads, marketing, media",
      dynamic: [rule("ad, ads, advertising, advertisement", "stadium, airport, gym, mall, elevator, taxi, subway, train, bench, truck, escalator, restroom, bathroom, gas station, yearbook, app, mobile, spotify, twitch, linkedin, reddit, streaming, hulu", "Out-of-home or digital placement bought to reach a specific audience.", "Out-of-home")],
    },
    `
#C
Television | TV; commercial; TV commercial; television commercial | Broadcast medium with sight, sound and mass reach | Broadcast
Social media | social; social network | Paid posts on social platforms | Digital
Billboard | billboards; outdoor billboard | Large outdoor display; high frequency, short message | Out-of-home
Radio | radio commercial; radio spot | Audio broadcast; low cost and local | Broadcast
Newspaper | newspapers | Print medium with timely local reach | Print
#A
Magazine | magazines | Print medium with targeted readership and long life | Print
Instagram | IG; instagram stories | Visual social platform owned by Meta | Digital
YouTube | youtube pre-roll | Video platform selling pre-roll and in-stream ads | Digital
Email | email newsletter; e-mail | Messages sent to an opted-in list | Direct
Website | internet; online; web | Owned or paid space online | Digital
#R
TikTok | tik tok | Short-form video platform | Digital
Facebook | meta | Social platform with detailed audience targeting | Digital
Direct mail | mail; mailers | Printed pieces sent to homes | Direct
Podcast | podcasts | Host-read or inserted audio ads | Broadcast
Flyer | flyers; leaflet; handbill | Inexpensive single-sheet print piece | Print
Bus wrap | bus; bus ads; transit; transit advertising | Ads on public transportation | Out-of-home
Search engine | google ads; google; search ads; paid search; pay per click; PPC | Ads bought on keywords in search results | Digital
Banner ad | display ad; web banner; banner | Graphic ad on a web page | Digital
Poster | posters | Printed sheet for walls and windows | Print
#S
Brochure | pamphlet | Folded print piece with product detail | Print
Text message | SMS; text; text message marketing | Permission-based mobile messages | Direct
Movie theater | cinema; movie theatre; cinema advertising | Ads before a film; captive audience | Broadcast
Catalog | catalogue | Bound product listing sent to buyers | Print
Point-of-purchase display | POP display; POP; in-store display; end cap | Display near the checkout or shelf | In-store
Window display | storefront window | Merchandise staged to pull in passersby | In-store
Product placement | brand integration | Branded product shown inside entertainment | Broadcast
Coupon insert | free standing insert; FSI | Coupon sheet tucked into a newspaper | Print
#I
Yellow Pages | phone book; directory; directory advertising | Paid listing in a business directory | Print
Digital signage | digital billboard; jumbotron; electronic sign | Electronic screens with changing messages | Out-of-home
Specialty item | promotional product; swag; advertising specialty; branded merchandise | Useful item imprinted with a logo | In-store
Infomercial | paid programming | Program-length television advertisement | Broadcast
Door hanger | doorhanger | Printed card left on a doorknob | Direct
Blimp | goodyear blimp; aerial advertising; airplane banner; skywriting | Message carried in the sky | Out-of-home
#D
Shelf talker | shelf wobbler; shelf sign | Small sign attached to a retail shelf edge | In-store
Advergame | in-game advertising; video game | Brand message built into a game | Digital
Floor graphic | floor decal; floor ad | Printed decal on a store floor | In-store
Shopping cart ad | grocery cart; shopping cart | Ad panel on a grocery cart | In-store
Bill stuffer | statement stuffer; envelope stuffer | Ad enclosed with a customer's bill | Direct
Programmatic display | programmatic; programmatic advertising | Ad space bought by automated auction | Digital
`),
  definePrompt(
    {
      id: "mk-segmentation", cluster: "MK",
      text: "Name a characteristic marketers use to segment a market",
      clue: "segment|target market|demographic|customer characteristic|way to divide & market|variable|customer|characteristic|consumer|way|trait|factor",
      optional: "segmentation, level, status",
    },
    `
#C
Age | age group; age range | Demographic: years lived
Gender | sex | Demographic: male, female or other identity
Income | income level; household income; salary | Demographic: money earned
Location | geography; geographic; geographic location; where they live | Geographic: where customers live or buy
#A
Lifestyle | lifestyles | Psychographic: how people spend time and money
Education | education level | Demographic: highest schooling completed
Ethnicity | race; ethnic background | Demographic: cultural or racial background
Occupation | job; career; profession | Demographic: type of work
Interests | hobbies; hobby | Psychographic: what people enjoy
#R
Marital status | relationship status; married | Demographic: single, married, divorced or widowed
Religion | religious affiliation | Demographic: faith
Family size | household size; number of children | Demographic: people in the home
Values | beliefs; core values | Psychographic: what people consider important
Personality | personality traits | Psychographic: consistent patterns of behavior
Climate | weather | Geographic: temperature and season patterns
Attitudes | opinions | Psychographic: feelings toward a product or issue
Psychographics | psychographic | Grouping by lifestyle, values and attitudes
Demographics | demographic | Grouping by measurable population statistics
#S
Usage rate | heavy users; frequency of use; purchase frequency | Behavioral: how much of a product is consumed
Brand loyalty | loyalty; loyalty status | Behavioral: tendency to rebuy one brand
Benefits sought | benefit; product benefits | Behavioral: main result the buyer wants
Generation | generational cohort; gen z; millennials | Demographic: shared birth-era experience
Social class | socioeconomic status; class | Demographic: rank from income, education and job
Population density | urban suburban rural; urban or rural | Geographic: city, suburb or countryside
Family life cycle | life stage; stage of life | Demographic: stage from single to empty nester
Nationality | citizenship; country of origin | Demographic: country of origin
#I
Homeownership | home owner; renter or owner | Demographic: owns or rents a home
Buying occasion | purchase occasion; occasion | Behavioral: event that triggers the purchase
Language | primary language; language spoken | Demographic: language used at home
Disposable income | after-tax income | Demographic: income left after taxes
Political affiliation | political party; politics | Demographic: party or ideology
#D
User status | first-time user; nonuser; ex-user | Behavioral: non-, potential, first-time, regular or ex-user
Buyer readiness stage | readiness to buy; readiness stage | Behavioral: aware, interested or ready to purchase
Firmographics | company size; industry; NAICS code | B2B: industry, size and revenue of a company
Discretionary income | | Demographic: income left after taxes and necessities
Technographics | device usage; technology usage | Grouping by technology owned and used
`),
  definePrompt(
    {
      id: "mk-performance-indicators", cluster: "MK", blitz: true,
      text: "Name a topic covered by Marketing cluster performance indicators",
      clue: "performance indicator|pi|exam topic|instructional area|cluster exam & market|cluster|exam|deca",
      optional: "explain, nature, concept, describe, discuss, identify, role, develop, function, scope",
    },
    `
#C
Pricing | pricing function; nature and scope of the pricing function; set prices; price | PI: Explain the nature and scope of the pricing function | Pricing
Promotion | role of promotion; role of promotion as a marketing function | PI: Explain the role of promotion as a marketing function | Promotion
Selling | selling function; sales; nature and scope of the selling function | PI: Explain the nature and scope of the selling function | Selling
Market research | marketing research; nature of marketing research | PI: Explain the nature of marketing research | Marketing information
Target market | market identification; concept of market and market identification; target audience | PI: Explain the concept of market and market identification | Market planning
#A
Channels of distribution | distribution channels; channel management; distribution; nature of channels of distribution | PI: Explain the nature of channels of distribution | Channel management
Branding | corporate branding; nature of corporate branding | PI: Explain the nature of corporate branding | Product/service management
Promotional mix | elements of the promotional mix; promotion mix | PI: Identify the elements of the promotional mix | Promotion
SWOT analysis | SWOT; conduct SWOT analysis | PI: Conduct SWOT analysis for use in the marketing planning process | Market planning
Product life cycle | product life cycles; PLC; impact of product life cycles | PI: Identify the impact of product life cycles on marketing decisions | Product/service management
#R
Marketing plan | marketing plans; develop marketing plan | PI: Develop marketing plan | Market planning
Selling process | the selling process; sales process; steps of a sale | PI: Explain the selling process | Selling
Advertising media | types of advertising media | PI: Explain types of advertising media | Promotion
Product mix | concept of product mix; modify product mix | PI: Explain the concept of product mix | Product/service management
Supply and demand | principles of supply and demand | PI: Explain the principles of supply and demand | Economics
Market segmentation | ways to segment markets; segmentation | PI: Identify ways to segment markets for marketing communications | Market planning
Social media | use of social media for digital marketing; social media marketing | PI: Explain the use of social media for digital marketing | Promotion
Customer service | nature of customer service; positive customer relations | PI: Explain the nature of positive customer relations | Customer relations
#S
Competition | concept of competition | PI: Explain the concept of competition | Economics
Unique selling proposition | USP; unique selling point | PI: Identify company's unique selling proposition | Product/service management
Brand promise | company brand promise | PI: Identify company's brand promise | Customer relations
Break-even point | break-even; break even analysis; calculate break-even point | PI: Calculate break-even point | Pricing
Feature-benefit selling | features and benefits; feature benefit | PI: Analyze product information to identify product features and benefits | Selling
Word of mouth | word-of-mouth channels; word of mouth marketing | PI: Describe word-of-mouth channels used to communicate with targeted audiences | Promotion
Emotional intelligence | nature of emotional intelligence | PI: Describe the nature of emotional intelligence | Emotional intelligence
Product positioning | position products; positioning | PI: Develop strategies to position products/services | Product/service management
#I
Closing the sale | close the sale; closing | PI: Close the sale | Selling
Marketing functions | marketing functions and related activities; seven functions of marketing | PI: Describe marketing functions and related activities | Market planning
Press kit | create a press kit | PI: Create a press kit | Promotion
Warranties and guarantees | warranty; guarantee; warranties | PI: Explain the use of warranties and guarantees | Product/service management
Handling customer complaints | customer complaints; handle complaints; difficult customers | PI: Handle customer/client complaints | Customer relations
Visual merchandising | create displays; types of display arrangements; displays | PI: Explain types of display arrangements | Promotion
#D
Channel selection | select channels of distribution; choosing distribution channels | PI: Select channels of distribution | Channel management
Legal considerations in pricing | pricing laws; legal considerations for pricing | PI: Explain legal considerations for pricing | Pricing
Storyboards | evaluate storyboards; storyboard | PI: Evaluate storyboards for broadcast advertisements | Promotion
Vertical integration in channels | channel conflict; channel-member relationships | PI: Describe channel-member relationships | Channel management
Marketing-information management | need for marketing data; marketing data; MIM | PI: Describe the need for marketing data | Marketing information
Product placement opportunities | product placement; use of product placement | PI: Explain the use of product placement | Promotion
`),
  definePrompt(
    {
      id: "mk-sales-promotion", cluster: "MK",
      text: "Name a sales promotion technique that gives customers an incentive to buy",
      clue: "sales promotion|incentive|promotion|promo|deal & technique|tactic|customer|type|way|kind|tool|store|shopper",
      optional: "program, promotion, offer, giveaway",
      dynamic: [rule("discount, sale", "student, senior, military, employee, holiday, seasonal, black friday, memorial day, labor day, back to school, semiannual, anniversary, member, birthday, teacher, first time, end of season", "Short-term price cut aimed at a group or calendar event.")],
    },
    `
#C
Coupons | coupon; promo code; discount code | Certificate for a price reduction
Discount | sale; percent off; markdown; price cut | Temporary lower price
Buy one get one free | BOGO; buy one get one; two for one | Second unit free or reduced
Free samples | sample; sampling; free sample | Trial amount given at no cost
#A
Loyalty program | rewards program; rewards; loyalty card; frequent shopper program | Rewards for repeat purchases
Contest | contests | Prize awarded for skill
Giveaway | free gift; freebie; social media giveaway | Item given away to create interest
Rebate | mail-in rebate; rebates | Partial refund after purchase
Free shipping | free delivery | Seller absorbs delivery cost
#R
Sweepstakes | sweepstake; raffle | Prize awarded by chance; no purchase may be required
Gift with purchase | GWP; free gift with purchase | Bonus item when a purchase qualifies
Flash sale | limited-time offer; lightning deal; limited time sale | Deep discount for a few hours or days
Free trial | trial; trial period | Use before paying
Referral bonus | refer a friend; referral program | Reward for bringing in a customer
Punch card | stamp card; buy ten get one free | Free item after a set number of visits
Bundle deal | bundle; value pack; combo deal; value meal | Several items for less than separate prices
#S
Gift card | gift certificate; bonus gift card | Prepaid value, often given as a purchase bonus
Point-of-purchase display | POP display; in-store display; end cap | Display that prompts unplanned buying
Product demonstration | demo; in-store demo; demonstration | Live show of the product in use
Cash back | cashback | Percentage of spend returned
Bonus pack | bonus size; twenty percent more free | Extra product at the regular price
Premium | premiums; toy in the box; prize inside | Free or low-cost item tied to a purchase
Clearance sale | clearance; closeout; liquidation sale | Deep markdown to clear stock
Early bird special | early access; early bird discount | Reward for buying early
#I
Trade-in allowance | trade-in; trade in program | Credit for returning an old product
Tie-in promotion | cross-promotion; co-promotion; movie tie-in | Two brands promoted together
Zero percent financing | no interest financing; zero percent interest; buy now pay later | Pay over time without interest
Doorbuster | door buster | Extreme deal for the first shoppers in
Price matching | price match guarantee; price match | Seller meets a rival's lower price
Money-back guarantee | satisfaction guarantee | Refund if the buyer is unhappy
#D
Slotting allowance | slotting fee | Trade promotion: payment for shelf space
Push money | spiff; spiv; PM | Trade promotion: bonus to salespeople for pushing a brand
Self-liquidating premium | self liquidator | Premium priced to cover its own cost
Instant-win game | scratch and win; instant win; scratch off | Chance prize revealed on the spot
Trading stamps | green stamps; S&H Green Stamps | Stamps collected with purchases and redeemed for goods
`),
  definePrompt(
    {
      id: "mk-kpis", cluster: "MK", blitz: true,
      text: "Name a metric or KPI a marketing team would track",
      clue: "metric|kpi|measure|analytic|track|number|indicator & market|campaign|digital|website|ad|online|email|social",
      optional: "rate, number, total",
      dynamic: [rule("rate", "view through, scroll, form completion, trial, activation, renewal, response, attendance, sign up, add to cart, upsell, referral, subscription, video completion, save, share, reply", "Share of people who complete one specific action.", "Conversion")],
    },
    `
#C
Return on investment | ROI | Net gain divided by cost | Financial
Click-through rate | CTR; clicks | Clicks divided by impressions | Advertising
Conversion rate | conversions; CVR | Share of visitors who take the desired action | Conversion
Impressions | views; ad impressions | Times content was displayed | Reach
Engagement rate | engagement; social engagement | Interactions divided by reach or followers | Social
#A
Followers | follower count; follower growth; subscribers | Size of the social audience | Social
Website traffic | page views; site traffic; website visits; web traffic | Visits to a site | Web
Sales revenue | sales; revenue; total sales; profit | Income from goods sold | Financial
Customer acquisition cost | CAC; cost per acquisition; CPA | Total spend divided by new customers | Financial
Reach | audience reach | Unique people who saw content | Reach
#R
Market share | share of market | Company sales divided by industry sales | Financial
Bounce rate | website bounce rate | Visitors who leave after one page | Web
Cost per click | CPC | Ad spend divided by clicks | Advertising
Customer lifetime value | CLV; LTV; lifetime value; CLTV | Profit expected over the whole relationship | Customer
Customer satisfaction | customer satisfaction score; CSAT | Survey rating of an experience | Customer
Email open rate | open rate | Opened emails divided by delivered | Email
Likes | comments; shares; number of likes | Simple social interactions | Social
Leads generated | leads; lead generation; number of leads | New prospects captured | Conversion
#S
Net promoter score | NPS | Percent promoters minus percent detractors | Customer
Return on ad spend | ROAS | Revenue divided by ad spend | Advertising
Cost per thousand impressions | CPM; cost per mille; cost per thousand | Cost to reach 1,000 views | Advertising
Customer retention rate | retention rate; retention; repeat purchase rate | Share of customers kept over a period | Customer
Brand awareness | brand recognition; brand recall; aided recall | Share of the market that knows the brand | Reach
Churn rate | churn; attrition rate | Share of customers lost over a period | Customer
Average order value | AOV; average transaction value; average ticket | Revenue divided by orders | Financial
Unsubscribe rate | opt-out rate; unsubscribes | Recipients who leave an email list | Email
#I
Cost per lead | CPL | Spend divided by leads captured | Advertising
Cart abandonment rate | abandoned cart rate; shopping cart abandonment | Carts created but not purchased | Conversion
Time on page | session duration; dwell time; average session duration; time on site | How long visitors stay | Web
Frequency | ad frequency | Average times one person sees an ad | Reach
Share of voice | SOV | Brand's portion of all category advertising or mentions | Reach
Organic traffic | organic search traffic; search ranking; keyword ranking | Visits from unpaid search | Web
#D
Quality score | google quality score; ad quality score | Google's relevance rating for a keyword ad | Advertising
Gross rating points | GRP; GRPs; target rating points | Reach multiplied by frequency | Reach
Marketing qualified leads | MQL; MQLs; sales qualified leads; SQL | Leads judged likely to buy | Conversion
Sentiment score | brand sentiment; social sentiment | Positive versus negative tone of mentions | Social
Email deliverability | delivery rate; email bounce rate | Share of emails that reach the inbox | Email
Cost per engagement | CPE | Spend divided by interactions | Advertising
`),
  definePrompt(
    {
      id: "mk-channel-members", cluster: "MK",
      text: "Name a type of retailer, wholesaler or other channel of distribution",
      clue: "retail|store|channel|distribut|intermediar|middlem|place to sell|place to shop & type|kind|channel|format|member|way|place|sell|shop",
      optional: "store, stores, shop, retailer, seller, selling",
      dynamic: [rule("store, shop", "shoe, clothing, book, toy, pet, music, sporting goods, furniture, electronics, jewelry, candy, liquor, school, hobby, craft, auto parts, office supply, gift, flower, bridal, video game, bike", "Specialty retailer with deep selection in one category.")],
    },
    `
#C
Department store | department stores | Large retailer with many product lines, e.g. Macy's
Grocery store | supermarket; grocery | Self-service food retailer
Online store | e-commerce; online retailer; website; internet; e-tailer | Sells through the internet
Wholesaler | wholesale; wholesalers | Buys in bulk and resells to retailers
Convenience store | corner store; c-store | Small store with long hours and higher prices
#A
Retailer | retail store; retail | Sells directly to final consumers
Specialty store | boutique; specialty | Deep selection in a narrow line
Discount store | discounter; big box store; mass merchandiser | Low prices on wide assortments
Mall | shopping mall; shopping center | Group of stores under one roof
#R
Warehouse club | wholesale club; warehouse store; membership warehouse | Members-only bulk retailer, e.g. Costco
Outlet store | factory outlet; outlet; outlet mall | Manufacturer-owned store for overstock
Pop-up shop | pop-up; popup store | Temporary retail space
Vending machine | vending; automatic vending | Automated unattended sale
Drugstore | pharmacy | Health items plus convenience goods
Thrift store | consignment shop; secondhand store; resale shop | Sells used goods
Distributor | distributors | Wholesaler with a close supplier relationship
Direct sales | direct selling; door-to-door; door to door sales | Producer sells to the consumer in person
Dollar store | variety store; five and dime | Inexpensive goods at low price points
#S
Broker | agent broker; brokers | Brings buyers and sellers together without owning goods
Agent | manufacturer's agent; manufacturers representative; sales agent | Represents producers; never takes title
Catalog sales | mail order; catalog; catalog retailer | Orders placed from a printed book
Farmers market | farm stand; roadside stand | Growers sell directly to shoppers
Kiosk | mall kiosk; cart | Small freestanding sales booth
Franchise | franchised store; chain store; chain | Outlet run under a licensed brand
Home shopping network | television home shopping; QVC; HSN; TV shopping | Products sold on live television
Superstore | category killer; hypermarket; supercenter | Very large store dominating a category
#I
Off-price retailer | off price store; off-price store | Brand names bought opportunistically, e.g. TJ Maxx
Dropshipper | drop shipper; dropshipping | Takes orders and title but never stocks goods
Direct to consumer | DTC; D2C; direct channel; company-owned store | Brand sells without intermediaries
Telemarketing | phone sales | Selling by telephone
Duty-free shop | duty free; duty free store | Tax-exempt goods for international travelers
Online marketplace | amazon marketplace; ebay; etsy; third-party marketplace | Platform hosting many sellers
#D
Rack jobber | rack jobbers; service merchandiser | Wholesaler that stocks and manages its own racks in stores
Cash-and-carry wholesaler | cash and carry | Limited-service wholesaler; buyers pay and haul
Commission merchant | commission agent; factor | Agent that takes possession of goods and sells for a fee
Multilevel marketing | MLM; network marketing | Reps earn from sales and recruits
Value-added reseller | VAR | Adds features or services, then resells
Truck jobber | truck wholesaler; wagon jobber | Sells and delivers from a vehicle
`),
  definePrompt(
    {
      id: "mk-research-methods", cluster: "MK",
      text: "Name a market research method or a source of marketing data",
      clue: "research|data|information & method|source|way|collect|market|gather|type|technique|customer",
      optional: "data, research, method, study, records",
    },
    `
#C
Survey | surveys; questionnaire; online survey; poll | Set of questions given to a sample
Focus group | focus groups | Moderated discussion with 6–12 people
Interview | interviews; personal interview; one-on-one interview | Direct questioning of one person
Observation | observing customers; observational research | Watching behavior without asking
#A
Experiment | test; experimentation; controlled experiment | Changing one variable to measure its effect
Customer reviews | online reviews; reviews; customer feedback; feedback form | Public feedback from buyers
Social media | social media polls; social media analytics | Comments, polls and platform statistics
Census data | census; us census; census bureau | Government population statistics
#R
Sales records | sales data; sales reports; internal records; past sales | Internal data on past transactions
Secondary research | secondary data; existing data | Data already collected for another purpose
Primary research | primary data; field research | New data gathered for the problem at hand
Test marketing | test market; market test; pilot | Limited launch to gauge demand
Competitor analysis | competitive analysis; competitor websites; competitor research | Study of rivals' offers and results
Website analytics | google analytics; web analytics; cookies | Tracked online behavior
Taste test | blind taste test; product testing; sampling | Consumers compare products directly
Phone survey | telephone interview; telephone survey | Questions asked by phone
Loyalty card data | loyalty program data; rewards card data | Purchases tied to a member account
#S
Trade publications | trade journal; industry reports; trade magazines | Industry-specific articles and statistics
Mystery shopping | mystery shopper; secret shopper | Researcher poses as a customer
Mail survey | direct mail survey; mail questionnaire | Printed questionnaire with a low response rate
Trade association | trade associations; industry association | Industry groups that publish data
Government reports | government data; government publications; government website | Free public statistics
A/B testing | split testing; AB test | Two versions shown at random to compare results
Customer database | CRM; CRM data; customer relationship management | Stored customer profiles and history
Mall intercept | mall intercept interview; intercept survey | Shoppers questioned in person at a mall
Point-of-sale scanner data | scanner data; POS data; checkout data | Purchases captured at checkout
#I
Suggestion box | comment card; comment cards | Written feedback left on site
Eye tracking | eye-tracking study; heat map; heatmap | Measures where people look
Consumer panel | panel; panel study; longitudinal panel | The same people tracked over time
Ethnography | ethnographic research; ethnographic study | Observing people in their natural setting
Data mining | big data; data analytics | Finding patterns in large data sets
#D
Syndicated research | nielsen; nielsen ratings; syndicated data; nielsen data | Data sold by subscription, e.g. Nielsen
Conjoint analysis | conjoint | Survey that reveals the value of each product feature
Neuromarketing | brain scan; fMRI; biometrics | Brain and body responses to marketing
Delphi method | delphi technique; expert panel | Repeated anonymous rounds of expert opinion
Netnography | social listening | Studying online communities and conversations
Exit interview | exit survey; exit poll | Questions as a customer leaves
`),
  definePrompt(
    {
      id: "mk-mascots", cluster: "MK",
      text: "Name a brand mascot or spokescharacter",
      clue: "mascot|spokes|character|face of & brand|company|food|cereal|ad|famous|commercial|character|mascot",
    },
    `
#C
Ronald McDonald | mcdonalds clown; ronald | McDonald's clown, introduced in 1963
Tony the Tiger | tony tiger; frosted flakes tiger | Kellogg's Frosted Flakes: "They're Gr-r-reat!"
GEICO Gecko | gecko; the gecko; geico lizard | Insurance mascot since 1999
Mr. Clean | mister clean; mr clean | Procter & Gamble cleaning brand
Pillsbury Doughboy | doughboy; poppin fresh; poppin' fresh | Baking mascot, officially Poppin' Fresh
#A
Colonel Sanders | the colonel; kfc colonel | KFC founder turned icon
Michelin Man | bibendum; michelin tire man | Tire mascot dating to 1898
M&M's characters | M&Ms; M and M; red and yellow m&ms | Mars candy spokescandies
Flo | flo from progressive; progressive flo | Progressive Insurance spokescharacter
Kool-Aid Man | kool aid guy; koolaid man | Wall-breaking pitcher: "Oh yeah!"
#R
Aflac Duck | aflac | Supplemental insurance mascot since 2000
Toucan Sam | froot loops toucan | Kellogg's Froot Loops: "Follow your nose"
Energizer Bunny | energizer rabbit | Battery mascot that keeps going
Jolly Green Giant | green giant | Vegetable brand mascot
Trix Rabbit | trix bunny; silly rabbit | General Mills: "Trix are for kids"
Mr. Peanut | planters peanut; mister peanut | Planters mascot with a monocle
Lucky the Leprechaun | lucky charms leprechaun; lucky | General Mills Lucky Charms
Wendy | wendys girl; wendy thomas | Named for founder Dave Thomas's daughter
Jake from State Farm | jake | State Farm spokescharacter in khakis
#S
Cap'n Crunch | captain crunch; capn crunch | Quaker cereal captain
Chester Cheetah | cheetos cheetah; chester | Cheetos mascot in sunglasses
The Burger King | the king; king from burger king | Burger King's royal mascot
Snap, Crackle and Pop | snap crackle pop; rice krispies elves | Rice Krispies trio
Mayhem | allstate mayhem; mayhem guy | Allstate's agent of chaos
Smokey Bear | smokey the bear | US Forest Service wildfire prevention icon
Duo the Owl | duolingo owl; duo; duolingo | Language app mascot known for social media
Coca-Cola Polar Bears | coke polar bear; polar bear; polar bears | Holiday campaign characters
Chuck E. Cheese | chuck e cheese; chuckie cheese | Pizza arcade mouse
#I
Count Chocula | general mills monsters; monster cereal | General Mills monster cereal vampire
Keebler Elves | ernie keebler; keebler elf | Cookie bakers in a hollow tree
Bullseye | target dog; bullseye the dog; target bull terrier | Target's bull terrier
Chick-fil-A Cows | chick fil a cow; eat mor chikin cows | "Eat Mor Chikin" billboard cows
Charlie the Tuna | starkist tuna; charlie tuna | StarKist: "Sorry, Charlie"
Little Caesar | little caesars man; pizza pizza guy | Little Caesars toga-wearing mascot
#D
Betty Crocker | | Fictional General Mills homemaker created in 1921
Clippy | clippit; microsoft paperclip | Microsoft Office assistant paperclip
Joe Camel | old joe | Cigarette mascot retired in 1997 after youth-marketing criticism
Speedy Alka-Seltzer | speedy | Tablet-bodied antacid mascot from the 1950s
The Noid | noid; dominos noid | Domino's pizza-ruining villain
Punchy | hawaiian punch guy; hawaiian punch | Hawaiian Punch mascot
Reddy Kilowatt | | Electric utility mascot created in 1926
`),
  definePrompt(
    {
      id: "mk-selling", cluster: "MK",
      text: "Name a step, skill or technique used in personal selling",
      clue: "sell|sale|salesp & step|technique|skill|process|tactic|way|method|personal",
      optional: "customer, selling, technique, step, method, sales",
    },
    `
#C
Closing the sale | close; closing; close the deal | Getting the customer's commitment to buy
Greeting the customer | greeting; approach; the approach; approaching the customer; greeting approach | First contact that sets the tone
Product presentation | present the product; presentation; sales pitch; pitch | Showing how the product meets the need
Follow-up | following up; follow up; followup | Contact after the sale to build loyalty
Handling objections | overcoming objections; objections; objection handling | Answering reasons for not buying
#A
Determining needs | determine needs; identify needs; needs assessment; asking questions; find out needs | Uncovering what the buyer wants
Suggestion selling | suggestive selling; add-on selling | Recommending extra items
Upselling | upsell; trading up; up selling | Moving the buyer to a better model
Prospecting | finding customers; finding leads; lead generation | Finding potential customers
Active listening | listening | Giving full attention to the buyer's words
#R
Cross-selling | cross sell | Offering related products
Building rapport | rapport; relationship building; build relationships | Creating trust with the buyer
Product knowledge | know the product; product information | Knowing features, uses and care
Cold calling | cold call; cold canvassing | Contacting prospects without notice
Demonstration | product demonstration; demo; demonstrate the product | Showing the product in use
Negotiation | negotiating; bargaining | Reaching terms both sides accept
Feature-benefit selling | features and benefits; feature benefit | Matching product features to buyer needs
Networking | network | Using contacts to find buyers
#S
Preapproach | pre-approach; preparation; research the customer | Preparing before customer contact
Qualifying leads | qualify; lead qualification; qualifying customers; qualifying | Confirming need, money and authority
Asking for referrals | referrals; referral; endless chain method | Existing customers suggest new ones
Trial close | trial closing | Early test of readiness to buy
Service approach | may I help you | Asking whether the customer needs help
Merchandise approach | theme approach | Opening with a comment about the product
Nonverbal communication | body language; eye contact; reading body language | Messages sent without words
#I
Consultative selling | consultative sales; solution selling; needs-satisfaction selling | Solving problems instead of pushing products
Assumptive close | assumption close | Acting as if the buyer has decided
Substitution method | substitution | Offering a different product to meet an objection
Creating urgency | urgency; standing-room-only close; limited time urgency | Showing that waiting has a cost
Third-party method | testimonial; testimonials; third party testimonial | Using another customer's experience
#D
Boomerang method | boomerang; boomerang technique | Turning an objection into a reason to buy
SPIN selling | SPIN | Situation, Problem, Implication, Need-payoff questions
Which close | alternative choice close; choice close | Asking which option, not whether
Superior-point method | superior point; compensation method | Admitting a flaw while offsetting it with strengths
Puppy dog close | take it home close | Letting the buyer try it so they won't give it back
Center of influence | centers of influence; bird dog | Well-connected person who steers prospects
Direct denial | denial method | Correcting misinformation with facts
`),
  definePrompt(
    {
      id: "mk-digital-tactics", cluster: "MK", level: "advanced",
      text: "Name a digital marketing tactic, tool or concept",
      clue: "digital|online|internet|web|social media|e-commerce & market|tactic|tool|strateg|concept|ad|technique|promotion",
      optional: "marketing, advertising, digital, online",
    },
    `
#C
Social media marketing | social media; social media posts; social media ads | Building an audience on social platforms
Email marketing | email; email newsletter; newsletter; email campaign | Messages to an opted-in list
Search engine optimization | SEO | Improving unpaid search ranking
Influencer marketing | influencer; influencers; brand ambassador | Paying creators to reach their followers
#A
Pay-per-click advertising | PPC; pay per click; google ads; paid search; search engine marketing; SEM | Paying for each ad click
Content marketing | content creation; blogging; blog; blog post | Useful content that attracts buyers
Website | web design; company website | A brand's owned home online
Video marketing | youtube videos; video; youtube; short-form video; tiktok; reels | Video used to inform or persuade
#R
Targeted ads | targeted advertising; personalized ads; ad targeting | Ads shown by data on interests or behavior
Affiliate marketing | affiliate links; affiliate program | Commission for referred sales
Hashtag campaign | hashtags; hashtag | Tag that groups and spreads posts
Retargeting | remarketing; retarget | Ads shown to people who already visited
Banner ads | display ads; display advertising; banner; pop-up ads | Graphic ads on websites
Google Analytics | web analytics; analytics | Tool for measuring site behavior
Mobile app | app; mobile marketing; push notifications; app marketing | Reaching buyers on their phones
Landing page | landing pages; squeeze page | Page built for one conversion goal
Viral marketing | viral video; going viral; memes; meme marketing | Content people spread themselves
#S
Call to action | CTA; call-to-action button | Prompt telling the visitor what to do next
A/B testing | split test; split testing | Comparing two versions at random
User-generated content | UGC; user generated | Customers create the content
Chatbot | chatbots; AI chatbot; live chat | Automated conversation with visitors
Livestream shopping | livestreaming; live shopping; live stream; social commerce | Selling during a live video
Keyword research | keywords; keyword; long-tail keywords | Finding the terms buyers search
Podcast sponsorship | podcast; podcast advertising; podcasting | Ads or shows in audio form
Webinar | webinars; virtual event | Live online seminar that generates leads
#I
Geofencing | geotargeting; geo-fencing; location-based marketing | Messages triggered by location
Marketing automation | drip campaign; drip email; email automation; automation | Timed messages sent by software
Lead magnet | gated content; ebook; free download; white paper | Free resource traded for contact details
Lookalike audience | custom audience; lookalike audiences | New prospects who resemble current customers
QR code | QR codes | Scannable link from physical to digital
Conversion rate optimization | CRO | Improving the share of visitors who act
#D
Programmatic advertising | programmatic; real-time bidding; RTB | Automated auction for ad space
Backlink building | backlinks; link building; backlink | Earning links that raise search authority
Schema markup | structured data; meta description; meta tags; rich snippet | Code that helps search engines read a page
Dark post | dark posts; unpublished post | Paid social ad that never appears on the page
Tracking pixel | pixel; meta pixel; UTM code; UTM parameters; facebook pixel | Code that records visits and conversions
Omnichannel marketing | omnichannel; omni-channel | One seamless experience across channels
Generative engine optimization | GEO; answer engine optimization; AEO; AI search optimization | Making content easy for AI answers to cite
`),
  definePrompt(
    {
      id: "mk-consumer-psychology", cluster: "MK", level: "advanced",
      text: "Name a psychological principle or influence on consumer buying behavior",
      clue: "psycholog|buying behavior|consumer behavior|persua|influence|buyer|purchase decision & principle|influence|consumer|buy|effect|market|factor|bias|decision",
      optional: "effect, bias, principle, theory, influence",
    },
    `
#C
Fear of missing out | FOMO | Worry about losing an opportunity others enjoy
Peer pressure | peers; friends; friends and family; reference group; reference groups | Influence from people the buyer identifies with
Scarcity | limited supply; limited time; limited edition | Limited availability raises desire
Emotion | emotions; emotional appeal; feelings | Buying to feel something
Social proof | reviews; bandwagon; bandwagon effect; popularity | Following what others already chose
#A
Color psychology | colors; color | Hues shape mood and perception
Need | needs; needs and wants; wants | A required or desired state that starts the buying process
Brand loyalty | loyalty; brand recognition | Habit of rebuying a trusted brand
Impulse buying | impulse; impulse purchase | Unplanned purchase triggered on the spot
Culture | cultural influence; cultural norms | Shared values that shape choices
#R
Maslow's hierarchy of needs | maslow; hierarchy of needs | Five need levels from physiological to self-actualization
Family influence | family; parents | Household members who shape purchases
Social status | status; prestige; status symbol | Buying to signal rank
Lifestyle | personality | Way of living that shapes choices
Price perception | perceived value; price; price quality association | Judging quality or fairness from price
Trust | credibility; authority; expert authority; celebrity endorsement | Believing the source of the message
Nostalgia | nostalgia marketing | Warm feelings about the past
Attitude | attitudes; beliefs | Learned positive or negative view
Habit | habits; routine; habitual buying; routine buying | Repeat purchase with little thought
#S
Reciprocity | reciprocation | Feeling obliged to return a favor
Cognitive dissonance | buyer's remorse; buyers remorse; post-purchase dissonance | Doubt after a purchase
Anchoring | anchor; anchoring bias; price anchoring | First number seen shapes later judgment
Motivation | motive; buying motive; rational motive; emotional motive; patronage motive | Inner drive to satisfy a need
Perception | selective perception; perceived risk | How stimuli are interpreted
Learning | conditioning; classical conditioning; learned behavior | Behavior changed by experience
Self-concept | self image; self-image; self-actualization; identity | Buying what fits one's view of oneself
Loss aversion | fear of loss | Losses hurt more than equal gains please
#I
Framing effect | framing; message framing | Wording of the same facts changes choices
Decoy effect | decoy; asymmetric dominance | A weaker third option steers choice
Paradox of choice | choice overload; decision fatigue; too many choices | Too many options reduce buying
Halo effect | halo | One good trait colors everything else
Opinion leaders | opinion leader; aspirational group; influencer; influencers | Admired people who shape choices
#D
Mere exposure effect | mere-exposure; familiarity; familiarity effect | Liking grows with repeated exposure
Endowment effect | endowment; ownership effect | People overvalue what they own
Veblen effect | conspicuous consumption; veblen; veblen good; snob effect | Demand rises because the price is high
Diderot effect | diderot | One new item triggers matching purchases
Foot-in-the-door technique | foot in the door; commitment and consistency; door in the face | Small yes leads to a bigger yes
Sunk cost fallacy | sunk cost | Continuing because of money already spent
Priming | subliminal messaging; subliminal advertising | Earlier cue shapes a later response
`),
  definePrompt(
    {
      id: "mk-branding", cluster: "MK",
      text: "Name an element of a brand or a branding strategy",
      clue: "brand & element|strateg|part|component|identity|type|build|concept|recogni",
      optional: "brand, branding, strategy",
    },
    `
#C
Logo | logos; brand mark; symbol; brandmark | Graphic symbol that identifies a brand
Slogan | tagline; catchphrase | Short memorable phrase
Brand name | name; company name; trade name | Word or words that can be spoken
Colors | color; color scheme; brand colors; color palette | Consistent palette that aids recognition
#A
Mascot | brand character; trade character; spokesperson | Character that personifies the brand
Packaging | package; package design | Container that protects and promotes
Jingle | theme song; sonic logo; sound; audio logo | Short musical brand cue
Font | typography; typeface | Consistent style of lettering
#R
Trademark | registered trademark; service mark; trade mark | Legal protection for brand identifiers
Brand loyalty | loyalty; customer loyalty | Consistent repeat preference
Brand image | reputation; image; brand reputation | What customers believe about the brand
Brand awareness | brand recognition; recognition; awareness | Whether buyers know the brand
Mission statement | mission; values; brand values; core values | The purpose behind the brand
Brand personality | personality; brand voice; tone; tone of voice; voice | Human traits linked to the brand
Co-branding | cobranding; brand partnership; collaboration; collab | Two brands on one product
Target audience | target market | Group the brand speaks to
Brand story | storytelling; brand storytelling; origin story | Narrative that gives the brand meaning
#S
Brand extension | extension; brand stretching | Existing name on a new product category
Private label | store brand; private brand; private label brand; private distributor brand | Brand owned by a retailer
Brand equity | equity | Added value a name gives a product
Brand positioning | positioning; position | Place in the buyer's mind against rivals
Rebranding | rebrand | Changing a brand's identity
Brand licensing | licensing; license; licensed brand | Renting the brand name to another firm
Generic brand | generic; no-name brand; generics | Plain product with no brand name
National brand | manufacturer brand; producer brand | Brand owned by the manufacturer
Brand promise | promise | The experience customers can always expect
Line extension | product line extension | New version within the same category
#I
Unique selling proposition | USP; unique selling point; differentiation; value proposition | The one claim rivals can't match
Trade dress | product shape; look and feel | Protected overall look of a product or store
Family branding | umbrella branding; family brand; umbrella brand | One name across many products
Brand guidelines | style guide; brand guide; brand book; brand kit | Rules for using the identity
Employer branding | employee branding; employer brand; internal branding | Reputation as a place to work
Personal branding | personal brand | Marketing a person as a brand
#D
Multibranding | house of brands; multi-brand strategy; individual branding | Several brands in one category
Brand architecture | brand hierarchy | How a company's brands relate
Ingredient branding | intel inside; ingredient brand | Promoting a component inside a product
Brand dilution | overextension | Weakening a brand through overuse
Mixed-brand strategy | mixed brand; mixed branding | Selling both national and private label versions
Challenger brand | underdog brand | Brand positioned against the leader
Cattle brand | hot iron branding; livestock brand | Burned owner's mark that gave branding its name
`),
];
