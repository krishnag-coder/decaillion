import { definePrompt, names, rule } from "../define";

export const ENTREPRENEURSHIP = [
  definePrompt(
    {
      id: "en-funding", cluster: "EN", blitz: true,
      text: "Name a way to fund or finance a new business",
      clue: "fund|financ|capital|raise money|money|investor & business|startup|start-up|venture|company|entrepreneur|source|new",
      optional: "funding, financing, money, investment, business, startup",
    },
    `
#C
Bank loan | loan; loans; business loan; bank loans | Borrowed money repaid with interest | Debt
Personal savings | savings; own money; self-funding; self funded | Owner's own money | Personal
Venture capital | venture capitalist; venture capitalists; VC; VCs | Professional funds that buy equity in high-growth firms | Equity
Friends and family | family; friends; family and friends; family loan; parents | Informal loans or gifts from people you know | Personal
Angel investors | angel investor; investors; investor; angels | Wealthy individuals who buy early equity | Equity
#A
Crowdfunding | kickstarter; gofundme; go fund me; indiegogo | Many small contributions raised online | Crowd
Small business grant | grant; grants; government grant; government grants; federal grant | Money that need not be repaid | Grants and awards
Credit cards | credit card; business credit card | Fast but expensive revolving debt | Debt
SBA loan | small business administration loan; small business administration; SBA; SBA 7(a) loan | Bank loan partly guaranteed by the government | Debt
#R
Bootstrapping | bootstrap | Growing from revenue with no outside money | Personal
Shark Tank | dragons den; dragon's den | TV pitch to celebrity investors | Equity
Partner | business partner; partnership; partners; partner contribution | Co-owner who contributes capital | Equity
Selling stock | issue stock; stock; sell shares; selling shares; equity financing | Trading ownership for cash | Equity
Initial public offering | IPO; going public | First sale of shares to the public | Equity
Line of credit | business line of credit | Draw funds as needed up to a limit | Debt
Home equity loan | second mortgage; mortgage; home equity; HELOC; home equity line of credit | Borrowing against a house | Personal
Pitch competition | business competition; business plan competition; DECA competition; competition; contest | Prize money for the best pitch | Grants and awards
Sponsorship | sponsors; sponsor; corporate sponsor; corporate sponsorship | Company support in exchange for exposure | Grants and awards
#S
Business incubator | incubator; accelerator; Y combinator; techstars; startup accelerator; business accelerator | Program offering space, mentoring and sometimes seed money | Equity
Seed funding | seed money; seed capital; pre-seed; pre-seed funding | First official equity round | Equity
Selling personal assets | sell assets; selling possessions; sell your car; sell belongings | Turning belongings into cash | Personal
Second job | side hustle; day job; part-time job; side job; working another job | Funding the business from wages | Personal
Trade credit | supplier credit; vendor credit; vendor financing; supplier financing | Buying supplies now and paying later | Debt
Credit union loan | credit union | Loan from a member-owned institution | Debt
Retirement savings | 401k; retirement account; 401k loan; ROBS; rollover for business startups | Using retirement money; carries high risk | Personal
Fundraiser | fundraising; donations; donation; fundraisers | Event or appeal that collects gifts | Crowd
#I
Equipment leasing | equipment financing; leasing; equipment loan; lease equipment | Renting equipment instead of buying | Debt
Microloan | micro loan; microloans; kiva; microfinance; microlending | Small loan for tiny businesses | Debt
Private equity | private investors; private equity firm; private investor | Funds that invest in private companies | Equity
Pre-orders | preorders; customer deposits; presales; pre-sales; customer prepayments; preselling | Customers pay before production | Crowd
Series A | series A round; series B; series A funding | First major venture round | Equity
Inheritance | gift; trust fund; trust; gifts | Money passed down from family | Personal
#D
Convertible note | convertible notes; SAFE; SAFE note; convertible debt | Short-term debt that converts into equity | Equity
Invoice factoring | factoring; accounts receivable financing; factor; invoice financing | Selling unpaid invoices for cash | Debt
Merchant cash advance | cash advance; merchant advance; payday loan | Lump sum repaid from card sales | Debt
Revenue-based financing | royalty financing; revenue share; revenue based funding; revenue sharing | Repaid as a percentage of sales | Debt
Venture debt | mezzanine financing; mezzanine debt; bridge loan | Loans to venture-backed startups | Debt
Corporate venture capital | strategic investor; strategic partner; google ventures; joint venture | Investment arm of a large company | Equity
Equity crowdfunding | regulation crowdfunding; wefunder; reg CF; republic; startengine | Small investors buy shares online | Crowd
SBIR grant | SBIR; small business innovation research; STTR | Federal research grants for small firms | Grants and awards
`),
  definePrompt(
    {
      id: "en-business-plan", cluster: "EN",
      text: "Name something that belongs in a business plan",
      clue: "business plan|venture plan|startup plan|plan & part|section|component|includ|belong|element|write|content|business|investor|thing",
      optional: "business, plan, section, analysis, statement, description, projected",
    },
    `
#C
Executive summary | summary; overview | One-page overview written last, read first
Budget | costs; expenses; startup costs; start-up costs | Expected spending
Marketing plan | marketing strategy; marketing; advertising; advertising plan | How customers will be reached
Financial plan | financials; financial projections; finances; financial section; financial statements | Forecasts of income, cash and funding
Target market | target audience; customers; market segment; customer base | Group most likely to buy
#A
Mission statement | mission; purpose; company mission | Why the business exists
Product or service | product; service; products and services; product description; what you sell | What is offered and why it matters
SWOT analysis | SWOT; strengths and weaknesses | Internal and external factors
Competitive analysis | competition; competitors; competitor analysis | How rivals compare
Goals | objectives; business goals; goals and objectives | Measurable targets
#R
Company description | business description; company overview; business overview; description of business; about the company | What the business is and does
Location | place; proposed location; facility; facilities | Where it will operate
Pricing strategy | price; pricing; prices | How prices are set
Funding request | funding; loan request; investment needed; capital needed; ask; funding needs | Amount needed and how it will be used
Management team | management; owners; ownership; founders; key personnel; leadership team | Who runs the business
Market analysis | market research; industry analysis; analysis of the business situation; industry overview | Industry size, trends and demand
Business model | revenue model; how you make money; revenue streams | How the firm earns money
Employees | staffing; staffing plan; personnel; personnel plan; organizational chart; organizational structure | People needed and their roles
#S
Operations plan | operations; operational plan; proposed operation; production plan | Daily processes and suppliers
Income statement | profit and loss statement; sales forecast; projected income; projected income statement; revenue projections | Expected profit over time
Break-even analysis | break-even point; break even | Sales needed to cover costs
Vision statement | vision; core values; values | Desired long-term future
Unique selling proposition | USP; value proposition; competitive advantage; what makes you unique | Why customers will choose you
Business name | company name; name; logo; branding; brand; slogan | Identity of the company
Legal structure | form of ownership; type of ownership; LLC; business ownership; business structure | Sole proprietorship, LLC, corporation or partnership
Timeline | milestones; implementation timeline; schedule; roadmap | When key steps happen
Cash flow statement | cash flow; projected cash flow; cash flow projections | Expected movement of cash
#I
Balance sheet | projected balance sheet; assets and liabilities | Assets, debts and equity
Appendix | appendices; supporting documents; exhibits; bibliography | Résumés, permits and other evidence
Growth plan | expansion plan; growth strategy; future plans; growth | How the business will expand
Distribution channels | distribution; distribution plan; channels of distribution; sales strategy; sales plan | How the product reaches buyers
Risk assessment | risks; risk analysis; risk management; potential risks | Threats and how to manage them
Table of contents | title page; cover page | Guide to the document
#D
Exit strategy | exit plan | How owners and investors will cash out
Contingency plan | backup plan; plan B | Response if projections fail
Letters of intent | purchase orders; letter of intent; customer letters | Evidence of early demand
Intellectual property | patents; trademarks; patent; trademark; copyrights | Legally protected ideas and marks
Capital repayment plan | repayment plan; plan to repay; repayment schedule; loan repayment | How borrowed money will be paid back
Advisory board | board of advisors; mentors; advisors | Experts who guide the owners
Capitalization table | cap table; equity split; ownership breakdown | Who owns what percentage
`),
  definePrompt(
    {
      id: "en-entrepreneurs", cluster: "EN", blitz: true,
      text: "Name a famous entrepreneur or company founder",
      clue: "entrepreneur|founder|billionaire|business leader|business owner|ceo|innovator|tycoon & famous|compan|name|person|people|success|well-known|startup|known",
      dynamic: [names("Paul Allen, Larry Ellison, Marc Benioff, Travis Kalanick, Evan Spiegel, Jack Dorsey, Daniel Ek, Peter Thiel, Reid Hoffman, Kevin Systrom, Chad Hurley, Steve Chen, Jerry Yang, Pierre Omidyar, Patrick Collison, Garrett Camp, Drew Houston, Stewart Butterfield, Tim Cook, Satya Nadella, David Packard, Bill Hewlett, Gordon Moore, Marc Andreessen, Palmer Luckey, Alexis Ohanian, Zhang Yiming, Ma Huateng, Bobby Murphy, Vlad Tenev, Dario Amodei, Tony Xu, Apoorva Mehta, Dustin Moskovitz, Eduardo Saverin", "Technology founder or leader.", "Technology", 0.008),
        names("J.P. Morgan, JP Morgan, Cornelius Vanderbilt, Alexander Graham Bell, George Westinghouse, Levi Strauss, King Gillette, John Deere, Enzo Ferrari, Ferdinand Porsche, Karl Benz, Walter Chrysler, Soichiro Honda, Kiichiro Toyoda, Henry Kaiser, Nikola Tesla, Eli Whitney, James Dyson, P.T. Barnum, George Eastman, William Boeing, Howard Hughes, Louis Chevrolet, William Procter", "Industrial founder or inventor.", "Industry", 0.006),
        names("Ralph Lauren, Tommy Hilfiger, Calvin Klein, Coco Chanel, Kate Spade, Michael Kors, Vera Wang, Louis Vuitton, Guccio Gucci, Christian Dior, Tory Burch, Virgil Abloh, Kanye West, Ye, Selena Gomez, Hailey Bieber, Emma Grede, Bobbi Brown, Huda Kattan, Emily Weiss, Adi Dassler, Rudolf Dassler, Kevin Plank, Ben Francis, Blake Mycoskie, Gianni Versace, Giorgio Armani, Bernard Arnault, Anita Roddick, Jamie Kern Lima, Bill Bowerman, Steve Madden, Tyra Banks, Kate Hudson, Ryan Reynolds", "Fashion, beauty or consumer brand founder.", "Beauty and fashion", 0.008),
        names("Rupert Murdoch, Ted Turner, Dr. Dre, Diddy, Tyler Perry, Beyonce, Taylor Swift, Logan Paul, Emma Chamberlain, Arianna Huffington, Stan Lee, George Lucas, Hugh Hefner, Vince McMahon, Dana White, Michael Jordan, Shaquille O'Neal, LeBron James, Magic Johnson, Dwayne Johnson, The Rock, 50 Cent, Russell Simmons, Michael Bloomberg, Dhar Mann, Alex Cooper, Joe Rogan, Steve Harvey, Issa Rae, Reese Witherspoon, Roy Disney", "Media or entertainment entrepreneur.", "Media", 0.007),
        names("Donald Trump, Robert Herjavec, Chris Sacca, Gary Vaynerchuk, Grant Cardone, Dave Ramsey, Carl Icahn, Charlie Munger, George Soros, Marcus Lemonis, Alex Hormozi, Robert Kiyosaki, Kendra Scott, Matt Higgins, Emma Grede, Candace Nelson, Charles Schwab, Alex Rodriguez, Bethenny Frankel, Daniel Lubetzky, Ron Popeil, Tony Robbins, Codie Sanchez", "Investor or business personality.", "Investors", 0.007),
        names("Richard McDonald, Maurice McDonald, McDonald brothers, Danny Meyer, Gordon Ramsay, Guy Fieri, Wolfgang Puck, Steve Ells, Peter Cancro, Fred DeLuca, Tom Monaghan, John Schnatter, Todd Graves, Rachael Ray, Emeril Lagasse, Asa Candler, John Pemberton, Will Keith Kellogg, W.K. Kellogg, C.W. Post, Henry Heinz, Milton Bradley, Ben Cohen, Jerry Greenfield, William Wrigley, Caleb Bradham, Forrest Mars, Dietrich Mateschitz, Famous Amos, Wally Amos, Paul Newman, Glen Bell, Dan Carney, William Rosenberg, Jimmy John Liautaud, Irvine Robbins", "Food or restaurant founder.", "Food", 0.006),
        names("Bernie Marcus, Arthur Blank, James Cash Penney, JC Penney, R.H. Macy, Richard Sears, Frank Woolworth, F.W. Woolworth, Jim Sinegal, Sol Price, Les Wexner, Tony Hsieh, Ryan Cohen, Chip Wilson, Amancio Ortega, Do Won Chang, Aaron Montgomery Ward, John Nordstrom, Marshall Field, Leon Leonwood Bean, Richard Schulze, Tobi Lutke, David Green, John Mackey, Neil Blumenthal, Harry Gordon Selfridge, George Dayton", "Retail founder.", "Retail", 0.005),
        names("Herb Kelleher, Kemmons Wilson, Juan Trippe, David Neeleman, Joe Gebbia, Ted Arison, Steve Wynn, Sheldon Adelson, Cesar Ritz, Isadore Sharp, Barry Sternlicht, Ian Schrager, J.W. Marriott Jr., Jay Pritzker", "Travel or lodging founder.", "Travel", 0.004)],
    },
    `
#C
Elon Musk | musk | Led Tesla and founded SpaceX | Technology
Steve Jobs | jobs | Co-founded Apple and led Pixar | Technology
Bill Gates | gates | Co-founded Microsoft in 1975 | Technology
Jeff Bezos | bezos | Founded Amazon in 1994 | Technology
Mark Zuckerberg | zuckerberg | Co-founded Facebook in 2004 | Technology
#A
Walt Disney | disney | Co-founded Disney in 1923 | Media
Henry Ford | ford | Founded Ford and popularized the moving assembly line | Industry
Oprah Winfrey | oprah | Built Harpo Productions | Media
Mark Cuban | cuban | Sold Broadcast.com; Shark Tank investor | Investors
Kylie Jenner | | Founded Kylie Cosmetics | Beauty and fashion
#R
Ray Kroc | | Turned McDonald's into a franchise giant | Food
Sam Walton | walton | Founded Walmart in 1962 | Retail
Warren Buffett | buffett; warren buffet | Built Berkshire Hathaway | Investors
Colonel Sanders | harland sanders | Founded KFC | Food
Andrew Carnegie | carnegie | Built Carnegie Steel | Industry
John D. Rockefeller | rockefeller; john rockefeller | Founded Standard Oil | Industry
Phil Knight | | Co-founded Nike | Beauty and fashion
Kim Kardashian | | Co-founded Skims | Beauty and fashion
Thomas Edison | edison | Inventor behind the company that became General Electric | Industry
Daymond John | | Founded FUBU; Shark Tank investor | Beauty and fashion
MrBeast | jimmy donaldson; mr beast | YouTuber who founded Feastables | Media
#S
Richard Branson | branson | Founded the Virgin Group | Travel
Larry Page | | Co-founded Google | Technology
Sergey Brin | brin | Co-founded Google | Technology
Howard Schultz | | Built Starbucks into a global chain | Food
Rihanna | robyn fenty | Founded Fenty Beauty | Beauty and fashion
Milton Hershey | hershey | Founded The Hershey Company | Food
Dave Thomas | | Founded Wendy's | Food
Jay-Z | shawn carter | Founded Roc-A-Fella Records | Media
Kevin O'Leary | mr wonderful | Co-founded SoftKey; Shark Tank investor | Investors
Lori Greiner | | QVC inventor and Shark Tank investor | Investors
Barbara Corcoran | | Founded the Corcoran Group | Investors
Martha Stewart | | Founded Martha Stewart Living Omnimedia | Media
Jack Ma | | Co-founded Alibaba | Technology
#I
Sara Blakely | | Founded Spanx with $5,000 in savings | Beauty and fashion
Madam C.J. Walker | madam cj walker; cj walker; madame cj walker | Built a hair-care empire in the early 1900s | Beauty and fashion
Reed Hastings | | Co-founded Netflix | Media
Steve Wozniak | wozniak | Co-founded Apple | Technology
Estée Lauder | estee lauder | Co-founded her namesake cosmetics firm | Beauty and fashion
Sam Altman | | Co-founded OpenAI | Technology
Brian Chesky | | Co-founded Airbnb | Travel
Conrad Hilton | hilton | Founded Hilton Hotels | Travel
J. Willard Marriott | marriott; jw marriott; bill marriott | Founded Marriott | Travel
Truett Cathy | s truett cathy | Founded Chick-fil-A | Food
Jensen Huang | | Co-founded Nvidia | Technology
Michael Dell | | Founded Dell in a college dorm | Technology
#D
Jessica Alba | | Co-founded The Honest Company | Beauty and fashion
Ingvar Kamprad | | Founded IKEA at age 17 | Retail
Fred Smith | frederick smith; frederick w smith | Founded FedEx | Industry
Mary Kay Ash | mary kay | Founded Mary Kay cosmetics | Beauty and fashion
Yvon Chouinard | | Founded Patagonia | Beauty and fashion
Whitney Wolfe Herd | whitney wolfe | Founded Bumble | Technology
Hamdi Ulukaya | | Founded Chobani | Food
Melanie Perkins | | Co-founded Canva | Technology
Berry Gordy | | Founded Motown Records | Media
Debbi Fields | mrs fields | Founded Mrs. Fields cookies | Food
`),
  definePrompt(
    {
      id: "en-franchises", cluster: "EN",
      text: "Name a business you can own as a franchise, including non-restaurants",
      clue: "franchis & business|own|compan|brand|chain|type|opportunit|name|famous|buy|popular",
      optional: "the, franchise, store",
      dynamic: [names("Sport Clips, Fantastic Sams, Meineke, Maaco, Molly Maid, The Maids, European Wax Center, Hand & Stone, Century 21, Coldwell Banker, Days Inn, Motel 6, F45, Pure Barre, Club Pilates, CrossFit, Cinnabon, College Hunks Hauling Junk, 1-800-GOT-JUNK?, Sylvan Learning, Huntington Learning Center, Jani-King, Coverall, Jackson Hewitt, Goddard School, Kiddie Academy, The Learning Experience, Lawn Doctor, Mosquito Squad, Menchie's, sweetFrog, Rita's Italian Ice, Kona Ice, Roto-Rooter, Mr. Electric, Benjamin Franklin Plumbing, Mr. Handyman, Once Upon A Child, Play It Again Sports, Circle K, Popeyes, Arby's, Jimmy John's, Firehouse Subs, Wingstop, Five Guys, Buffalo Wild Wings, IHOP, Denny's, Applebee's, Zaxby's, Bojangles, Hardee's, Carl's Jr., Jack in the Box, Whataburger, Marco's Pizza, Papa Murphy's, Tropical Smoothie Cafe, Smoothie King, Jamba, Cold Stone Creamery, Ben & Jerry's, Nothing Bundt Cakes, Insomnia Cookies, Wetzel's Pretzels, Auntie Anne's, Moe's Southwest Grill, Qdoba, McAlister's Deli, Schlotzsky's, Quiznos, Potbelly, Charleys, Checkers, A&W, Church's Chicken, Slim Chickens, Dave's Hot Chicken, Scooter's Coffee, The Human Bean, Biggby Coffee, Great American Cookies, Marriott, Hilton, Hilton Garden Inn, DoubleTree, Best Western, Comfort Inn, Quality Inn, La Quinta, Ramada, Wyndham, Hyatt Place, Crunch Fitness, Gold's Gym, Snap Fitness, UFC Gym, 9Round, Curves, Anytime Fitness, YogaSix, Hotworx, StretchLab, The Little Gym, Gymboree, My Gym, Sky Zone, Urban Air, Big O Tires, Valvoline, Take 5, AAMCO, Precision Tune, Safelite, Tint World, Budget Blinds, CertaPro Painters, Five Star Painting, Window Genie, Stanley Steemer, Chem-Dry, Paul Davis, Aire Serv, Real Property Management, Visiting Angels, Home Instead, Right at Home, Comfort Keepers, Senior Helpers, BrightStar Care, FastSigns, Minuteman Press, AlphaGraphics, PostNet, Pak Mail, Sir Speedy, Signarama, Express Employment, RadioShack, GNC, The Vitamin Shoppe, Pearle Vision, Miracle-Ear, Relax the Back, Batteries Plus, uBreakiFix, Cruise Planners, Dream Vacations, Avis, Budget, Rent-A-Center, Aaron's, Pet Supplies Plus, Camp Bow Wow, Dogtopia, Petland, Wild Birds Unlimited, Hallmark, Party City, True Value, Matco Tools, Mac Tools, Kampgrounds of America, KOA, Code Ninjas, Best in Class, School of Rock, Bach to Rock, i9 Sports, Soccer Shots, Drybar, Amazing Lash Studio, Palm Beach Tan, Deka Lash, The Joint Chiropractic, Fleet Feet, Uptown Cheapskate, Closets by Design, Gutter Helmet, Weed Man, Christmas Decor, Re-Bath", "Brand that sells franchises.", undefined, 0.006)],
    },
    `
#C
McDonald's | mcdonald | Franchisees run most US locations
Subway | | Low startup cost sandwich franchise
Chick-fil-A | chickfila | Operators pay $10,000 but do not own the property
Dunkin' | dunkin donuts | Nearly all US stores are franchised
Taco Bell | | Yum! Brands franchise
#A
7-Eleven | 711; seven eleven | Convenience store franchisor
Wendy's | | Burger franchise founded in 1969
Burger King | | Heavily franchised burger brand
Domino's | dominos pizza | Many franchisees began as drivers
Planet Fitness | | Low-price gym franchise
#R
The UPS Store | ups store; ups | Shipping and print shop franchise
Great Clips | | Walk-in hair salon franchise
Ace Hardware | ace | Retailer-owned cooperative
KFC | kentucky fried chicken | One of the earliest food franchises
Pizza Hut | | Yum! Brands pizza franchise
Anytime Fitness | | 24-hour gym franchise
Holiday Inn | | Early hotel franchise system
Hampton Inn | hampton | Hilton hotel franchise
Jiffy Lube | | Oil change franchise
Dairy Queen | DQ | Franchising since 1940
Culver's | | Wisconsin restaurant franchise
#S
H&R Block | h r block | Tax preparation franchise
RE/MAX | remax | Real estate franchise
Supercuts |  | Hair salon franchise
Kumon | | After-school learning centers
Orangetheory Fitness | orangetheory; orange theory | Heart-rate workout studios
Jersey Mike's | jersey mikes subs | Sub shop franchise
Papa John's | | Pizza franchise
Baskin-Robbins | baskin robbins; 31 flavors | Ice cream franchise
Midas |  | Auto repair franchise
Little Caesars | | Carryout pizza franchise
Sonic | sonic drive-in | Drive-in franchise
Crumbl | crumbl cookies | Rotating-menu cookie franchise
#I
Merry Maids |  | House cleaning franchise
Servpro | | Fire and water damage restoration
Goldfish Swim School | goldfish | Children's swim lesson franchise
Massage Envy |  | Membership massage franchise
Keller Williams |  | Real estate brokerage franchise
Super 8 |  | Economy hotel franchise
Jazzercise |  | Dance fitness franchise
Auntie Anne's | auntie annes pretzels | Mall pretzel franchise
Snap-on Tools | snap on; matco tools; matco | Mobile tool truck franchise
#D
Two Men and a Truck |  | Moving company franchise
Mathnasium |  | Math tutoring franchise
Jan-Pro |  | Commercial cleaning franchise
Liberty Tax |  | Seasonal tax franchise
Primrose Schools |  | Preschool franchise
Mosquito Joe |  | Pest control franchise
Pinkberry |  | Frozen yogurt franchise
Mr. Rooter |  | Plumbing franchise
Plato's Closet | platos closet | Used clothing franchise
Car dealership | auto dealership; ford dealership; toyota dealership; coca-cola bottler; gas station | Product distribution franchise
`),
  definePrompt(
    {
      id: "en-startup-metrics", cluster: "EN", level: "advanced",
      text: "Name a metric, term or concept a startup founder would discuss with investors",
      clue: "startup|start-up|founder|investor|venture|pitch & metric|term|concept|kpi|number|discuss|measure|vocabulary|jargon|question|funding",
      optional: "rate, the, company",
    },
    `
#C
Revenue | sales; income | Money earned from customers
Profit | profitability; net income; profit margin; profits | What remains after costs
Return on investment | ROI | Investor's gain relative to cost
Valuation | company value; value of company; company valuation | What the company is worth
Equity | ownership; percent ownership; ownership stake; shares; stake | Share of ownership offered
#A
Target market | customers; target audience; customer base | Group the product serves
Market size | total addressable market; TAM; size of the market; market potential | Total possible demand
Customer acquisition cost | CAC | Cost to win one customer
Burn rate | burn; cash burn; monthly burn | Cash spent per month
Break-even point | break even; breakeven | Sales that cover all costs
#R
Business model | revenue model; revenue stream; revenue streams | How the firm earns money
Minimum viable product | MVP; prototype | Simplest version that tests demand
Growth rate | growth; user growth; revenue growth; month over month growth; scalability | Speed of expansion
Competition | competitors; competitive advantage; competitive landscape; differentiation | Who else serves the need
Exit strategy | exit; acquisition; IPO | How investors get paid
Cash flow | cash; cash on hand; free cash flow | Money moving in and out
Use of funds | funding needed; the ask; ask; funding | How the investment will be spent
Startup costs | start-up costs; initial investment; expenses; costs | Money needed to open
Profit projections | projections; financial projections; sales forecast; revenue projections; forecast | Expected future results
Active users | monthly active users; daily active users; MAU; DAU; users; number of users | People using the product regularly
#S
Runway | cash runway | Months until cash runs out
Customer lifetime value | LTV; CLV; lifetime value | Profit from one customer over time
Churn rate | churn; customer churn; retention; customer retention; retention rate | Customers lost each period
Product-market fit | product market fit; PMF | Strong demand for the solution
Monthly recurring revenue | MRR; annual recurring revenue; ARR; recurring revenue | Predictable subscription income
Traction | proof of concept; early customers; early sales | Evidence that customers want it
Value proposition | unique selling proposition; USP; unique value proposition | Why customers choose you
Gross margin | gross profit; margins; contribution margin | Sales left after direct costs
Seed round | series A; seed funding; series B; funding round | Stage of equity financing
Intellectual property | patent; patents; IP; trademark | Protected ideas that block rivals
#I
Dilution | equity dilution; ownership dilution | Smaller ownership after new shares issue
Pivot | pivoting; pivots | Major change in direction
LTV to CAC ratio | LTV/CAC; LTV:CAC; CAC to LTV | Customer value against cost; 3:1 is healthy
Unit economics | revenue per user; ARPU; average revenue per user | Profit or loss on one unit
Unicorn | unicorns; decacorn | Private startup worth $1 billion
#D
Pre-money valuation | post-money valuation; pre-money; post-money; premoney; postmoney | Company value before new money
Term sheet | term sheets; due diligence | Non-binding outline of a deal
Cap table | capitalization table | List of who owns what
Liquidation preference | preferred stock; preferred shares; anti-dilution | Who is paid first in a sale
Vesting schedule | vesting; cliff; one year cliff; founder vesting; option pool; employee stock options | Ownership earned over time
Net revenue retention | NRR; net dollar retention; expansion revenue; rule of 40; magic number | Revenue kept and grown from existing customers
Payback period | CAC payback period; CAC payback; time to break even | Time to recover the cost of a customer
Serviceable obtainable market | SOM; SAM; serviceable addressable market; serviceable available market | Share realistically captured
`),
  definePrompt(
    {
      id: "en-business-models", cluster: "EN", level: "advanced",
      text: "Name a business model or a way a company makes money",
      clue: "business model|revenue model|make money|makes money|earn|revenue stream|monetiz",
      optional: "model, business, revenue, fees, fee, based, company",
      dynamic: [rule("rental, rentals, subscription, subscriptions", "equipment, clothing, dress, tool, car, bike, scooter, furniture, meal, software, music, video, news, box, beauty box, razor, book, game, costume, party", "Charging for access or repeat delivery rather than a one-time sale.")],
    },
    `
#C
Subscription | subscriptions; membership; memberships; monthly subscription; netflix model | Recurring payment for access
Selling products | sales; retail; selling goods; product sales; retailer | Buying or making goods and reselling
Advertising | ads; ad-supported; ad revenue; selling ads; ad based | Selling an audience's attention
Franchise | franchising; franchise fees | Licensing a proven system
Services | service; service fees; selling services; fee for service; providing a service | Paid labor or expertise
#A
E-commerce | online store; online sales; selling online; dropshipping; drop shipping | Selling through the internet
Freemium | freemium model | Free basic product, paid upgrades
Commission | commissions; brokerage; broker; brokerage fees | Percentage of each deal
Licensing | licensing fees; license; licensing intellectual property; royalties | Charging others to use property
Investing | investments; investment; stocks; interest; dividends | Earning returns on capital
#R
Marketplace | online marketplace; two-sided marketplace; ebay; etsy; platform; peer-to-peer | Connecting buyers and sellers for a fee
Renting | rental; leasing; rent; rentals; lease | Charging for temporary use
Direct to consumer | DTC; D2C; direct sales; direct selling | Maker sells without retailers
Wholesale | wholesaler; wholesaling; distributor; bulk sales | Selling in bulk to resellers
Business to business | B2B; business-to-business | Selling to other companies
Business to consumer | B2C; business-to-consumer | Selling to individuals
Manufacturing | manufacturer; producing goods; production | Turning materials into products
Affiliate marketing | affiliate; affiliate links; referral fees | Commission on referred sales
Transaction fees | transaction fee; processing fees; service charge; convenience fee | Small charge per payment
#S
Software as a service | SaaS; cloud software | Hosted software sold by subscription
On-demand | on demand; gig economy; uber; sharing economy; uber model | Service delivered instantly by app
Razor and blades | razor and blade; razor blade model; razor-razorblade; printer and ink | Cheap base item, profitable refills
Selling data | data; data monetization; data sales; user data | Selling insights from user information
Pay-per-use | pay as you go; usage-based; pay per use; metered; utility model; usage based pricing | Charging by consumption
Bundling | bundle; bundles; product bundling | Selling items together
Consulting | consulting fees; hourly billing; freelancing; agency; coaching | Selling expert advice
Sponsorship | sponsorships; brand deals; influencer; product placement; influencer marketing | Paid brand association
In-app purchases | microtransactions; in app purchase; loot boxes; in-game purchases | Small purchases inside an app
#I
Brick-and-mortar | brick and mortar; physical store; storefront; bricks and clicks | Physical retail location
Crowdsourcing | crowdfunding; crowd sourcing | Value created by a large group
Auction | auctions; bidding; reverse auction | Price set by bidding
Nonprofit | non-profit; donations; charity; social enterprise; social entrepreneurship | Donations and grants fund a mission
Consumer to consumer | C2C; resale; thrift; flipping; consignment; reselling | Individuals sell to each other
Fractional ownership | timeshare; timeshares; fractional | Several buyers share one asset
#D
White labeling | white label; private label; white-label | Making products others brand as their own
One-for-one | buy one give one; toms; one for one giving; toms model | A donation with each sale
Multilevel marketing | MLM; network marketing; pyramid | Reps earn on recruits' sales
Consumer to business | C2B | Individuals sell to companies
Open source | open-source; paid support; open core | Free software with paid support
Business to government | B2G; government contracts; government contracting | Selling to public agencies
Cooperative | co-op; coop; member-owned | Customers or workers own the firm
Interest spread | lending; loans; net interest margin; lending money; interest on loans | Lending at higher rates than borrowing
`),
  definePrompt(
    {
      id: "en-traits", cluster: "EN",
      text: "Name a trait or skill of a successful entrepreneur",
      clue: "trait|skill|characteristic|quality|qualit|personality|attribute & entrepreneur|founder|business owner|success",
      optional: "being, skills, skill, good, ability, very",
    },
    `
#C
Risk-taking | risk taker; risk-taker; taking risks; risk tolerance; willing to take risks | Accepting uncertainty for reward
Creativity | creative; creative thinking; imaginative; imagination | Producing original ideas
Leadership | leader; leadership skills | Guiding people toward a goal
Hard-working | work ethic; hard work; hardworking; hard worker | Sustained effort
Determination | determined; persistence; perseverance; persistent; grit; resilience; resilient | Continuing despite setbacks
#A
Innovation | innovative; innovator; inventive | Improving how things are done
Confidence | confident; self-confidence; self confident; believes in themselves | Belief in your own ability
Passion | passionate; love for what they do | Strong commitment to the idea
Communication | communication skills; communicator; good communicator | Explaining ideas clearly
Motivation | self-motivated; motivated; driven; ambition; ambitious; drive | Inner push to achieve
#R
Problem solving | problem solver; problem-solving skills | Turning obstacles into solutions
Independence | independent; self-reliant; self-reliance | Working without supervision
Organization | organized; organizational skills; planning | Keeping work in order
Adaptability | flexible; flexibility; adaptable; adapt | Changing course as needed
Goal-oriented | goal setting; goal-setting; goal oriented; sets goals; focused; focus | Working toward clear targets
Decision making | decisive; decision-making; decisiveness | Choosing with limited information
Time management | punctual; managing time | Using time well
Financial literacy | money management; financial knowledge; good with money; finance skills; budgeting | Understanding money and records
Vision | visionary; forward-thinking; future-oriented; forward thinking | Seeing what could exist
#S
Networking | network; well connected; connections; relationship building | Building useful contacts
Self-discipline | discipline; disciplined; self-control; self control | Doing what is needed without being told
Optimism | optimistic; positive attitude; positivity; enthusiastic; enthusiasm; positive | Expecting good outcomes
Initiative | self-starter; proactive; self starter; takes initiative | Starting without being told
Responsibility | responsible; accountable; accountability | Owning results
Integrity | honest; honesty; ethical; trustworthy; ethics | Doing what is right
Charisma | persuasive; persuasion; sales skills; selling; salesmanship; charismatic | Winning people over
Curiosity | curious; willingness to learn; inquisitive; eager to learn | Always asking questions
Critical thinking | intelligence; intelligent; analytical; smart; strategic thinking | Judging information carefully
#I
Resourcefulness | resourceful; frugal; frugality | Doing much with little
Negotiation | negotiation skills; negotiator; negotiating | Reaching better terms
Delegation | delegating; delegate; team building; building a team; teamwork | Trusting others with work
Patience | patient | Waiting for results
Competitiveness | competitive; competitive spirit | Desire to win
#D
Tolerance for ambiguity | comfortable with uncertainty; tolerance of ambiguity; comfort with uncertainty | Working without clear answers
Opportunity recognition | seeing opportunities; opportunistic; spotting opportunities; recognizing opportunities; opportunity seeker | Noticing unmet needs
Willingness to fail | learning from failure; not afraid to fail; learns from mistakes; not afraid of failure; accepts failure | Treating failure as a lesson
Internal locus of control | locus of control; belief in control | Belief that actions shape outcomes
Emotional intelligence | empathy; self-awareness; self aware; empathetic; coachable; humility | Understanding people's emotions
Hustle | energetic; energy; high energy; stamina | High energy and urgency
Storytelling | public speaking; pitching; presentation skills | Making others care about the idea
Need for achievement | achievement-oriented; achievement oriented; perfectionist | Drive to excel at hard tasks
`),
  definePrompt(
    {
      id: "en-legal-docs", cluster: "EN",
      text: "Name a legal form, license, permit or protection a new business may need",
      clue: "legal|licen|permit|document|paperwork|form|protection & business|startup|start-up|entrepreneur|compan|owner|open|new",
      optional: "business, permit, license, form, agreement, a, registration, certificate",
      dynamic: [rule("permit, license", "food truck, parking, music, demolition, outdoor seating, sidewalk, signage, tobacco, gaming, child care, daycare, contractor, plumbing, electrical, cosmetology, barber, driver, commercial driver, fishing, vendor, peddler, event, noise, demolition, wastewater, food handler", "Permission required for one regulated activity.")],
    },
    `
#C
Business license | license to operate; operating license | Local permission to operate
Contract | contracts; employment contract; employee contract | Enforceable agreement
Patent | patents | Protects inventions for up to 20 years
Trademark | trademarks; trademark registration | Protects names, logos and slogans
Insurance | liability insurance; business insurance; proof of insurance; insurance policy | Transfers the cost of loss
#A
Copyright | copyrights | Protects original creative works
LLC paperwork | articles of organization; LLC; limited liability company; form an LLC | Creates a limited liability company
Building permit | construction permit | Approval to build or remodel
Lease | rental agreement; lease agreement; commercial lease | Right to use property
Tax forms | tax ID; tax registration; taxes; tax documents; tax return | Registration with tax agencies
#R
Liquor license | alcohol license; alcohol permit | Permission to sell alcohol
Health permit | health department permit; food service license; food permit; food license; health inspection; food safety permit | Approval to serve food
Employer identification number | EIN; federal tax ID; employer ID number; FEIN | IRS number for a business
Articles of incorporation | incorporation papers; certificate of incorporation; incorporation; corporate charter | Creates a corporation
Partnership agreement | partnership contract | Sets partners' duties and shares
Sales tax permit | seller's permit; sellers permit; sales tax license; resale certificate; resale license | Allows collection of sales tax
Non-disclosure agreement | NDA; confidentiality agreement; non disclosure | Keeps shared information secret
Business plan | financial statements; loan application; loan agreement | Plan lenders require before funding
Zoning permit | zoning; zoning approval; land use permit; zoning license | Confirms the location allows the use
#S
Business name registration | DBA; doing business as; fictitious name; doing business as certificate; register business name; name registration | Registers a trade name
Operating agreement | LLC operating agreement | Internal rules of an LLC
Fire permit | fire department permit; fire inspection; fire code; fire safety permit | Confirms fire code compliance
Professional license | occupational license; certification; professional certification; trade license | Required for regulated work
Workers' compensation insurance | workers comp; workmans comp | Covers job injuries
W-4 | W-4 form; I-9; I-9 form; W4; W-2; I9 | Employee withholding form
Sign permit | signage permit | Approval for outdoor signs
Certificate of occupancy | occupancy permit; occupancy; occupancy certificate | Confirms a building is safe to use
Non-compete agreement | noncompete; non-compete clause | Limits working for rivals
Franchise agreement | franchise disclosure document; FDD; franchise contract | Contract with a franchisor
#I
Corporate bylaws | bylaws; shareholder agreement; stockholder agreement | Internal rules of a corporation
Environmental permit | EPA permit; environmental license | Approval for emissions or waste
Import/export license | import license; export license; import permit | Permission to trade restricted goods
S corporation election | S corp election; S corp; form 2553 | Chooses pass-through taxation
Terms of service | privacy policy; website terms; terms and conditions | Rules for website users
Vendor agreement | supplier contract; supplier agreement; purchase agreement; service agreement | Terms with a supplier
#D
Provisional patent application | provisional patent; patent pending | Holds a filing date for 12 months
Home occupation permit | home business permit; home-based business permit | Allows a business in a residence
Buy-sell agreement | buyout agreement; buy sell | Governs what happens when an owner leaves
Independent contractor agreement | 1099; W-9; contractor agreement; freelance agreement | Terms for non-employees
Foreign qualification | foreign LLC registration; out-of-state registration; certificate of good standing | Permission to operate in another state
Music performance license | ASCAP license; BMI license; public performance license; ASCAP; BMI | Right to play music publicly
Surety bond | bond; bonding; fidelity bond; license bond | Guarantees work will be completed
Mobile vending permit | mobile food permit; food truck permit; street vendor permit; solicitation permit; vending permit | Permission to sell from a vehicle
`),
  definePrompt(
    {
      id: "en-startup-costs", cluster: "EN",
      text: "Name a cost of opening a new store or restaurant",
      clue: "cost|expense|spend|pay for|buy & open|start|store|restaurant|new business|launch|shop",
      optional: "cost, costs, expense, fees, fee, for, buying, new, and",
    },
    `
#C
Rent | lease; building lease; storefront; lease deposit | Payment for the location
Inventory | products; merchandise; stock; initial inventory; opening inventory | Goods to sell on day one
Equipment | kitchen equipment; machinery; ovens; oven; appliances | Machines needed to operate
Employees | wages; labor; salaries; payroll; staff; hiring | Pay for the first team
Marketing | advertising; ads; promotion; grand opening advertising | Letting customers know you exist
#A
Utilities | electricity; water; gas; power; electric | Power, water and heat
Building | property; land; real estate; buying a building; construction | Buying or building the site
Furniture | tables and chairs; tables; chairs; furnishings; seating | Seating and fixtures
Insurance | liability insurance; business insurance | Coverage from day one
Licenses and permits | license; permits; business license; permit; licenses; liquor license | Legal permission to open
#R
Supplies | cleaning supplies; office supplies; paper goods | Consumable daily items
Renovation | remodeling; construction costs; build-out; renovations; repairs; buildout | Preparing the space
Food | ingredients; food costs | Raw ingredients for the menu
Signage | sign; signs; store sign; outdoor sign | Signs that identify the business
Technology | computers; POS system; cash register; point-of-sale system; computer; cash registers | Hardware for sales and records
Website | domain name; web design; website design; hosting | Online presence
Decor | decorations; paint; interior design; lighting; interior decorating | Look and atmosphere
Training | employee training; staff training | Preparing staff before opening
Franchise fee | franchise; franchising fee; initial franchise fee | Upfront payment to a franchisor
#S
Legal fees | lawyer; attorney; accountant; attorney fees; accounting fees; professional fees | Professional setup help
Loan interest | interest; loan payments; loan; down payment; loan repayment | Cost of borrowed startup money
Security system | cameras; alarm system; security; security cameras | Protection for the site
Uniforms | employee uniforms; uniform | Matching clothing for staff
Packaging | bags; boxes; takeout containers; to-go containers; shopping bags | Containers for sold goods
Internet | phone; wifi; phone service; phone and internet | Communication service
Taxes | property tax; sales tax; property taxes | Payments to government
Dishes | utensils; plates; cookware; silverware; glassware; pots and pans | Tableware and kitchen tools
Shelving | shelves; display cases; fixtures; racks; displays; store fixtures | Holds and shows merchandise
#I
Security deposit | deposit; first and last month's rent; deposits | Refundable amount held by a landlord
Market research | feasibility study; consultant; surveys; consulting | Testing demand before opening
Logo design | branding; graphic design; logo; menus; menu design; menu printing | Creating the visual identity
Grand opening event | opening party; ribbon cutting; grand opening | Launch celebration
Shipping | freight; delivery vehicles; delivery truck; company vehicle; vehicle; delivery costs | Moving goods to the store
Inspections | health inspection; fire inspection; inspection | Fees for required approvals
#D
Working capital reserve | cash reserve; emergency fund; working capital; contingency fund; reserve; reserve funds | Cash to survive slow months
Ventilation hood | hood; HVAC; exhaust hood; grease trap; plumbing; air conditioning; walk-in freezer; walk-in cooler | Costly code-required kitchen equipment
Architect fees | architect; engineering fees; blueprints; architectural plans | Drawings needed for permits
Mannequins | security tags; clothing hangers; hangers; dressing rooms; fitting rooms | Apparel display forms
Credit card processing fees | merchant account; card reader; credit card machine; merchant services | Setup for accepting cards
Music license | background music; sound system; music; TVs; televisions | Right to play music in the space
Accessibility upgrades | ADA compliance; wheelchair ramp; ramps; ADA ramp | Changes that meet ADA rules
Parking lot | parking; landscaping; parking spaces; paving | Space for customer cars
`),
  definePrompt(
    {
      id: "en-growth-exit", cluster: "EN", level: "advanced",
      text: "Name a way to grow, expand or exit a business",
      clue: "grow|expan|scale|exit|sell a business|leave & business|compan|strateg|startup|start-up|way|method|owner|venture",
      optional: "business, the, company, strategy, new",
    },
    `
#C
Open new locations | new location; more locations; expand locations; opening more stores; open another store; second location | Adding sites
Franchising | franchise; start franchising | Others open units under your brand
Sell the business | sell; selling the company; selling; sell the company | Transfer ownership for cash
Advertising | marketing; more marketing; increase advertising; more advertising | Reaching more buyers
Bankruptcy | file for bankruptcy; declare bankruptcy; go bankrupt | Court process when debts can't be paid
#A
Mergers | merger; merge; merging; merge with another company | Two firms become one
Acquisition | acquire another company; buy competitors; acquisitions; buy out a competitor; buying other companies | One firm buys another
New products | product development; launch new products; add products; new product line; expand product line | Offering something new to customers
Go public | IPO; initial public offering; going public | Selling shares to the public
Go international | global expansion; international expansion; expand globally; exporting; export; international markets | Entering other countries
#R
Go online | e-commerce; sell online; online store; online sales; website | Adding internet sales
Hire more employees | hiring; hire employees; more employees; hire more people; hire | Adding capacity
Partnerships | partnership; strategic alliance; partner with another business; collaboration; strategic partnership; strategic alliances | Working with another firm
Liquidation | liquidate; liquidate assets; sell assets; close; closing; shut down; close the business; close down | Selling assets and closing
Pass it to family | family succession; give to children; pass to children; inheritance; pass down; leave to family | Transfer to the next generation
Diversification | diversify | New products in new markets
Investors | get investors; venture capital; raise capital; outside funding; raise money; funding | Outside money for growth
Market penetration | increase market share; lower prices; penetrate the market; increase sales | Selling more to the current market
Target new markets | market development; new markets; new target market; new customers; enter new markets | Same product to new buyers
#S
Licensing | license; license the brand; licensing agreements; license your product | Others pay to use your property
Joint venture | joint ventures | Two firms create a shared project
Management buyout | employee buyout; buyout; sell to employees; MBO; sell to management; buyouts | Managers buy the firm
Sell to a partner | partner buyout; sell your share; sell shares; sell to business partner; sell to co-owner | Co-owner buys your share
Retire | retirement; owner retires; step down; resign; hire a CEO; hire a manager | Owner steps away
Upselling | cross-selling; loyalty program; customer retention; increase customer loyalty; retention | More sales per customer
Social media | influencer marketing; influencers; social media marketing; viral marketing | Reach through online networks
Automation | technology; improve efficiency; automate; artificial intelligence; streamline operations; AI | More output with less labor
Bank loan | loan; business loan; SBA loan; loans | Borrowed money for expansion
#I
Vertical integration | horizontal integration; backward integration; forward integration; buy your supplier | Owning suppliers or distributors
Succession plan | succession planning; succession | Preparing the next owner
Government contracts | wholesale; wholesaling; B2B sales; sell to retailers; get into stores; sell wholesale | New large-volume buyers
Spin-off | spinoff; divestiture; carve-out; divest; sell a division | Separating a division
#D
Employee stock ownership plan | ESOP; employee ownership | Workers buy the firm through a trust
Acquihire | acqui-hire; talent acquisition | Bought mainly for its team
Harvest strategy | harvest; harvesting; milk the cash cow; cash cow | Taking cash out while winding down
Special purpose acquisition company | SPAC; reverse merger; SPAC merger | Public shell that merges with a private firm
Recapitalization | leveraged buyout; private equity; LBO; sell to private equity; private equity sale | Changing the debt and equity mix
Lifestyle exit | lifestyle business; pay yourself dividends | Owners draw income without selling
Platform expansion | API partnerships; platform; build a platform; marketplace expansion; app integrations | Letting others build on your product
Blitzscaling | hypergrowth; growth hacking; referral program; growth hack | Speed over efficiency to win a market
`),
  definePrompt(
    {
      id: "en-startup-terms", cluster: "EN", level: "advanced",
      text: "Name an entrepreneurship or startup buzzword",
      clue: "startup|start-up|entrepreneur|silicon valley|founder|venture & term|word|buzzword|slang|vocabulary|concept|jargon|lingo|idea",
      optional: "the, startup",
    },
    `
#C
Innovation | innovate; innovative | New or improved idea put to use
Pitch | elevator pitch; pitching; pitch deck | Short persuasive presentation
Startup | start-up; start up; new venture; venture | Young company built to grow fast
Disruption | disrupt; disruptive; disruptive innovation; disruptor | Upending an existing market
Entrepreneur | entrepreneurship; entrepreneurial | Person who starts and risks a venture
#A
Investor | investors; angel investor; angel investors; venture capitalist; venture capital; VC | Provides money for ownership
Unicorn | unicorns | Private startup worth $1 billion or more
Minimum viable product | MVP; prototype; beta | Simplest version that tests demand
Pivot | pivoting | Major change of direction
Scalable | scale; scalability; scaling; scale up | Able to grow without equal cost
#R
Bootstrapping | bootstrap; bootstrapped | Growing without outside money
Crowdfunding | kickstarter; crowd funding | Raising small sums from many people
Hustle | side hustle; grind; hustle culture; grindset | Constant energetic effort
Networking | network; connections | Building useful contacts
Seed money | seed funding; seed round; pre-seed; seed capital; series A | First outside investment
Target market | niche; niche market; target audience | Group most likely to buy
Incubator | accelerator; business incubator; Y combinator; startup accelerator | Program that supports young firms
Risk | risk taking; calculated risk; risk-taker; risk taker | Chance of loss
Exit strategy | exit; acquisition; IPO | Plan for cashing out
#S
Lean startup | lean; build-measure-learn; eric ries; build measure learn | Test quickly and learn
Burn rate | burn; runway; cash burn; cash runway | Monthly cash loss
Product-market fit | product market fit; PMF | Strong demand for the solution
Value proposition | unique selling proposition; USP; unique value proposition; value prop | Reason customers choose you
Growth hacking | growth hack; viral growth; going viral; hypergrowth; viral | Low-cost creative growth tactics
First-mover advantage | first mover; first to market | Benefit of entering a market first
Serial entrepreneur | serial founder | Someone who starts many ventures
Business model canvas | business model; lean canvas; business plan | One-page plan of the business
Pain point | problem; solution; customer pain; pain points; problem solving; problem-solution | Problem customers want solved
Solopreneur | intrapreneur; intrapreneurship; mompreneur; social entrepreneur; social entrepreneurship; freelancer | Founder who works alone
Early adopter | early adopters | First customers to try something new
#I
Blue ocean | blue ocean strategy; white space; market gap; gap in the market | Market space with no rivals
Fail fast | move fast and break things; fail forward; failure; fail early | Learn quickly from small failures
Ideation | brainstorming; idea generation; design thinking; brainstorm | Generating and shaping ideas
Freemium | subscription model; SaaS; software as a service | Free basic product, paid upgrades
Gig economy | sharing economy; creator economy | Short-term flexible work
Equity | cap table; dilution; valuation; sweat equity | Ownership in the company
#D
Decacorn | hectocorn; soonicorn | Private startup worth $10 billion or more
Dogfooding | eat your own dog food; dog fooding; eating your own dog food | Using your own product internally
Moat | economic moat; competitive moat; barrier to entry; barriers to entry; network effect; network effects | Lasting advantage over rivals
Vaporware | | Announced product that never ships
Valley of death | death valley curve; trough of sorrow; crossing the chasm; chasm | Gap between launch and steady revenue
Skunkworks | skunk works; moonshot; moonshots; stealth mode; stealth startup | Small secret innovation team
Ramen profitable | ramen profitability | Earning just enough to feed the founders
Effectuation | creative destruction; schumpeter; bird in hand; joseph schumpeter | Starting with the means at hand
Hockey stick growth | hockey stick; j curve; hockey-stick curve; exponential growth | Flat start, then a steep rise
`),
  definePrompt(
    {
      id: "en-teen-businesses", cluster: "EN",
      text: "Name a small business a high school student could start",
      clue: "small business|business idea|side hustle|business|earn money|make money|job & teen|student|high school|young|kid|start",
      optional: "business, service, services, selling, sell, making, company, stand, custom",
      dynamic: [rule("tutoring, lessons, coaching, camp", "math, science, reading, english, spanish, piano, guitar, swim, swimming, tennis, soccer, basketball, dance, art, chess, coding, violin, drum, singing, golf, test prep, sat, act, sports, cooking, summer, skateboarding, gymnastics, cheer", "Selling a skill you already have to younger or newer learners.")],
    },
    `
#C
Lawn mowing | lawn care; mowing lawns; landscaping; yard work; lawn service; lawnmowing | Local yard maintenance
Babysitting | baby sitting; babysitter; child care; nanny | Child care for neighbors
Lemonade stand | lemonade | Classic low-cost first venture
Tutoring | tutor; tutoring younger students | Teaching school subjects
Dog walking | dog walker; walking dogs | Exercising neighbors' pets
#A
Car wash | car detailing; washing cars; auto detailing; mobile car wash; detailing cars | Cleaning vehicles
Baking | bakery; bake sale; cookies; baked goods; cupcakes; selling cookies; cakes | Homemade baked goods
Pet sitting | pet care; dog sitting; pet sitter | Caring for pets while owners travel
Clothing brand | t-shirts; clothes; clothing; custom t-shirts; clothing line; apparel; shirts; hoodies | Designed apparel
Jewelry making | jewelry; bracelets; handmade jewelry; friendship bracelets; making bracelets | Handmade accessories
#R
Snow removal | snow shoveling; shoveling snow; snow plowing; shoveling driveways | Clearing driveways in winter
House cleaning | cleaning; cleaning service; cleaning houses; maid service | Residential cleaning
Photography | photographer; photos; senior pictures; videography; senior photos | Portraits and events
Reselling sneakers | reselling; shoe reselling; sneaker reselling; flipping shoes; shoes; reselling clothes; sneakers; resell shoes | Buying low and selling high
Social media management | social media; social media manager; social media marketing; content creator; influencer | Running accounts for local firms
Etsy shop | crafts; handmade crafts; etsy store; etsy; art; stickers; selling art; candles; candle making | Handmade goods online
YouTube channel | youtuber; youtube; streaming; tiktok; twitch streaming; podcast; vlogging | Earning from video content
Hair braiding | hair; barber; haircuts; hair styling; nails; nail salon; makeup; doing nails; doing hair; lashes; cutting hair | Personal beauty services
Food truck | restaurant; food stand; catering; hot dog stand; snack stand | Prepared food sales
#S
Music lessons | piano lessons; guitar lessons; teaching music; teaching piano | Teaching an instrument
Graphic design | logo design; graphic designer; digital art; designing logos | Logos and digital art
Web design | website design; app development; building websites; web development; making websites; coding; making apps; app | Building sites for small firms
School store | snack sales; selling candy; selling snacks; candy; school-based enterprise; snacks; vending; candy sales | Selling snacks and spirit wear at school
Pressure washing | power washing; window washing; gutter cleaning; window cleaning | Exterior cleaning
Tech support | computer repair; phone repair; IT support; fixing phones; fixing computers | Helping people with devices
Sports coaching | personal training; sports training; coaching; fitness training; basketball training; personal trainer | Training young athletes
Dropshipping | e-commerce; online store; ecommerce store; amazon store; amazon FBA; drop shipping | Online store without inventory
Thrift flipping | thrift store; depop; vintage clothing; vintage store; selling clothes; thrifting; depop store | Reselling secondhand clothes
Painting | house painting; mural painting; painting houses; face painting | Interior, exterior or art painting
#I
Vending machines | vending machine; vending machine business | Machines earning passive income
Errand service | grocery delivery; delivery service; errands; delivery; running errands; doordash; senior assistance | Shopping and tasks for others
Party planning | DJ; event planning; disc jockey; DJ service; birthday parties; party entertainer; balloon arches | Running small events
3D printing | 3D printed items; 3d prints; 3d print shop | Custom printed objects
Garden stand | gardening; farm stand; selling plants; vegetables; selling vegetables; eggs; selling eggs; plants; flowers | Homegrown produce and plants
#D
Print on demand | sublimation; screen printing; embroidery; custom cups; custom tumblers; cricut; vinyl decals | Designs printed as orders arrive
Holiday light installation | christmas light installation; christmas lights; hanging christmas lights; christmas tree removal | Seasonal decorating service
Trash can cleaning | garbage can cleaning; pooper scooper; pet waste removal; dog poop removal; pet waste | Unpopular chore turned into a route
Drone photography | drone videos; drone; drone services; aerial photography | Aerial images for real estate
Translation services | translator; essay editing; resume writing; proofreading; translation; college essay editing; interpreting | Language and writing help
Golf ball retrieval | selling golf balls; golf balls; used golf balls; golf caddy; caddying | Collecting and reselling lost balls
Curb painting | address painting; curb number painting; address numbers | House numbers painted on curbs
Beekeeping | honey; selling honey; firewood; breeding; worm farm; firewood sales; bait shop; fishing bait | Local honey and wax products
`),
];
