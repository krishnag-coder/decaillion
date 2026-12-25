import { definePrompt, names, rule } from "../define";

export const FINANCE = [
  definePrompt(
    {
      id: "fn-ratios", cluster: "FN", blitz: true,
      text: "Name a financial ratio or performance measure used to evaluate a company",
      clue: "ratio|metric|measure|kpi|formula|indicator|calculation & financ|company|profit|investor|liquidity|performance|analy|account|business",
      optional: "ratio, rate, margin",
    },
    `
#C
Return on investment | ROI | (Gain − cost) ÷ cost | Profitability
Profit margin | net profit margin; net margin; margin | Net income ÷ sales | Profitability
Debt-to-equity ratio | debt to equity; D/E; debt equity | Total liabilities ÷ owner's equity | Leverage
Current ratio | | Current assets ÷ current liabilities | Liquidity
Price-to-earnings ratio | P/E ratio; PE ratio; price earnings ratio; P/E | Share price ÷ earnings per share | Market
#A
Earnings per share | EPS | Net income ÷ shares outstanding | Market
Return on equity | ROE | Net income ÷ shareholders' equity | Profitability
Return on assets | ROA | Net income ÷ total assets | Profitability
Gross profit margin | gross margin; gross profit | (Sales − cost of goods sold) ÷ sales | Profitability
Quick ratio | acid test; acid-test ratio; acid test ratio | (Current assets − inventory) ÷ current liabilities | Liquidity
#R
Inventory turnover | inventory turnover ratio; stock turnover; stockturn | Cost of goods sold ÷ average inventory | Efficiency
Net income | profit; net profit; bottom line | Revenue minus all expenses | Profitability
Working capital | net working capital | Current assets − current liabilities | Liquidity
Revenue growth | sales growth; growth rate; revenue | Change in sales ÷ prior sales | Growth
Cash flow | operating cash flow; free cash flow; FCF | Cash in minus cash out | Liquidity
EBITDA | EBIT | Earnings before interest, taxes, depreciation and amortization | Profitability
Break-even point | break even; breakeven | Fixed costs ÷ contribution per unit | Profitability
Dividend yield | dividend | Annual dividend ÷ share price | Market
#S
Operating margin | operating profit margin; operating income | Operating income ÷ sales | Profitability
Debt ratio | debt to asset; debt-to-assets ratio; debt to assets | Total debt ÷ total assets | Leverage
Market capitalization | market cap | Share price × shares outstanding | Market
Asset turnover | asset turnover ratio; total asset turnover | Sales ÷ total assets | Efficiency
Interest coverage ratio | times interest earned; interest coverage | EBIT ÷ interest expense | Leverage
Accounts receivable turnover | receivables turnover; AR turnover | Credit sales ÷ average receivables | Efficiency
Price-to-book ratio | P/B ratio; price to book; market to book | Share price ÷ book value per share | Market
#I
Dividend payout ratio | payout ratio; dividend payout | Dividends ÷ net income | Market
Cash ratio | | Cash and equivalents ÷ current liabilities | Liquidity
Price-to-sales ratio | P/S ratio; price to sales | Market cap ÷ revenue | Market
Days sales outstanding | DSO; average collection period; collection period | Average days to collect receivables | Efficiency
Net present value | NPV | Discounted cash flows minus investment | Growth
Internal rate of return | IRR | Discount rate where NPV equals zero | Growth
Contribution margin | contribution margin ratio | Price − variable cost per unit | Profitability
#D
Weighted average cost of capital | WACC; cost of capital | Blended cost of debt and equity | Leverage
PEG ratio | price earnings to growth; PEG | P/E ÷ earnings growth rate | Market
Economic value added | EVA; residual income | Profit after charging for capital | Profitability
Cash conversion cycle | CCC; cash conversion | Days from paying suppliers to collecting cash | Efficiency
Altman Z-score | z score; altman z | Formula predicting bankruptcy risk | Leverage
Debt service coverage ratio | DSCR; debt service coverage | Operating income ÷ debt payments | Leverage
Sustainable growth rate | SGR | Growth possible without new equity | Growth
`),
  definePrompt(
    {
      id: "fn-balance-sheet", cluster: "FN",
      text: "Name an asset, liability or equity account found on a balance sheet",
      clue: "balance sheet|asset|liabilit|account & item|account|balance|type|sheet|compan|business|line|found|owe|own|current|financial",
      optional: "account",
    },
    `
#C
Cash | cash on hand; cash and cash equivalents | Most liquid current asset
Accounts receivable | AR; A/R; receivables | Money customers owe the business
Accounts payable | AP; A/P; payables | Money the business owes suppliers
Inventory | merchandise inventory; stock on hand | Goods held for sale
#A
Equipment | machinery; office equipment | Fixed asset used in operations
Building | buildings; real estate; property | Long-term asset housing operations
Land | | Long-term asset that is never depreciated
Retained earnings | | Profits kept in the business
Notes payable | loan payable; bank loan; loans; loan | Written promise to repay lenders
#R
Supplies | office supplies | Current asset used up in operations
Vehicles | vehicle; delivery truck; company car; trucks | Fixed asset for transport
Common stock | stock; capital stock; shares | Equity from issued ownership shares
Prepaid expenses | prepaid insurance; prepaid rent; prepaid expense | Costs paid in advance; a current asset
Owner's equity | shareholders equity; stockholders equity; owners capital; equity; capital | Assets minus liabilities
Property, plant and equipment | PP&E; PPE; fixed assets | Long-term tangible assets
Mortgage payable | mortgage; mortgages | Long-term loan secured by property
Long-term debt | long term liabilities; debt | Obligations due after one year
Furniture and fixtures | furniture; fixtures | Fixed assets such as shelving and desks
#S
Accumulated depreciation | depreciation | Contra-asset totaling past depreciation
Goodwill | | Price paid above net asset value in an acquisition
Intangible assets | patents; patent; intellectual property; copyright; trademarks | Nonphysical assets with legal protection
Marketable securities | short-term investments; investments; securities | Investments easily turned into cash
Accrued expenses | accrued liabilities; wages payable; salaries payable; accrued wages | Costs owed but not yet paid
Unearned revenue | deferred revenue | Payment received before delivery; a liability
Bonds payable | bond payable; bonds | Long-term debt sold to investors
Notes receivable | note receivable | Written promises owed to the business
Taxes payable | income tax payable; sales tax payable; income taxes payable | Taxes owed but unpaid
#I
Preferred stock | preferred shares | Equity with priority on dividends
Additional paid-in capital | APIC; paid in capital; paid-in capital | Amount investors paid above par value
Petty cash | petty cash fund | Small cash fund for minor purchases
Treasury stock | treasury shares | Company's own repurchased shares
Dividends payable | dividend payable | Declared dividends not yet paid
#D
Allowance for doubtful accounts | allowance for bad debts; allowance for uncollectible accounts | Contra-asset for expected bad debts
Current portion of long-term debt | CPLTD; current maturities of long-term debt | Long-term debt due within a year
Deferred tax liability | deferred taxes; deferred income tax | Tax timing difference between books and return
Accumulated other comprehensive income | AOCI | Unrealized gains and losses held in equity
Right-of-use asset | ROU asset | Leased asset recorded since ASC 842
Construction in progress | work in process; work in progress | Asset still being built
Minority interest | noncontrolling interest | Outside owners' share of a subsidiary
`),
  definePrompt(
    {
      id: "fn-business-expenses", cluster: "FN",
      text: "Name an operating expense a business records on its income statement",
      clue: "expense|cost|bill|spend & business|operating|compan|income statement|fixed|variable|monthly|run",
      optional: "expense, expenses, cost, costs, bill, fees",
      dynamic: [rule("expense, expenses, cost, costs, fee, fees", "parking, uniform, cleaning, meal, fuel, gas, printing, website, recruiting, moving, warehouse, storage, equipment rental, trash, music licensing, membership, conference", "Ordinary and necessary cost of running the business.")],
    },
    `
#C
Rent | lease; lease payment; building rent | Payment for use of space; a fixed cost
Wages | salaries; payroll; salary; labor; employee wages | Pay for employees
Utilities | electricity; water; power; electric bill; gas and electric | Power, water, heat and internet
Advertising | marketing; promotion; ads | Cost of promoting products
#A
Insurance | business insurance; liability insurance; insurance premium | Premiums that transfer risk
Taxes | income tax; property tax; tax | Payments owed to government
Supplies | office supplies; materials | Items used up in daily work
Cost of goods sold | COGS; inventory; cost of sales | Direct cost of products sold
#R
Interest | interest expense; loan interest; loan payments | Cost of borrowed money
Depreciation | depreciation expense | Spreading an asset's cost over its life
Travel | business travel; airfare | Cost of business trips
Maintenance | repairs; repairs and maintenance; repair | Keeping assets working
Employee benefits | benefits; health insurance; health benefits | Non-wage compensation
Shipping | freight; delivery; postage; freight out; shipping and handling | Cost of sending goods
Phone and internet | internet; telephone; phone; wifi; phone bill | Communication services
Equipment | equipment rental; machinery; tools | Leased or small equipment costs
Training | employee training; staff training; professional development | Developing employee skills
Legal fees | attorney fees; lawyer; legal; professional fees; accounting fees | Outside professional services
Software | software subscriptions; subscriptions; SaaS; computer software | Licensed programs
#S
Research and development | R&D; research; product development | Creating new or better products
Commissions | sales commission; sales commissions; commission | Pay based on sales made
Security | security system; security guard | Protecting people and property
Payroll taxes | payroll tax; FICA; employer payroll tax; social security tax | Employer share of employment taxes
Licenses and permits | license; permits; business license; licenses; license fee | Legal permission to operate
Janitorial services | cleaning; cleaning service; custodial; janitor | Keeping the site clean
Franchise royalty | royalties; royalty fees; franchise fee; royalty | Percentage of sales paid to a franchisor
Credit card processing fees | merchant fees; credit card fees; processing fees; swipe fees | Charge for accepting cards
#I
Bad debt expense | bad debt; uncollectible accounts; uncollectible accounts expense | Sales on credit never collected
Bank fees | bank service charge; bank charges; bank service charges | Charges on business accounts
Amortization | amortization expense | Spreading the cost of an intangible asset
Entertainment | client meals; meals and entertainment; business meals | Hosting clients and staff
Vehicle expenses | fuel; gas; gasoline; mileage; delivery vehicles | Running company vehicles
Charitable contributions | donations; charity; donation | Gifts to nonprofits
#D
Inventory shrinkage | shrinkage; theft; shoplifting losses; spoilage | Stock lost to theft, damage or error
Severance pay | severance; termination pay | Pay to departing employees
Workers' compensation | workers comp; workers compensation insurance; workmans comp | Coverage for on-the-job injuries
Common area maintenance | CAM; CAM charges; CAM fees | Tenant's share of shared-space upkeep
Dues and subscriptions | trade association dues; professional dues; membership dues; dues | Memberships and publications
Impairment loss | asset impairment; write-off; write down; writedown | Asset value drop recorded as expense
Stock-based compensation | stock compensation; stock options expense; stock options | Pay given as equity
`),
  definePrompt(
    {
      id: "fn-investments", cluster: "FN",
      text: "Name something a person or fund can invest in",
      clue: "invest|securit|asset class|portfolio|grow wealth|grow money & type|thing|way|option|put money|asset|vehicle|product|invest|kind|make",
      optional: "investment, investing, fund, funds",
      dynamic: [rule("etf, stock, stocks, bond, bonds, fund", "tech, technology, energy, healthcare, green, foreign, emerging market, dividend, blue chip, growth, value, small cap, mid cap, large cap, sector, bank, utility, water, gaming", "A focused holding within a broader asset class.")],
    },
    `
#C
Stocks | stock; shares; equities; common stock; stock market | Ownership in a corporation
Bonds | bond; fixed income | Loan to a company or government
Real estate | property; land; rental property; house; housing | Property held for income or appreciation
Cryptocurrency | crypto; bitcoin; ethereum | Digital asset on a blockchain
Mutual funds | mutual fund | Pooled money run by a manager
#A
Gold and silver | gold; silver; precious metals | Precious metals used as a store of value
Exchange-traded funds | ETF; ETFs | Fund that trades like a stock
Index funds | index fund; S&P 500 index fund; S&P 500 | Fund that tracks a market index
Startups | startup; small business; a business; private company | Ownership in a new company
Certificates of deposit | CD; CDs; certificate of deposit | Bank deposit with fixed term and rate
#R
Commodities | commodity; oil; crude oil; wheat; corn | Raw goods traded in bulk
Treasury bonds | treasuries; government bonds; T-bonds; us treasury; savings bonds | Long-term US government debt
Options | stock options; call option; put option; calls and puts | Right to buy or sell at a set price
Art | fine art; paintings; artwork | Collectible held for appreciation
Real estate investment trust | REIT; REITs | Company that owns income property; trades as stock
Retirement account | 401k; 401(k); IRA; roth IRA | Tax-advantaged retirement saving
Foreign currency | forex; currency; foreign exchange | Trading one currency for another
Collectibles | trading cards; sports cards; pokemon cards; comic books; coins | Rare items that may gain value
Savings account | high-yield savings account; savings; money market account | Insured, interest-bearing deposit
#S
Municipal bonds | muni bonds; munis; municipal bond | State or local debt, usually federally tax-free
Corporate bonds | corporate bond | Debt issued by a company
Treasury bills | T-bills; t bill; treasury bill | US debt maturing within one year
Futures | futures contract; futures contracts | Agreement to trade later at a set price
Hedge fund | hedge funds | Private pool using aggressive strategies
Private equity | private equity fund | Buying and improving private companies
Venture capital | venture capital fund; VC | Funding early-stage high-growth firms
Preferred stock | preferred shares | Stock with fixed dividends and priority
Annuity | annuities; fixed annuity | Contract paying income over time
#I
Wine | fine wine; whiskey; rare whiskey | Bottles held for appreciation
Classic cars | vintage cars; cars | Vehicles that may appreciate
Luxury watches | watches; rolex; jewelry; designer handbags | Wearable collectibles that may appreciate
Penny stocks | penny stock | Very low-priced, risky shares
Junk bonds | high-yield bonds; junk bond; high yield bond | Bonds rated below investment grade
Farmland | timberland; timber; farm | Agricultural land held for income
Money market fund | money market funds | Pool of short-term safe debt
#D
Treasury inflation-protected securities | TIPS | Treasuries whose principal follows CPI
Mortgage-backed securities | MBS; mortgage backed security; CDO; asset backed securities | Bonds backed by pools of home loans
Derivatives | swaps; credit default swap; swap; interest rate swap | Contracts valued from another asset
Tax liens | tax lien; tax lien certificates; tax lien certificate | Claims on property with unpaid taxes
Zero-coupon bond | zero coupon bonds; zeros | Sold at a discount; pays only at maturity
Carbon credits | carbon credit; carbon offsets | Tradable permits to emit CO2
Music royalties | royalties; music catalog; royalty trust | Rights to future song income
`),
  definePrompt(
    {
      id: "fn-institutions", cluster: "FN", blitz: true,
      text: "Name a bank or financial services company",
      clue: "bank|financ|credit card|insur|investment|brokerage|fintech|payment & compan|firm|institution|service|bank|name|provider|business",
      optional: "bank, financial, insurance, group, company, investments",
      dynamic: [names("GEICO, Progressive, Prudential, New York Life, Liberty Mutual, Nationwide, Farmers, Travelers, AIG, Aflac, MassMutual, Northwestern Mutual, USAA, Lincoln Financial, Transamerica, Mutual of Omaha, The Hartford, Chubb, Cigna, Lemonade", "Insurance company.", "Insurance", 0.012),
        names("Huntington, Regions, M&T Bank, Citizens Bank, Santander, SunTrust, BB&T, Comerica, Zions Bank, First Citizens Bank, BMO, Flagstar, Associated Bank, Webster Bank, First National Bank, Popular Bank, Frost Bank, Commerce Bank, Old National Bank, Pentagon Federal", "Regional bank or credit union.", "Regional bank", 0.01),
        names("Venmo, Klarna, Afterpay, Chime, Coinbase, Plaid, Zelle, Intuit, Brex, Marcus, Acorns, Betterment, Wealthfront, Revolut, Wise, Rocket Mortgage, Credit Karma, Kraken, Webull, Adyen", "Financial technology company.", "Fintech", 0.01),
        names("E*TRADE, Raymond James, LPL Financial, Ameriprise, T. Rowe Price, Blackstone, KKR, Apollo, Carlyle, Citadel, Bridgewater, Berkshire, Franklin Templeton, Invesco, TIAA, PIMCO, Interactive Brokers", "Investment or brokerage firm.", "Investing", 0.006),
        names("Scotiabank, Credit Suisse, BNP Paribas, Standard Chartered, Credit Agricole, Societe Generale, Nomura, ING, Lloyds, NatWest, ICBC, Bank of China, CIBC, MUFG, Mizuho, BBVA, ANZ", "Bank based outside the United States.", "International", 0.005),
        names("Evercore, Jefferies, Rothschild, Moelis, Houlihan Lokey, Perella Weinberg, Piper Sandler, William Blair, Lehman Brothers, Bear Stearns", "Investment bank.", "Investment bank", 0.003)],
    },
    `
#C
JPMorgan Chase | chase; jp morgan; jpmorgan; chase bank | Largest US bank by assets | Big bank
Bank of America | BofA; BoA | Charlotte-based megabank | Big bank
Wells Fargo | wells | San Francisco-founded bank with a stagecoach logo | Big bank
Capital One | capital 1 | Card-focused bank that acquired Discover in 2025 | Cards and payments
Visa | | World's largest card payment network | Cards and payments
#A
Citibank | citi; citigroup | Global bank based in New York | Big bank
American Express | amex | Card issuer and network with travel perks | Cards and payments
Goldman Sachs | goldman | Investment bank founded in 1869 | Investment bank
Mastercard | master card | Global card payment network | Cards and payments
PNC | PNC bank | Pittsburgh-based regional bank | Regional bank
#R
Morgan Stanley | | Investment bank and wealth manager | Investment bank
Fidelity | fidelity investments | Brokerage and retirement plan giant | Investing
Discover | discover card | Card network now owned by Capital One | Cards and payments
PayPal | pay pal | Online payments company; owns Venmo | Fintech
Charles Schwab | schwab | Discount brokerage pioneer | Investing
TD Bank | TD; toronto dominion | US arm of Canada's Toronto-Dominion | Regional bank
US Bank | u.s. bank; us bancorp; u.s. bancorp | Minneapolis-based bank | Regional bank
Robinhood | robin hood | Commission-free trading app | Fintech
State Farm | | Largest US home and auto insurer | Insurance
#S
BlackRock | black rock | World's largest asset manager | Investing
Vanguard | the vanguard group | Index fund pioneer owned by its funds | Investing
Truist | truist bank; suntrust; bb&t | Formed by the BB&T–SunTrust merger | Regional bank
Merrill Lynch | merrill; merrill edge | Wealth manager owned by Bank of America | Investing
Ally Bank | ally; ally financial | Online-only bank, formerly GMAC | Fintech
HSBC | | London-based global bank | International
Edward Jones | | Brokerage with neighborhood offices | Investing
Allstate |  | Major property and casualty insurer | Insurance
Square | block; cash app; block inc | Payments firm behind Cash App | Fintech
Fifth Third Bank | 5/3 bank; fifth third; 53 bank | Cincinnati-based regional bank | Regional bank
#I
Barclays | | British universal bank | International
Deutsche Bank | | Germany's largest bank | International
MetLife | met life | Life insurance company | Insurance
SoFi | so fi; social finance | Online lender that became a bank | Fintech
Stripe | | Online payment processing for businesses | Fintech
KeyBank | key bank; keycorp | Regional bank | Regional bank
Navy Federal Credit Union | navy federal | Largest US credit union | Regional bank
Royal Bank of Canada | RBC | Canada's largest bank | International
#D
UBS |  | Swiss bank that took over Credit Suisse in 2023 | International
State Street | state street corporation | Boston custodian bank behind the SPY ETF | Investing
BNY | bank of new york; bny mellon; bank of new york mellon | Founded by Alexander Hamilton in 1784 | Big bank
Lazard |  | Independent advisory investment bank | Investment bank
Synchrony | synchrony financial; synchrony bank | Issuer behind many store credit cards | Cards and payments
Berkshire Hathaway | | Warren Buffett's insurance-based conglomerate | Insurance
Affirm |  | Buy now, pay later lender | Fintech
`),
  definePrompt(
    {
      id: "fn-economic-indicators", cluster: "FN", level: "advanced",
      text: "Name an economic indicator or a term used to describe the economy",
      clue: "econom|gdp|recession|inflation|federal reserve & indicator|measure|term|statistic|condition|concept|data|health|describe",
      optional: "rate, index",
    },
    `
#C
Gross domestic product | GDP; real GDP | Value of all final goods and services produced in a country
Inflation | inflation rate | General rise in prices
Unemployment rate | unemployment | Share of the labor force without work and looking
Recession | recessions | Significant decline in activity, often two negative GDP quarters
Interest rates | interest rate; federal funds rate; fed funds rate; prime rate | Cost of borrowing money
#A
Consumer price index | CPI | Price change of a consumer basket
Supply and demand | supply; demand | Forces that set market prices
Stock market | dow jones; S&P 500; stock prices; stock market index; dow | Leading indicator of expected profits
Depression | great depression | Long and severe recession
#R
Deflation | | General fall in prices
Trade deficit | balance of trade; trade balance; trade surplus | Imports exceeding exports
Consumer confidence index | consumer confidence; consumer sentiment | Survey of household optimism
National debt | federal debt; government debt; budget deficit; deficit | Total owed by the federal government
Business cycle | expansion; peak; trough; economic cycle | Expansion, peak, contraction, trough
Job growth | nonfarm payrolls; jobs report; employment rate; employment | Monthly change in payroll jobs
Housing starts | housing market; home sales; new home construction; building permits | New homes begun; a leading indicator
Retail sales | consumer spending; personal consumption | Total receipts at stores
Minimum wage | wages; wage growth; average hourly earnings | Lowest legal hourly pay
GDP per capita | per capita income; income per capita; standard of living | Output divided by population
#S
Producer price index | PPI; wholesale price index | Price change received by producers
Gross national product | GNP; GNI | Output by a nation's residents anywhere
Exchange rate | currency exchange rate; dollar strength; currency value | Price of one currency in another
Stagflation | | High inflation with stagnant growth
Productivity | labor productivity; output per hour | Output per hour of input
Labor force participation rate | labor force; participation rate; labor force participation | Share of adults working or looking
Monetary policy | federal reserve; quantitative easing; the fed | Central bank control of money and rates
Fiscal policy | government spending; taxation | Government taxing and spending decisions
#I
Yield curve | inverted yield curve; bond yields; treasury yield | Inversion often precedes recession
Money supply | M1; M2 | Total money circulating
Purchasing managers' index | PMI; purchasing managers index | Above 50 signals manufacturing growth
Jobless claims | unemployment claims; initial jobless claims; unemployment insurance claims | Weekly new filings for benefits
Industrial production | capacity utilization; factory output; durable goods orders; durable goods | Output of factories, mines and utilities
#D
Gini coefficient | gini; gini index; income inequality; lorenz curve | Income inequality from 0 to 1
Phillips curve | | Trade-off between inflation and unemployment
Beige Book | the beige book | Fed's survey of regional conditions
Misery index | | Inflation rate plus unemployment rate
Velocity of money | money velocity | How often a dollar is spent
Big Mac Index | purchasing power parity; PPP | The Economist's burger-based currency gauge
Leading Economic Index | LEI; leading indicators; index of leading economic indicators | Composite of ten forward-looking measures
`),
  definePrompt(
    {
      id: "fn-accounting-terms", cluster: "FN", level: "advanced",
      text: "Name an accounting principle, statement, document or term",
      clue: "account|bookkeep & term|principle|concept|statement|document|vocabulary|record|process",
      optional: "accounting, principle, method",
    },
    `
#C
Balance sheet | statement of financial position | Assets = liabilities + equity at a point in time
Income statement | profit and loss statement; P&L; profit and loss | Revenue minus expenses over a period
Debit | debits; debits and credits | Left side of an account
Credit | credits | Right side of an account
Assets | asset | Resources a business owns
#A
Cash flow statement | statement of cash flows; cash flow | Cash from operating, investing and financing
Liabilities | liability | Amounts a business owes
Revenue | sales; income | Money earned from selling
Accounts receivable | AR; receivables | Amounts customers owe on credit sales
Accounts payable | AP; payables | Amounts the business owes suppliers
Generally accepted accounting principles | GAAP | US rulebook for financial reporting
#R
General ledger | ledger | Master record of all accounts
Journal entry | journal; general journal; journalizing | First record of a transaction
Depreciation | straight-line depreciation; MACRS | Spreading an asset's cost over its life
Accrual accounting | accrual basis; accrual; accruals | Records when earned, not when cash moves
Cash basis accounting | cash basis; cash accounting | Records only when cash moves
Audit | auditing; auditor; external audit | Independent check of records
Equity | owners equity; stockholders equity; accounting equation | Owners' claim on assets
Double-entry accounting | double entry; double entry bookkeeping | Every entry has equal debits and credits
Trial balance | adjusted trial balance; post-closing trial balance | Check that debits equal credits
#S
Matching principle | matching; expense matching | Expenses recorded with the revenue they create
FIFO | first in first out | Oldest inventory costs expensed first
LIFO | last in first out | Newest inventory costs expensed first
Adjusting entries | adjusting entry; adjusting journal entry | End-of-period updates to accounts
Closing entries | closing entry; closing the books | Reset temporary accounts to zero
Chart of accounts | | Numbered list of every account
Certified public accountant | CPA; accountant | Licensed accounting professional
Bank reconciliation | reconciliation; reconciling | Matching book cash to the bank statement
Statement of retained earnings | retained earnings; statement of owner's equity; statement of stockholders equity | Shows how equity changed
#I
Materiality | materiality principle; materiality concept | Only matters that affect decisions need strict treatment
Going concern | going concern assumption; going concern principle | Assumes the business will continue
Revenue recognition | revenue recognition principle | Record revenue when it is earned
Amortization | | Spreading an intangible asset's cost
Conservatism | conservatism principle; prudence | Record losses early, gains only when realized
IFRS | international financial reporting standards | Global accounting standards
#D
T-account | T account; t accounts | T-shaped sketch of an account's two sides
Contra account | contra asset; contra-asset account | Account that offsets a related one
Historical cost principle | cost principle; historical cost | Assets recorded at purchase price
Specific identification | specific identification method; weighted average method; weighted average cost | Costing each inventory item individually
Economic entity assumption | business entity concept; economic entity; separate entity; business entity | Business and owner records stay separate
Sarbanes-Oxley Act | SOX; sarbanes oxley | 2002 law tightening controls after Enron
Double declining balance | double declining; accelerated depreciation; declining balance | Accelerated depreciation method
`),
  definePrompt(
    {
      id: "fn-risk", cluster: "FN",
      text: "Name a type of business or investment risk",
      clue: "risk|threat|danger|hazard|uncertain|peril & type|business|kind|invest|compan|face|financial|category",
      optional: "risk, risks",
      dynamic: [rule("risk", "technology, supply chain, political, model, weather, environmental, health, fraud, event, tax, litigation, customer, product, concentration, prepayment, longevity, fire, safety, competitive, competition, cultural, transaction", "A recognized source of possible loss.")],
    },
    `
#C
Market risk | stock market crash; market crash; market volatility | Loss from overall market moves
Theft | robbery; shoplifting; burglary; employee theft | Human risk: stolen goods or cash
Natural disaster | natural risk; hurricane; flood; tornado; earthquake; natural disasters | Natural risk: storm, flood, quake or fire
Economic risk | recession; economic downturn; economy | Changing business conditions
Credit risk | default risk; default; customers not paying | Borrower fails to repay
#A
Inflation risk | inflation; purchasing power risk | Rising prices shrink real returns
Bankruptcy | going bankrupt; business failure; business risk | Company cannot pay its debts
Cybersecurity risk | cyber attack; hacking; data breach; cyber risk; cyberattack | Loss from digital attacks
Lawsuit | lawsuits; legal risk; being sued; liability; liability risk | Legal claims against the firm
Interest rate risk | rising interest rates | Bond prices fall when rates rise
#R
Competition | new competitors; competitors; competitive risk | Rivals take customers
Fire | fire damage; property damage; property risk | Pure risk to property
Liquidity risk | illiquidity; cash flow risk; running out of cash | Cannot turn assets into cash quickly
Reputational risk | reputation risk; bad publicity; bad reviews; bad press | Damage to public image
Operational risk | operations risk; equipment failure; system failure | Failed processes, people or systems
Fraud | embezzlement; scams | Deception for financial gain
Human risk | human error; employee error; employee injury; accidents | Loss caused by people
Changing consumer trends | changing trends; change in demand; loss of demand; obsolescence | Customers stop wanting the product
Exchange rate risk | currency risk; foreign exchange risk; FX risk | Currency moves change value
#S
Pure risk | | Chance of loss or no loss only; insurable
Speculative risk | | Chance of loss, no change or gain; not insurable
Political risk | country risk; government instability; war | Government action or instability
Supply chain disruption | supply shortage; supply chain risk; supplier failure; supplier risk | Suppliers can't deliver
Compliance risk | regulatory risk; new regulations; regulation; government regulation | Breaking or facing new rules
Strategic risk | bad management; poor management; poor decision making; management risk | Loss from poor strategy
Systematic risk | systemic risk; undiversifiable risk | Affects the whole market; can't be diversified
Unsystematic risk | company-specific risk; diversifiable risk; specific risk; idiosyncratic risk | Affects one firm; reduced by diversifying
#I
Reinvestment risk | | Proceeds must be reinvested at lower rates
Pandemic | COVID; epidemic; disease outbreak | Widespread illness disrupts trade
Concentration risk | lack of diversification; undiversified portfolio | Too much money in one holding
Key person risk | key employee loss; key man risk; loss of key employees; key person dependence | Dependence on one individual
Product liability | product recall; product recalls; defective product | Injury caused by a product
#D
Insurable risk |  | Pure risk that is measurable and spread out
Moral hazard | | Insured people take more risk
Adverse selection | | High-risk people are most likely to buy insurance
Counterparty risk | settlement risk | The other side of a contract fails
Call risk | callable bond risk; prepayment risk | Issuer redeems a bond early
Tail risk | black swan; black swan event | Rare event with extreme impact
Climate risk | climate change; transition risk | Losses from a changing climate or policy
`),
  definePrompt(
    {
      id: "fn-taxes", cluster: "FN",
      text: "Name a type of tax, tariff or government fee",
      clue: "tax|government fee|levy|duty|tariff|revenue source & type|kind|govern|pay|tax|irs|business|people",
      optional: "tax, taxes, fee",
      dynamic: [rule("tax, taxes", "candy, plastic bag, bag, pet, parking, entertainment, amusement, junk food, exit, windfall, digital services, vaping, restaurant, digital, streaming, ticket, water, vacancy, mansion", "A selective tax some governments charge on one activity or product.")],
    },
    `
#C
Income tax | federal income tax; personal income tax | Tax on earnings
Sales tax | state sales tax | Percentage added to retail purchases
Property tax | real estate tax; house tax | Annual tax on land and buildings
Payroll tax | social security tax; FICA; social security; medicare tax | Wage tax funding Social Security and Medicare
#A
Corporate tax | corporate income tax; business tax | Tax on company profits
Capital gains tax | capital gains | Tax on profit from selling an asset
Tariff | tariffs; import tax; import duty; customs duty | Tax on imported goods
Estate tax | death tax | Tax on a large estate before it is passed on
#R
Excise tax | excise duty | Tax on specific goods such as fuel
Gas tax | gasoline tax; fuel tax; federal gas tax | Per-gallon tax that funds roads
State income tax | state tax | Earnings tax charged by most states
Inheritance tax | | Tax paid by the person who inherits
Gift tax | | Tax on large transfers to others
Hotel tax | occupancy tax; lodging tax; room tax; tourism tax; tourist tax; bed tax | Charge on overnight stays
Tobacco tax | cigarette tax | Excise that discourages smoking
Alcohol tax | liquor tax; beer tax; wine tax | Excise on beverages
Luxury tax | | Extra tax on expensive goods
Self-employment tax | SE tax | 15.3% Social Security and Medicare for the self-employed
#S
Sin tax | sin taxes | Tax on goods considered harmful
Value-added tax | VAT; goods and services tax; GST | Tax at each stage of production
Unemployment tax | FUTA; SUTA; unemployment insurance tax | Employer tax funding jobless benefits
Progressive tax | | Rate rises with income
Regressive tax | | Takes a larger share from lower incomes
Flat tax | proportional tax | Same rate for everyone
City income tax | local income tax; local tax; municipal tax; city tax | Earnings tax charged by a municipality
Toll | road toll; tolls; toll road | Fee to use a road or bridge
Vehicle registration fee | car registration; license plate fee; car tax; vehicle registration; vehicle tax | Annual charge to license a car
#I
Use tax | | Owed on untaxed out-of-state purchases
Soda tax | sugar tax; sugary drink tax | Local tax on sweetened drinks
Franchise tax | business privilege tax | State charge for doing business there
Wealth tax | billionaire tax; net worth tax | Tax on total net worth
Carbon tax | carbon dioxide tax; pollution tax; green tax | Charge per ton of emissions
Alternative minimum tax | AMT | Parallel tax that limits deductions
#D
Severance tax | oil severance tax; mineral tax | Tax on extracting natural resources
Transfer tax | real estate transfer tax; stamp duty; deed tax; stamp tax | Tax when property changes hands
Ad valorem tax | ad valorem | Tax based on assessed value
Poll tax | head tax; per capita tax | Fixed amount per person; banned for federal voting
Tangible personal property tax | personal property tax; business personal property tax | Tax on equipment and movable property
Jock tax | athlete tax | Income tax on visiting athletes
Pigouvian tax | pigovian tax | Tax equal to the harm an activity causes others
`),
  definePrompt(
    {
      id: "fn-regulation", cluster: "FN", level: "advanced",
      text: "Name a financial regulator, exchange, index or law",
      clue: "regulat|exchange|index|law|agenc|act|wall street|oversee|government & financ|stock|bank|invest|market|securit",
      optional: "act, the, index",
      dynamic: [names("Clayton Act, Patriot Act, Shanghai Stock Exchange, DAX, Deutsche Boerse, Regulation E, Investment Advisers Act, Toronto Stock Exchange, Wilshire 5000, Nasdaq 100, S&P MidCap 400, CARD Act, Fair Credit Billing Act, Electronic Fund Transfer Act, Bank of England, European Central Bank, International Monetary Fund, IMF, World Bank, Federal Housing Finance Agency, Fannie Mae, Freddie Mac, SEBI, Federal Open Market Committee, FOMC, JOBS Act, Shenzhen Stock Exchange, Australian Securities Exchange, Bombay Stock Exchange, Cboe, American Stock Exchange", "Recognized financial regulator, market, index or law.", undefined, 0.006)],
    },
    `
#C
Securities and Exchange Commission | SEC | Enforces US securities law
Federal Reserve | the fed; federal reserve system; federal reserve bank | US central bank
New York Stock Exchange | NYSE | Largest stock exchange by market value
Nasdaq | NASDAQ composite | Electronic exchange heavy in technology
Internal Revenue Service | IRS | Collects federal taxes
#A
Dow Jones Industrial Average | dow jones; the dow; DJIA; dow | Price-weighted index of 30 large companies
S&P 500 | S and P 500; standard and poors 500; SP500 | Index of about 500 large US companies
Federal Deposit Insurance Corporation | FDIC | Insures deposits up to $250,000
Federal Trade Commission | FTC | Protects consumers and competition
Dodd-Frank Act | dodd frank | 2010 reform after the financial crisis
#R
Sarbanes-Oxley Act | SOX; sarbanes oxley | 2002 corporate accountability law
Consumer Financial Protection Bureau | CFPB | Oversees consumer financial products
Department of the Treasury | US treasury; treasury department; treasury | Manages federal finances
Sherman Antitrust Act | sherman act; antitrust laws; antitrust | 1890 law against monopolies
Truth in Lending Act | TILA | Requires clear disclosure of loan costs
Fair Credit Reporting Act | FCRA | Governs accuracy and privacy of credit files
Glass-Steagall Act | glass steagall; banking act of 1933 | Separated commercial and investment banking
Russell 2000 | russell 2000 index | Index of small US companies
London Stock Exchange | LSE; FTSE; FTSE 100 | UK's primary exchange
Tokyo Stock Exchange | nikkei; nikkei 225; TSE | Japan's primary exchange
#S
Financial Industry Regulatory Authority | FINRA | Self-regulates US brokers
Equal Credit Opportunity Act | ECOA | Bans discrimination in lending
Financial Accounting Standards Board | FASB | Writes US GAAP
Securities Act of 1933 | securities act | Requires disclosure for new offerings
Securities Exchange Act of 1934 | securities exchange act | Created the SEC
National Credit Union Administration | NCUA | Regulates and insures credit unions
Office of the Comptroller of the Currency | OCC; comptroller of the currency | Charters and supervises national banks
Hong Kong Stock Exchange | hang seng; HKEX | Major Asian exchange
#I
Gramm-Leach-Bliley Act | GLBA; gramm leach bliley | Requires protection of customer financial data
Bank Secrecy Act | BSA; anti-money laundering; AML | Requires reporting of suspicious cash activity
Commodity Futures Trading Commission | CFTC | Regulates futures and swaps
Chicago Mercantile Exchange | CME; chicago board of trade; CBOT; CME group | Leading futures marketplace
Community Reinvestment Act | CRA | Encourages lending in local communities
Fair Debt Collection Practices Act | FDCPA | Limits abusive debt collection
#D
Public Company Accounting Oversight Board | PCAOB | Oversees auditors of public companies
Regulation Z | reg z | Rule implementing Truth in Lending
Financial Crimes Enforcement Network | FinCEN | Treasury bureau that fights money laundering
Securities Investor Protection Corporation | SIPC | Protects customers when brokers fail
CBOE Volatility Index | VIX; fear index; fear gauge | Expected 30-day S&P 500 volatility
Basel III | basel accords; basel | International bank capital standards
Investment Company Act of 1940 | investment company act | Regulates mutual funds
Euronext | CAC 40 | Pan-European stock exchange
`),
  definePrompt(
    {
      id: "fn-careers", cluster: "FN",
      text: "Name a career in finance, accounting, banking or insurance",
      clue: "career|job|profession|occupation|position|work & financ|account|bank|money|insur|wall street|business",
      optional: "manager, specialist, professional",
    },
    `
#C
Accountant | CPA; certified public accountant; public accountant | Prepares and examines financial records
Banker | bank manager; branch manager | Manages banking relationships
Financial advisor | financial planner; CFP; financial adviser; certified financial planner | Guides personal money decisions
Bank teller | teller | Handles routine branch transactions
Investment banker | investment banking | Raises capital and advises on mergers
#A
Financial analyst | finance analyst; CFA; analyst | Studies data to guide investments
Stockbroker | broker; stock broker; stock trader | Buys and sells securities for clients
Chief financial officer | CFO | Top finance executive
Auditor | internal auditor; external auditor | Checks accuracy and compliance
Insurance agent | insurance broker; insurance salesperson; insurance sales agent | Sells and services policies
#R
Loan officer | mortgage broker; loan specialist; mortgage loan officer | Evaluates and approves loans
Bookkeeper | bookkeeping clerk; accounting clerk | Records daily transactions
Tax preparer | tax accountant; tax advisor; tax consultant | Prepares tax returns
Trader | day trader; wall street trader | Trades securities for profit
Actuary | actuarial analyst | Uses statistics to price risk
Portfolio manager | fund manager; hedge fund manager; asset manager; money manager | Runs a pool of investments
Economist | | Studies production and distribution
Insurance underwriter | underwriter | Decides whether and at what price to insure
Real estate agent | realtor; real estate broker | Represents property buyers and sellers
#S
Claims adjuster | insurance adjuster; adjuster; claims agent | Investigates and settles claims
Controller | comptroller; financial controller | Leads accounting operations
Budget analyst | budget manager; budget director | Plans and monitors spending
Credit analyst | credit manager; credit counselor | Judges a borrower's ability to repay
Venture capitalist | private equity associate; private equity; angel investor | Funds young companies
Treasurer | corporate treasurer | Manages cash and financing
Wealth manager | private banker; wealth advisor | Serves high-net-worth clients
Finance manager | financial manager; finance director; director of finance | Oversees company finances
Payroll clerk | payroll manager; payroll specialist | Calculates and issues pay
#I
Risk manager | risk analyst; chief risk officer; risk management | Identifies and controls exposure
Compliance officer | bank examiner; compliance analyst; financial examiner | Ensures laws are followed
Quantitative analyst | quant; quantitative trader | Builds math models for trading
Forensic accountant | forensic accounting; fraud examiner; fraud investigator | Investigates financial crime
Collections agent | debt collector; bill collector | Recovers overdue debts
Appraiser | real estate appraiser; property appraiser | Estimates property value
#D
Revenue agent | IRS agent; tax examiner; tax collector | Audits returns for the government
Cost accountant | managerial accountant; cost estimator; management accountant | Tracks cost to produce
Equity research analyst | equity research; research analyst; securities analyst | Publishes stock recommendations
Loss control specialist | loss prevention engineer; catastrophe modeler | Reduces insured hazards
Bankruptcy trustee | trust officer; trustee; estate planner | Administers assets for others
Mergers and acquisitions analyst | M&A analyst; mergers and acquisitions; M&A | Values and structures company deals
`),
  definePrompt(
    {
      id: "fn-cost-revenue-terms", cluster: "FN",
      text: "Name a term that describes costs, revenue or profit",
      clue: "cost|revenue|profit|money term|earning & term|type|kind|concept|describe|vocabulary|business",
      optional: "cost, costs",
    },
    `
#C
Fixed cost | fixed costs; fixed expense | Stays the same at any output, e.g. rent
Variable cost | variable costs; variable expense | Changes with output, e.g. materials
Gross profit | gross income | Sales minus cost of goods sold
Net profit | net income; net earnings; bottom line | What remains after all expenses
Revenue | sales; income; total revenue; sales revenue | Price × quantity sold
#A
Profit margin | margin; net margin; gross margin | Profit as a percentage of sales
Break-even point | break even; breakeven | Revenue exactly equals total cost
Total cost | total costs | Fixed cost plus variable cost
Loss | net loss; deficit | Expenses exceed revenue
Expense | expenses; operating expenses; OPEX | Cost of running the business
#R
Overhead | overhead costs; indirect cost; indirect costs | Costs not tied to one product
Markup | mark-up; mark up | Amount added to cost to set price
Opportunity cost | | Value of the next best alternative
Direct cost | direct costs; direct labor; direct materials | Traced to a specific product
Cost of goods sold | COGS; cost of sales | Direct cost of what was sold
Marginal cost | incremental cost | Cost of one more unit
Return on investment | ROI | Gain relative to cost
Sunk cost | sunk costs | Already spent; can't be recovered
Economies of scale | economy of scale | Unit cost falls as volume rises
Marginal revenue | | Revenue from one more unit
#S
Average cost | unit cost; average total cost; cost per unit | Total cost ÷ units
Operating income | operating profit; EBIT; earnings before interest and taxes | Profit before interest and taxes
Contribution margin | | Price minus variable cost
Markdown | mark down; discount | Reduction from the original price
Mixed cost | semi-variable cost; semivariable cost; mixed costs; semifixed cost | Part fixed and part variable
Cash flow | cash inflow; cash outflow | Movement of money in and out
Earnings per share | EPS; earnings | Profit allotted to each share
Startup costs | start-up costs; initial investment; capital expenditure; CAPEX | One-time costs before opening
Wholesale price | wholesale cost | Price a retailer pays
Retail price | list price; selling price | Price the final customer pays
#I
Accounting profit | | Revenue minus explicit costs
Economic profit | | Revenue minus explicit and implicit costs
Implicit cost | implicit costs | Value of owned resources used
Explicit cost | explicit costs | Direct payment made to run the business
Recurring revenue | residual income; passive income; monthly recurring revenue; MRR | Money that continues after the sale
Retained earnings | retained profit | Profit kept instead of paid out
#D
Normal profit | | Economic profit of zero
Landed cost | total landed cost | Product cost plus freight, duty and insurance
Switching cost | switching costs | Cost to a buyer of changing supplier
Menu cost | menu costs | Cost of changing listed prices
Gross merchandise value | GMV; gross merchandise volume | Total value sold through a marketplace
Carrying cost | holding cost; inventory carrying cost; carrying costs; holding costs | Cost of keeping inventory
Deadweight loss | | Value lost when markets are inefficient
`),
];
