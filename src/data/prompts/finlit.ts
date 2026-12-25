import { definePrompt, rule } from "../define";

export const FINANCIAL_LITERACY = [
  definePrompt(
    {
      id: "pfl-budget", cluster: "PFL",
      text: "Name a category in a personal or household budget",
      clue: "budget|expense|spend|bill & person|household|home|family|categor|month|item|living|adult|personal",
      optional: "expenses, expense, bill, bills, payment, payments, costs, and",
    },
    `
#C
Rent | mortgage; housing; house payment; rent or mortgage | Largest expense for most households
Groceries | food; grocery | Food prepared at home
Utilities | electricity; electric; water; power | Power, water, gas and trash
Car payment | car; car loan; auto loan; vehicle | Monthly vehicle loan
Savings | saving; save | Money set aside first
#A
Gas | gasoline; fuel | Vehicle fuel
Insurance | car insurance; health insurance; auto insurance; insurance premiums | Protection against large losses
Entertainment | fun; movies; hobbies; fun money; concerts | Leisure spending
Clothing | clothes; shoes; apparel | Apparel for the household
Phone | cell phone; phone plan | Mobile service
#R
Eating out | dining out; restaurants; fast food; takeout | Meals away from home
Transportation | bus fare; public transportation; uber; transit | Getting to work and school
Student loans | student loan; loans; tuition; education; school | College costs and repayment
Medical | healthcare; doctor visits; health; prescriptions; doctor; medicine; dental; health care | Doctor visits and prescriptions
Subscriptions | netflix; streaming services; spotify; streaming; subscription; memberships | Recurring digital services
Internet | wifi; cable; TV; cable TV; cable and internet | Home connectivity
Emergency fund | emergency savings; emergency; rainy day fund; emergencies | Three to six months of expenses
Credit card payment | credit card; debt; debt repayment; credit card debt; credit cards; debt payments | Paying down balances
Vacation | travel; trips; vacations | Planned trips
#S
Taxes | property tax; income tax; property taxes | Payments to government
Child care | daycare; children; kids; childcare; child support; babysitter | Care for children
Pets | pet food; vet; pet care; vet bills; dog food; veterinarian | Food and vet care
Retirement | 401k; IRA; retirement savings; investing; investments; roth IRA; investment | Long-term saving
Charity | donations; charitable giving; tithe; church; giving; donation; tithing | Gifts to causes
Gifts | birthday gifts; holiday gifts; presents; christmas gifts; christmas | Presents for others
Car maintenance | oil change; car repairs; repairs; auto repair; car repair; oil changes | Keeping the vehicle running
Personal care | haircuts; toiletries; makeup; haircut; hygiene; beauty; cosmetics; skincare | Grooming and hygiene
Gym membership | gym; fitness; sports | Fitness access
#I
Home repairs | home maintenance; home improvement; lawn care; maintenance; house repairs | Upkeep of the home
Household supplies | cleaning supplies; laundry; household items; paper towels; laundry detergent | Cleaning and paper goods
College fund | 529; 529 plan; kids college; college savings | Saving for education
Parking | tolls; parking and tolls | Fees for driving
Furniture | home decor; appliances; decorations; furnishings | Household goods
#D
HOA fees | homeowners association; condo fees; HOA; homeowners association dues | Neighborhood association dues
Car registration | license plates; vehicle registration; registration; vehicle inspection; inspection | Annual fee to license a car
Sinking fund | sinking funds | Saving monthly for a known future cost
Bank fees | ATM fees; overdraft fees; late fees; legal fees; tax preparation; professional fees; overdraft | Charges on accounts
Life or property insurance | life insurance; renters insurance; homeowners insurance; pet insurance; disability insurance; long-term care insurance; term life insurance | Coverage beyond auto and health
Miscellaneous | buffer; unexpected expenses; other; misc | Small buffer for surprises
Alimony | funeral expenses; elder care; caring for parents; elderly care; spousal support | Court-ordered support to a former spouse
`),
  definePrompt(
    {
      id: "pfl-insurance", cluster: "PFL", blitz: true,
      text: "Name a type of insurance or an insurance term",
      clue: "insur|coverage|policy|protect & type|kind|term|polic|vocabulary|coverage|against|risk|word",
      optional: "insurance, coverage, policy",
      dynamic: [rule("insurance, coverage", "cyber, trip, wedding, event, key person, crop, earthquake, boat, motorcycle, rv, jewelry, phone, cell phone, mobile phone, malpractice, landlord, mortgage, private mortgage, gap, rental car, burial, final expense, critical illness, cancer, accident, hurricane, marine, aviation, builders risk, business owners, golf cart, atv, student, kidnap, wedding ring, horse, hazard, windstorm, condo", "Specialized policy covering one narrow risk.", "Specialty")],
    },
    `
#C
Health insurance | medical insurance; health; medical | Helps pay medical costs | Health
Car insurance | auto insurance; auto; car; vehicle insurance; automobile insurance | Covers vehicle damage and liability | Vehicle
Life insurance | life | Pays beneficiaries when the insured dies | Life
Homeowners insurance | home insurance; house insurance; home; homeowner | Covers a house and its contents | Property
Dental insurance | dental | Helps pay for dental care | Health
#A
Renters insurance | renter; renters | Covers a tenant's belongings | Property
Travel insurance | travel | Covers trip cancellation and emergencies | Specialty
Flood insurance | flood | Separate policy; not in standard homeowners | Property
Vision insurance | vision; eye insurance | Helps pay for eye care | Health
Pet insurance | pet | Helps pay veterinary bills | Specialty
#R
Deductible | deductibles | Amount paid before coverage begins | Policy terms
Premium | premiums; insurance premium | Regular payment for coverage | Policy terms
Disability insurance | disability; short-term disability; long-term disability | Replaces lost income | Income
Liability insurance | liability; liability coverage; general liability | Pays for harm to others | Vehicle
Collision insurance | collision; collision coverage | Pays for your car after a crash | Vehicle
Comprehensive insurance | comprehensive; comprehensive coverage | Covers theft, hail and other non-crash damage | Vehicle
Copay | copayment; co-pay; co pay | Fixed fee per visit | Policy terms
Claim | claims; insurance claim; file a claim | Request for payment under a policy | Policy terms
Business insurance | commercial insurance; business liability insurance; small business insurance | Protects a company | Business
Unemployment insurance | unemployment | Temporary income after a layoff | Income
#S
Medicare | | Federal coverage for people 65 and older | Government
Medicaid | | Joint federal–state coverage for low incomes | Government
Workers' compensation | workers comp; workmans comp | Pays for on-the-job injuries | Income
Term life insurance | term life; term | Life coverage for a set number of years | Life
Whole life insurance | whole life; permanent life insurance; permanent life | Lifetime coverage with cash value | Life
Fire insurance | fire | Covers fire damage to property | Property
Beneficiary | beneficiaries | Person who receives the payout | Policy terms
Social Security | social security disability; SSDI; social security insurance | Federal retirement and disability program | Government
Coinsurance | co-insurance | Percentage split after the deductible | Policy terms
Long-term care insurance | long term care; nursing home insurance | Covers extended daily living care | Health
Policyholder | policy holder; the insured; insured | Person who owns the policy | Policy terms
#I
Umbrella insurance | umbrella; umbrella policy; umbrella liability | Extra liability above other limits | Specialty
Universal life insurance | universal life; variable life; variable life insurance; variable universal life | Flexible-premium permanent life | Life
Uninsured motorist coverage | uninsured motorist; underinsured motorist; uninsured motorists insurance | Pays when the other driver has no insurance | Vehicle
Professional liability insurance | errors and omissions; E&O; professional liability; malpractice insurance | Covers professional mistakes | Business
Personal injury protection | PIP; no-fault insurance; no-fault; medical payments coverage | Pays your medical bills regardless of fault | Vehicle
HMO | HMO plan; health maintenance organization | Health plan limited to a provider network | Health
PPO | PPO plan; preferred provider organization; EPO | Health plan with out-of-network options | Health
FDIC insurance | FDIC; deposit insurance | Protects bank deposits up to $250,000 | Government
#D
Rider | endorsement; policy rider; floater; insurance rider | Add-on that changes a policy | Policy terms
Insurance professional | actuary; underwriter; underwriting; adjuster; claims adjuster; insurance agent | Prices, sells or settles policies | Policy terms
Indemnity | principle of indemnity; indemnification | Restores the insured, without profit | Policy terms
COBRA | | Continues group coverage after leaving a job | Government
Affordable Care Act | open enrollment; health insurance marketplace; obamacare; ACA | Created the health insurance marketplace | Government
Title insurance | title | Protects against property ownership disputes | Property
Out-of-pocket maximum | out of pocket max; out-of-pocket limit; policy limit; coverage limit | Most you pay in a year | Policy terms
Subrogation | | Insurer recovers costs from the party at fault | Policy terms
Group term life | employer life insurance; group life insurance; group insurance | Life coverage through an employer | Life
Reinsurance | | Insurance for insurance companies | Business
`),
  definePrompt(
    {
      id: "pfl-saving-investing", cluster: "PFL",
      text: "Name a place or account where people save or invest money",
      clue: "sav|invest|money|account & account|place|where|type|kind|way|keep|put|store|retire|grow",
      optional: "account, accounts, plan, savings",
    },
    `
#C
Savings account | savings; bank savings account; bank savings | Insured, interest-bearing deposit
Bank | banks; checking account; bank account; checking | Institution that holds insured deposits
Stocks | stock market; stock; shares | Ownership shares in companies
401(k) | 401k; retirement account; retirement; retirement plan | Employer retirement plan, often with a match
Piggy bank | jar; cash jar; under the mattress; mattress; at home; cash at home; envelope; coin jar | Cash at home; earns nothing
#A
Roth IRA | roth | After-tax money; tax-free withdrawals
Certificate of deposit | CD; CDs | Fixed term and fixed rate
Bonds | bond; government bonds; corporate bonds | Loans that pay interest
Mutual funds | mutual fund | Pooled professional investments
Traditional IRA | IRA; individual retirement account | Pre-tax money, taxed at withdrawal
#R
Credit union | credit unions | Member-owned financial cooperative
High-yield savings account | HYSA; high yield savings; high interest savings account; online savings account | Online savings with a higher rate
Real estate | property; rental property; house; land | Income or appreciation from property
Money market account | money market; MMA | Savings with limited check writing
Cryptocurrency | crypto; bitcoin; coinbase; crypto wallet | Volatile digital asset
Index fund | index funds; S&P 500; S&P 500 index fund | Low-cost fund tracking an index
529 plan | 529; college fund; 529 college savings plan; college savings account | Tax-advantaged education savings
Brokerage account | brokerage; robinhood; fidelity; charles schwab; vanguard; investment account | Taxable account for buying securities
Safe | home safe; safe deposit box; safety deposit box; vault; lockbox; lock box | Secure storage for cash or valuables
#S
Health savings account | HSA | Triple tax advantage for medical costs
Savings bonds | series I bond; I bonds; US savings bond; series EE bond; EE bonds; I bond; savings bond | US Treasury bonds for individuals
Exchange-traded fund | ETF; ETFs; exchange traded funds | Fund traded like a stock
Treasury bills | T-bills; treasury bonds; treasuries; treasury notes; treasury; treasurydirect | Short-term US debt
Gold | silver; precious metals | Physical store of value
Emergency fund | rainy day fund; emergency savings; emergency savings account; christmas club; christmas club account | Three to six months of expenses
Pension | pension plan; pension fund | Employer-funded retirement income
Trust fund | trust; living trust; trusts | Assets managed for a beneficiary
Own business | business; small business; start a business; startup; startups | Investing in yourself
#I
403(b) or 457 plan | 403(b); 403b; 457 plan; 457; 457b; TSP; thrift savings plan | Retirement plans for schools, nonprofits and government
Annuity | annuities | Contract that pays income over time
Custodial account | UTMA; UGMA; minor account; kids savings account; youth account | Account an adult manages for a minor
Payment app balance | venmo; cash app; paypal; apple cash; prepaid card; venmo account | Money held in a payment app; often uninsured
Robo-advisor | acorns; betterment; wealthfront; robo advisor; stash; round-up app | Automated portfolio management
Collectibles | art; trading cards; pokemon cards; coins; sneakers | Items that may gain value
#D
Self-employed retirement plan | SEP IRA; SIMPLE IRA; solo 401k; self-employed 401k; keogh; keogh plan | Plans for freelancers and small firms
Coverdell ESA | coverdell; education savings account; ESA; coverdell education savings account | Education account with a $2,000 annual limit
Real estate investment trust | REIT; REITs | Tradable real estate company
Cash value life insurance | whole life insurance; life insurance; whole life; permanent life insurance | Policy that builds savings
CD ladder | bond ladder; laddering | CDs with staggered maturities
ABLE account | ABLE | Savings for people with disabilities
Flexible spending account | FSA | Pre-tax money for medical costs in one year
Cash management account | sweep account; money market fund; brokerage sweep account; settlement fund | Brokerage account that works like a bank
Trump account | trump accounts; 530A account; 530A | Children's investment account created by a 2025 law
`),
  definePrompt(
    {
      id: "pfl-credit", cluster: "PFL",
      text: "Name something that affects your credit score or a term about credit",
      clue: "credit|fico|borrow & score|term|factor|affect|vocabulary|report|word|history|card|influence|concept",
      optional: "credit, your, score, on, a, of, having",
    },
    `
#C
Payment history | paying on time; on-time payments; pay bills on time; paying bills on time; late payments; missed payments; late payment; missed payment | Largest FICO factor, about 35%
Credit card debt | debt; amount owed; amounts owed; how much you owe; total debt; balance; balances | About 30% of a FICO score
Credit history | length of credit history; age of credit; history; age of accounts; credit age | About 15% of a FICO score
Interest rate | interest; annual percentage rate; APR; interest rates | Yearly cost of borrowing
Bankruptcy | filing for bankruptcy; bankrupt | Stays on a report for 7 to 10 years
#A
Credit utilization | utilization; credit utilization ratio; utilization rate; amount of credit used; credit usage | Balance ÷ limit; keep it under 30%
Credit limit | limit; credit limits; maxing out a card; maxed out credit card; maxing out credit cards; available credit | Most you can charge
Loans | student loans; car loan; mortgage; auto loan; loan; student loan; car payments | Installment accounts on a report
Credit report | credit reports; checking your report | Record of your borrowing
FICO score | FICO; VantageScore; vantage score | Score from 300 to 850
#R
Credit mix | types of credit; mix of credit; variety of credit; credit types | About 10% of a FICO score
New credit | opening new accounts; new accounts; opening too many cards; too many credit cards; opening new credit cards; new credit cards; number of accounts | About 10% of a FICO score
Hard inquiry | hard inquiries; credit inquiries; credit check; hard pull; inquiries; credit checks; applying for credit | Lender check that may lower a score slightly
Minimum payment | minimum payments; paying the minimum; paying only the minimum | Smallest amount due each month
Collections | debt collection; account in collections; accounts in collections; debt collectors; unpaid bills; sent to collections | Unpaid debt sold to a collector
Cosigner | co-signer; cosigning; co-signing; cosign; cosigning a loan | Person who also promises to repay
Identity theft | fraud; stolen identity; stolen card; credit card fraud | Accounts opened in your name
Foreclosure | repossession; repo; eviction; losing your house; car repossession | Lender takes back property
Credit bureau | credit bureaus; credit reporting agency; credit agencies | Company that compiles reports
#S
Equifax | | One of three major US bureaus
Experian | | One of three major US bureaus
TransUnion | trans union | One of three major US bureaus
Closing old accounts | closing a credit card; closing accounts; closing an account; canceling credit cards; closing credit cards; cancelling a card | Can shorten history and raise utilization
Default | defaulting on a loan; defaulting; loan default; not paying back loans; not paying loans; loan defaults | Failing to repay as agreed
Annual fee | late fee; fees; late fees; finance charge; balance transfer fee; cash advance fee | Yearly charge for a card
Secured credit card | secured card; secured loan; secured cards | Card backed by a cash deposit
Authorized user | authorized users; being an authorized user; parents credit card; parent's card | Added to someone else's account
Collateral | | Property pledged for a loan
Creditworthiness | creditworthy; five Cs of credit; character; capacity; capital; four Cs of credit; three Cs of credit | Lender's view of ability to repay
#I
Grace period | billing cycle; statement balance; closing date; statement date | Time to pay with no interest
Balance transfer | cash advance; cash advances; balance transfers; zero percent APR | Moving debt to a lower rate
Revolving credit | installment credit; line of credit; installment loan; open-end credit; revolving debt | Reusable credit up to a limit
Soft inquiry | soft pull; soft inquiries; soft check | Check that does not affect the score
Debt-to-income ratio | DTI; debt to income; income; debt-to-income | Monthly debt ÷ gross monthly income
Credit freeze | freeze; fraud alert; credit monitoring; credit karma; security freeze | Blocks new accounts
#D
Charge-off | charge off; charged-off account; written-off debt | Debt written off by the lender
Dispute | disputing errors; errors on your report; report errors; credit report errors; disputing; errors; mistakes on credit report | Challenging report mistakes
Tax lien | court judgment; judgment; lien; civil judgment; wage garnishment; child support | Claim for unpaid taxes; no longer on reports since 2018
Rent and utility reporting | experian boost; rent reporting; paying rent; utility bills; paying utilities; rent payments; reporting rent | Adds bill payments to a report
Credit-builder loan | credit builder; credit counseling; credit repair; credit builder loan; debt consolidation; debt management plan | Loan designed to build history
AnnualCreditReport.com | annual credit report; free credit report; annualcreditreport | Official site for free reports
Fair Credit Reporting Act | FCRA; equal credit opportunity act; CARD act; truth in lending act | Federal law on report accuracy
Universal default | penalty APR; penalty rate; debt settlement; forbearance; deferment | Rate increase after missing another lender's payment
`),
  definePrompt(
    {
      id: "pfl-loans", cluster: "PFL",
      text: "Name a type of loan or debt, or a borrowing term",
      clue: "loan|debt|borrow|lend & type|kind|term|vocabulary|word|form|money|people|way|owe",
      optional: "loan, loans, debt, term",
      dynamic: [rule("loan, loans", "boat, rv, motorcycle, wedding, vacation, medical, furniture, home improvement, land, farm, agricultural, startup, emergency, travel, engagement ring, adoption, private student, graduate, private, federal, family, holiday, signature, renovation, solar", "Borrowing for one stated purpose.")],
    },
    `
#C
Student loan | student loans; college loan; student debt; college loans | Borrowing for education
Mortgage | home loan; house loan; mortgage loan; house | Loan secured by a home
Car loan | auto loan; vehicle loan; auto; car | Loan secured by a vehicle
Credit card | credit card debt; credit cards | Revolving unsecured debt
Personal loan | bank loan; personal | Unsecured loan for any use
#A
Payday loan | payday; payday lending | Very high-cost loan due on payday
Interest | interest rate; APR; annual percentage rate; interest rates | Price of borrowing
Business loan | small business loan; SBA loan; commercial loan | Borrowing for a company
Home equity loan | home equity; second mortgage | Lump sum borrowed against a home
Principal | loan principal | Amount borrowed, before interest
#R
Collateral | | Property a lender can take
Down payment | downpayment | Cash paid up front
Line of credit | HELOC; home equity line of credit; credit line | Borrow as needed up to a limit
Default | defaulting; loan default; defaulted loan | Failure to repay
Medical debt | medical bills; hospital bills; medical bill; hospital bill | Money owed for care
Cosigner | co-signer; cosign; guarantor | Second person responsible for repayment
Federal student loan | subsidized loan; direct subsidized loan; stafford loan; subsidized; subsidized student loan | Government pays interest while in school
Fixed-rate loan | fixed rate mortgage; fixed interest rate; fixed rate; fixed-rate mortgage | Rate never changes
Secured loan | secured; secured debt | Backed by collateral
Unsecured loan | unsecured; unsecured debt | No collateral behind it
#S
Adjustable-rate mortgage | ARM; variable rate; variable rate loan; adjustable rate; variable interest rate | Rate changes with the market
Buy now, pay later | BNPL; klarna; afterpay; affirm; buy now pay later loan | Short installment plan at checkout
Unsubsidized loan | direct unsubsidized loan; unsubsidized; unsubsidized student loan | Interest builds while in school
Refinancing | refinance; refi; refinanced loan | Replacing a loan with better terms
Debt consolidation loan | debt consolidation; consolidation; consolidation loan; consolidated loan | One loan pays off several
Title loan | car title loan; auto title loan | Short-term loan against a car title
Installment loan | installment; installment credit; installments; installment debt | Repaid in equal scheduled payments
Foreclosure | repossession | Lender takes a home after default
Amortization | amortization schedule; amortized loan; amortizing loan | Payments split between principal and interest
Loan shark | loan sharks; predatory lending; predatory loan; predatory lender; usury | Illegal lender with extreme rates
Pawn shop loan | pawn loan; pawn shop; pawnshop loan; pawn | Loan against an item left behind
#I
Private mortgage insurance | PMI | Required when the down payment is under 20%
Closing costs | escrow; points; origination fee | Fees due when a mortgage is finalized
Government-backed mortgage | FHA loan; FHA; VA loan; USDA loan; VA; FHA mortgage; veterans loan | FHA, VA and USDA home loans
Cash advance | credit card cash advance; paycheck advance; payday advance | Borrowing cash from a card
Deferment | forbearance | Temporary pause in payments
Loan forgiveness | public service loan forgiveness; PSLF; student loan forgiveness | Cancels remaining student debt after qualifying service
Parent PLUS loan | PLUS loan; parent loan; grad plus loan; direct PLUS loan | Federal loan for parents
401(k) loan | 401k loan; retirement loan; borrowing from 401k | Borrowing from your retirement plan
#D
Balloon loan | balloon payment; balloon mortgage; interest-only loan; interest only mortgage | Small payments and a large final one
Reverse mortgage | | Older owners draw on home equity
Margin loan | margin; buying on margin; margin debt; securities-backed loan | Borrowing against investments
Jumbo loan | jumbo mortgage; jumbo | Mortgage above federal limits
Bridge loan | hard money loan; construction loan; bridge financing; hard money; hard money lender | Short-term loan between two deals
Peer-to-peer loan | P2P loan; peer to peer lending; lending club; prosper; P2P lending; peer lending | Individuals lend online
Upside down loan | underwater; negative equity; underwater mortgage; upside-down; underwater loan | Owing more than the asset is worth
Perkins loan | perkins | Low-income federal loan that ended in 2017
Income-driven repayment | income based repayment; SAVE plan; income-based repayment plan | Student loan payment tied to earnings
Conventional loan | conventional mortgage; conforming loan | Mortgage without government backing
`),
  definePrompt(
    {
      id: "pfl-paycheck", cluster: "PFL",
      text: "Name something you would see on a pay stub or a form of earned income",
      clue: "pay|wage|income|earn|deduct|paycheck & stub|check|form|type|source|item|deduct|work|job|money|see|way",
      optional: "pay, income, tax, taxes, your, withholding, deduction, deductions, total",
    },
    `
#C
Gross pay | gross income; gross; gross earnings; gross wages | Total earned before deductions
Net pay | net income; take-home pay; take home pay; net; total pay; net earnings | Amount you actually receive
Federal income tax | federal tax; federal withholding; federal; income tax; taxes; tax | Withheld for federal taxes
Hours worked | hours; number of hours; total hours; regular hours | Time worked in the period
Social Security tax | social security; OASDI; FICA social security | 6.2% of wages, matched by the employer
#A
Medicare tax | medicare; FICA medicare | 1.45% of wages
Hourly wage | hourly rate; wage; wages; pay rate; hourly pay; rate of pay; hourly | Pay per hour
State income tax | state tax; state; state withholding | Withheld for the state
Salary | annual salary; salaries | Fixed yearly pay
FICA | FICA tax; FICA taxes; payroll tax; payroll taxes | Social Security plus Medicare
#R
Overtime | overtime pay; time and a half; OT; overtime hours | 1.5 times pay past 40 hours
Tips | tip income; tip; gratuity; gratuities | Extra pay from customers
Health insurance deduction | health insurance; insurance; medical insurance; health insurance premium; benefits | Employee share of premiums
Name | employee name; your name | Identifies the worker
Pay period | pay date; date; pay day; payday; dates; biweekly; pay period dates | Dates covered by the check
Commission | commissions; sales commission | Percentage of sales
Bonus | bonuses; holiday bonus; signing bonus | Extra pay for results
401(k) contribution | 401k; retirement contribution; retirement; 401k contributions; retirement savings; retirement plan | Pre-tax retirement saving
Year-to-date earnings | YTD; year to date; YTD earnings; year to date total; YTD gross | Running total for the year
Employer name | company name; employer; company; employer address | Who paid you
#S
Vacation hours | PTO; paid time off; sick leave; vacation pay; sick days; sick time; holiday pay; PTO balance; vacation time; accrued vacation | Paid leave earned and used
Local tax | city tax; local income tax; city income tax; county tax | Withheld for a city or county
Employee ID number | employee number; social security number; employee ID; SSN; ID number | Number identifying the worker
Dental insurance | vision insurance; dental; vision; dental deduction | Voluntary benefit deduction
Life insurance deduction | life insurance; disability insurance; disability; group life insurance | Premium for group coverage
Direct deposit | check number; bank account; paycheck; account number; direct deposit information | Electronic payment to a bank
Filing status | allowances; exemptions; dependents; W-4; withholding allowances; single or married; marital status | W-4 choice that sets withholding
Union dues | union; union fees | Membership payments
Self-employment income | freelance; freelance income; side hustle; self employment; 1099 income; contract work; gig work | Earned outside a payroll job
#I
Wage garnishment | garnishment; child support; garnished wages; garnishments | Court-ordered deduction
Flexible spending account | FSA; HSA; health savings account; HSA contribution; FSA contribution | Pre-tax medical savings
Shift differential | hazard pay; night shift pay; holiday premium; weekend pay; double time; on-call pay | Extra for less desirable hours
Reimbursement | mileage; expense reimbursement; travel reimbursement; mileage reimbursement | Repayment for work costs
Pre-tax deductions | post-tax deductions; pre-tax; pretax deductions; voluntary deductions | Taken out before taxes
#D
Piece rate | piecework; piece-rate pay; straight commission; draw against commission; piece work | Pay per unit produced
Imputed income | taxable benefits; fringe benefits; company car value; imputed income for life insurance | Taxable value of non-cash benefits
Charitable contribution | united way; charity; donation; payroll giving; united way donation | Giving through payroll
State disability insurance | SDI; SUI; paid family leave; state unemployment insurance; PFML; unemployment tax; family leave insurance | State-run income protection
Stock purchase plan | ESPP; employee stock purchase plan; RSU; restricted stock units; stock options | Buying company shares by payroll
Severance pay | severance; back pay; retroactive pay; retro pay | Pay after job loss
Stipend | per diem; honorarium; royalties; car allowance; clothing allowance | Fixed sum for a purpose
Commuter benefit deduction | transit; parking deduction; commuter benefits; parking; transit pass | Pre-tax commuting costs
Roth 401(k) contribution | roth 401k; after-tax retirement contribution; roth contribution; roth | After-tax retirement saving
`),
  definePrompt(
    {
      id: "pfl-tax-filing", cluster: "PFL", level: "advanced",
      text: "Name a tax form, deduction, credit or tax-filing term",
      clue: "tax|irs|filing|refund|return & form|term|deduct|credit|document|season|vocabulary|file|need|word|time",
      optional: "tax, form, credit, deduction, income, the, irs",
    },
    `
#C
W-2 | W2; form W-2; W-2 form | Employer's yearly wage statement
Tax refund | refund; refunds | Money back when too much was withheld
1040 | form 1040; 1040 form; 1040EZ; tax return | Main individual return
W-4 | W4; form W-4; W-4 form | Tells an employer how much to withhold
Dependents | dependent; claiming dependents; children; kids | People you support
#A
Standard deduction | | Flat amount that lowers taxable income
Child tax credit | child credit | Credit for each qualifying child
1099 | form 1099; 1099 form; 1099-NEC; 1099-INT; 1099-MISC; 1099-K | Reports non-payroll income
April 15 | tax day; april 15th; tax deadline; deadline; filing deadline | Usual filing deadline
Tax software or preparer | turbotax; turbo tax; H&R block; free file; tax software; tax preparer; accountant | Return preparation help
#R
Tax bracket | tax brackets; marginal tax rate; progressive tax; bracket | Income range taxed at one rate
Itemized deductions | itemize; itemizing; itemized; itemized deduction; schedule A | Listing expenses one by one
Charitable donations | charity; donations; charitable contributions; charitable donation; charitable contribution | Deductible gifts if you itemize
Mortgage interest | mortgage interest deduction; home mortgage interest; mortgage | Itemized deduction for homeowners
Withholding | tax withholding; withholdings; federal withholding | Tax taken from each paycheck
Filing status | single; married filing jointly; married; married filing separately; joint filing | Category that sets rates
Taxable income | gross income; adjusted gross income; AGI; net income; total income | Income after deductions
Extension | tax extension; filing extension; file an extension; form 4868 | Six more months to file, not to pay
Exemption | exemptions; personal exemption; tax exempt; exempt; allowances | Amount excluded from tax
Audit | IRS audit; being audited; audited | IRS review of a return
#S
Student loan interest | student loan interest deduction; student loans | Deduct up to $2,500 of interest
Earned income tax credit | EITC; EIC; earned income | Refundable credit for low to moderate earners
Head of household | | Status for unmarried people supporting a home
Social Security number | SSN; taxpayer identification number; ITIN; TIN | Identifies the taxpayer
Capital gains | capital gains tax; capital losses; capital loss; long-term capital gains; schedule D | Profit from selling assets
Property tax deduction | property taxes; SALT; state and local taxes; property tax; SALT deduction | State and local tax deduction
Medical expenses | medical bills; medical expense deduction; medical deduction | Deductible above 7.5% of AGI
Direct deposit | e-file; electronic filing; efile; IRS e-file | Fastest way to receive a refund
Business expenses | home office; mileage; home office deduction; business deductions; business expense; mileage deduction; work expenses | Costs of self-employment
Retirement contributions | IRA contributions; 401k contributions; IRA deduction; traditional IRA; IRA | May lower taxable income
#I
American Opportunity Credit | lifetime learning credit; american opportunity tax credit; education credit; AOTC; education credits; 1098-T | Credit for the first four college years
Schedule C | profit or loss from business; schedule C form; sole proprietor income | Reports self-employment profit
Tax evasion | tax fraud; tax penalty; late filing penalty; penalty | Illegal failure to pay
Tax avoidance | | Legal steps that lower a tax bill
Self-employment tax | schedule SE; self employment; self-employment | Social Security and Medicare for the self-employed
W-9 | W9; form W-9; W-9 form | Contractor gives a taxpayer ID
Child care credit | child and dependent care credit; dependent care credit; childcare expenses; daycare expenses | Credit for work-related care
#D
Estimated taxes | quarterly taxes; estimated tax payments; 1040-ES; quarterly estimated taxes; estimated payments | Payments made four times a year
Saver's credit | savers credit; retirement savings contributions credit | Credit for low-income retirement savers
Tax-loss harvesting | tax loss harvesting; wash sale; harvesting losses | Selling losers to offset gains
Amended return | 1040-X; form 1040-X; 1040X; amended tax return; amendment | Corrects a filed return
1098 | form 1098; mortgage interest statement; 1098-E | Lender's mortgage interest statement
Energy credit | EV credit; electric vehicle credit; solar credit; residential energy credit; solar tax credit; clean vehicle credit | Credit for efficient home or vehicle purchases
Alternative minimum tax | AMT | Parallel tax that limits deductions
Schedule K-1 | K-1; K1; schedule K1 | Reports a partner's share of income
Volunteer Income Tax Assistance | VITA; tax counseling for the elderly; TCE; VITA program | Free IRS-sponsored tax help
Kiddie tax | gift tax exclusion; step-up in basis; annual gift exclusion; stepped-up basis | Tax on a child's unearned income
`),
  definePrompt(
    {
      id: "pfl-payment-methods", cluster: "PFL",
      text: "Name a way to pay for something or transfer money",
      clue: "pay|payment|purchase|transfer|send money|buy & way|method|type|form|kind|how|option|something|tool",
      optional: "payment, pay, card, app, payments, money, with, a",
    },
    `
#C
Cash | bills; coins; dollar bills; money; dollars; paper money | Physical currency
Credit card | credit; credit cards; visa; mastercard | Borrow now and pay the bill later
Debit card | debit; debit cards; bank card | Draws directly from checking
Check | checks; personal check; cheque; paper check | Written order to a bank
Apple Pay | applepay | Phone wallet with one-time codes
#A
Venmo | | Peer-to-peer app owned by PayPal
PayPal | pay pal | Online payments service
Cash App | cashapp | Peer-to-peer app by Block
Gift card | gift cards; gift certificate; store gift card | Prepaid store value
Zelle | | Bank-to-bank instant transfer
#R
Cryptocurrency | crypto; bitcoin; ethereum; stablecoin | Digital currency
Google Pay | google wallet; googlepay; android pay | Android phone wallet
Wire transfer | wire; bank wire; wiring money; wire money | Fast bank-to-bank transfer for a fee
Money order | money orders; postal money order | Prepaid check bought with cash
Loan | bank loan; loans; mortgage; personal loan; borrowing; borrow money; financing; finance | Lender pays and you repay
Buy now, pay later | klarna; afterpay; affirm; BNPL; buy now pay later app; installments; payment plan; installment plan; layaway | Split into short installments
Bank transfer | direct deposit; ACH; ACH transfer; transfer; electronic funds transfer; EFT; direct debit; direct transfer | Electronic movement between accounts
Prepaid card | prepaid debit card; prepaid cards; reloadable card; prepaid credit card | Card loaded in advance
Barter | trade; trading; bartering; trade goods; exchange goods; swap | Goods exchanged without money
#S
Cashier's check | certified check; cashiers check; bank check; bank draft | Check guaranteed by a bank
Online bill pay | bill pay; autopay; automatic payments; online banking; automatic bill pay; online payment; online payments; auto pay; mobile banking | Scheduled electronic payments
Money transfer service | western union; moneygram; money gram; remittance | Cash sent through agents
Samsung Pay | samsung wallet; fitbit pay; garmin pay | Phone wallet for Samsung devices
Contactless card | tap to pay; contactless; contactless payment; contactless payments; NFC; tap | Card tapped on a reader
Coupons | coupon; store credit; rewards points; points; vouchers; reward points; voucher; airline miles; credit card points; loyalty points | Discount or credit reduces the price
ATM withdrawal | ATM; automated teller machine; ATM card | Cash from your account
Smartwatch | mobile wallet; digital wallet; phone; apple watch; e-wallet; smart watch; phone wallet | Wearable that pays by tap
Food stamps | EBT; SNAP; EBT card; WIC; SNAP benefits | Government food benefits
#I
Traveler's checks | travelers checks; travellers cheques; traveler's cheque; traveler check | Replaceable checks for trips
Invoice | net 30; trade credit; purchase order; PO; billing; on account | Bill paid later on agreed terms
Store card | store credit card; charge card; store charge card; american express; amex; target red card; department store card | Card limited to one retailer
One-click checkout | shop pay; amazon pay; shopify; amazon one click; one click checkout | Saved details for faster online checkout
Token | tokens; arcade tokens; tickets; subway token; casino chips; chips | Metal coin for a single use
#D
Escrow | escrow account; earnest money; paypal goods and services; escrow payment | Third party holds funds until terms are met
Letter of credit | documentary credit; documentary collection; letters of credit | Bank guarantee in international trade
International mobile wallet | wechat pay; alipay; wechat; m-pesa; mpesa; UPI; pix | Payment apps such as WeChat Pay and M-Pesa
SWIFT transfer | international wire; SWIFT; international transfer; wise; international wire transfer; SEPA | International bank messaging network
Promissory note | IOU; I owe you; promise to pay | Written promise to pay later
FedNow | real-time payments; RTP; instant payment; fed now | Federal Reserve instant payment service launched in 2023
Biometric payment | palm payment; amazon one; face pay; pay by palm; facial recognition payment; fingerprint payment | Paying with a palm or face scan
Campus card | student ID; meal plan; dining dollars; meal swipe; lunch account; school ID; student ID card | School account linked to an ID
Cash on delivery | COD; collect on delivery | Pay when the package arrives
`),
  definePrompt(
    {
      id: "pfl-save-money", cluster: "PFL",
      text: "Name a way to save money or cut spending",
      clue: "save money|saving money|sav|cut spending|spend less|cut cost|frugal|reduce spending & way|tip|how|method|strateg|money|spend|idea|habit",
      optional: "money, less, more, your, a, on, the, at, for, things, stuff",
    },
    `
#C
Make a budget | budget; budgeting; stick to a budget; create a budget; follow a budget; set a budget | Plan where each dollar goes
Use coupons | coupons; couponing; coupon; clip coupons; promo codes; discount codes; digital coupons | Lower the price at checkout
Cook at home | eat at home; stop eating out; don't eat out; eat out less; cooking; eating at home; cook; cooking at home; eating out less; make food at home; meal prep; meal planning | Cheaper than restaurants
Shop sales | sales; buy on sale; discounts; buy things on sale; sale; shop clearance; clearance; black friday; shopping sales; wait for sales | Buy when prices drop
Savings account | open a savings account; put money in savings; put money in the bank; bank; high-yield savings account; put money in a savings account | Money earns interest out of reach
#A
Thrift shopping | thrift; buy used; thrift stores; secondhand; buy secondhand; thrifting; goodwill; thrift store; buy used items; shop at thrift stores; buying used | Used goods cost less
Cancel subscriptions | cancel netflix; unsubscribe; cut subscriptions; cancel unused subscriptions; cancel memberships; cancel cable; cut the cord; share subscriptions; canceling subscriptions | Stop paying for what you don't use
Automatic transfers | pay yourself first; automatic savings; direct deposit to savings; automate savings; auto transfer; automatic deposits; automatic transfer to savings; set up automatic transfers | Save before you can spend
Buy generic | store brand; generic brands; generic; off-brand; store brands; buy store brand; buy generic brands; off brand; generic brand | Same product without the brand markup
Buy only needs | needs over wants; don't buy wants; only buy what you need; needs vs wants; avoid impulse buying; spend less; don't spend; stop spending; stop impulse buying; buy only what you need; don't buy unnecessary things; no impulse buying | Skip nonessential purchases
#R
Make coffee at home | skip starbucks; stop buying coffee; no starbucks; coffee at home; make your own coffee; stop buying starbucks; homemade coffee | Small daily savings add up
Carpool | public transportation; take the bus; walk; bike; walking; ride a bike; bus; carpooling; drive less; bike to work; take public transportation; biking | Cut fuel and parking
Buy in bulk | costco; bulk; bulk buying; buying in bulk; sam's club; bulk shopping; shop in bulk; warehouse club | Lower price per unit
Turn off lights | save electricity; lower thermostat; use less electricity; unplug devices; conserve energy; turn off the lights; use less water; lower utility bills; reduce energy use; adjust thermostat; LED bulbs; shorter showers | Lower utility bills
Pack lunch | pack a lunch; bring lunch; bring lunch to work; packing lunch; bring your own lunch; packed lunch; brown bag lunch; bring food from home | Cheaper than buying lunch
Compare prices | price comparison; comparison shopping; shop around; price match; comparison shop; compare insurance; compare insurance rates; price matching; comparing prices | Find the lowest price
Pay off debt | avoid debt; pay off credit cards; pay credit card on time; pay bills on time; pay off loans; pay off credit card; avoid credit cards; don't use credit cards; pay in full; avoid interest; pay down debt | Stop paying interest
Get a roommate | roommates; live with parents; live with roommates; roommate; downsize; smaller house; move back home; live at home; cheaper rent; get roommates; house hacking; move to a cheaper place | Split housing costs
Piggy bank | save change; coin jar; save loose change; change jar; round up change; spare change; save coins; loose change jar | Collect small amounts
#S
Use cash only | cash envelopes; envelope method; cash envelope system; envelope system; use cash; cash stuffing; pay with cash; cash only; envelope budgeting | Spending stops when cash runs out
Do it yourself | DIY; do your own repairs; fix things yourself; repair instead of replace; do your own nails; DIY repairs; cut your own hair; fix it yourself; repair things; make your own gifts | Skip labor costs
Set savings goals | set goals; savings goal; goals; financial goals; set a goal; savings challenge; 52 week challenge; SMART goals; have a savings goal; no spend challenge; no-spend month | A target makes saving easier
Track spending | track expenses; budgeting app; budget app; mint; rocket money; YNAB; expense tracker; tracking spending; monitor spending; track your spending; spending log; keep receipts | See where money goes
Use rewards | cash back; loyalty programs; credit card rewards; student discount; rewards program; cashback apps; rakuten; student discounts; rewards programs; cash back credit card; ibotta; senior discount; military discount | Earn something back on purchases
Grow a garden | garden; grow your own food; gardening; grow vegetables; grow food | Produce for the price of seeds
Use the library | library; borrow books; borrow instead of buy; free entertainment; library card; free activities; borrow things; library books; borrowing | Free books and media
Make a grocery list | shopping list; make a list; stick to a list; grocery list; don't shop hungry; shop with a list; use a shopping list | Prevents extra purchases
401(k) match | invest; 401k; employer match; retirement account; contribute to 401k; investing; invest money; retirement savings; IRA; roth IRA; invest in stocks | Free money from an employer
Vacation off-season | staycation; travel off-season; skip vacation; no vacations; fewer vacations; travel less; stay home; cheaper vacations; don't travel | Lower travel prices
#I
Negotiate bills | negotiate; lower phone bill; switch phone plans; cheaper phone plan; call your provider; haggle; switch insurance; negotiate prices; bundle insurance; prepaid phone; cheaper insurance; negotiating | Ask for a lower rate
24-hour rule | wait 24 hours; 30-day rule; wait before buying; wait 30 days; sleep on it; 30 day rule; delay purchases; delayed gratification; waiting period | A pause ends impulse buys
50/30/20 rule | 50 30 20 budget; 50 30 20; 50-30-20 rule; 50/30/20 budget; zero-based budget; zero based budgeting | Needs, wants and savings split
Refinance loans | refinance; refinance mortgage; balance transfer; consolidate debt; lower interest rate; refinancing; refinance your mortgage; debt consolidation; refinance student loans | Lower the interest rate
Drink water | don't buy alcohol; stop smoking; quit smoking; reusable water bottle; tap water; quit drinking; no soda; stop drinking; reusable bags; stop vaping; quit vaping; water instead of soda | Skip paid drinks and habits
#D
Latte factor | round-up savings; round-up app; acorns; round up purchases; keep the change; round up savings | Small daily costs become large sums
Raise your deductible | higher deductible; increase deductible; increase insurance deductible; higher insurance deductible | Higher deductible, lower premium
Capsule wardrobe | rent clothes; hand-me-downs; clothing swap; hand me downs; reuse items; reuse; minimalism; recycle; upcycle; upcycling; reduce reuse recycle; swap clothes | Fewer, more versatile clothes
Buy nothing group | freecycle; dumpster diving; free stuff; facebook marketplace; buy nothing; food bank; food pantry; free samples | Neighbors give items away
Tax-advantaged accounts | HSA; FSA; adjust withholding; tax deductions; health savings account; claim deductions; flexible spending account; 529 plan; tax credits | Pre-tax dollars go further
Price per unit | unit price; unit pricing; check unit price; compare unit prices; cost per use; cost per wear | Compares different package sizes
Reverse budgeting | loud budgeting; no-buy year; low-buy year; reverse budget; no buy january; no buy challenge | Save first, spend the rest freely
CD ladder | certificate of deposit; CD; savings bonds; money market account; bonds; treasury bills | Locks money away for higher interest
`),
  definePrompt(
    {
      id: "pfl-fraud", cluster: "PFL",
      text: "Name a scam, type of fraud or a way to protect yourself from one",
      clue: "scam|fraud|identity|theft|con|cyber|protect & type|kind|way|protect|consumer|money|online|avoid|steal|personal|crime|safe",
      optional: "scam, scams, fraud, a, your, use, attack, schemes, scheme",
      dynamic: [rule("scam, scams, fraud", "rental, travel, concert ticket, ticket, puppy, pet, visa, debt relief, student loan, timeshare, moving, funeral, medicare, medicaid, health care, warranty, extended warranty, car warranty, zelle, venmo, paypal, facebook marketplace, craigslist, amazon, gift card, toll, package, delivery, usps, inheritance, contractor, home repair, credit repair, tax refund, wedding, marketplace", "Fraud built around one product, service or platform.")],
    },
    `
#C
Identity theft | stolen identity; stealing your identity; identity fraud | Using someone's personal data
Phishing | phishing emails; fake emails; email scam; email scams; fake email; phishing email | Fake messages that steal information
Credit card fraud | stolen credit card; credit card theft; stealing credit cards; credit card scam; unauthorized charges | Unauthorized card use
Strong passwords | strong password; passwords; password protection; change passwords; unique passwords; secure passwords; good passwords | Long, unique and never reused
Scam calls | phone scam; phone scams; robocalls; spam calls; fake phone calls; telemarketing scam; telemarketing fraud; fake calls; scam phone calls | Fraud by phone
#A
Ponzi scheme | ponzi; bernie madoff; madoff | Old investors paid with new investors' money
Pyramid scheme | pyramid; pyramid schemes | Income depends on recruiting
Don't share your social security number | protect social security number; keep SSN private; don't give out personal information; keep information private; don't share personal information; protect personal information; don't share information; keep personal information private | Limits what thieves can use
Hacking | hackers; data breach; hacked accounts; account hacking; data breaches; cyber attack; hacker; getting hacked; being hacked | Breaking into accounts or systems
Two-factor authentication | 2FA; multi-factor authentication; MFA; two factor; two step verification; 2 factor authentication; multifactor authentication; two-step verification | Second proof of identity at login
#R
Nigerian prince scam | nigerian prince; advance fee scam; advance-fee; 419 scam; advance fee fraud | Pay a fee now for a promised fortune
Fake websites | fake website; fake online store; online shopping scam; spoofed website; fake stores; fake online stores; scam websites; online shopping scams; fake links | Imitation stores that take your money
Lottery scam | fake lottery; sweepstakes scam; fake prize; you've won; prize scam; fake giveaways; you won a prize; fake contest; free iphone scam | You must pay to collect a prize
IRS scam | tax scam; IRS impersonation; government impersonation; fake IRS calls; IRS impostor; imposter scam; social security scam; impersonation; impersonation scam; impostor scam | Caller poses as the government
Romance scam | catfishing; dating scam; online dating scam; sweetheart scam; catfish; love scam | Fake relationship used to get money
Check your statements | monitor accounts; check bank statements; monitor bank account; review statements; check your bank account; check account regularly; monitor your credit; monitoring accounts; check credit report; check your credit report; credit monitoring | Spot unknown charges early
Crypto scam | bitcoin scam; cryptocurrency scam; rug pull; fake crypto; cryptocurrency fraud; crypto scams; memecoin rug pull | Fake coins or investments
Check fraud | fake check scam; fake checks; counterfeit checks; check washing; fake check; forged checks; check kiting; check forgery; bad checks | Altered or counterfeit checks
Card skimming | skimmer; skimming; ATM skimmer; skimmers; credit card skimmer; gas pump skimmer; card skimmer; credit card skimming | Device that copies card data
Counterfeit money | fake money; counterfeiting; counterfeit; counterfeit bills; fake bills | Fake currency
#S
Shred documents | shredding; shred; shredder; shred papers; paper shredder; shredding documents; shred mail; shred important documents | Destroys paper data
Freeze your credit | credit freeze; fraud alert; security freeze; freeze credit; freeze your card; lock your card; freeze your cards | Blocks new accounts
Insurance fraud | fake insurance claim; insurance scam; staged accident; staged accidents; false insurance claims | False claims for money
Tech support scam | microsoft scam; fake virus popup; computer virus scam; tech support; fake virus alert; fake tech support; virus pop up | Fake help that installs malware
Smishing | text message scam; text scam; fake text messages; vishing; spam texts; scam texts; fake texts; text scams; text message scams | Phishing by text message
Charity scam | fake charity; fake gofundme; charity fraud; fake charities; fake fundraiser; charity scams | Fake cause after a crisis
Malware | virus; spyware; ransomware; antivirus software; computer virus; viruses; antivirus; trojan horse; keylogger | Harmful software
Investment fraud | securities fraud; insider trading; fake investments; investment scams; pump and dump; get rich quick scheme; get rich quick; fake investment; penny stock fraud; get-rich-quick schemes | Lies that sell investments
Grandparent scam | family emergency scam; grandparents scam; elder fraud; elder abuse; scamming old people; elderly scam; grandchild in jail scam | Fake call from a relative in trouble
Report to the FTC | FTC; report fraud; report it; call your bank; contact your bank; file a police report; contact the bank; call the police; report scams; federal trade commission; report it to the bank | File at ReportFraud.ftc.gov
#I
Job scam | fake job offer; employment scam; fake job; work from home scam; fake jobs; fake job offers; fake job listing; job offer scam; work-from-home scam; fake internship | Fake employer collects data or fees
Dumpster diving | mail theft; stealing mail; shoulder surfing; stolen mail; going through trash; going through your trash | Taking data from trash
Wire fraud | wire transfer scam; bank fraud; mail fraud; wire transfer fraud | Fraud using electronic communications
Embezzlement | tax fraud; tax evasion; accounting fraud; money laundering; forgery; payroll fraud; enron | Stealing funds you manage
Secure Wi-Fi | VPN; avoid public wifi; secure websites; https; private wifi; secure website; don't use public wifi; secure network; virtual private network; use a VPN; check the URL; look for https | Encrypted connection
Student loan scam | scholarship scam; FAFSA scam; fake scholarship; fake scholarships; loan scam; debt relief scam; scholarship scams; fake loans | Charges for free help
#D
Pig butchering | pig-butchering scam; pig butchering scam; long con | Trust built slowly before a fake investment
SIM swapping | sim swap; sim swap scam; sim jacking; sim swap fraud | Thief moves your number to a new phone
Synthetic identity theft | synthetic identity; child identity theft; synthetic identity fraud; criminal identity theft; medical identity theft | Real and fake data combined
Deepfake | AI voice cloning; voice cloning; AI scam; AI voice scam; deepfakes; deepfake scam; AI deepfake; AI scams | AI-made voice or video imitation
Business email compromise | CEO fraud; spear phishing; invoice fraud; whaling; fake invoice; fake invoices; ceo scam | Fake boss requests a payment
Quishing | QR code scam; fake QR code; QR code phishing; fake qr codes; qr code scams | Phishing by QR code
Affinity fraud | church scam; multi-level marketing; MLM; affinity scam; mlm scam; affinity group fraud | Targets members of one group
Password manager | lastpass; 1password; passkey; passkeys; password managers; bitwarden; biometric login; face id | App that stores unique passwords
Bait and switch | bait-and-switch; false advertising; deceptive advertising; misleading advertising; hidden fees | Advertised deal is unavailable on purpose
`),
  definePrompt(
    {
      id: "pfl-college", cluster: "PFL",
      text: "Name a way to pay for college or a cost of attending",
      clue: "college|university|tuition|higher education|school & pay|cost|fund|afford|expense|way|money|aid|financ|source",
      optional: "college, cost, costs, fees, fee, money, funds, a, student, on, campus, program, programs, scholarship",
      dynamic: [rule("scholarship, scholarships", "music, art, academic, merit, community service, essay, band, dance, theater, leadership, stem, engineering, nursing, teaching, minority, church, employer, local, national, state, private, university, esports, cheer, debate, diversity, women, first generation, legacy, full ride, full, video, robotics, gates, coca-cola, business, golf", "Gift aid for one talent, group or field; never repaid.")],
    },
    `
#C
Scholarships | scholarship; academic scholarship; merit scholarship; full ride | Gift aid for merit or talent
Student loans | student loan; loans; loan; federal loans; borrowing | Borrowed money repaid later
Tuition | tuition fees | Price of instruction
Grants | grant; government grant; federal grant; financial grants | Gift aid based on need
Parents | parents money; family; family contribution; parents pay; family help; mom and dad | Family contributions
#A
Working a job | part-time job; job; work; summer job; getting a job; working; jobs; work part-time | Earning while enrolled
Savings | personal savings; saving; saving money; savings account; own savings; college savings | Money set aside earlier
FAFSA | fafsa form; free application for federal student aid | Free form for federal aid
Books | textbooks; course materials; supplies; school supplies; books and supplies | Required course materials
Room and board | housing; dorm; dorms; rent; living expenses; dorm room; meals and housing; apartment | Housing and meals
#R
Work-study | work study; federal work-study; federal work study | Part-time campus jobs through aid
529 plan | 529; college fund; 529 college savings plan; 529 savings plan | Tax-advantaged education savings
Military | join the military; GI bill; ROTC; army; military service; national guard; join the army; ROTC scholarship; military benefits | Service earns education benefits
Athletic scholarship | sports scholarship; sports; athletics; football scholarship; sports scholarships; athletic scholarships; playing sports | Aid for playing a sport
Pell Grant | pell; federal pell grant; pell grants | Federal grant for low-income students
Meal plan | food; dining plan; groceries; meals; dining hall | Prepaid campus meals
Financial aid | aid; need-based aid; student aid; federal aid; financial assistance; federal financial aid | Package of grants, loans and work
Transportation | gas; plane tickets; parking; travel; car; flights home; parking pass; travel home; bus pass | Getting to and from campus
Community college | start at community college; two-year college; transfer; go to community college first; community college first; junior college | Lower tuition for early credits
#S
Laptop | computer; technology; electronics; technology fee | Computer required for classes
Employer tuition assistance | tuition reimbursement; employer reimbursement; company pays; employer; tuition assistance; job pays for it; employer tuition reimbursement; starbucks college achievement plan | Company pays for classes
In-state tuition | in-state school; go in state; public university; in state college; stay in state; state school; cheaper school; attend a state school | Lower price for residents
Dual enrollment | AP classes; AP credit; college credit in high school; CLEP; AP exams; IB; AP credits; CLEP exams; dual credit | College credit earned in high school
Application fee | application fees; applications; housing deposit; enrollment deposit; enrollment fee; registration fee | Charge to apply
Living at home | live at home; commute; commuting; living with parents; live with parents | Avoids room and board
Resident assistant | RA; RA position; become an RA; resident advisor | Free housing for dorm staff
Payment plan | tuition payment plan; monthly payments; tuition payment plans; installments | Splits tuition into installments
Private student loan | private loan; private loans; bank loan; sallie mae; personal loan; private student loans | Loan from a bank
Crowdfunding | gofundme; fundraiser; fundraising; go fund me | Donations raised online
#I
Fraternity or sorority dues | greek life; sorority dues; fraternity dues; club fees; sorority; fraternity; greek life dues | Membership costs
Parent PLUS loan | PLUS loan; parent loan; parent plus loans; parent loans | Federal loan for parents
Lab fees | activity fee; student fees; health fee; course fees; activity fees; lab fee; student activity fee; health insurance | Extra charges beyond tuition
Study abroad | spring break; entertainment; study abroad fees; social life; going out | Extra program cost
Fee waiver | tuition waiver; staff tuition discount; tuition discount; application fee waiver; tuition remission | Cancels a charge
DECA scholarship | deca; deca scholarships; CTSO scholarship; johnson and wales deca scholarship | Awards for DECA members from partners
#D
Graduate assistantship | teaching assistant; research assistant; assistantship; fellowship; TA; fellowships; research assistantship; graduate assistant | Tuition help in return for work
Tuition-free college | promise program; free college; service academy; west point; berea college; naval academy; college promise program; kalamazoo promise; HOPE scholarship; bright futures; free community college | School or program that charges no tuition
Service program award | americorps; peace corps; teach for america; americorps award; city year; Segal AmeriCorps Education Award; teach grant; loan forgiveness | Service earns education money or loan relief
Income share agreement | ISA; income share; income-share agreement; income sharing agreement | Repay a share of future pay
Education tax credit | american opportunity credit; tax credit; AOTC; lifetime learning credit; tax credits; american opportunity tax credit | Lowers the tax bill for tuition
Coverdell account | coverdell; coverdell ESA; UTMA; trust fund; custodial account; inheritance; prepaid tuition plan; education savings account; savings bonds; prepaid tuition | Education savings account
Union scholarship | rotary scholarship; elks scholarship; credit union scholarship; lions club; local scholarship; rotary club; knights of columbus; church | Aid from a parent's union
Home equity loan | second mortgage; HELOC; retirement savings; 401k loan; home equity; IRA withdrawal; roth IRA | Borrowing against a home
Western Undergraduate Exchange | WUE; tuition reciprocity; reciprocity; tuition exchange; regional exchange; academic common market | Reduced tuition across state lines
`),
  definePrompt(
    {
      id: "pfl-retirement-estate", cluster: "PFL", level: "advanced",
      text: "Name a retirement, estate-planning or wealth-building term",
      clue: "retire|estate|wealth|inherit|old age|long-term & term|plan|concept|build|account|vocabulary|word|strateg|sav|invest",
      optional: "account, plan, the, retirement, planning",
    },
    `
#C
401(k) | 401k; 401k plan | Employer retirement plan
Roth IRA | roth | After-tax money; tax-free withdrawals
Social Security | social security benefits | Federal retirement income
Will | last will and testament; wills; last will | Directs who receives property
Savings | saving; savings account; save | Money set aside
#A
Traditional IRA | IRA; individual retirement account | Pre-tax contributions, taxed later
Pension | pensions; pension plan | Employer-paid monthly income
Compound interest | compounding; compound growth; interest | Interest earned on interest
Investing | investments; stocks; investment; stock market; bonds; mutual funds | Buying assets for growth
Inheritance | inherit; heir; inherited money; heirs | Property received after a death
#R
Employer match | 401k match; matching contributions; company match; employer matching | Free money added by an employer
Life insurance | term life; whole life insurance; whole life | Pays beneficiaries at death
Medicare |  | Health coverage from age 65
Beneficiary | beneficiaries | Person named to receive assets
Trust | trust fund; living trust; trusts; revocable trust; irrevocable trust; estate trust | Legal arrangement that holds assets
Net worth | assets minus liabilities; assets | What you own minus what you owe
Diversification | diversify; diversified portfolio; asset allocation; portfolio | Spreading money across assets
Estate tax | inheritance tax; death tax; estate taxes | Tax on a large estate
Real estate | home equity; paying off your house; property; rental property; house | Property as an asset
Financial advisor | financial planner; fiduciary; CFP; certified financial planner | Professional who guides planning
#S
Power of attorney | POA; durable power of attorney | Authority to act for someone
Living will | advance directive; healthcare proxy; health care proxy; medical power of attorney; do not resuscitate; DNR | States medical wishes in advance
Annuity | annuities | Contract for income over time
Executor | executor of the estate; estate executor | Person who carries out a will
Early withdrawal penalty | 10 percent penalty; age 59 and a half; 59 1/2; 59.5; early withdrawal; penalty | 10% charge before age 59½
Inflation | cost of living; cost of living adjustment; COLA | Rising prices erode savings
Index fund | index funds; ETF; target date fund; target-date funds; S&P 500; target date funds; ETFs | Low-cost diversified fund
Rule of 72 | | 72 ÷ rate = years to double
Tax-deferred | tax deferred growth; tax-advantaged; tax advantaged account; tax deferral; tax deferred | Taxes postponed until withdrawal
403(b) | 403b | Retirement plan for schools and nonprofits
Probate | probate court | Court process that settles an estate
Rollover | 401k rollover; IRA rollover; rollover IRA | Moving money between plans
Passive income | dividends; rental income; dividend; dividend income | Income with little ongoing work
Retirement age | full retirement age; age 65; early retirement; 65; age 67 | Age for full Social Security benefits
#I
Dollar-cost averaging | dollar cost averaging; DCA | Investing equal amounts on a schedule
Vesting | vested; vesting schedule; fully vested | Earning ownership of employer money
FIRE movement | FIRE; financial independence retire early; financial independence; financial freedom | Extreme saving to retire early
Required minimum distribution | RMD; RMDs; required minimum distributions | Forced withdrawals starting at age 73
4% rule | 4 percent rule; four percent rule; safe withdrawal rate; 4 percent | Suggested first-year withdrawal
Time value of money | present value; future value; opportunity cost | A dollar today beats one tomorrow
Long-term care insurance | nursing home; assisted living; long-term care; elder care | Covers extended daily care
#D
Catch-up contributions | catch-up contribution; catch up; contribution limit; contribution limits | Extra savings allowed from age 50
Defined benefit plan | defined benefit | Pension with a set payout formula
Defined contribution plan | defined contribution | Payout depends on contributions and returns
Backdoor Roth | roth conversion; backdoor roth IRA; mega backdoor roth; backdoor; roth ladder | Conversion used by high earners
Intestate | dying without a will; intestacy; intestate succession; die without a will | Dying without a will
Self-employed retirement plan | SEP IRA; SIMPLE IRA; solo 401k; keogh plan; keogh | Plans for freelancers and small firms
Thrift Savings Plan | TSP; 457 plan; 457; 457b | Federal employee retirement plan
Stepped-up basis | step-up in basis; cost basis; step up basis | Resets an inherited asset's tax cost
Reverse mortgage | viager; HECM | Older owners draw on home equity
Codicil | pour-over will | Amendment to a will
Generational wealth | generation skipping trust; dynasty trust; family office; generational wealth transfer; charitable trust | Assets passed across generations
`),
];
