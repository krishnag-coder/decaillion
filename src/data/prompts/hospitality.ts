import { definePrompt, names, rule } from "../define";

export const HOSPITALITY = [
  definePrompt(
    {
      id: "ht-hotel-brands", cluster: "HT", blitz: true,
      text: "Name a hotel or resort brand",
      clue: "hotel|motel|resort|lodging|place to stay & brand|chain|compan|name|franchise|famous|stay",
      optional: "hotel, hotels, inn, resort, resorts, suites, and",
      dynamic: [names("Staybridge Suites, Avid Hotels, Regent, Six Senses, EVEN Hotels, Vignette, voco", "IHG brand.", "IHG", 0.004),
        names("SpringHill Suites, TownePlace Suites, Renaissance, Autograph Collection, Gaylord, Le Meridien, Delta Hotels, AC Hotels, Element, Four Points, Tribute Portfolio, Edition, Protea", "Marriott brand.", "Marriott", 0.008),
        names("Conrad, Curio Collection, Canopy, Tapestry Collection, Signia, Motto, Spark, LXR", "Hilton brand.", "Hilton", 0.005),
        names("Andaz, Park Hyatt, Hyatt Place, Hyatt House, Alila, Thompson, Dream Hotels, Miraval", "Hyatt brand.", "Hyatt", 0.006),
        names("Microtel, Travelodge, Howard Johnson, Baymont, Wingate, Hawthorn Suites, Dolce, AmericInn", "Wyndham brand.", "Wyndham", 0.007),
        names("Clarion, Econo Lodge, Sleep Inn, Rodeway Inn, MainStay Suites, Cambria, WoodSpring Suites, Country Inn and Suites, Park Plaza, Ascend", "Choice Hotels brand.", "Choice", 0.007),
        names("Raffles, Ibis, Mercure, Swissotel, Pullman, MGallery, Movenpick, Banyan Tree", "Accor brand.", "Accor", 0.003),
        names("Sandals, Atlantis, Club Med, MGM Grand, Caesars Palace, Bellagio, The Venetian, Wynn, Mandalay Bay, Beaches, Kalahari, Disney, Hard Rock, Margaritaville, Gaylord Opryland, Nickelodeon, Aulani, Luxor, Circus Circus, Trump, The Breakers, The Broadmoor", "Destination resort.", "Resort", 0.006),
        names("Peninsula, Rosewood, Montage, Shangri-La, Dorchester, Belmond, Langham, Oberoi, Taj, Auberge, One&Only, The Plaza, 1 Hotels, Ace, citizenM, Virgin, Graduate", "Luxury or boutique brand.", "Luxury", 0.003)],
    },
    `
#C
Hilton | hilton hotels | Founded by Conrad Hilton in 1919 | Hilton
Marriott | marriott hotels; marriott bonvoy | World's largest hotel company by rooms | Marriott
Holiday Inn | | IHG brand founded in Memphis in 1952 | IHG
Hyatt | hyatt regency; grand hyatt | Chicago-based hotel company | Hyatt
Hampton Inn | hampton; hampton inn and suites | Hilton's mid-price brand | Hilton
#A
Best Western | | Phoenix-based hotel brand | BWH
Motel 6 | | Economy chain: "We'll leave the light on for you" | Economy
Holiday Inn Express | | IHG limited-service brand | IHG
Courtyard by Marriott | courtyard; courtyard marriott | Marriott brand for business travelers | Marriott
Four Seasons | | Toronto-based luxury operator | Luxury
#R
Ritz-Carlton | the ritz; ritz; ritz carlton | Marriott luxury brand: "Ladies and gentlemen serving ladies and gentlemen" | Marriott
Embassy Suites | | Hilton all-suite brand | Hilton
Super 8 | | Wyndham economy brand | Wyndham
Comfort Inn | comfort suites | Choice Hotels mid-price brand | Choice
La Quinta | la quinta inn | Wyndham midscale brand | Wyndham
DoubleTree | double tree; doubletree by hilton | Hilton brand known for warm cookies | Hilton
Days Inn | | Wyndham economy brand | Wyndham
Sheraton | | Marriott brand gained with Starwood in 2016 | Marriott
Westin | | Marriott brand known for the Heavenly Bed | Marriott
#S
Residence Inn | | Marriott extended-stay brand | Marriott
Hilton Garden Inn | garden inn | Hilton upscale focused-service brand | Hilton
Wyndham | wyndham hotels | World's largest hotel franchisor by properties | Wyndham
Fairfield Inn | fairfield; fairfield by marriott | Marriott limited-service brand | Marriott
Homewood Suites | | Hilton extended-stay brand | Hilton
Quality Inn | | Choice Hotels midscale brand | Choice
W Hotels | W; the W | Marriott lifestyle brand | Marriott
Waldorf Astoria | waldorf | Hilton luxury brand born in New York | Hilton
Red Roof Inn | red roof | Economy chain | Economy
InterContinental | intercontinental hotels; IHG | IHG luxury brand started by Pan Am | IHG
Crowne Plaza | crown plaza | IHG business and meetings brand | IHG
Ramada | | Wyndham midscale brand | Wyndham
#I
Radisson | radisson blu | Brand named for explorer Pierre-Esprit Radisson | Choice
Home2 Suites | home 2 suites; home2 | Hilton extended-stay brand | Hilton
St. Regis | saint regis | Marriott luxury brand with butler service | Marriott
Fairmont | | Accor luxury brand | Accor
Omni | omni hotels | Dallas-based upscale chain | Luxury
Great Wolf Lodge | | Indoor water park resort chain | Resort
Extended Stay America | | Economy extended-stay chain | Economy
Loews | | Family-controlled luxury hotels | Luxury
JW Marriott | | Marriott luxury brand named for its founder | Marriott
Drury | drury inn | Family-owned Midwestern chain | Economy
#D
Aloft | | Marriott tech-forward brand | Marriott
Mandarin Oriental | | Hong Kong-based luxury group | Luxury
Novotel | | Accor midscale brand | Accor
Sofitel | | Accor French luxury brand | Accor
Hotel Indigo | indigo | IHG boutique brand | IHG
Moxy | | Marriott youth-oriented brand | Marriott
Tru by Hilton | tru | Hilton value brand launched in 2016 | Hilton
Aman | aman resorts | Ultra-luxury small resorts | Luxury
Kimpton | | IHG boutique brand with evening wine hour | IHG
Candlewood Suites |  | IHG extended-stay brand | IHG
`),
  definePrompt(
    {
      id: "ht-hotel-jobs", cluster: "HT",
      text: "Name a job or department in a hotel",
      clue: "hotel|resort|lodging & job|department|career|position|staff|work|employee|role",
      optional: "hotel, manager, staff, department, attendant, worker",
    },
    `
#C
Housekeeping | housekeeper; maid; room attendant; cleaning staff | Cleans guest rooms and public areas
Front desk agent | front desk; receptionist; front desk clerk; guest service agent | Handles check-in and check-out
General manager | manager; hotel manager; GM | Runs the entire property
Bellhop | bellman; bell attendant; bellboy; porter; bell staff | Carries luggage and escorts guests
Concierge | | Arranges tickets, dining and transport
#A
Chef | cook; executive chef; kitchen staff; line cook | Leads or prepares food in the kitchen
Maintenance | engineering; maintenance worker; engineer; handyman | Keeps building systems running
Valet | valet parking; parking attendant; valet attendant | Parks guest vehicles
Security | security guard; security officer; loss prevention | Protects guests and property
Bartender | | Prepares drinks in the bar or lounge
#R
Human resources | HR; HR manager; human resources manager | Hires and supports staff
Sales manager | sales; director of sales; sales and marketing | Books groups and corporate accounts
Food and beverage | F&B; food and beverage manager; food and beverage director | Runs restaurants, bars and banquets
Server | waiter; waitress; wait staff; banquet server | Serves guests in dining outlets
Event coordinator | event planner; events; wedding planner; event manager | Plans meetings and weddings
Room service | room service attendant; in-room dining | Delivers meals to rooms
Lifeguard | pool attendant; pool staff | Oversees pool safety
Accounting | accountant; finance; controller | Manages the property's money
Front office manager | front office; front desk manager | Supervises desk, bell and reservations
#S
Reservations agent | reservations; reservationist; reservation agent | Books rooms by phone and online
Night auditor | night audit; overnight clerk | Balances accounts overnight
Marketing | marketing manager; social media manager; advertising | Promotes the property
Spa therapist | massage therapist; spa; spa manager; masseuse | Provides spa treatments
Banquet manager | banquets; catering manager; catering | Runs catered functions
Executive housekeeper | housekeeping manager; housekeeping supervisor; head housekeeper | Leads the housekeeping team
Shuttle driver | driver; airport shuttle driver; van driver | Transports guests
Doorman | door attendant; doorperson; greeter | Welcomes guests at the entrance
Laundry attendant | laundry; laundry worker | Washes linens and uniforms
#I
Revenue manager | revenue management; director of revenue | Sets rates to maximize revenue
Groundskeeper | landscaper; gardener; grounds; landscaping | Maintains outdoor areas
IT support | information technology; IT; IT manager; IT technician | Keeps networks and systems running
Convention services manager | convention services; conference manager; conference services | Coordinates large group events
Host | hostess; restaurant host; maitre d | Seats dining guests
#D
PBX operator | switchboard operator; telephone operator; phone operator | Routes hotel phone calls
Sommelier | wine steward | Wine expert in fine dining
Pastry chef | baker | Creates desserts and breads
Houseman | house person; houseperson; turndown attendant | Supports housekeepers with linen and heavy tasks
Purchasing manager | purchasing; procurement; purchasing agent; storeroom clerk | Orders property supplies
Butler | personal butler | Personal service in luxury suites
Guest relations manager | guest relations; guest experience manager; VIP services | Looks after VIPs and resolves concerns
`),
  definePrompt(
    {
      id: "ht-restaurants", cluster: "HT", blitz: true,
      text: "Name a restaurant chain",
      clue: "restaurant|fast food|quick serve|place to eat|dining|food & chain|brand|franchise|compan|name|famous|eat|popular",
      optional: "restaurant, grill, bar, kitchen, pizza, coffee",
      dynamic: [names("Carl's Jr., Hardee's, Steak 'n Shake, Checkers, Rally's, Krystal, Smashburger, Freddy's, Fuddruckers, Habit Burger, Fatburger, Cook Out, A&W, Bob's Burgers, Portillo's, Freddy's Frozen Custard", "Restaurant chain.", "Burgers", 0.006),
        names("Church's Chicken, El Pollo Loco, Boston Market, Slim Chickens, Dave's Hot Chicken, Huey Magoo's, PDQ, Hooters, Jollibee, Pollo Tropical", "Restaurant chain.", "Chicken", 0.006),
        names("Moe's Southwest Grill, Del Taco, Baja Fresh, On The Border, Taco John's, Rubio's, Taco Cabana, Torchy's Tacos, Chuy's, Cafe Rio, Chevys, Taco Bueno, Abuelo's", "Restaurant chain.", "Mexican", 0.006),
        names("TGI Fridays, Ruby Tuesday, LongHorn Steakhouse, Bonefish Grill, Carrabba's, Maggiano's, BJ's, Dave & Buster's, Yard House, Bob Evans, O'Charley's, Bahama Breeze, Logan's Roadhouse, Bubba Gump, Rainforest Cafe, Buca di Beppo, Romano's Macaroni Grill, Seasons 52, Capital Grille, Fogo de Chao, Famous Dave's, Twin Peaks, Joe's Crab Shack, Captain D's, Black Bear Diner, Chuck E. Cheese, Cheddar's, Sizzler, Morton's, Texas de Brazil, Eddie V's, Uno, Friendly's", "Restaurant chain.", "Casual dining", 0.006),
        names("Quiznos, McAlister's Deli, Jason's Deli, Potbelly, Schlotzsky's, Penn Station, Charleys, Au Bon Pain, Corner Bakery, Blimpie, Which Wich, Einstein Bros, Bruegger's, Sweetgreen, Cava, Noodles & Company, Chopt, Tropical Smoothie Cafe, Erbert & Gerbert's", "Restaurant chain.", "Sandwiches", 0.006),
        names("Papa Murphy's, Marco's Pizza, California Pizza Kitchen, CiCi's, Blaze Pizza, MOD Pizza, Sbarro, Round Table, Mellow Mushroom, Hungry Howie's, Jet's Pizza, Godfather's Pizza, Donatos, Pizza Ranch, Fazoli's", "Restaurant chain.", "Pizza", 0.006),
        names("Krispy Kreme, Baskin-Robbins, Cold Stone Creamery, Dutch Bros, Caribou Coffee, Peet's Coffee, Ben & Jerry's, Crumbl, Jamba, Smoothie King, Auntie Anne's, Cinnabon, Insomnia Cookies, Menchie's, Nothing Bundt Cakes, Scooter's Coffee, Haagen-Dazs, Marble Slab", "Restaurant chain.", "Coffee and dessert", 0.006),
        names("Perkins, Village Inn, First Watch, Huddle House, Another Broken Egg, Original Pancake House, Snooze, Golden Nugget", "Restaurant chain.", "Breakfast", 0.006),
        names("Pei Wei, Panda Inn, Teriyaki Madness, Kura Sushi, Pick Up Stix, L&L Hawaiian Barbecue, Sarku Japan, Din Tai Fung, Nobu", "Restaurant chain.", "Asian", 0.006)],
    },
    `
#C
McDonald's | mcdonald; mickey d's; mcd | Largest fast-food chain by revenue; franchised by Ray Kroc | Burgers
Chick-fil-A | chickfila; chick fil a | Chicken chain closed on Sundays | Chicken
Burger King | BK | Home of the Whopper | Burgers
Wendy's | | Square burgers since 1969 | Burgers
Olive Garden | | Darden's Italian chain with unlimited breadsticks | Casual dining
#A
Taco Bell | | Yum! Brands Mexican-inspired chain | Mexican
Chipotle | chipotle mexican grill | Fast-casual burrito chain | Mexican
Subway | | Sandwich chain founded in 1965 | Sandwiches
Applebee's | applebees neighborhood grill | Casual grill owned by Dine Brands | Casual dining
Starbucks | | Seattle coffeehouse chain | Coffee and dessert
#R
KFC | kentucky fried chicken | Yum! Brands chicken chain | Chicken
Texas Roadhouse | | Steakhouse with free rolls and peanuts | Casual dining
Chili's | | Brinker's Tex-Mex casual chain | Casual dining
Panera Bread | panera | Bakery-cafe chain | Sandwiches
Popeyes | popeye's; popeyes louisiana kitchen | Louisiana-style chicken chain | Chicken
Pizza Hut | | Yum! Brands pizza chain | Pizza
Domino's | dominos pizza | Pizza delivery leader | Pizza
Dunkin' | dunkin donuts | Coffee and donut chain from Massachusetts | Coffee and dessert
Red Lobster | | Seafood chain with Cheddar Bay Biscuits | Casual dining
Five Guys | | Burgers, peanuts and hand-cut fries | Burgers
#S
Raising Cane's | canes; raising canes chicken fingers | Chicken finger chain and DECA partner | Chicken
Sonic | sonic drive-in | Drive-in chain with carhops | Burgers
Arby's | | "We have the meats" | Sandwiches
Buffalo Wild Wings | bdubs; BWW; b dubs | Wings and sports bar | Casual dining
In-N-Out | in n out burger | California burger chain | Burgers
Cheesecake Factory | the cheesecake factory | Huge menu and portions | Casual dining
Panda Express | | Largest US Chinese quick-serve chain | Asian
IHOP | international house of pancakes | Pancake house owned by Dine Brands | Breakfast
Jimmy John's | jimmy johns | "Freaky fast" sandwich chain | Sandwiches
Outback Steakhouse | outback | Australian-themed chain from Florida | Casual dining
Papa John's | papa johns pizza | Pizza chain with garlic sauce | Pizza
Culver's | | Wisconsin ButterBurgers and custard | Burgers
#I
Dairy Queen | DQ | Soft serve and the Blizzard | Coffee and dessert
Shake Shack | | Began as a New York park cart | Burgers
Cracker Barrel | cracker barrel old country store | Southern food plus a gift shop | Breakfast
Denny's | | 24-hour diner with the Grand Slam | Breakfast
Waffle House | | Always-open Southern diner | Breakfast
Little Caesars | little caesar's | Hot-N-Ready pizza | Pizza
Qdoba | | Fast-casual Mexican chain | Mexican
Jersey Mike's | jersey mikes subs | Sub chain from Point Pleasant, NJ | Sandwiches
Red Robin | | Gourmet burgers with bottomless fries | Casual dining
Wingstop | | Wing chain with many flavors | Chicken
Zaxby's | | Georgia-based chicken chain | Chicken
Jack in the Box | | San Diego burger and taco chain | Burgers
P.F. Chang's | pf changs | Asian-inspired full-service chain | Asian
#D
Benihana | | Teppanyaki dining as theater | Asian
Whataburger | | Texas burger chain with striped roofs | Burgers
White Castle | | First US fast-food hamburger chain, 1921 | Burgers
Tim Hortons | tim horton's | Canadian coffee chain named for a hockey player | Coffee and dessert
Ruth's Chris Steak House | ruths chris; ruth chris | Upscale steakhouse on sizzling plates | Casual dining
Bojangles | bojangles famous chicken | Carolina chicken and biscuits | Chicken
Golden Corral | | All-you-can-eat buffet chain | Casual dining
Long John Silver's | | Seafood quick-serve chain | Casual dining
Hard Rock Cafe | hard rock | Music-themed restaurant from London | Casual dining
Culinary Dropout | | Sam Fox gastropub concept | Casual dining
Firehouse Subs | | Sub chain founded by firefighters | Sandwiches
`),
  definePrompt(
    {
      id: "ht-hotel-metrics", cluster: "HT", level: "advanced",
      text: "Name a hotel operations term, metric or rate type",
      clue: "hotel|lodging|hospitality & term|metric|kpi|rate|measure|operation|vocabulary|revenue|number|performance",
      optional: "rate, hotel",
      dynamic: [rule("rate", "aaa, military, student, employee, friends and family, weekend, promotional, long term, extended stay, contract, wholesale, package, day, negotiated, loyalty, senior", "Special room price offered to a defined group of guests.")],
    },
    `
#C
Occupancy rate | occupancy; percent occupancy | Rooms sold ÷ rooms available
Average daily rate | ADR; average room rate; room rate | Room revenue ÷ rooms sold
Revenue per available room | RevPAR; rev par | ADR × occupancy
Check-in | check in; check-out; checkout | Guest arrival and registration
#A
No-show | no show; no shows | Guest with a reservation who never arrives
Overbooking | overbooked; overselling | Selling more rooms than exist to offset no-shows
Vacancy | vacant; vacancy rate | Unsold rooms
Guest satisfaction score | guest satisfaction; guest reviews; customer satisfaction | Survey measure of stay quality
Room service | | Food and beverage delivered to the room
#R
Walk-in | walk in; walk-ins; walk in guest | Guest arriving without a reservation
Group rate | group block; room block; group booking | Discount for booking many rooms
Corporate rate | corporate discount; business rate; government rate | Negotiated price for company travelers
Peak season | high season; off season; low season; seasonality | Period of highest demand
Rack rate | full rate; published rate | Full undiscounted price
Cancellation policy | cancellation; cancellation rate | Terms for ending a booking
Length of stay | average length of stay; ALOS; LOS | Nights per booking
Turndown service | turn down service; turndown | Evening bed preparation
Double occupancy | single occupancy | Two guests in one room
Late checkout | late check-out; early check-in | Staying past the standard departure time
#S
Yield management | revenue management; dynamic pricing | Adjusting rates to demand to maximize revenue
Property management system | PMS | Software that runs reservations and billing
Resort fee | amenity fee; destination fee | Mandatory daily add-on charge
Best available rate | BAR; BAR rate | Lowest unrestricted rate for the day
All-inclusive | all inclusive; all-inclusive package | One price covers room, food and drink
Night audit | | Overnight balancing of accounts
Upselling | upsell; room upgrade; upgrade | Moving a guest to a better room
Meal plan | american plan; european plan; full board; half board; modified american plan | Rate code showing which meals are included
#I
Gross operating profit per available room | GOPPAR | Profit after operating costs ÷ rooms available
Total revenue per available room | TRevPAR; total revpar | All revenue ÷ rooms available
Walking a guest | walked guest; walking; walk the guest; walk a guest | Sending a confirmed guest to another hotel when oversold
RevPAR index | average rate index; ARI; market penetration index; MPI; RGI; revenue generation index | Performance compared with competitors
Folio | guest folio; bill | Running statement of a guest's charges
Comp room | comp; complimentary room; comped room; comps | Room given free of charge
#D
Cost per occupied room | CPOR | Cost to service one sold room
Competitive set | comp set; compset | Group of rivals used for benchmarking
STR report | star report; smith travel research | Industry benchmark of rate and occupancy
Out-of-order room | OOO; out of order; out of service | Room removed from inventory for repair
Stayover | stay over; stay-over; stayover room | Guest remaining another night
Global distribution system | GDS | Network linking hotels to travel agents
Skipper | skip; walkout; skips | Guest who leaves without paying
Attrition clause | attrition; attrition rate | Penalty when a group fills too few rooms
`),
  definePrompt(
    {
      id: "ht-airlines-cruises", cluster: "HT", blitz: true,
      text: "Name an airline, cruise line or car rental company",
      clue: "airline|cruise|car rental|travel|transport|fly|flight & compan|brand|line|provider|name|carrier|airline",
      optional: "airlines, airline, airways, air, cruises, cruise line, cruise, rent a car, car rental, rental, lines",
      dynamic: [names("Cathay Pacific, Turkish Airlines, Iberia, Air India, Aer Lingus, SAS, Finnair, Swiss, Austrian, TAP Air Portugal, EasyJet, Wizz Air, Norwegian Air, LATAM, Avianca, Copa, Volaris, Air China, China Southern, China Eastern, Air New Zealand, Virgin Australia, Ethiopian, EgyptAir, Royal Air Maroc, Saudia, El Al, Asiana, EVA Air, Thai Airways, Vietnam Airlines, Philippine Airlines, Garuda Indonesia, IndiGo, Porter, Air Transat, Jet2, Aeroflot, Alitalia, ITA Airways, LOT Polish", "Recognized carrier or rental brand.", "International airline", 0.005),
        names("SkyWest, Envoy, Cape Air, Silver Airways, JSX, Endeavor, Republic, PSA, Mesa, Horizon, Piedmont, Pan Am, TWA, US Airways, Continental, Northwest", "Recognized carrier or rental brand.", "US airline", 0.005),
        names("Oceania, Regent Seven Seas, Azamara, Windstar, Costa, P&O, Ponant, Hurtigruten, Explora Journeys, AmaWaterways, Avalon, American Cruise Lines, Uniworld, Lindblad, Margaritaville at Sea, Star Clippers, Ritz-Carlton Yacht Collection", "Recognized carrier or rental brand.", "Cruise line", 0.005),
        names("Fox, Payless, Europcar, Advantage, Getaround, Ace, U-Haul, Ryder, Penske, Silvercar, Kyte, Localiza", "Recognized carrier or rental brand.", "Car rental", 0.005)],
    },
    `
#C
Delta Air Lines | delta | Atlanta-based SkyTeam carrier | US airline
American Airlines | american | Fort Worth-based oneworld carrier | US airline
Southwest Airlines | southwest | Dallas-based low-cost pioneer | US airline
United Airlines | united | Chicago-based Star Alliance carrier | US airline
Royal Caribbean | royal caribbean international | Operates the world's largest cruise ships | Cruise line
#A
Carnival | carnival cruise line | The "Fun Ships" cruise brand | Cruise line
JetBlue | jet blue | New York-based low-cost carrier | US airline
Spirit Airlines | spirit | Ultra-low-cost carrier in yellow | US airline
Enterprise | enterprise rent-a-car | Largest US car rental company | Car rental
Hertz | | Car rental founded in 1918 | Car rental
#R
Alaska Airlines | alaska | Seattle-based carrier that acquired Hawaiian | US airline
Frontier | frontier airlines | Denver low-cost carrier with animals on tails | US airline
Disney Cruise Line | disney | Family line with character experiences | Cruise line
Norwegian Cruise Line | norwegian; NCL | Pioneer of "Freestyle Cruising" | Cruise line
Emirates | emirates airlines; fly emirates | Dubai-based global carrier | International airline
Air Canada | | Canada's flag carrier | International airline
British Airways | | UK flag carrier | International airline
Avis | | "We Try Harder" rental brand | Car rental
Lufthansa | | Germany's flag carrier | International airline
Budget | budget rent a car | Rental brand owned by Avis Budget Group | Car rental
#S
Hawaiian Airlines | hawaiian | Honolulu-based airline now owned by Alaska | US airline
Allegiant | allegiant air | Leisure carrier serving small cities | US airline
Air France | | France's flag carrier | International airline
Princess Cruises | princess | The "Love Boat" cruise brand | Cruise line
Celebrity Cruises | celebrity | Premium brand of Royal Caribbean Group | Cruise line
National | national car rental | Business-traveler rental brand | Car rental
Qatar Airways | qatar | Doha-based five-star carrier | International airline
Alamo | | Leisure rental brand of Enterprise | Car rental
Qantas | | Australia's flag carrier | International airline
Holland America Line | holland america; holland | Premium line founded in Rotterdam | Cruise line
MSC Cruises | MSC | Swiss-based global cruise line | Cruise line
Virgin Atlantic | virgin | Richard Branson's long-haul airline | International airline
#I
Turo | | Peer-to-peer car sharing | Car rental
Singapore Airlines | singapore | Asian carrier known for service | International airline
Viking | viking cruises; viking river cruises | River and small-ship cruises | Cruise line
Sun Country | sun country airlines | Minneapolis leisure carrier | US airline
Dollar | dollar rent a car | Rental brand owned by Hertz | Car rental
Virgin Voyages | | Adults-only cruise line | Cruise line
KLM | klm royal dutch airlines | Dutch flag carrier; oldest name still flying | International airline
Etihad | etihad airways | Abu Dhabi carrier | International airline
Korean Air | | South Korea's flag carrier | International airline
Japan Airlines | JAL | Tokyo-based carrier | International airline
Thrifty | thrifty car rental | Value rental brand of Hertz | Car rental
Zipcar | zip car | Membership car sharing by the hour | Car rental
#D
Cunard | cunard line | Operator of Queen Mary 2 | Cruise line
Breeze Airways | breeze | Startup carrier by JetBlue's founder | US airline
Avelo | avelo airlines | US ultra-low-cost startup of 2021 | US airline
Ryanair | ryan air | Irish ultra-low-cost giant | International airline
Seabourn | | Ultra-luxury small-ship line | Cruise line
Sixt | | German premium rental company | Car rental
WestJet | west jet | Calgary-based carrier | International airline
Aeromexico | | Mexico's flag carrier | International airline
Icelandair | | Carrier known for free Reykjavik stopovers | International airline
ANA | all nippon airways; all nippon | Japan's largest airline | International airline
Silversea | silversea cruises | Ultra-luxury expedition cruises | Cruise line
`),
  definePrompt(
    {
      id: "ht-lodging-types", cluster: "HT",
      text: "Name a type of lodging or place a traveler can stay overnight",
      clue: "lodging|accommodation|place to stay|place & stay|overnight|sleep|stay & type|kind|place|travel|vacation|where|option",
      optional: "hotel, rental",
      dynamic: [rule("hotel, inn, resort, cabin", "airport, casino, beach, ski, luxury, budget, economy, pet friendly, eco, conference, convention, downtown, business, family, themed, theme park, spa, wellness, island, country, historic, golf, mountain, log", "A lodging property positioned by location, theme or price.")],
    },
    `
#C
Hotel | hotels; full-service hotel | Rooms plus services such as dining and housekeeping
Motel | motor inn; motels | Roadside lodging with parking at the door
Resort | resorts; beach resort; vacation resort | Destination property with recreation
Airbnb | home rental; vacation rental; VRBO; short-term rental | Private home booked through a platform
Bed and breakfast | B&B; BnB | Small inn in a home with breakfast
#A
Hostel | hostels; youth hostel | Low-cost shared rooms
Campground | tent; camping; campsite; camp | Outdoor sites for tents
Cabin | log cabin; lodge; mountain lodge | Rustic building in a natural area
Cruise ship | cruise; ship | Floating resort with cabins
Inn | country inn | Small traditional lodging
#R
RV park | RV; recreational vehicle; motorhome; camper | Hookups for motorhomes and trailers
Timeshare | time share; vacation club; vacation ownership | Shared ownership of vacation weeks
Condo | condominium; apartment; rental apartment | Privately owned unit rented to guests
Boutique hotel | | Small, stylish hotel with personal service
Villa | rental villa; beach house; vacation home; cottage | Private luxury home
Friend's house | relatives house; staying with family; family; couch surfing; couchsurfing | Informal stay with someone you know
Extended-stay hotel | extended stay; residential hotel | Suites with kitchens for long visits
All-suite hotel | suite hotel; suite; suites | Separate living and sleeping areas
Bungalow | overwater bungalow; hut; beach hut | Small standalone unit
#S
Casino hotel | | Lodging attached to gaming
Glamping tent | glamping; yurt; safari tent; luxury camping | Upscale camping
Tree house | treehouse | Elevated cabin among trees
Houseboat | boat; yacht | Boat used as a home
Dude ranch | ranch; guest ranch; farm stay | Working ranch that hosts guests
Capsule hotel | pod hotel; sleep pod | Small sleeping pods, originally from Japan
Chalet | ski lodge; ski chalet | Alpine-style mountain house
Conference center | convention hotel; conference hotel | Lodging designed for meetings
Limited-service hotel | select-service hotel; economy hotel | Rooms with few extra services
#I
Ice hotel | igloo | Structure rebuilt from ice each winter
Castle | palace; castle hotel | Historic residence turned hotel
Dormitory | dorm; university housing; college dorm | Campus rooms rented in summer
Sleeper train | train; train car; overnight train | Berths on overnight rail
Eco-lodge | ecolodge; eco lodge | Low-impact nature lodging
Truck stop | rest stop; rest area; travel plaza | Highway stop with sleeping facilities
#D
Ryokan | | Traditional Japanese inn with tatami rooms
Pension | guesthouse; guest house; boarding house | Family-run guest rooms, common in Europe
Parador | pousada | Spanish state-run hotel in a historic building
Riad | | Moroccan house around a courtyard
Mountain hut | refuge; alpine hut; backcountry hut | Shelter for hikers and climbers
Underwater hotel | undersea lodge | Rooms below the waterline
Monastery | convent; monastery stay | Religious house that hosts travelers
Botel | floating hotel | Boat permanently moored as a hotel
`),
  definePrompt(
    {
      id: "ht-tourism-types", cluster: "HT",
      text: "Name a type of tourism or reason people travel",
      clue: "touris|travel|trip|vacation & type|reason|kind|purpose|motiv|why|people|niche",
      optional: "tourism, travel, trip, vacation, traveling, visiting",
      dynamic: [rule("tourism, travel", "wine, beach, winter, snow, film, gaming, casino, garden, literary, music, festival, photography, wildlife, wedding, slow, rail, cycling, shark, golf, ski, extreme, coffee, beer, educational, nautical, spa, hunting", "A niche travel market built around one interest.")],
    },
    `
#C
Business | business travel; business trip; work; work trip | Travel for meetings, sales or conferences
Leisure | relaxation; vacation; pleasure; fun; rest and relaxation | Travel for rest and enjoyment
Visiting family | visiting friends and relatives; family visit; visit friends; VFR; family; seeing family | Travel to see friends and relatives
Sports | sports tourism; sporting events; sporting event; super bowl | Travel to play or watch sports
Cultural tourism | culture; experience new cultures; culture tourism | Travel to experience arts and traditions
#A
Ecotourism | eco tourism; eco-tourism; sustainable tourism; nature | Responsible travel to natural areas
Adventure tourism | adventure; adventure travel | Physical activity and exploration
Medical tourism | medical; healthcare; surgery; medical treatment | Travel for medical care
Education | study abroad; school trip; field trip; student travel | Travel for learning
Honeymoon | wedding; weddings; destination wedding; romance; romantic getaway | Travel to celebrate marriage
#R
Religious tourism | religion; pilgrimage; religious; faith tourism; mission trip | Travel to sacred places
Food tourism | culinary tourism; food; culinary; gastronomy tourism | Travel for local food and drink
Conferences | convention; conference; conventions; meetings; MICE | Meetings, incentives, conferences and exhibitions
Historical tourism | heritage tourism; history; heritage; historic sites | Travel to historic places
Sightseeing | tourist attractions; see landmarks; landmarks | Seeing notable places
Shopping | retail tourism | Travel to buy goods
Concerts | music festivals; music tourism; concert; festival; festivals; events | Travel for live events
Beach | spring break; sun and sand; beaches | Travel for coast and sunshine
Cruise tourism | cruise; cruises; cruising | Travel aboard ships
#S
Volunteer tourism | voluntourism; volunteering; volunteer; volunteer work | Combining service with travel
Wellness tourism | spa; wellness; yoga retreat; health; wellness retreat | Travel to improve well-being
Agritourism | farm tourism; agrotourism; farm visits | Visiting farms and ranches
Theme parks | disney; disney world; amusement parks; theme park | Travel to amusement destinations
Incentive travel | reward travel; incentive trip | Trip earned as a work reward
Bleisure | bleisure travel; workcation; business leisure | Business trip extended for leisure
Domestic tourism | road trip; staycation; domestic travel; road trips | Travel within one's own country
International tourism | international travel; inbound tourism; outbound tourism; foreign travel | Travel across borders
#I
Dark tourism | disaster tourism; grief tourism | Visiting places tied to death or tragedy
Space tourism | space; space travel | Paid trips to space
Backpacking | budget travel; hiking | Low-cost independent travel
Escaping weather | warm weather; escape winter; better climate; climate | Travel for a better climate
Urban tourism | city breaks; city break; city tourism | Short visits to cities
#D
Set-jetting | film tourism; movie locations; movie tourism | Visiting film and TV locations
Astrotourism | stargazing; eclipse; eclipse chasing; dark sky tourism | Travel for night skies and eclipses
Genealogy tourism | ancestry travel; roots tourism; ancestry; heritage trip | Tracing family origins
Last chance tourism | last-chance tourism; doom tourism | Seeing places before they disappear
Overtourism | mass tourism | Visitor volume that harms a destination
Digital nomad travel | digital nomad; remote work; digital nomads | Working remotely while traveling
Rural tourism | village tourism; countryside | Visiting small communities
`),
  definePrompt(
    {
      id: "ht-events", cluster: "HT",
      text: "Name a type of event that a venue or event planner hosts",
      clue: "event|function|gathering|party|occasion|meeting & type|kind|plan|host|venue|celebrat",
      optional: "event, party, celebration",
      dynamic: [rule("party, dinner, reception, festival, fair, show, gala, banquet", "cocktail, pool, office, halloween, new years eve, book, health, college, art, car, boat, home, craft, dog, wine, beer, film, dance, talent, welcome, farewell, networking, holiday, engagement, surprise, christmas, birthday, retirement", "A themed social or business gathering.")],
    },
    `
#C
Wedding | weddings; wedding reception; wedding ceremony | Ceremony and reception for a couple
Birthday party | birthday; birthdays; sweet sixteen; sweet 16 | Celebration of a birth date
Conference | conferences; business conference | Multi-session professional gathering
Concert | concerts; live music | Live music performance
Meeting | business meeting; corporate meeting; board meeting; meetings | Business discussion for a group
#A
Fundraiser | charity event; gala; charity gala; charity auction; benefit | Event that raises money for a cause
Convention | conventions; comic con | Large gathering of people with a shared interest
Corporate event | corporate party; company party; office party; holiday party | Gathering sponsored by a company
Sporting event | sports; game; football game; tournament; sports event | Athletic competition
Prom | school dance; homecoming; dance; formal | Formal school dance
#R
Trade show | trade fair; expo; exhibition; exposition | Exhibits for an industry audience
Banquet | awards banquet; awards dinner; awards ceremony; dinner | Formal seated meal with a program
Graduation party | graduation; commencement | Celebration of completing school
Baby shower | bridal shower; gender reveal | Gift party for expecting parents
Festival | music festival; food festival; festivals | Multi-day themed celebration
Anniversary party | anniversary; wedding anniversary | Marks years since an event
Reunion | family reunion; class reunion; high school reunion | Gathering of relatives or classmates
Funeral | memorial service; celebration of life; memorial | Service honoring someone who died
Seminar | workshop; training; training session; workshops | Educational session for a small group
#S
Product launch | launch party; launch event | Introduction of a new product
Quinceañera | quince; quinceanera party | Celebration of a girl's 15th birthday
Bar mitzvah | bat mitzvah; bar and bat mitzvah | Jewish coming-of-age ceremony
Career fair | job fair; college fair | Employers meet job seekers
Networking event | networking; mixer; networking mixer; happy hour | Professionals exchange contacts
Retreat | company retreat; corporate retreat; team building; team building event | Off-site gathering to plan and bond
Rehearsal dinner | | Meal the night before a wedding
Fashion show | runway show | Clothing presented on a runway
Parade | parades | Organized public procession
Grand opening | ribbon cutting; ribbon-cutting ceremony; open house | First-day celebration for a business
#I
Symposium | colloquium | Experts discuss one academic topic
Hackathon | pitch competition; startup competition | Timed team building competition
Auction | silent auction; live auction; art auction | Bidding on items
Religious service | church service; baptism; first communion; communion | Worship or sacrament
Political rally | rally; campaign event; protest; debate | Campaign gathering
Press conference | press event; media event; news conference | Statement and questions for media
#D
Familiarization trip | fam trip; fam tour; site visit; site inspection | Free tour for travel sellers
Plenary session | breakout session; keynote; keynote speech; general session | Full-attendance conference session
Stockholders' meeting | shareholder meeting; annual general meeting; AGM; annual meeting; shareholders meeting | Yearly meeting of company owners
Incentive trip | incentive event; sales incentive trip | Reward travel for top performers
Webinar | virtual event; hybrid event; virtual conference | Online event
Groundbreaking | groundbreaking ceremony | Marks the start of construction
Gallery opening | art show; art exhibition; exhibit opening | First showing of an art exhibit
`),
  definePrompt(
    {
      id: "ht-amenities", cluster: "HT",
      text: "Name an amenity or service a hotel offers its guests",
      clue: "amenit|perk|service|feature|offer|extra|free & hotel|guest|resort|lodging|traveler",
      optional: "service, free, complimentary, center, in-room, access",
    },
    `
#C
Pool | swimming pool; indoor pool; outdoor pool | On-site swimming
Free breakfast | breakfast; continental breakfast; complimentary breakfast | Morning meal included in the rate
Wi-Fi | wifi; internet; free wifi; wireless internet | Wireless internet access
Gym | fitness center; workout room; exercise room | Exercise equipment for guests
Room service | in-room dining | Meals delivered to the room
#A
Spa | massage; sauna; steam room | Massage and body treatments
Restaurant | on-site restaurant; dining | On-site dining
Toiletries | shampoo; soap; shampoo and conditioner; free toiletries | Soap, shampoo and similar supplies
Parking | free parking; parking garage | Space for guest vehicles
Television | TV; cable; flat screen TV; cable TV | In-room entertainment
#R
Hot tub | jacuzzi; whirlpool | Heated soaking pool
Airport shuttle | shuttle; shuttle service; free shuttle | Transport to and from the airport
Housekeeping | room cleaning; maid service; daily housekeeping | Daily room cleaning
Coffee maker | coffee; in-room coffee; keurig | In-room coffee setup
Bar | lounge; lobby bar; rooftop bar; minibar; mini bar | On-site drinks
Laundry service | laundry; dry cleaning; guest laundry | Washing and pressing of clothes
Mini fridge | refrigerator; microwave; fridge; mini-fridge | Small in-room refrigerator
Towels | robes; bathrobe; slippers; linens; robes and slippers | Bath and pool linens
Concierge | concierge service | Help with plans and bookings
#S
Business center | meeting rooms; conference room; meeting space | Computers, printers and work space
Valet parking | valet | Staff park guest cars
Air conditioning | AC; heating; climate control | In-room temperature control
Hair dryer | blow dryer; iron; iron and ironing board; ironing board | In-room grooming appliance
Luggage storage | bell service; bellhop; luggage assistance; baggage storage | Holding or carrying bags
Wake-up call | wake up calls; wakeup call; alarm clock | Morning phone alarm
Kids club | childcare; kids activities; game room; arcade; babysitting | Supervised children's activities
In-room safe | safe; safety deposit box; room safe | Secure storage for valuables
Vending machines | vending machine; ice machine; ice; snacks; gift shop | Self-service snacks and drinks
#I
Loyalty points | rewards program; loyalty program; rewards points | Points earned toward free nights
Pet-friendly rooms | pet friendly; pets allowed; dog park; pet amenities | Rooms that welcome animals
Golf course | golf; tennis court; tennis; tennis courts | On-site golf
Kitchenette | kitchen; in-room kitchen; full kitchen | Small in-room cooking area
Balcony | ocean view; view; patio | Private outdoor space
Private beach | beach access; beach; cabana; cabanas | Guest-only shoreline
#D
Electric vehicle charging | EV charging; EV charger; EV charging station; electric car charging | Charging stations for electric cars
Turndown service | turn down service; mint on the pillow; pillow mints; pillow chocolates | Evening bed preparation
Pillow menu | | Choice of pillow types
Mobile check-in | digital key; mobile key; keyless entry; express checkout; express check-out | Phone replaces the desk and key card
Executive lounge | club lounge; concierge lounge; club level | Members' lounge with food and drink
Bike rental | bikes; bicycle rental; free bikes; bicycles | Bicycles for guests
Accessible rooms | ADA room; roll-in shower; wheelchair access; accessibility | Rooms designed for guests with disabilities
Evening reception | wine hour; happy hour; managers reception | Free evening drinks and snacks
`),
  definePrompt(
    {
      id: "ht-food-service-types", cluster: "HT",
      text: "Name a type of restaurant or food-service operation",
      clue: "restaurant|food service|dining|eat|food & type|kind|style|format|place|operation|concept|service",
      optional: "restaurant, dining, service, food",
      dynamic: [rule("restaurant, bar, shop", "sushi, seafood, vegan, vegetarian, italian, mexican, chinese, thai, indian, ramen, noodle, burger, sandwich, donut, bagel, smoothie, bubble tea, salad, breakfast, brunch, barbecue, bbq, rooftop, tapas, oyster, burrito, greek, korean, mediterranean", "Specialty concept built on one cuisine or product.")],
    },
    `
#C
Fast food | quick service; quick-service restaurant; quick serve; QSR | Counter service, low price, high speed
Fine dining | upscale; formal dining; white tablecloth | Formal service, premium price
Casual dining | casual; full-service; full service restaurant; sit-down | Table service at moderate prices
Buffet | all you can eat; self-serve | Guests serve themselves
Cafe | coffee shop; coffeehouse; coffee house | Light meals and coffee
#A
Fast casual | fast-casual | Counter service with higher quality food
Food truck | food trucks; mobile food | Restaurant on wheels
Bar | pub; tavern; sports bar | Drinks with limited food
Diner | diners | Informal American menu, long hours
Pizzeria | pizza place; pizza shop; pizza | Pizza-focused restaurant
Catering | caterer; catering company | Food prepared for events off-site
#R
Steakhouse | steak house; chophouse | Specializes in beef
Cafeteria | school cafeteria; canteen; dining hall | Line service for institutions
Drive-thru | drive through; drive-through | Served without leaving the car
Bakery | bake shop; patisserie | Bread and pastries
Family-style | family style restaurant; family restaurant; family dining | Shared platters passed at the table
Food court | mall food court; food hall | Several vendors with shared seating
Ice cream shop | ice cream parlor; frozen yogurt shop; dessert shop | Frozen desserts
Deli | delicatessen; sandwich shop; sub shop | Sliced meats and sandwiches
Bistro | brasserie | Small, simple French-style restaurant
#S
Ethnic restaurant | international cuisine; themed cuisine | Cuisine of one culture
Theme restaurant | themed; theme; themed restaurant | Decor and show built around a concept
Pop-up restaurant | pop-up; popup | Temporary restaurant
Ghost kitchen | cloud kitchen; virtual restaurant; dark kitchen; delivery only | Delivery-only kitchen with no dining room
Room service | hotel restaurant; in-room dining | Meals delivered to hotel rooms
Takeout | take out; carryout; delivery; to-go | Food prepared to eat elsewhere
Concession stand | concessions; stadium food; snack bar | Simple food at events
Brewpub | brewery; gastropub; microbrewery | Restaurant that brews its own beer
Food cart | hot dog stand; street food; food stand; street vendor; hot dog cart | Small street vendor
#I
Drive-in | carhop | Food brought to parked cars
Vending | vending machine; automat | Unattended food sale
Teppanyaki | hibachi; hibachi grill; japanese steakhouse | Chef cooks at the table
Institutional food service | hospital food service; institutional; contract food service; on-site food service | Meals in hospitals, schools and prisons
Dinner theater | supper club; dinner show; dinner theatre | Meal with a live performance
Tea house | tea room; teahouse | Tea with light food
#D
Commissary | commissary kitchen; central kitchen; shared kitchen | Central kitchen supplying other outlets
Farm-to-table | farm to table restaurant | Ingredients bought directly from local farms
Omakase | tasting menu; chef's table; prix fixe | Chef selects each course
Conveyor belt sushi | kaiten sushi; revolving sushi; sushi train; sushi-go-round | Plates circulate past diners
Airline catering | in-flight catering; airline food; inflight meal | Meals prepared for flights
Meal kit | meal kit service; meal delivery kit; meal prep service | Measured ingredients to cook at home
Churrascaria | brazilian steakhouse; rodizio | Servers carve grilled meats at the table
`),
  definePrompt(
    {
      id: "ht-attractions", cluster: "HT",
      text: "Name a famous tourist attraction or landmark",
      clue: "attraction|landmark|destination|monument|place to visit|bucket list|sight|wonder & famous|touris|travel|world|visit|popular|place|vacation",
      optional: "the, national park",
      dynamic: [names("Busch Gardens, Six Flags, Dollywood, Hersheypark, SeaWorld, Legoland, Knott's Berry Farm, Corn Palace, Tower Bridge, Washington Monument, National Mall, Ellis Island, Brooklyn Bridge, Rockefeller Center, 9/11 Memorial, Metropolitan Museum of Art, Graceland, Fenway Park, Wrigley Field, Navy Pier, Willis Tower, Santa Monica Pier, Venice Beach, Rodeo Drive, Lake Tahoe, Zion, Arches, Glacier, Acadia, Everglades, Great Smoky Mountains, Denali, Waikiki Beach, Pearl Harbor, Mauna Loa, Old Faithful, Devils Tower, Crater Lake, Joshua Tree, Death Valley, Grand Teton, Rocky Mountain, Notre Dame, Arc de Triomphe, Champs-Elysees, Palace of Versailles, Mont Saint-Michel, Westminster Abbey, Trafalgar Square, Stonewall, Edinburgh Castle, Cliffs of Moher, Trevi Fountain, Vatican City, Sistine Chapel, St. Peter's Basilica, Pompeii, Grand Canal, Brandenburg Gate, Berlin Wall, Santorini, Blue Mosque, Hagia Sophia, Red Square, Saint Basil's Cathedral, Kremlin, Forbidden City, Terracotta Army, Tiananmen Square, Mount Fuji, Tokyo Tower, Shibuya Crossing, Petronas Towers, Marina Bay Sands, Mount Everest, Mount Kilimanjaro, Table Mountain, Victoria Falls, Sphinx, Easter Island, Iguazu Falls, Amazon Rainforest, Galapagos Islands, Uluru, CN Tower, Banff, Sydney Harbour Bridge, Ocean City, Bourbon Street, The Alhambra, Dubai Mall, Palm Jumeirah, Rock and Roll Hall of Fame, Pike Place Market, Fisherman's Wharf, Lombard Street, Griffith Observatory, Georgia Aquarium, World of Coca-Cola, Kennedy Space Center, Independence Hall, Liberty Bell, Plymouth Rock, Mount Vernon, Monticello, Colonial Williamsburg, River Walk, Vegas Sphere", "Well-known landmark or attraction.", undefined, 0.006)],
    },
    `
#C
Eiffel Tower | | Paris iron tower built for the 1889 World's Fair
Statue of Liberty | lady liberty | Gift from France in New York Harbor
Walt Disney World | disney world; magic kingdom; disney; epcot | Florida resort opened in 1971
Grand Canyon | | Arizona canyon carved by the Colorado River
Disneyland | | California park opened in 1955
#A
Times Square | | New York entertainment hub
Great Wall of China | great wall | Fortification stretching thousands of miles
Mount Rushmore | mt rushmore | South Dakota presidential carving
Empire State Building | | Art Deco New York skyscraper
Golden Gate Bridge | | San Francisco suspension bridge
Niagara Falls | | Waterfalls on the US–Canada border
#R
Colosseum | roman colosseum; coliseum | Ancient amphitheater in Rome
Universal Studios | universal orlando; universal | Movie-based theme parks
Yellowstone | yellowstone national park; old faithful | First US national park, 1872
Pyramids of Giza | egyptian pyramids; great pyramid; pyramids; great pyramids | Ancient tombs in Egypt
White House | the white house | US president's residence
Big Ben | elizabeth tower | London clock tower bell
Taj Mahal | | Marble mausoleum in Agra, India
Leaning Tower of Pisa | tower of pisa | Tilted Italian bell tower
Las Vegas Strip | vegas strip; the strip; las vegas | Casino corridor in Nevada
Hollywood Sign | hollywood; hollywood walk of fame | Los Angeles landmark
#S
Gateway Arch | st louis arch; the arch | 630-foot St. Louis monument
Space Needle | seattle space needle | Seattle tower from the 1962 World's Fair
Machu Picchu | | Inca citadel in Peru
The Louvre | louvre; louvre museum | Paris museum, home of the Mona Lisa
Lincoln Memorial |  | Washington, D.C. monument
Yosemite | yosemite national park | California park of granite cliffs
Buckingham Palace | | London home of the monarch
Burj Khalifa | | World's tallest building, in Dubai
Central Park | | 843-acre Manhattan park
The Bean | cloud gate; millennium park | Chicago's mirrored sculpture
Alcatraz | alcatraz island | Former island prison in San Francisco Bay
Sydney Opera House | | Australian performing arts center
#I
Stonehenge | | Prehistoric stone circle in England
French Quarter | bourbon street | Historic New Orleans district
Christ the Redeemer | | Statue above Rio de Janeiro
London Eye | | Giant observation wheel on the Thames
Tower of London |  | Historic castle holding the Crown Jewels
Alamo | the alamo | San Antonio mission and 1836 battle site
Smithsonian | smithsonian museum; smithsonian institution | World's largest museum complex
Great Barrier Reef | | Largest coral reef system, in Australia
Mall of America | | Minnesota mall with an indoor theme park
#D
Petra | | Rock-cut city in Jordan
Angkor Wat | | Temple complex in Cambodia
Sagrada Familia | la sagrada familia | Gaudí's basilica in Barcelona
Acropolis | parthenon | Ancient citadel in Athens
Chichen Itza | | Maya pyramid site in Mexico
Wall Drug |  | South Dakota roadside attraction famed for its signs
Neuschwanstein Castle | neuschwanstein | Bavarian castle that inspired Disney's
Biltmore Estate | biltmore | Vanderbilt mansion in Asheville
Hoover Dam | | Colorado River dam on the Nevada–Arizona line
Cedar Point |  | Ohio amusement park known for coasters
`),
  definePrompt(
    {
      id: "ht-travel-booking", cluster: "HT", level: "advanced",
      text: "Name a travel website, app or hospitality technology",
      clue: "travel|hotel|hospitality|book|reservation|trip & website|app|technolog|site|tool|software|online|platform|system|agency",
      optional: "app, website, technology, system",
      dynamic: [names("Grubhub, Tock, Apple Maps, Couchsurfing, Rome2Rio, Cloudbeds, MICROS, Vacasa, HomeAway, Momondo, CheapOair, Hotwire, Orbitz, StudentUniverse, Going, Roomkey, HotelTonight, Agoda, Trip.com, MakeMyTrip, eDreams, Cvent, Eventbrite, Square, SevenRooms, Instacart, Postmates, GasBuddy, AAA, Viator, GetYourGuide, Klook, Google Translate, Fandango, StubHub, Ticketmaster, Seamless, ChowNow, Outdoorsy, Hipcamp, Campspot, Recreation.gov, FlightAware, Flighty, LoungeBuddy, Rover, BlaBlaCar, Bolt, Grab, Didi, Lime, Bird, Costco Travel, Capital One Travel, Chase Travel, American Express Travel, Lonely Planet, Travelzoo, Groupon", "Travel or hospitality platform.", undefined, 0.006)],
    },
    `
#C
Expedia | | Online travel agency based in Seattle
Airbnb | air bnb | Home-sharing marketplace founded in 2008
Booking.com | booking | Amsterdam-based booking giant
Uber | uber eats | Ride-hailing app
Tripadvisor | trip advisor | Travel review site
#A
Hotels.com | | Hotel booking site owned by Expedia Group
Priceline | priceline.com | "Name Your Own Price" pioneer
Kayak | | Travel metasearch engine
Google Maps | google flights; google; google travel; google hotels | Navigation and trip search
Lyft | | US ride-hailing app
#R
VRBO | vacation rentals by owner | Whole-home rentals
Travelocity | | Early online agency with the Roaming Gnome
Yelp | | Crowd-sourced local reviews
OpenTable | open table | Restaurant reservations
DoorDash | door dash | Food delivery app
Trivago | | Hotel price comparison site
Mobile key | digital key; keyless entry; key card; mobile check-in; digital room key | Phone that unlocks the room
Self-service kiosk | kiosk; kiosks; check-in kiosk; self check-in | Self check-in screen
Point-of-sale system | POS; POS system; toast; toast pos | Records restaurant orders and payments
#S
Orbitz | | Online travel agency owned by Expedia Group
Hopper | | App that predicts fares
Skyscanner | sky scanner | Global flight comparison site
Property management system | PMS | Software that runs a hotel's operations
Chatbot | AI chatbot; AI concierge; virtual concierge; chatgpt | Automated guest messaging
Hotel brand app | marriott app; hilton app; airline app; marriott bonvoy; hilton honors app; hotel app | Loyalty app for booking and check-in
Waze |  | Crowd-sourced driving directions
Robots | robot; delivery robot; robot server; service robot | Machines that deliver items or meals
Smart room | smart thermostat; smart TV; voice assistant; alexa; in-room tablet | Guest controls room by voice or tablet
Resy |  | Restaurant reservation app
Turo | | Peer-to-peer car rental app
#I
Virtual reality tour | VR; virtual tour; virtual reality; augmented reality | Immersive preview of a property
Central reservation system | CRS; reservation system; online booking engine; booking engine | Controls rates and rooms across channels
Hostelworld | hostel world | Hostel booking site
QR code menu | QR codes; QR menu; digital menu; QR code | Scannable menu
Agoda | | Asia-focused booking site
Biometric scanning | facial recognition; biometrics; TSA PreCheck; clear; global entry | Identity check by face or fingerprint
#D
Global distribution system | GDS | Links suppliers to travel agents
Sabre | | GDS that grew from American Airlines
Amadeus | | Madrid-based GDS
Travelport | galileo; worldspan; apollo | Owner of Galileo and Worldspan GDS
Channel manager | siteminder; site minder | Syncs rates across booking sites
Oracle OPERA | opera pms; opera | Widely used hotel management system
TripIt | trip it | Itinerary organizer app
Revenue management system | ideas; duetto; rate shopper | Software that sets room prices
`),
];
