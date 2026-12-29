// Real API & verified nutrition integrations for NutriQuest
// - Zippopotam.us: US ZIP code -> City, State, Lat/Lon (no key required)
// - OpenStreetMap Overpass API: Real nearby restaurants by Lat/Lon (no key required)
// - Open Food Facts Search-a-licious: Live branded product/menu search (no key required)
// - USDA FoodData Central: Live nutrition search (uses DEMO_KEY; gracefully skipped on 429)
// - data.js + menus-data.js: Curated published menus + 10,000+ real branded items across 176 chains

(function () {
  const USDA_BASE = "https://api.nal.usda.gov/fdc/v1/foods/search";
  const OFF_SEARCH = "https://search.openfoodfacts.org/search";
  const OFF_FIELDS = "product_name,brands,nutriments,serving_size,quantity,ingredients_text,code";

  // Bump this whenever chain matching changes: cached menus from an older matcher
  // (e.g. a nearby spot that used to be matched to the wrong chain) are then ignored
  // and looked up again instead of being shown.
  const MENU_CACHE_VERSION = 2;

  // "Low Sugar": 5 g or less of total sugars per serving — the FDA "low" nutrient level.
  // Used for the Low Sugar tag (diet preference) and the free sugar filter's quick button.
  // Items with no published sugar value never get the tag and never pass a sugar filter.
  const LOW_SUGAR_MAX = 5;

  // All supported chain labels with normalized name match keys
  const CHAIN_DEFS = [
    { label: "McDonald's", keys: ["mcdonalds", "mcdonald"] },
    { label: "Burger King", keys: ["burger king"] },
    { label: "Wendy's", keys: ["wendys", "wendy"] },
    { label: "Taco Bell", keys: ["taco bell"] },
    { label: "Chipotle", keys: ["chipotle"] },
    { label: "Chick-fil-A", keys: ["chick fil a", "chickfila"] },
    { label: "Subway", keys: ["subway"] },
    { label: "Panera Bread", keys: ["panera", "panera bread"] },
    { label: "Starbucks", keys: ["starbucks", "starbuck"] },
    { label: "Panda Express", keys: ["panda express"] },
    { label: "KFC", keys: ["kfc", "kentucky fried chicken"] },
    { label: "Popeyes", keys: ["popeyes", "popeye"] },
    { label: "Domino's", keys: ["dominos", "domino"] },
    { label: "Pizza Hut", keys: ["pizza hut"] },
    { label: "Little Caesars", keys: ["little caesars", "little ceasers", "little caesar"] },
    { label: "Papa John's", keys: ["papa johns", "papa john"] },
    { label: "Culver's", keys: ["culvers", "culver"] },
    { label: "Dairy Queen", keys: ["dairy queen", "dq grill"] },
    { label: "Arby's", keys: ["arbys", "arby"] },
    { label: "Jimmy John's", keys: ["jimmy johns", "jimmy john"] },
    { label: "Jersey Mike's", keys: ["jersey mikes", "jersey mike"] },
    { label: "Five Guys", keys: ["five guys"] },
    { label: "Shake Shack", keys: ["shake shack"] },
    { label: "Whataburger", keys: ["whataburger"] },
    { label: "In-N-Out", keys: ["in n out"] },
    { label: "Jack in the Box", keys: ["jack in the box"] },
    { label: "Sonic", keys: ["sonic", "sonic drive in"] },
    { label: "Raising Cane's", keys: ["raising canes", "canes chicken", "raising cane"] },
    { label: "Wingstop", keys: ["wingstop"] },
    { label: "Buffalo Wild Wings", keys: ["buffalo wild wings", "bww", "buffalo wild wing"] },
    { label: "Chili's", keys: ["chilis", "chili grill", "chili"] },
    { label: "Olive Garden", keys: ["olive garden"] },
    { label: "Applebee's", keys: ["applebees", "applebee"] },
    { label: "IHOP", keys: ["ihop"] },
    { label: "Denny's", keys: ["dennys", "denny"] },
    { label: "Zaxby's", keys: ["zaxbys", "zaxby"] },
    { label: "Firehouse Subs", keys: ["firehouse subs", "firehouse"] },
    { label: "Qdoba", keys: ["qdoba"] },
    { label: "Moe's", keys: ["moes southwest", "moes"] },
    { label: "El Pollo Loco", keys: ["el pollo loco"] },
    { label: "Noodles & Company", keys: ["noodles company", "noodles and company"] },
    { label: "Sweetgreen", keys: ["sweetgreen"] },
    { label: "CAVA", keys: ["cava"] },
    { label: "Dunkin'", keys: ["dunkin"] },
    { label: "Hardee's", keys: ["hardees", "hardee"] },
    { label: "Carl's Jr.", keys: ["carls jr"] },
    { label: "Del Taco", keys: ["del taco"] },
    { label: "Potbelly", keys: ["potbelly", "potbelly sandwich work", "potbelly sandwich works"] },
    { label: "Schlotzsky's", keys: ["schlotzskys", "schlotzsky"] },
    { label: "McAlister's Deli", keys: ["mcalisters", "mcalister", "mcalisters deli"] },
    { label: "White Castle", keys: ["white castle"] },
    { label: "Steak 'n Shake", keys: ["steak n shake", "steak and shake"] },
    { label: "Cracker Barrel", keys: ["cracker barrel"] },
    { label: "Outback Steakhouse", keys: ["outback steakhouse", "outback"] },
    { label: "Papa Murphy's", keys: ["papa murphys", "papa murphy"] },
    { label: "Bojangles", keys: ["bojangles", "bojangle"] },
    { label: "BonChon Chicken", keys: ["bonchon chicken", "bonchon"] },
    { label: "Cupbop", keys: ["cupbop"] },
    { label: "Din Tai Fung", keys: ["din tai fung"] },
    { label: "L&L Hawaiian Barbecue", keys: ["l and l hawaiian barbecue", "l l hawaiian barbecue"] },
    { label: "Manchu Wok", keys: ["manchu wok"] },
    { label: "Ono Hawaiian BBQ", keys: ["ono hawaiian bbq"] },
    { label: "Pei Wei Asian Diner", keys: ["pei wei asian diner", "pei wei"] },
    { label: "Phở Hòa", keys: ["ph h a"] },
    { label: "Pick Up Stix", keys: ["pick up stix"] },
    { label: "Sarku Japan", keys: ["sarku japan"] },
    { label: "Yoshinoya", keys: ["yoshinoya"] },
    { label: "Au Bon Pain", keys: ["au bon pain"] },
    { label: "Auntie Anne's", keys: ["auntie anne", "auntie annes"] },
    { label: "Bruegger's Bagels", keys: ["brueggers bagel", "brueggers bagels"] },
    { label: "Cinnabon", keys: ["cinnabon"] },
    { label: "Cinnaholic", keys: ["cinnaholic"] },
    { label: "Crumbl Cookies", keys: ["crumbl cookie", "crumbl cookies", "crumbl"] },
    { label: "Daylight Donuts", keys: ["daylight donut", "daylight donuts"] },
    { label: "Duck Donuts", keys: ["duck donut", "duck donuts"] },
    { label: "Einstein Bros. Bagels", keys: ["einstein bros bagel", "einstein bros bagels"] },
    { label: "Golden Krust", keys: ["golden krust"] },
    { label: "Great American Cookies", keys: ["great american cookie", "great american cookies"] },
    { label: "Great Harvest Bread Company", keys: ["great harvest bread company", "great harvest bread co"] },
    { label: "Honey Dew Donuts", keys: ["honey dew donut", "honey dew donuts"] },
    { label: "Insomnia Cookies", keys: ["insomnia cookie", "insomnia cookies"] },
    { label: "Krispy Kreme", keys: ["krispy kreme"] },
    { label: "La Madeleine", keys: ["la madeleine"] },
    { label: "Le Pain Quotidien", keys: ["le pain quotidien"] },
    { label: "Mrs. Fields", keys: ["mrs field", "mrs fields"] },
    { label: "Pretzelmaker", keys: ["pretzelmaker"] },
    { label: "Shipley Do-Nuts", keys: ["shipley do nuts"] },
    { label: "Wetzel's Pretzels", keys: ["wetzels pretzel", "wetzels pretzels"] },
    { label: "Winchell's Donuts", keys: ["winchells donut", "winchells donuts"] },
    { label: "Yum-Yum Donuts", keys: ["yum yum donut", "yum yum donuts"] },
    { label: "7 Brew Coffee", keys: ["7 brew coffee", "7 brew"] },
    { label: "7 Leaves Cafe", keys: ["7 leaves cafe"] },
    { label: "Argo Tea", keys: ["argo tea"] },
    { label: "Biggby Coffee", keys: ["biggby coffee"] },
    { label: "Caribou Coffee", keys: ["caribou coffee"] },
    { label: "The Coffee Bean & Tea Leaf", keys: ["coffee bean and tea leaf", "coffee bean tea leaf", "the coffee bean and tea leaf", "the coffee bean tea leaf"] },
    { label: "Coffee Beanery", keys: ["coffee beanery"] },
    { label: "Dunn Brothers Coffee", keys: ["dunn brothers coffee"] },
    { label: "Dutch Bros. Coffee", keys: ["dutch bros coffee", "dutch bros"] },
    { label: "Gloria Jean's Coffees", keys: ["gloria jeans coffee", "gloria jeans coffees"] },
    { label: "Gregorys Coffee", keys: ["gregorys coffee"] },
    { label: "Heine Brothers'", keys: ["heine brother", "heine brothers"] },
    { label: "Intelligentsia Coffee & Tea", keys: ["intelligentsia coffee and tea", "intelligentsia coffee tea"] },
    { label: "It's Boba Time", keys: ["its boba time"] },
    { label: "Jamba", keys: ["jamba"] },
    { label: "Juice It Up!", keys: ["juice it up"] },
    { label: "Kung Fu Tea", keys: ["kung fu tea"] },
    { label: "Orange Julius", keys: ["orange juliu", "orange julius"] },
    { label: "Peet's Coffee", keys: ["peets coffee"] },
    { label: "Philz Coffee", keys: ["philz coffee"] },
    { label: "Planet Smoothie", keys: ["planet smoothie"] },
    { label: "Robeks", keys: ["robek", "robeks"] },
    { label: "Smoothie King", keys: ["smoothie king"] },
    { label: "Swig", keys: ["swig"] },
    { label: "Tim Hortons", keys: ["tim horton", "tim hortons"] },
    { label: "Tropical Smoothie Cafe", keys: ["tropical smoothie cafe"] },
    { label: "Boston Market", keys: ["boston market"] },
    { label: "Brown's Chicken & Pasta", keys: ["browns chicken and pasta", "browns chicken pasta"] },
    { label: "Bush's Chicken", keys: ["bushs chicken"] },
    { label: "Chester's International", keys: ["chesters international"] },
    { label: "Chicken Express", keys: ["chicken express"] },
    { label: "Chicken Salad Chick", keys: ["chicken salad chick"] },
    { label: "Church's Chicken", keys: ["churchs chicken", "churchs texas chicken"] },
    { label: "Cluck-U Chicken", keys: ["cluck u chicken"] },
    { label: "Dave's Hot Chicken", keys: ["daves hot chicken"] },
    { label: "Golden Chick", keys: ["golden chick"] },
    { label: "Grandy's", keys: ["grandy", "grandys"] },
    { label: "Guthrie's", keys: ["guthrie", "guthries"] },
    { label: "Harold's Chicken Shack", keys: ["harolds chicken shack"] },
    { label: "Hartz Chicken", keys: ["hartz chicken"] },
    { label: "Jollibee", keys: ["jollibee"] },
    { label: "Lee's Famous Recipe Chicken", keys: ["lees famous recipe chicken"] },
    { label: "Louisiana Famous Fried Chicken", keys: ["louisiana famous fried chicken"] },
    { label: "Maryland Fried Chicken", keys: ["maryland fried chicken"] },
    { label: "Pioneer Chicken", keys: ["pioneer chicken"] },
    { label: "Pollo Campero", keys: ["pollo campero"] },
    { label: "Pollo Tropical", keys: ["pollo tropical"] },
    { label: "Slim Chickens", keys: ["slim chicken", "slim chickens"] },
    { label: "Smithfield's Chicken 'N Bar-B-Q", keys: ["smithfields chicken n bar b q"] },
    { label: "Gold Star Chili", keys: ["gold star chili"] },
    { label: "Skyline Chili", keys: ["skyline chili"] },
    { label: "Andy's Frozen Custard", keys: ["andys frozen custard"] },
    { label: "Baskin-Robbins", keys: ["baskin robbin", "baskin robbins"] },
    { label: "Ben & Jerry's", keys: ["ben and jerry", "ben and jerrys", "ben jerry", "ben jerrys"] },
    { label: "Bruster's Ice Cream", keys: ["brusters ice cream"] },
    { label: "Carvel", keys: ["carvel"] },
    { label: "Cauldron Ice Cream", keys: ["cauldron ice cream"] },
    { label: "Cold Stone Creamery", keys: ["cold stone creamery"] },
    { label: "Fosters Freeze", keys: ["fosters freeze"] },
    { label: "Golden Spoon", keys: ["golden spoon"] },
    { label: "Graeter's", keys: ["graeter", "graeters"] },
    { label: "Häagen-Dazs", keys: ["h agen dazs"] },
    { label: "Handel's Homemade Ice Cream & Yogurt", keys: ["handels homemade ice cream and yogurt", "handels homemade ice cream yogurt", "handels homemade ice cream"] },
    { label: "Marble Slab Creamery", keys: ["marble slab creamery"] },
    { label: "Meadows Frozen Custard", keys: ["meadows frozen custard"] },
    { label: "Menchie's Frozen Yogurt", keys: ["menchies frozen yogurt", "menchie", "menchies"] },
    { label: "Oberweis Dairy", keys: ["oberweis dairy"] },
    { label: "Pinkberry", keys: ["pinkberry"] },
    { label: "Popbar", keys: ["popbar"] },
    { label: "Red Mango", keys: ["red mango"] },
    { label: "Rita's Italian Ice", keys: ["ritas italian ice"] },
    { label: "Sweet Frog", keys: ["sweet frog"] },
    { label: "Tastee-Freez", keys: ["tastee freez"] },
    { label: "TCBY", keys: ["tcby"] },
    { label: "Tropical Sno", keys: ["tropical sno"] },
    { label: "Tutti Frutti Frozen Yogurt", keys: ["tutti frutti frozen yogurt"] },
    { label: "Wanderlust Creamery", keys: ["wanderlust creamery"] },
    { label: "Whitey's Ice Cream", keys: ["whiteys ice cream"] },
    { label: "Yogen Früz", keys: ["yogen fr z"] },
    { label: "Yogurtland", keys: ["yogurtland"] },
    { label: "A&W", keys: ["a and w", "a w"] },
    { label: "Arctic Circle Restaurants", keys: ["arctic circle restaurant", "arctic circle restaurants"] },
    { label: "Back Yard Burgers", keys: ["back yard burger", "back yard burgers"] },
    { label: "Baker's Drive-Thru", keys: ["bakers drive thru"] },
    { label: "Frisch's Big Boy", keys: ["frischs big boy", "bobs big boy"] },
    { label: "Blake's Lotaburger", keys: ["blakes lotaburger"] },
    { label: "Braum's", keys: ["braum", "braums"] },
    { label: "Bumper's Drive-In", keys: ["bumpers drive in"] },
    { label: "Burger Street", keys: ["burger street"] },
    { label: "BurgerFi", keys: ["burgerfi"] },
    { label: "Burgerville", keys: ["burgerville"] },
    { label: "Checkers", keys: ["checker", "checkers", "rally", "rallys"] },
    { label: "Cheeburger Cheeburger", keys: ["cheeburger cheeburger"] },
    { label: "Cook Out", keys: ["cook out"] },
    { label: "Duchess", keys: ["duchess"] },
    { label: "Farmer Boys", keys: ["farmer boys"] },
    { label: "Fatburger", keys: ["fatburger"] },
    { label: "Freddy's Frozen Custard & Steakburgers", keys: ["freddys frozen custard and steakburger", "freddys frozen custard and steakburgers", "freddys frozen custard steakburger", "freddys frozen custard steakburgers", "freddys frozen custard"] },
    { label: "Fuddruckers", keys: ["fuddrucker", "fuddruckers"] },
    { label: "Good Times Burgers & Frozen Custard", keys: ["good times burgers and frozen custard", "good times burgers frozen custard"] },
    { label: "Griff's Hamburgers", keys: ["griffs hamburger", "griffs hamburgers"] },
    { label: "The Habit Burger Grill", keys: ["habit burger grill", "the habit burger grill"] },
    { label: "Hwy 55 Burgers Shakes & Fries", keys: ["hwy 55 burgers shakes and frie", "hwy 55 burgers shakes and fries", "hwy 55 burgers shakes frie", "hwy 55 burgers shakes fries"] },
    { label: "Jack's", keys: ["jack", "jacks"] },
    { label: "Krystal", keys: ["krystal"] },
    { label: "MidCity SmashedBurger", keys: ["midcity smashedburger"] },
    { label: "Milo's Hamburgers", keys: ["milos hamburger", "milos hamburgers"] },
    { label: "Mooyah", keys: ["mooyah"] },
    { label: "Nation's Giant Hamburgers", keys: ["nations giant hamburger", "nations giant hamburgers"] },
    { label: "Original Tommy's", keys: ["original tommy", "original tommys"] },
    { label: "Pal's", keys: ["pals"] },
    { label: "Smashburger", keys: ["smashburger"] },
    { label: "Spangles", keys: ["spangle", "spangles"] },
    { label: "Swensons", keys: ["swenson", "swensons"] },
    { label: "Umami Burger", keys: ["umami burger"] },
    { label: "Ward's", keys: ["ward", "wards"] },
    { label: "Wayback Burgers", keys: ["wayback burger", "wayback burgers"] },
    { label: "Zip's Drive-in", keys: ["zips drive in"] },
    { label: "Hot Dog on a Stick", keys: ["hot dog on a stick"] },
    { label: "James Coney Island", keys: ["james coney island"] },
    { label: "Nathan's Famous", keys: ["nathans famou", "nathans famous"] },
    { label: "Portillo's", keys: ["portillo", "portillos"] },
    { label: "Sneaky Pete's", keys: ["sneaky pete", "sneaky petes"] },
    { label: "Ted's Hot Dogs", keys: ["teds hot dogs"] },
    { label: "Wienerschnitzel", keys: ["wienerschnitzel"] },
    { label: "Daphne's Greek Cafe", keys: ["daphnes greek cafe"] },
    { label: "The Halal Guys", keys: ["halal guys", "the halal guys"] },
    { label: "Pita Pit", keys: ["pita pit"] },
    { label: "Taziki's Mediterranean Cafe", keys: ["tazikis mediterranean cafe"] },
    { label: "Zankou Chicken", keys: ["zankou chicken"] },
    { label: "Baja Fresh", keys: ["baja fresh"] },
    { label: "Cafe Rio", keys: ["cafe rio"] },
    { label: "California Tortilla", keys: ["california tortilla"] },
    { label: "El Taco Tote", keys: ["el taco tote"] },
    { label: "Fuzzy's Taco Shop", keys: ["fuzzys taco shop"] },
    { label: "Green/Red Burrito", keys: ["green red burrito"] },
    { label: "La Bamba Mexican Restaurant", keys: ["la bamba mexican restaurant"] },
    { label: "La Salsa", keys: ["la salsa"] },
    { label: "Mighty Taco", keys: ["mighty taco"] },
    { label: "Pancheros Mexican Grill", keys: ["pancheros mexican grill", "panchero", "pancheros"] },
    { label: "Rubio's Coastal Grill", keys: ["rubios coastal grill"] },
    { label: "Salsarita's Fresh Mexican Grill", keys: ["salsaritas fresh mexican grill", "salsarita", "salsaritas"] },
    { label: "Taco Bueno", keys: ["taco bueno"] },
    { label: "Taco Cabana", keys: ["taco cabana"] },
    { label: "Taco del Mar", keys: ["taco del mar"] },
    { label: "Tacos El Cuñado", keys: ["tacos el cu ado"] },
    { label: "Taco John's", keys: ["taco john", "taco johns"] },
    { label: "Taco Mayo", keys: ["taco mayo"] },
    { label: "Taco Palenque", keys: ["taco palenque"] },
    { label: "Taco Time", keys: ["taco time"] },
    { label: "Taco Villa", keys: ["taco villa"] },
    { label: "Tijuana Flats", keys: ["tijuana flat", "tijuana flats"] },
    { label: "Wahoo's Fish Taco", keys: ["wahoos fish taco"] },
    { label: "Zantigo", keys: ["zantigo"] },
    { label: "America's Incredible Pizza Company", keys: ["americas incredible pizza company"] },
    { label: "Big Mama's & Papa's Pizzeria", keys: ["big mamas and papas pizzeria", "big mamas papas pizzeria"] },
    { label: "Blackjack Pizza", keys: ["blackjack pizza"] },
    { label: "Blaze Pizza", keys: ["blaze pizza"] },
    { label: "Cicis", keys: ["cici", "cicis"] },
    { label: "D.P. Dough", keys: ["d p dough"] },
    { label: "Donatos Pizza", keys: ["donatos pizza"] },
    { label: "East of Chicago Pizza", keys: ["east of chicago pizza"] },
    { label: "Fazoli's", keys: ["fazoli", "fazolis"] },
    { label: "Fox's Pizza Den", keys: ["foxs pizza den"] },
    { label: "Frank Pepe's", keys: ["frank pepe", "frank pepes"] },
    { label: "Gino's East", keys: ["ginos east"] },
    { label: "Gino's Pizza and Spaghetti", keys: ["ginos pizza and spaghetti"] },
    { label: "Giordano's", keys: ["giordano", "giordanos"] },
    { label: "Godfather's Pizza", keys: ["godfathers pizza"] },
    { label: "Grotto Pizza", keys: ["grotto pizza"] },
    { label: "Happy's Pizza", keys: ["happys pizza"] },
    { label: "Happy Joe's", keys: ["happy joes"] },
    { label: "Hungry Howie's Pizza", keys: ["hungry howies pizza", "hungry howie", "hungry howies"] },
    { label: "Hunt Brothers Pizza", keys: ["hunt brothers pizza"] },
    { label: "Imo's Pizza", keys: ["imos pizza"] },
    { label: "Jet's Pizza", keys: ["jets pizza"] },
    { label: "Ledo Pizza", keys: ["ledo pizza"] },
    { label: "Lou Malnati's", keys: ["lou malnati", "lou malnatis"] },
    { label: "Marco's Pizza", keys: ["marcos pizza"] },
    { label: "Mazzio's", keys: ["mazzio", "mazzios"] },
    { label: "MOD Pizza", keys: ["mod pizza"] },
    { label: "Monical's Pizza", keys: ["monicals pizza"] },
    { label: "Mountain Mike's Pizza", keys: ["mountain mikes pizza"] },
    { label: "Mr. Gatti's Pizza", keys: ["mr gattis pizza"] },
    { label: "Papa Gino's", keys: ["papa gino", "papa ginos"] },
    { label: "Pieology", keys: ["pieology"] },
    { label: "Pizza Inn", keys: ["pizza inn"] },
    { label: "Pizza Patrón", keys: ["pizza patr n"] },
    { label: "Pizza Ranch", keys: ["pizza ranch"] },
    { label: "Pizzeria Regina", keys: ["pizzeria regina"] },
    { label: "Round Table Pizza", keys: ["round table pizza"] },
    { label: "Sbarro", keys: ["sbarro"] },
    { label: "Uncle Maddio's Pizza Joint", keys: ["uncle maddios pizza joint"] },
    { label: "We, the Pizza", keys: ["we the pizza"] },
    { label: "Chopt", keys: ["chopt"] },
    { label: "Just Salad", keys: ["just salad"] },
    { label: "Loving Hut", keys: ["loving hut"] },
    { label: "Native Foods Cafe", keys: ["native foods cafe"] },
    { label: "Mixt Greens", keys: ["mixt green", "mixt greens"] },
    { label: "Mr.Charlie's", keys: ["mr charlie", "mr charlies"] },
    { label: "Next Level Burger", keys: ["next level burger"] },
    { label: "Saladworks", keys: ["saladwork", "saladworks"] },
    { label: "Veggie Grill", keys: ["veggie grill"] },
    { label: "WaBa Grill", keys: ["waba grill"] },
    { label: "Amato's", keys: ["amato", "amatos"] },
    { label: "Atlanta Bread Company", keys: ["atlanta bread company"] },
    { label: "Biscuitville", keys: ["biscuitville"] },
    { label: "Blimpie", keys: ["blimpie"] },
    { label: "Capriotti's", keys: ["capriotti", "capriottis"] },
    { label: "Charleys Philly Steaks", keys: ["charleys philly steak", "charleys philly steaks", "charleys cheesesteak", "charleys cheesesteaks"] },
    { label: "Corner Bakery Cafe", keys: ["corner bakery cafe"] },
    { label: "Così", keys: ["cos"] },
    { label: "Cousins Subs", keys: ["cousins subs"] },
    { label: "D'Angelo Grilled Sandwiches", keys: ["dangelo grilled sandwiche", "dangelo grilled sandwiches"] },
    { label: "DiBella's", keys: ["dibella", "dibellas"] },
    { label: "Earl of Sandwich", keys: ["earl of sandwich"] },
    { label: "Eegee's", keys: ["eegee", "eegees"] },
    { label: "Erbert & Gerbert's", keys: ["erbert and gerbert", "erbert and gerberts", "erbert gerbert", "erbert gerberts"] },
    { label: "Great Wraps", keys: ["great wrap", "great wraps"] },
    { label: "The Honey Baked Ham Company", keys: ["honey baked ham company", "the honey baked ham company"] },
    { label: "Jason's Deli", keys: ["jasons deli"] },
    { label: "Jerry's Subs & Pizza", keys: ["jerrys subs and pizza", "jerrys subs pizza"] },
    { label: "Kelly's Roast Beef", keys: ["kellys roast beef"] },
    { label: "Lee's Sandwiches", keys: ["lees sandwiche", "lees sandwiches"] },
    { label: "Lenny's Grill & Sub", keys: ["lennys grill and sub", "lennys grill sub", "lennys grill and subs", "lennys grill subs"] },
    { label: "Lion's Choice", keys: ["lions choice"] },
    { label: "Maid-Rite", keys: ["maid rite"] },
    { label: "Mendocino Farms", keys: ["mendocino farm", "mendocino farms"] },
    { label: "Miami Grill", keys: ["miami grill"] },
    { label: "Milio's", keys: ["milio", "milios"] },
    { label: "Newk's Eatery", keys: ["newks eatery"] },
    { label: "Paris Baguette", keys: ["paris baguette"] },
    { label: "Penn Station East Coast Subs", keys: ["penn station east coast subs"] },
    { label: "Port of Subs", keys: ["port of subs"] },
    { label: "Pret a Manger", keys: ["pret a manger"] },
    { label: "Primo Hoagies", keys: ["primo hoagie", "primo hoagies"] },
    { label: "Quiznos", keys: ["quizno", "quiznos"] },
    { label: "Rax", keys: ["rax"] },
    { label: "Roy Rogers Restaurants", keys: ["roy rogers restaurant", "roy rogers restaurants"] },
    { label: "Runza", keys: ["runza"] },
    { label: "Sandella's Flatbread Café", keys: ["sandellas flatbread caf"] },
    { label: "Steak Escape", keys: ["steak escape"] },
    { label: "Togo's", keys: ["togo", "togos"] },
    { label: "Tubby's", keys: ["tubby", "tubbys"] },
    { label: "Tudor's Biscuit World", keys: ["tudors biscuit world"] },
    { label: "Which Wich?", keys: ["which wich"] },
    { label: "Ike's Love & Sandwiches", keys: ["ikes love and sandwiche", "ikes love and sandwiches", "ikes love sandwiche", "ikes love sandwiches"] },
    { label: "Arthur Treacher's", keys: ["arthur treacher", "arthur treachers"] },
    { label: "Captain D's", keys: ["captain ds", "captain ds seafood kitchen"] },
    { label: "H. Salt Esq. Fish & Chips", keys: ["h salt esq fish and chip", "h salt esq fish and chips", "h salt esq fish chip", "h salt esq fish chips"] },
    { label: "Long John Silver's", keys: ["long john silver", "long john silvers"] },
    { label: "Bakers Square", keys: ["bakers square"] },
    { label: "Beef O'Brady's", keys: ["beef obrady", "beef obradys"] },
    { label: "Bennigan's", keys: ["bennigan", "bennigans"] },
    { label: "BJ's Restaurant", keys: ["bjs restaurant"] },
    { label: "Black Bear Diner", keys: ["black bear diner"] },
    { label: "Bob Evans Restaurant", keys: ["bob evans restaurant", "bob evan", "bob evans"] },
    { label: "Boomarang Diner", keys: ["boomarang diner"] },
    { label: "Cheddar's Scratch Kitchen", keys: ["cheddars scratch kitchen"] },
    { label: "The Cheesecake Factory", keys: ["cheesecake factory", "the cheesecake factory"] },
    { label: "Coco's Bakery", keys: ["cocos bakery"] },
    { label: "Cooper's Hawk Winery & Restaurant", keys: ["coopers hawk winery and restaurant", "coopers hawk winery restaurant"] },
    { label: "Copeland's", keys: ["copeland", "copelands"] },
    { label: "Del Frisco's Grille", keys: ["del friscos grille"] },
    { label: "Friendly's", keys: ["friendly", "friendlys"] },
    { label: "Golden Corral", keys: ["golden corral"] },
    { label: "Gordon Biersch Brewery Restaurant", keys: ["gordon biersch brewery restaurant"] },
    { label: "Ground Round", keys: ["ground round"] },
    { label: "Hard Rock Cafe", keys: ["hard rock cafe"] },
    { label: "Hash House A Go Go", keys: ["hash house a go go"] },
    { label: "Hooters", keys: ["hooter", "hooters"] },
    { label: "Houlihan's", keys: ["houlihan", "houlihans"] },
    { label: "Houston's Restaurant", keys: ["houstons restaurant"] },
    { label: "Huddle House", keys: ["huddle house"] },
    { label: "J. Alexander's", keys: ["j alexander", "j alexanders"] },
    { label: "Karl Strauss Brewing Company", keys: ["karl strauss brewing company"] },
    { label: "Lazy Dog Restaurant & Bar", keys: ["lazy dog restaurant and bar", "lazy dog restaurant bar"] },
    { label: "Max & Erma's", keys: ["max and erma", "max and ermas", "max erma", "max ermas"] },
    { label: "Marie Callender's", keys: ["marie callender", "marie callenders"] },
    { label: "Metro Diner", keys: ["metro diner"] },
    { label: "Norm's", keys: ["norm", "norms"] },
    { label: "The Original Pancake House", keys: ["original pancake house", "the original pancake house"] },
    { label: "Perkins Restaurant and Bakery", keys: ["perkins restaurant and bakery", "perkin", "perkins"] },
    { label: "Planet Hollywood", keys: ["planet hollywood"] },
    { label: "Pokeworks", keys: ["pokework", "pokeworks"] },
    { label: "Rainforest Cafe", keys: ["rainforest cafe"] },
    { label: "Rock Bottom Restaurant & Brewery", keys: ["rock bottom restaurant and brewery", "rock bottom restaurant brewery"] },
    { label: "Ruby Tuesday", keys: ["ruby tuesday"] },
    { label: "Ruby's Diner", keys: ["rubys diner"] },
    { label: "Russ' Restaurants", keys: ["russ restaurant", "russ restaurants"] },
    { label: "Rusty Bucket Restaurant & Tavern", keys: ["rusty bucket restaurant and tavern", "rusty bucket restaurant tavern"] },
    { label: "Seasons 52", keys: ["seasons 52"] },
    { label: "Shari's Cafe & Pies", keys: ["sharis cafe and pies", "sharis cafe pies"] },
    { label: "Shoney's", keys: ["shoney", "shoneys"] },
    { label: "Ted's Montana Grill", keys: ["teds montana grill"] },
    { label: "TGI Fridays", keys: ["tgi friday", "tgi fridays"] },
    { label: "Village Inn", keys: ["village inn"] },
    { label: "Waffle House", keys: ["waffle house"] },
    { label: "Benihana", keys: ["benihana"] },
    { label: "Gen Korean BBQ", keys: ["gen korean bbq"] },
    { label: "HuHot Mongolian Grill", keys: ["huhot mongolian grill"] },
    { label: "Kona Grill", keys: ["kona grill"] },
    { label: "Manila Sunset", keys: ["manila sunset"] },
    { label: "Nobu", keys: ["nobu"] },
    { label: "P.F. Chang's China Bistro", keys: ["p f changs china bistro", "p f chang", "p f changs"] },
    { label: "Roy's", keys: ["roys"] },
    { label: "Bar Louie", keys: ["bar louie"] },
    { label: "HopCat", keys: ["hopcat"] },
    { label: "Miller's Ale House", keys: ["millers ale house"] },
    { label: "Twin Peaks", keys: ["twin peak", "twin peaks"] },
    { label: "Yard House", keys: ["yard house"] },
    { label: "Bill Miller Bar-B-Q", keys: ["bill miller bar b q"] },
    { label: "Dickey's Barbecue Pit", keys: ["dickeys barbecue pit"] },
    { label: "Famous Dave's", keys: ["famous dave", "famous daves"] },
    { label: "Lucille's Smokehouse Bar-B-Que", keys: ["lucilles smokehouse bar b que"] },
    { label: "Pappas Bar-B-Q", keys: ["pappas bar b q"] },
    { label: "Red Hot & Blue", keys: ["red hot and blue", "red hot blue"] },
    { label: "Rocklands Barbeque and Grilling Company", keys: ["rocklands barbeque and grilling company"] },
    { label: "Shane's Rib Shack", keys: ["shanes rib shack"] },
    { label: "Mission BBQ", keys: ["mission bbq"] },
    { label: "Sonny Bryan's Smokehouse", keys: ["sonny bryans smokehouse"] },
    { label: "Sonny's BBQ", keys: ["sonnys bbq"] },
    { label: "Tony Roma's", keys: ["tony roma", "tony romas"] },
    { label: "First Watch", keys: ["first watch"] },
    { label: "Luby's", keys: ["luby", "lubys"] },
    { label: "MCL Restaurant & Bakery", keys: ["mcl restaurant and bakery", "mcl restaurant bakery"] },
    { label: "Piccadilly", keys: ["piccadilly"] },
    { label: "Bahama Breeze", keys: ["bahama breeze"] },
    { label: "Jimmy Buffett's Margaritaville", keys: ["jimmy buffetts margaritaville"] },
    { label: "Gus's World Famous Fried Chicken", keys: ["guss world famous fried chicken"] },
    { label: "Hurricane Grill & Wings", keys: ["hurricane grill and wing", "hurricane grill and wings", "hurricane grill wing", "hurricane grill wings"] },
    { label: "WingHouse Bar & Grill", keys: ["winghouse bar and grill", "winghouse bar grill"] },
    { label: "The Melting Pot", keys: ["melting pot", "the melting pot"] },
    { label: "Mimi's Cafe", keys: ["mimis cafe"] },
    { label: "Olga's Kitchen", keys: ["olgas kitchen"] },
    { label: "Ford's Garage", keys: ["fords garage"] },
    { label: "Islands", keys: ["islands", "islands restaurant", "islands fine burgers"] },
    { label: "Johnny Rockets", keys: ["johnny rocket", "johnny rockets"] },
    { label: "Red Robin", keys: ["red robin"] },
    { label: "Wahlburgers", keys: ["wahlburger", "wahlburgers"] },
    { label: "Chevys Fresh Mex", keys: ["chevys fresh mex"] },
    { label: "Chuy's", keys: ["chuy", "chuys"] },
    { label: "El Cholo", keys: ["el cholo"] },
    { label: "El Torito", keys: ["el torito"] },
    { label: "Pappasito's Cantina", keys: ["pappasitos cantina"] },
    { label: "Brio Tuscan Grill", keys: ["brio tuscan grill"] },
    { label: "Buca di Beppo", keys: ["buca di beppo"] },
    { label: "California Pizza Kitchen", keys: ["california pizza kitchen"] },
    { label: "Carrabba's Italian Grill", keys: ["carrabbas italian grill"] },
    { label: "Johnny Carino's", keys: ["johnny carino", "johnny carinos"] },
    { label: "Maggiano's Little Italy", keys: ["maggianos little italy"] },
    { label: "The Old Spaghetti Factory", keys: ["old spaghetti factory", "the old spaghetti factory"] },
    { label: "Romano's Macaroni Grill", keys: ["romanos macaroni grill"] },
    { label: "Valentino's", keys: ["valentino", "valentinos"] },
    { label: "Bertucci's", keys: ["bertucci", "bertuccis"] },
    { label: "LaRosa's Pizzeria", keys: ["larosas pizzeria"] },
    { label: "Mellow Mushroom", keys: ["mellow mushroom"] },
    { label: "Old Chicago Pizza & Taproom", keys: ["old chicago pizza and taproom", "old chicago pizza taproom"] },
    { label: "Rosati's", keys: ["rosati", "rosatis"] },
    { label: "Rotolo's Pizzeria", keys: ["rotolos pizzeria"] },
    { label: "Shakey's Pizza", keys: ["shakeys pizza"] },
    { label: "Uno Pizzeria & Grill", keys: ["uno pizzeria and grill", "uno pizzeria grill"] },
    { label: "Earth Burger", keys: ["earth burger"] },
    { label: "Souper Salad", keys: ["souper salad"] },
    { label: "The Boiling Crab", keys: ["boiling crab", "the boiling crab"] },
    { label: "Bonefish Grill", keys: ["bonefish grill"] },
    { label: "Bubba Gump Shrimp Company", keys: ["bubba gump shrimp company"] },
    { label: "Eddie V's Prime Seafood", keys: ["eddie vs prime seafood"] },
    { label: "Joe's Crab Shack", keys: ["joes crab shack"] },
    { label: "The Kickin' Crab", keys: ["kickin crab", "the kickin crab"] },
    { label: "Landry's Seafood", keys: ["landrys seafood"] },
    { label: "Legal Sea Foods", keys: ["legal sea food", "legal sea foods"] },
    { label: "McCormick & Schmick's", keys: ["mccormick and schmick", "mccormick and schmicks", "mccormick schmick", "mccormick schmicks"] },
    { label: "Ocean Prime", keys: ["ocean prime"] },
    { label: "Pappadeaux Seafood Kitchen", keys: ["pappadeaux seafood kitchen"] },
    { label: "Red Lobster", keys: ["red lobster"] },
    { label: "Black Angus Steakhouse", keys: ["black angus steakhouse"] },
    { label: "The Capital Grille", keys: ["capital grille", "the capital grille"] },
    { label: "Claim Jumper", keys: ["claim jumper"] },
    { label: "Del Frisco's Double Eagle Steakhouse", keys: ["del friscos double eagle steakhouse"] },
    { label: "Fleming's Prime Steakhouse & Wine Bar", keys: ["flemings prime steakhouse and wine bar", "flemings prime steakhouse wine bar"] },
    { label: "Fogo de Chão", keys: ["fogo de ch o"] },
    { label: "Logan's Roadhouse", keys: ["logans roadhouse"] },
    { label: "LongHorn Steakhouse", keys: ["longhorn steakhouse"] },
    { label: "Montana Mike's", keys: ["montana mike", "montana mikes"] },
    { label: "Morton's The Steakhouse", keys: ["mortons the steakhouse"] },
    { label: "The Palm", keys: ["palm", "the palm"] },
    { label: "Ponderosa", keys: ["ponderosa"] },
    { label: "Ruth's Chris Steak House", keys: ["ruths chris steak house"] },
    { label: "Saltgrass Steak House", keys: ["saltgrass steak house"] },
    { label: "Sizzler", keys: ["sizzler"] },
    { label: "Stonefire Grill", keys: ["stonefire grill"] },
    { label: "Texas de Brazil", keys: ["texas de brazil"] },
    { label: "Texas Roadhouse", keys: ["texas roadhouse"] },
    { label: "Western Sizzlin'", keys: ["western sizzlin"] },
    { label: "Chuck E. Cheese", keys: ["chuck e cheese"] },
    { label: "Dave & Busters", keys: ["dave and buster", "dave and busters", "dave buster", "dave busters"] },
    { label: "Peter Piper Pizza", keys: ["peter piper pizza"] },
    { label: "Round1 Bowling & Amusement", keys: ["round1 bowling amusement", "round1 bowling and amusement"] },
    { label: "Topgolf", keys: ["topgolf"] },
    { label: "Barberitos", keys: ["barberito", "barberitos"] },
    { label: "Captain D's Seafood Kitchen", keys: ["captain ds seafood kitchen"] },
    { label: "Carino's Italian", keys: ["carinos italian"] },
    { label: "Chester's", keys: ["chester", "chesters"] },
    { label: "El Chico", keys: ["el chico"] },
    { label: "Five Daughters Bakery", keys: ["five daughters bakery"] },
    { label: "Green Burrito", keys: ["green burrito"] },
    { label: "Hot 'n Now", keys: ["hot n now"] },
    { label: "The Human Bean", keys: ["human bean", "the human bean"] },
    { label: "Jim's Restaurants", keys: ["jims restaurant", "jims restaurants"] },
    { label: "Kewpee", keys: ["kewpee"] },
    { label: "King's Seafood Company", keys: ["kings seafood company"] },
    { label: "Krispy Krunchy Chicken", keys: ["krispy krunchy chicken"] },
    { label: "LaMar's Donuts", keys: ["lamars donut", "lamars donuts"] },
    { label: "Mister Donut", keys: ["mister donut"] },
    { label: "MrBeast Burger", keys: ["mrbeast burger"] },
    { label: "Mrs. Winner's Chicken & Biscuits", keys: ["mrs winners chicken and biscuit", "mrs winners chicken and biscuits", "mrs winners chicken biscuit", "mrs winners chicken biscuits"] },
    { label: "On the Border Mexican Grill & Cantina", keys: ["on the border mexican grill and cantina", "on the border mexican grill cantina"] },
    { label: "Penguin Point", keys: ["penguin point"] },
    { label: "Potbelly Sandwich Works", keys: ["potbelly sandwich work", "potbelly sandwich works"] },
    { label: "Salad and Go", keys: ["salad and go"] },
    { label: "Seattle's Best Coffee", keys: ["seattles best coffee"] },
    { label: "Spaghetti Warehouse", keys: ["spaghetti warehouse"] },
    { label: "Stir Crazy", keys: ["stir crazy"] },
    { label: "SuperDeluxe", keys: ["superdeluxe"] },
    { label: "Swensen's", keys: ["swensen", "swensens"] },
    { label: "Taco Tico", keys: ["taco tico"] },
    { label: "Top Pot Doughnuts", keys: ["top pot doughnut", "top pot doughnuts"] },
    { label: "Voodoo Doughnut", keys: ["voodoo doughnut"] },
    { label: "Wolfgang's Steakhouse", keys: ["wolfgangs steakhouse"] },
    { label: "Zippy's", keys: ["zippy", "zippys"] },
    { label: "Detroit Wing Company", keys: ["detroit wing company", "detroit wing co", "detroit wing"] },
    { label: "The Counter", keys: ["the counter", "counter burger", "the counter burger"] },
    { label: "Elevation Burger", keys: ["elevation burger"] },
    { label: "Huey Magoo's", keys: ["huey magoo", "huey magoos"] },
    { label: "PDQ", keys: ["pdq chicken", "pdq"] },
    { label: "Your Pie", keys: ["your pie"] },
    { label: "&pizza", keys: ["andpizza", "and pizza"] },
    { label: "Casey's Pizza", keys: ["caseys pizza", "caseys general store", "caseys"] },
    { label: "Torchy's Tacos", keys: ["torchys taco", "torchys tacos"] },
    { label: "Costa Vida", keys: ["costa vida"] },
    { label: "Freebirds World Burrito", keys: ["freebirds world burrito", "freebirds"] },
    { label: "Illegal Pete's", keys: ["illegal pete", "illegal petes"] },
    { label: "Velvet Taco", keys: ["velvet taco"] },
    { label: "Primanti Bros.", keys: ["primanti bros", "primanti brothers"] },
    { label: "Cheba Hut", keys: ["cheba hut"] },
    { label: "Freshii", keys: ["freshii"] },
    { label: "DIG", keys: ["dig inn", "dig"] },
    { label: "Tender Greens", keys: ["tender greens"] },
    { label: "Flower Child", keys: ["flower child"] },
    { label: "CoreLife Eatery", keys: ["corelife eatery", "corelife"] },
    { label: "Fresh Kitchen", keys: ["fresh kitchen"] },
    { label: "Roti", keys: ["roti", "roti modern mediterranean"] },
    { label: "Simply Salad", keys: ["simply salad"] },
    { label: "Green District", keys: ["green district"] },
    { label: "Bolay", keys: ["bolay"] },
    { label: "Naf Naf Grill", keys: ["naf naf grill", "naf naf"] },
    { label: "The Simple Greek", keys: ["simple greek", "the simple greek"] },
    { label: "Vitality Bowls", keys: ["vitality bowl", "vitality bowls"] },
    { label: "Crisp & Green", keys: ["crisp and green", "crisp green"] },
    { label: "Teriyaki Madness", keys: ["teriyaki madness"] },
    { label: "Genghis Grill", keys: ["genghis grill"] },
    { label: "Bibibop Asian Grill", keys: ["bibibop asian grill", "bibibop"] },
    { label: "Wow Bao", keys: ["wow bao"] },
    { label: "Tokyo Joe's", keys: ["tokyo joes"] },
    { label: "Poké Bar", keys: ["poke bar"] },
    { label: "JINYA Ramen Bar", keys: ["jinya ramen bar", "jinya"] },
    { label: "Kura Sushi", keys: ["kura sushi"] },
    { label: "KPOT Korean BBQ", keys: ["kpot korean bbq", "kpot"] },
    { label: "Another Broken Egg Cafe", keys: ["another broken egg cafe", "another broken egg"] },
    { label: "Snooze, an A.M. Eatery", keys: ["snooze an a m eatery", "snooze an am eatery", "snooze"] },
    { label: "Tous les Jours", keys: ["tous les jour", "tous les jours"] },
    { label: "Breadsmith", keys: ["breadsmith"] },
    { label: "Nothing Bundt Cakes", keys: ["nothing bundt cake", "nothing bundt cakes"] },
    { label: "Orange Leaf", keys: ["orange leaf", "orange leaf frozen yogurt"] },
    { label: "Jeremiah's Italian Ice", keys: ["jeremiahs italian ice", "jeremiahs"] },
    { label: "Jeni's Splendid Ice Creams", keys: ["jenis splendid ice creams", "jenis splendid ice cream", "jenis ice creams", "jenis"] },
    { label: "Scooter's Coffee", keys: ["scooters coffee", "scooters"] },
    { label: "Black Rock Coffee Bar", keys: ["black rock coffee bar", "black rock coffee"] },
    { label: "Gong cha", keys: ["gong cha"] }
  ];

  // Category each user-curated chain belongs to (label -> category); powers category search on the Location page.
  const CHAIN_CATEGORIES = {
    "Panda Express": "Asian & international",
    "Culver's": "Burgers & American food",
    "Dairy Queen": "Burgers & American food",
    "Jimmy John's": "Sandwiches & wraps",
    "Jersey Mike's": "Sandwiches & wraps",
    "Whataburger": "Burgers & American food",
    "Raising Cane's": "Chicken & wings",
    "Wingstop": "Chicken & wings",
    "Buffalo Wild Wings": "Chicken & wings",
    "Zaxby's": "Chicken & wings",
    "Firehouse Subs": "Sandwiches & wraps",
    "Qdoba": "Mexican & Latin",
    "Moe's": "Mexican & Latin",
    "El Pollo Loco": "Chicken & wings",
    "Noodles & Company": "Asian & international",
    "Sweetgreen": "Salads, bowls & healthy-focused",
    "CAVA": "Salads, bowls & healthy-focused",
    "Del Taco": "Mexican & Latin",
    "Potbelly": "Sandwiches & wraps",
    "Schlotzsky's": "Sandwiches & wraps",
    "McAlister's Deli": "Sandwiches & wraps",
    "White Castle": "Burgers & American food",
    "Steak 'n Shake": "Burgers & American food",
    "Papa Murphy's": "Pizza",
    "Bojangles": "Chicken & wings",
    "BonChon Chicken": "Asian & international",
    "Pei Wei Asian Diner": "Asian & international",
    "Sarku Japan": "Asian & international",
    "Yoshinoya": "Asian & international",
    "Auntie Anne's": "Desserts, ice cream & drinks",
    "Bruegger's Bagels": "Breakfast, brunch & bakery",
    "Cinnabon": "Desserts, ice cream & drinks",
    "Crumbl Cookies": "Desserts, ice cream & drinks",
    "Duck Donuts": "Breakfast, brunch & bakery",
    "Einstein Bros. Bagels": "Breakfast, brunch & bakery",
    "Great Harvest Bread Company": "Breakfast, brunch & bakery",
    "Insomnia Cookies": "Desserts, ice cream & drinks",
    "Le Pain Quotidien": "Breakfast, brunch & bakery",
    "Wetzel's Pretzels": "Desserts, ice cream & drinks",
    "7 Brew Coffee": "Desserts, ice cream & drinks",
    "Biggby Coffee": "Breakfast, brunch & bakery",
    "Dutch Bros. Coffee": "Desserts, ice cream & drinks",
    "Kung Fu Tea": "Asian & international",
    "Tropical Smoothie Cafe": "Breakfast, brunch & bakery",
    "Bush's Chicken": "Chicken & wings",
    "Chicken Salad Chick": "Chicken & wings",
    "Church's Chicken": "Chicken & wings",
    "Dave's Hot Chicken": "Chicken & wings",
    "Golden Chick": "Chicken & wings",
    "Jollibee": "Chicken & wings",
    "Lee's Famous Recipe Chicken": "Chicken & wings",
    "Pollo Campero": "Mexican & Latin",
    "Pollo Tropical": "Chicken & wings",
    "Slim Chickens": "Chicken & wings",
    "Gold Star Chili": "Specialty & regional restaurants",
    "Skyline Chili": "Specialty & regional restaurants",
    "Andy's Frozen Custard": "Desserts, ice cream & drinks",
    "Carvel": "Desserts, ice cream & drinks",
    "Cold Stone Creamery": "Desserts, ice cream & drinks",
    "Handel's Homemade Ice Cream & Yogurt": "Desserts, ice cream & drinks",
    "Menchie's Frozen Yogurt": "Desserts, ice cream & drinks",
    "Rita's Italian Ice": "Desserts, ice cream & drinks",
    "A&W": "Burgers & American food",
    "Frisch's Big Boy": "Specialty & regional restaurants",
    "BurgerFi": "Burgers & American food",
    "Checkers": "Burgers & American food",
    "Cook Out": "Burgers & American food",
    "Farmer Boys": "Burgers & American food",
    "Fatburger": "Burgers & American food",
    "Freddy's Frozen Custard & Steakburgers": "Burgers & American food",
    "Fuddruckers": "Burgers & American food",
    "The Habit Burger Grill": "Burgers & American food",
    "Krystal": "Burgers & American food",
    "Mooyah": "Burgers & American food",
    "Smashburger": "Burgers & American food",
    "Wayback Burgers": "Burgers & American food",
    "Portillo's": "Specialty & regional restaurants",
    "Pita Pit": "Salads, bowls & healthy-focused",
    "Baja Fresh": "Mexican & Latin",
    "Cafe Rio": "Mexican & Latin",
    "Fuzzy's Taco Shop": "Mexican & Latin",
    "Pancheros Mexican Grill": "Mexican & Latin",
    "Rubio's Coastal Grill": "Mexican & Latin",
    "Salsarita's Fresh Mexican Grill": "Mexican & Latin",
    "Taco Bueno": "Mexican & Latin",
    "Taco Cabana": "Mexican & Latin",
    "Taco John's": "Mexican & Latin",
    "Tijuana Flats": "Mexican & Latin",
    "Blaze Pizza": "Pizza",
    "Cicis": "Pizza",
    "Donatos Pizza": "Pizza",
    "Godfather's Pizza": "Pizza",
    "Hungry Howie's Pizza": "Pizza",
    "Jet's Pizza": "Pizza",
    "Lou Malnati's": "Pizza",
    "Marco's Pizza": "Pizza",
    "MOD Pizza": "Pizza",
    "Mountain Mike's Pizza": "Pizza",
    "Pieology": "Pizza",
    "Pizza Ranch": "Pizza",
    "Round Table Pizza": "Pizza",
    "Sbarro": "Pizza",
    "Chopt": "Salads, bowls & healthy-focused",
    "Just Salad": "Salads, bowls & healthy-focused",
    "Saladworks": "Salads, bowls & healthy-focused",
    "WaBa Grill": "Asian & international",
    "Capriotti's": "Sandwiches & wraps",
    "Charleys Philly Steaks": "Sandwiches & wraps",
    "Corner Bakery Cafe": "Breakfast, brunch & bakery",
    "Cousins Subs": "Sandwiches & wraps",
    "Earl of Sandwich": "Sandwiches & wraps",
    "Erbert & Gerbert's": "Sandwiches & wraps",
    "Jason's Deli": "Sandwiches & wraps",
    "Lenny's Grill & Sub": "Sandwiches & wraps",
    "Mendocino Farms": "Sandwiches & wraps",
    "Paris Baguette": "Breakfast, brunch & bakery",
    "Penn Station East Coast Subs": "Sandwiches & wraps",
    "Runza": "Burgers & American food",
    "Togo's": "Sandwiches & wraps",
    "Tubby's": "Sandwiches & wraps",
    "Which Wich?": "Sandwiches & wraps",
    "Black Bear Diner": "Breakfast, brunch & bakery",
    "Bob Evans Restaurant": "Breakfast, brunch & bakery",
    "Hooters": "Chicken & wings",
    "Huddle House": "Breakfast, brunch & bakery",
    "Perkins Restaurant and Bakery": "Breakfast, brunch & bakery",
    "Pokeworks": "Asian & international",
    "Shoney's": "Specialty & regional restaurants",
    "Village Inn": "Breakfast, brunch & bakery",
    "Waffle House": "Breakfast, brunch & bakery",
    "Gen Korean BBQ": "Asian & international",
    "P.F. Chang's China Bistro": "Asian & international",
    "Yard House": "Specialty & regional restaurants",
    "First Watch": "Breakfast, brunch & bakery",
    "Gus's World Famous Fried Chicken": "Chicken & wings",
    "Johnny Rockets": "Burgers & American food",
    "Red Robin": "Burgers & American food",
    "Wahlburgers": "Burgers & American food",
    "Chuy's": "Mexican & Latin",
    "Mellow Mushroom": "Pizza",
    "Rosati's": "Pizza",
    "LongHorn Steakhouse": "Specialty & regional restaurants",
    "Texas Roadhouse": "Specialty & regional restaurants",
    "Dave & Busters": "Specialty & regional restaurants",
    "The Human Bean": "Desserts, ice cream & drinks",
    "Detroit Wing Company": "Chicken & wings",
    "The Counter": "Burgers & American food",
    "Elevation Burger": "Burgers & American food",
    "Huey Magoo's": "Chicken & wings",
    "PDQ": "Chicken & wings",
    "Your Pie": "Pizza",
    "&pizza": "Pizza",
    "Casey's Pizza": "Pizza",
    "Torchy's Tacos": "Mexican & Latin",
    "Costa Vida": "Mexican & Latin",
    "Freebirds World Burrito": "Mexican & Latin",
    "Illegal Pete's": "Mexican & Latin",
    "Velvet Taco": "Mexican & Latin",
    "Primanti Bros.": "Sandwiches & wraps",
    "Cheba Hut": "Sandwiches & wraps",
    "Freshii": "Salads, bowls & healthy-focused",
    "DIG": "Salads, bowls & healthy-focused",
    "Tender Greens": "Salads, bowls & healthy-focused",
    "Flower Child": "Salads, bowls & healthy-focused",
    "CoreLife Eatery": "Salads, bowls & healthy-focused",
    "Fresh Kitchen": "Salads, bowls & healthy-focused",
    "Roti": "Salads, bowls & healthy-focused",
    "Simply Salad": "Salads, bowls & healthy-focused",
    "Green District": "Salads, bowls & healthy-focused",
    "Bolay": "Salads, bowls & healthy-focused",
    "Naf Naf Grill": "Salads, bowls & healthy-focused",
    "The Simple Greek": "Salads, bowls & healthy-focused",
    "Vitality Bowls": "Salads, bowls & healthy-focused",
    "Crisp & Green": "Salads, bowls & healthy-focused",
    "Teriyaki Madness": "Asian & international",
    "Genghis Grill": "Asian & international",
    "Bibibop Asian Grill": "Asian & international",
    "Wow Bao": "Asian & international",
    "Tokyo Joe's": "Asian & international",
    "Poké Bar": "Asian & international",
    "JINYA Ramen Bar": "Asian & international",
    "Kura Sushi": "Asian & international",
    "KPOT Korean BBQ": "Asian & international",
    "Another Broken Egg Cafe": "Breakfast, brunch & bakery",
    "Snooze, an A.M. Eatery": "Breakfast, brunch & bakery",
    "Tous les Jours": "Breakfast, brunch & bakery",
    "Breadsmith": "Breakfast, brunch & bakery",
    "Nothing Bundt Cakes": "Desserts, ice cream & drinks",
    "Orange Leaf": "Desserts, ice cream & drinks",
    "Jeremiah's Italian Ice": "Desserts, ice cream & drinks",
    "Jeni's Splendid Ice Creams": "Desserts, ice cream & drinks",
    "Scooter's Coffee": "Desserts, ice cream & drinks",
    "Black Rock Coffee Bar": "Desserts, ice cream & drinks",
    "Gong cha": "Desserts, ice cream & drinks"
  };

  function normText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[\u2018\u2019'`]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  // Matches a restaurant name to a known chain. The LONGEST matching key wins, so a
  // specific name beats a generic one: "Skyline Chili" is Skyline Chili (not Chili's),
  // "Jack in the Box" is Jack in the Box (not Jack's), "James Coney Island" is James
  // Coney Island (not Islands). Equal-length ties keep the earlier CHAIN_DEFS entry.
  // Keys only ever match whole words.
  function matchKnownChain(restaurantName) {
    const norm = normText(restaurantName);
    if (!norm) return null;
    const padded = ` ${norm} `;
    let best = null;
    let bestLength = 0;
    for (const def of CHAIN_DEFS) {
      for (const key of def.keys) {
        const nk = normText(key);
        if (nk.length > bestLength && padded.includes(` ${nk} `)) {
          best = def.label;
          bestLength = nk.length;
        }
      }
    }
    return best;
  }

  /* ============ Delivery-app hand-off ============ */

  // DoorDash, Grubhub and Uber Eats only offer a public *search* URL. A link straight to
  // a dish's own page on those apps needs the store ID + item ID their partner APIs issue
  // for a given address, which NutriQuest does not have — so the hand-off opens the app's
  // search for the exact dish ("Chain Dish Name") and the item is what the results show.
  const HANDOFF_PROVIDERS = {
    doordash: { name: "DoorDash", searchUrl: (q) => `https://www.doordash.com/search/store/${encodeURIComponent(q)}/` },
    grubhub: { name: "Grubhub", searchUrl: (q) => `https://www.grubhub.com/search?query=${encodeURIComponent(q)}` },
    ubereats: { name: "Uber Eats", searchUrl: (q) => `https://www.ubereats.com/search?q=${encodeURIComponent(q)}` }
  };
  const GENERIC_BRANDS = /^(open food facts|usda fooddata central)$/i;

  // "McDonald's Big Mac" — chain first, then the dish. The chain is skipped when it is
  // missing, a data-source label, or already the start of the dish name.
  function handoffQuery(meal) {
    const chain = String((meal && meal.chain) || "").trim();
    const name = String((meal && meal.name) || "").trim();
    if (!chain || GENERIC_BRANDS.test(chain)) return name;
    const c = normText(chain);
    const n = normText(name);
    if (c && (n === c || n.startsWith(c + " "))) return name;
    return `${chain} ${name}`.trim();
  }

  function handoffUrl(provider, meal, ctx) {
    const key = String(provider || "").toLowerCase();
    if ((ctx && ctx.storeType === "grocery") || (meal && meal.storeType === "grocery")) {
      return groceryHandoffUrl(key, meal, ctx && ctx.store);
    }
    const p = HANDOFF_PROVIDERS[key];
    if (!p) return "";
    return p.searchUrl(handoffQuery(meal));
  }

  /* ============ Grocery apps: chains, providers and item hand-off ============ */

  // Grocery stores are ordered the same way as restaurants: NutriQuest opens the grocery app's
  // public *search* for the item and you pick the exact product, size and store there. Links
  // straight to a product page would need Instacart/Kroger partner IDs NutriQuest does not have.
  //
  // Each provider's search URL was checked against the live site on 2026-12-28, except where a
  // site blocks scripted requests (bot protection) — those use the documented public format.
  function krogerSearch(host) {
    return (q) => `https://www.${host}/search?query=${encodeURIComponent(q)}`;
  }
  function albertsonsSearch(host) {
    return (q) => `https://www.${host}/shop/search-results.html?q=${encodeURIComponent(q)}`;
  }

  const GROCERY_HANDOFF_PROVIDERS = {
    instacart: {
      name: "Instacart",
      note: "Groceries delivered from local stores — availability varies by store and ZIP.",
      // A verified storefront (/store/<slug>/search) when the chain has one, otherwise Instacart's general search.
      searchUrl: (q, chain) =>
        chain && chain.instacart
          ? `https://www.instacart.com/store/${chain.instacart}/search?k=${encodeURIComponent(q)}`
          : `https://www.instacart.com/store/s?k=${encodeURIComponent(q)}`
    },
    amazon: {
      name: "Amazon",
      note: "Amazon search — check the seller and delivery options at checkout.",
      searchUrl: (q) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}`
    },
    wholefoods: {
      name: "Whole Foods Market",
      note: "Product search on wholefoodsmarket.com. Online ordering is handled through Amazon.",
      searchUrl: (q) => `https://www.wholefoodsmarket.com/grocery/search?k=${encodeURIComponent(q)}`
    },
    kroger: { name: "Kroger", note: "Search Kroger for pickup or delivery.", searchUrl: krogerSearch("kroger.com") },
    ralphs: { name: "Ralphs", note: "Search Ralphs for pickup or delivery.", searchUrl: krogerSearch("ralphs.com") },
    kingsoopers: { name: "King Soopers", note: "Search King Soopers for pickup or delivery.", searchUrl: krogerSearch("kingsoopers.com") },
    fredmeyer: { name: "Fred Meyer", note: "Search Fred Meyer for pickup or delivery.", searchUrl: krogerSearch("fredmeyer.com") },
    smiths: { name: "Smith's", note: "Search Smith's for pickup or delivery.", searchUrl: krogerSearch("smithsfoodanddrug.com") },
    frys: { name: "Fry's Food Stores", note: "Search Fry's for pickup or delivery.", searchUrl: krogerSearch("frysfood.com") },
    qfc: { name: "QFC", note: "Search QFC for pickup or delivery.", searchUrl: krogerSearch("qfc.com") },
    dillons: { name: "Dillons", note: "Search Dillons for pickup or delivery.", searchUrl: krogerSearch("dillons.com") },
    harristeeter: { name: "Harris Teeter", note: "Search Harris Teeter for pickup or delivery.", searchUrl: krogerSearch("harristeeter.com") },
    walmart: {
      name: "Walmart",
      note: "Search Walmart for pickup, delivery or shipping — availability varies by store.",
      searchUrl: (q) => `https://www.walmart.com/search?q=${encodeURIComponent(q)}`
    },
    target: {
      name: "Target",
      note: "Search Target for pickup, delivery or shipping.",
      searchUrl: (q) => `https://www.target.com/s?searchTerm=${encodeURIComponent(q)}`
    },
    costco: {
      name: "Costco",
      note: "Search Costco — same-day delivery is available in many areas through Instacart.",
      searchUrl: (q) => `https://www.costco.com/s?keyword=${encodeURIComponent(q)}`
    },
    samsclub: {
      name: "Sam's Club",
      note: "Search Sam's Club for pickup, delivery or shipping.",
      searchUrl: (q) => `https://www.samsclub.com/s/${encodeURIComponent(q)}`
    },
    safeway: { name: "Safeway", note: "Search Safeway for pickup or delivery.", searchUrl: albertsonsSearch("safeway.com") },
    albertsons: { name: "Albertsons", note: "Search Albertsons for pickup or delivery.", searchUrl: albertsonsSearch("albertsons.com") },
    vons: { name: "Vons", note: "Search Vons for pickup or delivery.", searchUrl: albertsonsSearch("vons.com") },
    acmemarkets: { name: "ACME Markets", note: "Search ACME Markets for pickup or delivery.", searchUrl: albertsonsSearch("acmemarkets.com") },
    jewelosco: { name: "Jewel-Osco", note: "Search Jewel-Osco for pickup or delivery.", searchUrl: albertsonsSearch("jewelosco.com") },
    shaws: { name: "Shaw's", note: "Search Shaw's for pickup or delivery.", searchUrl: albertsonsSearch("shaws.com") },
    publix: {
      name: "Publix",
      note: "Search Publix for curbside pickup or delivery.",
      searchUrl: (q) => `https://www.publix.com/search?searchTerm=${encodeURIComponent(q)}`
    },
    heb: {
      name: "H-E-B",
      note: "Search H-E-B for curbside pickup or delivery.",
      searchUrl: (q) => `https://www.heb.com/search/?q=${encodeURIComponent(q)}`
    },
    hyvee: {
      name: "Hy-Vee",
      note: "Search Hy-Vee Aisles Online for pickup or delivery.",
      searchUrl: (q) => `https://www.hy-vee.com/aisles-online/search?q=${encodeURIComponent(q)}`
    }
  };

  // Used when the store is an independent grocer NutriQuest can't match to a chain (or none was picked).
  const DEFAULT_GROCERY_PROVIDERS = ["instacart", "kroger", "walmart", "target", "amazon"];

  // Recognised US grocery chains. "instacart" is the verified Instacart storefront slug (absent when
  // the chain has none NutriQuest could confirm → Instacart's general search is used). Keys match
  // whole words, longest key first, just like restaurant chains. Trader Joe's has no providers on
  // purpose: it does not offer delivery or online ordering, so NutriQuest says so instead of
  // sending you to an app that doesn't carry it.
  const GROCERY_CHAINS = [
    { label: "Kroger", keys: ["kroger", "kroger marketplace"], category: "Supermarket", providers: ["kroger", "instacart"], instacart: "kroger" },
    { label: "Ralphs", keys: ["ralphs"], category: "Supermarket", providers: ["ralphs", "instacart"], instacart: "ralphs" },
    { label: "King Soopers", keys: ["king soopers"], category: "Supermarket", providers: ["kingsoopers", "instacart"], instacart: "king-soopers" },
    { label: "Fred Meyer", keys: ["fred meyer", "fred meyer marketplace"], category: "Supercenter", providers: ["fredmeyer", "instacart"], instacart: "fred-meyer" },
    { label: "Smith's", keys: ["smiths", "smiths food and drug", "smiths food"], category: "Supermarket", providers: ["smiths", "instacart"], instacart: "smiths" },
    { label: "Fry's Food Stores", keys: ["frys food", "frys food stores", "frys food and drug", "frys"], category: "Supermarket", providers: ["frys", "instacart"], instacart: "frys" },
    { label: "QFC", keys: ["qfc", "quality food centers", "quality food center"], category: "Supermarket", providers: ["qfc", "instacart"], instacart: "qfc" },
    { label: "Dillons", keys: ["dillons", "dillons food stores"], category: "Supermarket", providers: ["dillons", "instacart"], instacart: "dillons" },
    { label: "Harris Teeter", keys: ["harris teeter"], category: "Supermarket", providers: ["harristeeter", "instacart"], instacart: "harristeeter" },
    { label: "Walmart", keys: ["walmart", "wal mart", "walmart supercenter", "walmart neighborhood market"], category: "Supercenter", providers: ["walmart", "instacart"] },
    { label: "Target", keys: ["target", "super target", "supertarget"], category: "Supercenter", providers: ["target", "instacart"], instacart: "target" },
    { label: "Costco", keys: ["costco", "costco wholesale"], category: "Warehouse club", providers: ["costco", "instacart"], instacart: "costco" },
    { label: "Sam's Club", keys: ["sams club"], category: "Warehouse club", providers: ["samsclub", "instacart"], instacart: "sams-club" },
    { label: "Safeway", keys: ["safeway"], category: "Supermarket", providers: ["safeway", "instacart"], instacart: "safeway" },
    { label: "Albertsons", keys: ["albertsons", "albertsons market"], category: "Supermarket", providers: ["albertsons", "instacart"], instacart: "albertsons" },
    { label: "Vons", keys: ["vons"], category: "Supermarket", providers: ["vons", "instacart"], instacart: "vons" },
    { label: "Pavilions", keys: ["pavilions"], category: "Supermarket", providers: ["instacart"], instacart: "pavilions" },
    { label: "ACME Markets", keys: ["acme markets", "acme"], category: "Supermarket", providers: ["acmemarkets", "instacart"], instacart: "acme-markets" },
    { label: "Jewel-Osco", keys: ["jewel osco"], category: "Supermarket", providers: ["jewelosco", "instacart"], instacart: "jewel-osco" },
    { label: "Shaw's", keys: ["shaws", "shaws star market", "star market"], category: "Supermarket", providers: ["shaws", "instacart"] },
    { label: "Publix", keys: ["publix", "publix super market", "publix super markets"], category: "Supermarket", providers: ["publix", "instacart"], instacart: "publix" },
    { label: "H-E-B", keys: ["h e b", "heb", "h e b plus"], category: "Supermarket", providers: ["heb", "instacart"], instacart: "h-e-b" },
    { label: "Hy-Vee", keys: ["hy vee", "hyvee"], category: "Supermarket", providers: ["hyvee", "instacart"], instacart: "hy-vee" },
    { label: "Meijer", keys: ["meijer", "meijer express"], category: "Supercenter", providers: ["instacart"], instacart: "meijer" },
    { label: "ALDI", keys: ["aldi"], category: "Discount grocery", providers: ["instacart"], instacart: "aldi" },
    { label: "Sprouts Farmers Market", keys: ["sprouts", "sprouts farmers market"], category: "Natural grocery", providers: ["instacart"], instacart: "sprouts" },
    { label: "Wegmans", keys: ["wegmans", "wegmans food markets"], category: "Supermarket", providers: ["instacart"], instacart: "wegmans" },
    { label: "Food Lion", keys: ["food lion"], category: "Supermarket", providers: ["instacart"], instacart: "food-lion" },
    { label: "Stop & Shop", keys: ["stop shop", "stop and shop"], category: "Supermarket", providers: ["instacart"], instacart: "stop-shop" },
    { label: "Giant Food", keys: ["giant food", "giant food stores", "giant supermarket", "giant"], category: "Supermarket", providers: ["instacart"], instacart: "giant" },
    { label: "Giant Eagle", keys: ["giant eagle"], category: "Supermarket", providers: ["instacart"] },
    { label: "Hannaford", keys: ["hannaford", "hannaford supermarkets"], category: "Supermarket", providers: ["instacart"], instacart: "hannaford" },
    { label: "ShopRite", keys: ["shoprite", "shop rite"], category: "Supermarket", providers: ["instacart"], instacart: "shoprite" },
    { label: "Smart & Final", keys: ["smart final", "smart and final"], category: "Warehouse grocery", providers: ["instacart"], instacart: "smart-final" },
    { label: "Raley's", keys: ["raleys", "raley s"], category: "Supermarket", providers: ["instacart"], instacart: "raleys" },
    { label: "Bashas'", keys: ["bashas"], category: "Supermarket", providers: ["instacart"], instacart: "bashas" },
    { label: "Stater Bros.", keys: ["stater bros", "stater brothers"], category: "Supermarket", providers: ["instacart"], instacart: "stater-bros" },
    { label: "Northgate Market", keys: ["northgate market", "northgate"], category: "Supermarket", providers: ["instacart"], instacart: "northgate-market" },
    { label: "99 Ranch Market", keys: ["99 ranch market", "99 ranch"], category: "Asian supermarket", providers: ["instacart"], instacart: "99-ranch-market" },
    { label: "H Mart", keys: ["h mart", "hmart", "h mart supermarket"], category: "Asian supermarket", providers: ["instacart"], instacart: "hmart" },
    { label: "Whole Foods Market", keys: ["whole foods", "whole foods market", "wholefoods"], category: "Natural grocery", providers: ["wholefoods", "amazon"] },
    { label: "Trader Joe's", keys: ["trader joes", "trader joe"], category: "Specialty grocery", providers: [], noOnlineNote: "Trader Joe's doesn't offer delivery or online ordering, so there's no app to hand off to — visit a store in person." }
  ];

  // Whole-word, longest-key matching (same rules as matchKnownChain), so "Giant Eagle" beats "Giant".
  function matchGroceryChain(storeName) {
    const norm = normText(storeName);
    if (!norm) return null;
    const padded = ` ${norm} `;
    let best = null;
    let bestLength = 0;
    for (const def of GROCERY_CHAINS) {
      for (const key of def.keys) {
        const nk = normText(key);
        if (nk.length > bestLength && padded.includes(` ${nk} `)) {
          best = def;
          bestLength = nk.length;
        }
      }
    }
    return best;
  }

  function groceryChainForStore(store) {
    if (!store) return null;
    const byName = matchGroceryChain(store.name || "");
    if (byName) return byName;
    const label = String(store.chainMatch || "").trim();
    return label ? GROCERY_CHAINS.find((c) => c.label === label) || null : null;
  }

  // Grocery apps to offer for a store: its chain's own app (if any) then Instacart, or the
  // general defaults for an independent / unknown store. Trader Joe's returns an empty list.
  function groceryProvidersFor(store) {
    const chain = groceryChainForStore(store);
    const keys = chain ? chain.providers : DEFAULT_GROCERY_PROVIDERS;
    return (keys || [])
      .map((k) => {
        const p = GROCERY_HANDOFF_PROVIDERS[k];
        return p ? { key: k, name: p.name, note: p.note || "" } : null;
      })
      .filter(Boolean);
  }

  // Short, shopper-style query for the grocery app: the item's search term (never its USDA
  // description, and never prefixed with the data source).
  function groceryHandoffQuery(item) {
    const term = String((item && item.searchTerm) || "").trim();
    if (term) return term;
    return String((item && item.name) || "").trim();
  }

  function groceryHandoffUrl(provider, item, store) {
    const p = GROCERY_HANDOFF_PROVIDERS[String(provider || "").toLowerCase()];
    if (!p) return "";
    const chain = groceryChainForStore(store);
    return p.searchUrl(groceryHandoffQuery(item), chain, item || {});
  }

  // Static grocery pool built from USDA FoodData Central by tools/build_grocery.py.
  function getGroceryItems() {
    const raw = Array.isArray(window.GROCERY_ITEMS) ? window.GROCERY_ITEMS : [];
    return raw.filter(
      (it) => it && typeof it.id === "string" && typeof it.name === "string" && it.name && Number.isFinite(Number(it.kcal)) && Number(it.kcal) > 0
    );
  }

  function searchGroceryItems(query) {
    const items = getGroceryItems();
    const q = normText(query);
    if (!q) return items;
    const words = q.split(" ").filter(Boolean);
    // Name / search term / tags first, so "eggs" returns egg items rather than everything in the
    // "Dairy & Eggs" group; the food group is only consulted when nothing matches by name or tag.
    // "-free" tags are left out for searches that don't mention "free", so "dairy" finds cheese and
    // milk (tagged "Dairy") instead of dairy-free foods. A search like "dairy free" looks at the
    // "-free" tags instead, so it finds Dairy-Free foods rather than dairy foods that happen to be
    // gluten-free.
    const wantsFree = /\bfree\b/.test(q);
    const byName = items.filter((it) => {
      const tagText = (it.tags || [])
        .filter((t) => (wantsFree ? /-free$/i.test(String(t)) : !/-free$/i.test(String(t))))
        .join(" ");
      const hay = normText(`${it.name} ${it.searchTerm || ""} ${tagText}`);
      return words.every((w) => hay.includes(w));
    });
    if (byName.length) return byName;
    return items.filter((it) => words.every((w) => normText(it.category || "").includes(w)));
  }

  /* ============ Homemade recipes: ingredients, nutrition, shopping list ============ */

  // Units Instacart's shopping-list API accepts (docs.instacart.com → Units of measurement,
  // read 2026-12-28). supabase/functions/grocery enforces the same list — an unsupported unit
  // makes Instacart's quantity matching fail, so anything else falls back to "1 each".
  const INSTACART_UNITS = [
    "each", "bunch", "bunches", "can", "cans", "ears", "head", "heads", "package", "packages", "packet",
    "large", "lrg", "lge", "lg", "medium", "med", "md", "small", "sm",
    "cup", "cups", "c", "tablespoon", "tablespoons", "tb", "tbs", "teaspoon", "teaspoons", "ts", "tsp", "tspn",
    "gallon", "gallons", "gal", "gals", "milliliter", "millilitre", "milliliters", "millilitres", "ml", "mls",
    "liter", "litre", "liters", "litres", "l", "pint", "pints", "pt", "pts", "quart", "quarts", "qt", "qts",
    "gram", "grams", "g", "gs", "kilogram", "kilograms", "kg", "kgs", "pound", "pounds", "lb", "lbs",
    "ounce", "ounces", "oz", "fl oz can", "fl oz container", "fl oz jar", "fl oz pouch", "fl oz ounce",
    "lb bag", "lb can", "lb container", "per lb", "oz bag", "oz can", "oz container", "pt container"
  ];

  // Shown in the recipe modal: things no recipe lists as an ingredient.
  const RECIPE_PANTRY_NOTE = "Not on the list: salt, pepper and water — add anything else you're out of.";

  function round1(n) {
    return Math.round(Number(n) * 10) / 10;
  }

  function fmtQty(q) {
    const n = Number(q);
    if (!Number.isFinite(n)) return "1";
    return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
  }

  function getRecipes() {
    const raw = Array.isArray(window.NUTRIQUEST_RECIPES) ? window.NUTRIQUEST_RECIPES : [];
    return raw.filter(
      (r) =>
        r &&
        typeof r.id === "string" &&
        r.id &&
        typeof r.name === "string" &&
        r.name &&
        Array.isArray(r.ingredients) &&
        r.ingredients.length > 0 &&
        Number(r.servings) > 0
    );
  }

  // Resolves a recipe's ingredients against the USDA grocery items. Ingredients whose item
  // doesn't exist (or has no positive gram amount) are left out, so bad data can never turn
  // into invented nutrition.
  function recipeIngredients(recipe) {
    const index = {};
    getGroceryItems().forEach((it) => {
      index[it.id] = it;
    });
    const out = [];
    for (const ing of (recipe && recipe.ingredients) || []) {
      const rawId = String((ing && ing.item) || "");
      const itemId = /^grocery-/.test(rawId) ? rawId : `grocery-${rawId}`;
      const item = index[itemId];
      const grams = Number(ing && ing.grams);
      if (!item || !(grams > 0)) continue;
      const buy = Array.isArray(ing.buy) ? ing.buy : [];
      const quantity = Number(buy[0]) > 0 ? Number(buy[0]) : 1;
      const unit = String(buy[1] || "each").trim().toLowerCase();
      const shopName = String(ing.shop || item.searchTerm || item.name).trim();
      out.push({
        itemId,
        name: item.name,
        shopName,
        grams,
        amount: String(ing.amount || `${fmtQty(grams)} g`),
        quantity,
        unit,
        tags: item.tags || []
      });
    }
    return out;
  }

  // Per-serving nutrition: the USDA per-100 g values of every ingredient, scaled to the grams
  // the recipe uses, added up and divided by servings. No values are estimated.
  function recipeTotals(recipe) {
    const index = {};
    getGroceryItems().forEach((it) => {
      index[it.id] = it;
    });
    const items = recipeIngredients(recipe);
    const servings = Math.max(1, Number(recipe && recipe.servings) || 1);
    let kcal = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;
    // Total sugars are summed only when EVERY ingredient has a USDA sugar value. If any
    // ingredient has no published value the recipe's sugar is unknown (null), never treated as 0.
    let sugar = 0;
    let sugarKnown = items.length > 0;
    for (const ing of items) {
      const it = index[ing.itemId];
      const f = ing.grams / 100;
      kcal += Number(it.kcal) * f;
      protein += Number(it.protein) * f;
      carbs += Number(it.carbs) * f;
      fat += Number(it.fat) * f;
      if (hasSugar(it)) sugar += Number(it.sugar) * f;
      else sugarKnown = false;
    }
    return {
      servings,
      kcal: Math.round(kcal / servings),
      protein: round1(protein / servings),
      carbs: round1(carbs / servings),
      fat: round1(fat / servings),
      sugar: sugarKnown ? round1(sugar / servings) : null
    };
  }

  // True only when the item carries a real published sugar value in grams (0 is valid; missing is not).
  function hasSugar(item) {
    return Boolean(item) && typeof item.sugar === "number" && Number.isFinite(item.sugar) && item.sugar >= 0;
  }

  // Diet tags are true only when every ingredient qualifies; "Contains …" tags flag allergens
  // and meats. High Protein / Low Calorie / Low Carb come from the per-serving totals.
  function recipeTags(recipe) {
    const items = recipeIngredients(recipe);
    const totals = recipeTotals(recipe);
    const has = (t) => items.length > 0 && items.every((i) => (i.tags || []).includes(t));
    const any = (t) => items.some((i) => (i.tags || []).includes(t));
    const tags = [];
    if (has("Vegan")) tags.push("Vegan");
    if (has("Vegan") || has("Vegetarian")) tags.push("Vegetarian");
    if (has("Gluten-Free")) tags.push("Gluten-Free");
    // A Vegan ingredient contains no dairy by definition (most plain plant foods in
    // grocery-data.js carry the Vegan flag but not the separate Dairy-Free flag), so
    // Vegan counts as dairy-free here.
    if (items.length > 0 && (has("Vegan") || items.every((i) => (i.tags || []).includes("Dairy-Free")))) tags.push("Dairy-Free");
    if (totals.protein >= 20) tags.push("High Protein");
    if (totals.kcal <= 400) tags.push("Low Calorie");
    if (totals.carbs <= 20) tags.push("Low Carb");
    if (totals.sugar != null && totals.sugar <= LOW_SUGAR_MAX) tags.push("Low Sugar");
    if (any("Nuts")) tags.push("Contains Nuts");
    if (any("Seafood")) tags.push("Contains Seafood");
    if (any("Pork")) tags.push("Contains Pork");
    if (any("Beef")) tags.push("Contains Beef");
    return tags;
  }

  // Turns a recipe into the same meal shape as restaurant / grocery items, so cards, sorting,
  // scoring, favourites and compare all work unchanged.
  function recipeToMeal(recipe) {
    const t = recipeTotals(recipe);
    const items = recipeIngredients(recipe);
    return {
      id: recipe.id,
      recipeId: recipe.id,
      name: recipe.name,
      chain: "Homemade",
      cuisine: recipe.mealType || "Meal",
      category: recipe.mealType || "Meal",
      mealType: recipe.mealType || "Meal",
      serving: `Per serving (1 of ${t.servings})`,
      kcal: t.kcal,
      protein: t.protein,
      carbs: t.carbs,
      fat: t.fat,
      // Grams of total sugars per serving (null when an ingredient has no USDA sugar value).
      sugar: t.sugar,
      tags: recipeTags(recipe),
      ingredients: items.map((i) => ({ name: i.name, measure: i.amount })),
      recipeIngredients: items,
      steps: Array.isArray(recipe.steps) ? recipe.steps.slice() : [],
      timeMinutes: Number(recipe.timeMinutes) || 0,
      servings: t.servings,
      blurb: recipe.blurb || "",
      pantryNote: RECIPE_PANTRY_NOTE,
      isRecipe: true,
      storeType: "grocery",
      source: "Homemade · nutrition calculated from USDA FoodData Central",
      image: null,
      searchTerm: recipe.name
    };
  }

  function getRecipeMeals() {
    return getRecipes().map(recipeToMeal);
  }

  // Search matches the recipe name, meal type, tags, blurb and ingredients (shopper names).
  // "-free" tags are only searched when the query mentions "free", so "dairy free" finds
  // Dairy-Free recipes while "milk" finds recipes that use milk.
  function searchRecipeMeals(query) {
    const meals = getRecipeMeals();
    const q = normText(query);
    if (!q) return meals;
    const words = q.split(" ").filter(Boolean);
    const wantsFree = /\bfree\b/.test(q);
    return meals.filter((m) => {
      const tagText = (m.tags || [])
        .filter((t) => (wantsFree ? /-free$/i.test(String(t)) : !/-free$/i.test(String(t))))
        .join(" ");
      const hay = normText(
        [m.name, m.category, m.blurb, tagText, (m.recipeIngredients || []).map((i) => `${i.shopName} ${i.name}`).join(" ")].join(" ")
      );
      return words.every((w) => hay.includes(w));
    });
  }

  // One shopping-list line with a quantity/unit a grocery app accepts (anything else becomes
  // "1 each", never an invented amount). Shared by the recipe modal, the order page and the
  // Instacart request so they always show and send the same numbers.
  function recipeBuyLine(i) {
    const unitOk = INSTACART_UNITS.includes(i.unit);
    const quantity = unitOk ? i.quantity : 1;
    const unit = unitOk ? i.unit : "each";
    return {
      itemId: i.itemId,
      name: i.shopName,
      displayText: `${fmtQty(quantity)} ${unit} ${i.shopName}`,
      quantity,
      unit,
      searchTerm: i.shopName,
      grams: i.grams,
      amount: i.amount
    };
  }

  // The shopping list handed to the grocery app: one line per ingredient the cook ticked
  // (all of them when selectedItemIds is omitted), with the quantity/unit to buy. `name` is
  // the shopper-style product name; `searchTerm` is what the per-item search links use.
  // Accepts a recipe from NUTRIQUEST_RECIPES or the meal shape from recipeToMeal().
  function recipeShoppingList(recipe, selectedItemIds) {
    const allowed = Array.isArray(selectedItemIds) ? new Set(selectedItemIds) : null;
    const items = recipe && Array.isArray(recipe.recipeIngredients) ? recipe.recipeIngredients : recipeIngredients(recipe);
    return items.filter((i) => i && i.itemId && (!allowed || allowed.has(i.itemId))).map(recipeBuyLine);
  }

  // Asks the "grocery" Supabase Edge Function to create a pre-filled Instacart shopping-list
  // page (POST /idp/v1/products/products_link on Instacart's side). The Instacart API key lives
  // only in Supabase secrets, never here. -> { ok: true, url } | { ok: false, notConfigured?, error }
  async function createInstacartList({ title, items }) {
    const cfg = window.NUTRIQUEST_SUPABASE || {};
    const base = String(cfg.url || "").replace(/\/+$/, "");
    if (!base) return { ok: false, notConfigured: true, error: "Pre-filled grocery lists aren't switched on yet." };
    const headers = { "Content-Type": "application/json" };
    if (cfg.publishableKey) {
      headers.apikey = cfg.publishableKey;
      headers.Authorization = `Bearer ${cfg.publishableKey}`;
    }
    let res;
    try {
      res = await fetch(`${base}/functions/v1/grocery`, {
        method: "POST",
        headers,
        body: JSON.stringify({ title, items })
      });
    } catch (_) {
      return { ok: false, notConfigured: true, error: "Couldn't reach the grocery-list service." };
    }
    let body = null;
    try {
      body = await res.json();
    } catch (_) {}
    const code = String((body && (body.error || body.code)) || "");
    if (res.ok && body && /^https:\/\//i.test(String(body.url || ""))) return { ok: true, url: body.url };
    if (res.status === 404 || res.status === 501 || code === "not_configured") {
      return { ok: false, notConfigured: true, error: "Pre-filled grocery lists aren't switched on yet." };
    }
    return { ok: false, error: String((body && body.message) || "The grocery-list service didn't return a link.") };
  }

  /* ============ Kroger hand-off: signed-in product review + add to Kroger cart ============ */

  // The Kroger family of stores shares one API. Keys here match GROCERY_HANDOFF_PROVIDERS and
  // the values are the store names shown to the shopper (and sent as the store-search hint).
  const KROGER_PROVIDER_CHAINS = {
    kroger: "Kroger",
    ralphs: "Ralphs",
    kingsoopers: "King Soopers",
    fredmeyer: "Fred Meyer",
    smiths: "Smith's",
    frys: "Fry's Food Stores",
    qfc: "QFC",
    dillons: "Dillons",
    harristeeter: "Harris Teeter"
  };
  const KROGER_LINK_STORAGE_KEY = "nutriquest_kroger_link_v1";
  const KROGER_CART_URL = "https://www.kroger.com/cart";
  const KROGER_CHECKOUT_URL = "https://www.kroger.com/checkout";
  const KROGER_NOT_CONFIGURED = "Kroger sign-in isn't switched on yet.";

  function isKrogerProvider(provider) {
    return Object.prototype.hasOwnProperty.call(KROGER_PROVIDER_CHAINS, String(provider || "").toLowerCase());
  }

  function krogerChainForProvider(provider) {
    const key = String(provider || "").toLowerCase();
    return isKrogerProvider(key) ? KROGER_PROVIDER_CHAINS[key] : "";
  }

  // Kroger family label for a grocery store snapshot ("" when the store isn't a Kroger banner).
  function krogerChainForStore(store) {
    const chain = groceryChainForStore(store);
    if (!chain) return "";
    for (const k of chain.providers || []) {
      if (isKrogerProvider(k)) return KROGER_PROVIDER_CHAINS[String(k).toLowerCase()];
    }
    return "";
  }

  // Random key that links this browser to its Kroger tokens on the server. The server only
  // stores its SHA-256 hash, so the raw key never leaves this browser except over HTTPS to the
  // "kroger" Edge Function. 32 random bytes as hex (64 chars) needs no btoa/atob.
  function newKrogerLinkKey() {
    const c = typeof window !== "undefined" ? window.crypto : null;
    if (!c || typeof c.getRandomValues !== "function") return "";
    const bytes = new Uint8Array(32);
    c.getRandomValues(bytes);
    let out = "";
    for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, "0");
    return out;
  }

  // Returns this browser's Kroger link key, creating it on first use. "" when storage/crypto
  // is unavailable (private mode with storage blocked) — callers then use the search links.
  function krogerLinkKey() {
    try {
      const stored = localStorage.getItem(KROGER_LINK_STORAGE_KEY);
      if (/^[A-Za-z0-9_-]{32,128}$/.test(stored || "")) return stored;
      const key = newKrogerLinkKey();
      if (!key) return "";
      localStorage.setItem(KROGER_LINK_STORAGE_KEY, key);
      return key;
    } catch (_) {
      return "";
    }
  }

  // Calls the "kroger" Supabase Edge Function (keeps the Kroger client secret and OAuth tokens
  // server-side). -> { ok: true, ...body } | { ok: false, error, notConfigured?, fallback?, reauth?, code? }
  async function krogerRequest(payload) {
    const cfg = window.NUTRIQUEST_SUPABASE || {};
    const base = String(cfg.url || "").replace(/\/+$/, "");
    if (!base) return { ok: false, notConfigured: true, fallback: true, error: KROGER_NOT_CONFIGURED };
    const headers = { "Content-Type": "application/json" };
    if (cfg.publishableKey) {
      headers.apikey = cfg.publishableKey;
      headers.Authorization = `Bearer ${cfg.publishableKey}`;
    }
    let res;
    try {
      res = await fetch(`${base}/functions/v1/kroger`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload)
      });
    } catch (_) {
      return { ok: false, network: true, error: "Couldn't reach the Kroger service. Check your connection and try again." };
    }
    let body = null;
    try {
      body = await res.json();
    } catch (_) {}
    if (res.ok && body && body.ok !== false) return { ...body, ok: true };
    const code = String((body && body.error) || "");
    const message = String((body && body.message) || "");
    if (res.status === 404 || res.status === 501 || code === "not_configured" || code === "storage_missing") {
      return { ok: false, notConfigured: true, fallback: true, code, error: message || KROGER_NOT_CONFIGURED };
    }
    if (res.status === 503 || code === "storage_error") {
      return { ok: false, fallback: true, code, error: message || "Kroger sign-in isn't available right now." };
    }
    if (res.status === 401 && (code === "reauth" || code === "not_connected")) {
      return { ok: false, reauth: true, code, error: message || "Sign in with Kroger again to continue." };
    }
    return { ok: false, code, status: res.status, error: message || "Kroger didn't respond as expected. Try again." };
  }

  function cleanKrogerText(value, max) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim().slice(0, max);
  }

  function krogerCandidates(raw) {
    const out = [];
    for (const p of Array.isArray(raw) ? raw : []) {
      const upc = String((p && p.upc) || "").replace(/\D/g, "");
      const description = cleanKrogerText(p && p.description, 140);
      if (!/^\d{12,14}$/.test(upc) || !description) continue;
      const priceNum = Number(p && p.price);
      const image = typeof (p && p.image) === "string" && /^https:\/\//i.test(p.image) ? p.image : null;
      out.push({
        upc,
        productId: cleanKrogerText(p && p.productId, 40),
        description,
        brand: cleanKrogerText(p && p.brand, 80),
        size: cleanKrogerText(p && p.size, 60),
        price: p && p.price !== null && p.price !== undefined && p.price !== "" && Number.isFinite(priceNum) && priceNum > 0 ? priceNum : null,
        image
      });
      if (out.length >= 5) break;
    }
    return out;
  }

  // Product quantity for the Kroger cart. Only loose "each" items can need more than one unit
  // (e.g. 2 tomatoes); everything else is already a package amount (1 lb, 12 large eggs, 17 fl oz).
  function krogerDefaultQuantity(item) {
    const unit = String((item && item.unit) || "").trim().toLowerCase();
    const qty = Number(item && item.quantity);
    if (unit === "each" && Number.isFinite(qty) && qty > 1) return Math.min(20, Math.max(1, Math.ceil(qty)));
    return 1;
  }

  // Public client: every call uses this browser's private link key; no Kroger secret or token
  // ever reaches this code. Each method returns the normalized { ok, ... } result above.
  const kroger = {
    linkKey: krogerLinkKey,
    chainForProvider: krogerChainForProvider,
    chainForStore: krogerChainForStore,
    cartUrl: KROGER_CART_URL,
    checkoutUrl: KROGER_CHECKOUT_URL,
    defaultQuantity: krogerDefaultQuantity,

    async status() {
      const linkKey = krogerLinkKey();
      if (!linkKey) return { ok: false, fallback: true, error: "This browser can't keep a private Kroger link (storage is blocked). Use the search links instead." };
      const res = await krogerRequest({ action: "status", linkKey });
      if (!res.ok) return res;
      return {
        ok: true,
        connected: Boolean(res.connected),
        needsReauth: Boolean(res.needsReauth),
        scope: String(res.scope || ""),
        storeId: typeof res.storeId === "string" ? res.storeId : null
      };
    },

    async connect() {
      const linkKey = krogerLinkKey();
      if (!linkKey) return { ok: false, fallback: true, error: "This browser can't keep a private Kroger link (storage is blocked). Use the search links instead." };
      const res = await krogerRequest({ action: "connect", linkKey });
      if (!res.ok) return res;
      const url = String(res.url || "");
      if (!/^https:\/\/api\.kroger\.com\/v1\/connect\/oauth2\/authorize\?/i.test(url)) {
        return { ok: false, error: "The Kroger service didn't return a sign-in link. Try again or use the search links." };
      }
      return { ok: true, url };
    },

    async stores(zip, chain) {
      const cleanZip = String(zip || "").trim();
      if (!/^\d{5}$/.test(cleanZip)) return { ok: false, error: "Add a 5-digit ZIP code to your delivery address first." };
      const res = await krogerRequest({ action: "stores", zip: cleanZip, chain: krogerChainForProvider(chain) || cleanKrogerText(chain, 40) });
      if (!res.ok) return res;
      const stores = [];
      for (const s of Array.isArray(res.stores) ? res.stores : []) {
        const id = cleanKrogerText(s && s.id, 20);
        if (!/^[A-Za-z0-9]{1,20}$/.test(id)) continue;
        stores.push({
          id,
          name: cleanKrogerText(s && s.name, 80) || "Kroger store",
          chain: cleanKrogerText(s && s.chain, 40),
          address: cleanKrogerText(s && s.address, 100),
          city: cleanKrogerText(s && s.city, 60),
          state: cleanKrogerText(s && s.state, 20),
          zip: cleanKrogerText(s && s.zip, 12),
          phone: cleanKrogerText(s && s.phone, 30)
        });
        if (stores.length >= 25) break;
      }
      return { ok: true, stores };
    },

    async products(term, storeId) {
      const q = cleanKrogerText(term, 80);
      if (q.length < 3) return { ok: false, error: "Enter at least 3 characters to search Kroger products." };
      const payload = { action: "products", term: q };
      if (/^[A-Za-z0-9]{4,16}$/.test(String(storeId || ""))) payload.storeId = String(storeId);
      const res = await krogerRequest(payload);
      if (!res.ok) return res;
      return { ok: true, candidates: krogerCandidates(res.candidates) };
    },

    async addToCart(items, storeId) {
      const linkKey = krogerLinkKey();
      if (!linkKey) return { ok: false, fallback: true, error: "This browser can't keep a private Kroger link (storage is blocked). Use the search links instead." };
      const payload = { action: "add", linkKey, items: Array.isArray(items) ? items : [] };
      if (/^[A-Za-z0-9]{4,16}$/.test(String(storeId || ""))) payload.storeId = String(storeId);
      const res = await krogerRequest(payload);
      if (!res.ok) return res;
      return { ok: true, added: Math.max(0, Number(res.added) || 0) };
    },

    async disconnect() {
      const linkKey = krogerLinkKey();
      if (!linkKey) return { ok: true };
      const res = await krogerRequest({ action: "disconnect", linkKey });
      if (!res.ok && res.fallback) return { ok: true };
      return res.ok ? { ok: true } : res;
    }
  };

  // Only absolute http(s) links from OpenStreetMap tags are ever turned into href values.
  function httpUrl(value) {
    const s = String(value || "").trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : "";
  }

  function haversineMiles(lat1, lon1, lat2, lon2) {
    const R = 3958.8;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatTitle(str) {
    const clean = String(str || "").trim();
    if (!clean) return "Untitled Food";
    if (clean === clean.toUpperCase() && /[A-Z]/i.test(clean)) {
      return clean.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return clean;
  }

  /* ============ Open Food Facts normalization (mirrors menus-data build) ============ */

  function offToFloat(v) {
    if (v == null) return null;
    const n = typeof v === "number" ? v : parseFloat(String(v).replace(",", "."));
    return Number.isFinite(n) ? n : null;
  }

  function parseGrams(text) {
    const m = String(text || "").toLowerCase().match(/(\d+(?:[.,]\d+)?)\s*(kg|g|grams?)\b/);
    if (!m) return null;
    let val = parseFloat(m[1].replace(",", "."));
    if (m[2] === "kg") val *= 1000;
    return val;
  }

  const CATEGORY_RULES = [
    [/pizza|calzone|breadstick|cheesy bread/i, "Pizza"],
    [/burger|cheeseburger|hamburger|whopper|big mac|mcchicken|butterburger|slider|patty melt/i, "Burgers"],
    [/salad|zalad|cobb|caesar|greens/i, "Salads"],
    [/burrito|bowl|taco|quesadilla|nachos|crunchwrap|fajita/i, "Mexican & Bowls"],
    [/wrap|unwich|pita|gyro|panini/i, "Wraps & Paninis"],
    [/club|sub|hoagie|sandwich|melt|panini|biscuit|croissant|muffin|toast|bagel|roll/i, "Sandwiches"],
    [/wings?|tenders?|nuggets?|drumstick|drumette|chicken|popcorn/i, "Chicken & Wings"],
    [/salmon|fish|shrimp|cod|tuna|seafood|lobster|crab/i, "Seafood"],
    [/soup|chili|chowder|bisque/i, "Soups & Chili"],
    [/pasta|spaghetti|fettuccine|macaroni|noodle|alfredo|lasagna|linguine|ramen/i, "Pasta & Noodles"],
    [/egg|omelet|omelette|pancake|waffle|hash brown|breakfast|bacon/i, "Breakfast"],
    [/fries|fry|onion ring|potato|hashbrown|mashed|corn|broccoli|rice|beans|coleslaw|slaw|\bside\b|breadstick|chips|appetizer|stick/i, "Sides"],
    [/shake|sundae|cone|blizzard|mcflurry|cookie|brownie|cake|pie|donut|doughnut|churro|cinnamon|dessert|ice cream|frosty|cheesecake/i, "Desserts"],
    [/coffee|latte|frappe|tea|lemonade|soda|cola|pepsi|sprite|drink|smoothie|refresher|juice|milk|bottle|water/i, "Drinks"]
  ];

  const MEAT_RE = /\b(chicken|beef|steak|pork|bacon|ham|turkey|fish|salmon|shrimp|tuna|cod|sausage|pepperoni|meatball|meat|brisket|carnitas|barbacoa|carne|crispy chicken|nugget|tender|wing|hot ?dog|gyro|lamb|crab|lobster|anchov|duck|pastrami|salami|prosciutto)\b/i;

  function inferCategoryJS(name) {
    for (const [re, cat] of CATEGORY_RULES) {
      if (re.test(name)) return cat;
    }
    return "Entrees";
  }

  // `sugar` is grams of total sugars per serving, or null/undefined when the source doesn't publish it.
  function inferTagsJS(name, kcal, protein, carbs, fat, sugar) {
    const tags = [];
    const n = String(name || "").toLowerCase();
    if (protein >= 25 && kcal > 0) tags.push("High Protein");
    if (protein >= 15 && carbs <= 15 && kcal > 0) tags.push("Low Carb");
    if (protein >= 15 && carbs <= 8 && fat >= 8) tags.push("Keto");
    if (kcal > 0 && kcal <= 400) tags.push("Low Calorie");
    const sugarKnown = typeof sugar === "number" && Number.isFinite(sugar) && sugar >= 0;
    if (sugarKnown && sugar <= LOW_SUGAR_MAX) tags.push("Low Sugar");
    if (!MEAT_RE.test(n) && !/fish|shrimp|gelatin|lard|tallow/.test(n)) {
      if (!/\b(cheese|milk|cream|butter|yogurt|egg|ranch|mayo|parmesan|cheddar|mozzarella)\b/.test(n)) {
        tags.push("Vegan");
      }
      if (!/\b(beef|chicken|pork|steak)\b/.test(n)) tags.push("Vegetarian");
    }
    // Keep "Low Sugar" when it applies (one extra slot), otherwise the historical 5-tag cap.
    return tags.includes("Low Sugar") ? tags.slice(0, 6) : tags.slice(0, 5);
  }

  function cleanOFFName(name, chain) {
    let n = String(name || "").replace(/&amp;/gi, "&").replace(/&#39;/g, "'").trim();
    if (!n) return "";
    n = n.replace(/^[a-z]{2}:\s*/i, "");
    if (chain) {
      const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const parts = chain.split(/[\/&]/).map((p) => p.trim()).filter(Boolean).map(esc);
      if (parts.length) {
        const alt = parts.join("|");
        // Strip the full brand first ("Noodles & Company, ..."), then any single brand word or "& Company" leftover.
        n = n.replace(new RegExp("^" + esc(chain.trim()) + "[\\s,\\-:]+", "i"), "");
        n = n.replace(new RegExp("^(?:" + alt + ")[\\s,\\-:]+", "i"), "");
        n = n.replace(new RegExp("^&\\s*(?:" + alt + ")?[\\s,\\-:]+", "i"), "");
        n = n.replace(/^&\s+/, "");
        n = n.replace(new RegExp("[\\s,\\-:]+(?:" + alt + ")$", "i"), "");
      }
    }
    n = n.replace(/\s+/g, " ").replace(/^[\s,\-–—|&]+|[\s,\-–—|&]+$/g, "");
    return formatTitle(n);
  }

  function normalizeOFFProduct(hit, chainLabel) {
    const chain = chainLabel || formatTitle(String((hit.brands && hit.brands[0]) || "Open Food Facts").replace(/^xx:/i, ""));
    const name = cleanOFFName(hit.product_name, chain);
    if (!name || name.length < 3 || name.length > 90) return null;

    const n = hit.nutriments || {};
    let kcal = offToFloat(n["energy-kcal_100g"]);
    if (kcal == null) {
      const kj = offToFloat(n["energy-kj_100g"]) ?? offToFloat(n.energy_100g);
      if (kj != null) kcal = kj / 4.184;
    }
    let protein = offToFloat(n.proteins_100g) || 0;
    let carbs = offToFloat(n.carbohydrates_100g) || 0;
    let fat = offToFloat(n.fat_100g) || 0;
    // Total sugars per 100 g as published by Open Food Facts; null when absent (never assumed 0).
    let sugar = offToFloat(n.sugars_100g);
    if (sugar != null && !(sugar >= 0 && sugar <= 100)) sugar = null;

    if (protein > 100 || carbs > 100 || fat > 100 || (kcal || 0) > 950) {
      if ((kcal || 0) > 950 && protein > 100) {
        kcal = kcal ? kcal / 100 : kcal;
        protein /= 100;
        carbs /= 100;
        fat /= 100;
        if (sugar != null) sugar /= 100;
      } else if ((kcal || 0) > 950) {
        kcal = kcal / 4.184;
      }
    }

    if (kcal == null || kcal <= 0) kcal = protein * 4 + carbs * 4 + fat * 9;
    if (!kcal || kcal <= 0 || kcal > 900) return null;

    protein = Math.max(0, Math.min(100, protein));
    carbs = Math.max(0, Math.min(100, carbs));
    fat = Math.max(0, Math.min(100, fat));

    const calc = protein * 4 + carbs * 4 + fat * 9;
    if (calc > 40 && (kcal < calc * 0.45 || kcal > calc * 1.9)) kcal = calc;

    const grams = parseGrams(hit.serving_size) || parseGrams(hit.quantity);
    let factor = 1;
    let serving = "Per 100 g";
    if (grams && grams >= 20 && grams <= 800) {
      factor = grams / 100;
      serving = Math.round(grams) === 100 ? "Per 100 g" : `1 serving (${Math.round(grams)} g)`;
    }

    const kcalS = Math.round(kcal * factor);
    const proteinS = Math.round(protein * factor * 10) / 10;
    const carbsS = Math.round(carbs * factor * 10) / 10;
    const fatS = Math.round(fat * factor * 10) / 10;
    let sugarS = sugar == null ? null : Math.round(sugar * factor * 10) / 10;
    // Total sugars cannot exceed total carbohydrate; an inconsistent crowd-sourced row (beyond
    // rounding) is treated as not publishing sugar rather than showing a nonsense number.
    if (sugarS != null && sugarS > carbsS + 1) sugarS = null;
    if (kcalS <= 0 || kcalS > 2000) return null;

    const ingText = String(hit.ingredients_text || "").trim();
    let ingredients = [];
    if (ingText) {
      ingredients = ingText
        .split(/[,;]/)
        .map((p) => p.replace(/^[\s.]+|[\s.;]+$/g, ""))
        .filter((p) => p && p.length <= 60)
        .slice(0, 10)
        .map((p) => ({ name: formatTitle(p), measure: "" }));
    }
    if (!ingredients.length) ingredients = [{ name, measure: serving }];

    const category = inferCategoryJS(name);
    const slug = normText(chain).replace(/\s+/g, "-");
    const item = {
      id: `off-live-${slug}-${hit.code || Math.random().toString(36).slice(2, 9)}`,
      chain,
      name,
      cuisine: category,
      category,
      serving,
      image: null,
      ingredients,
      kcal: kcalS,
      protein: proteinS,
      carbs: carbsS,
      fat: fatS,
      tags: inferTagsJS(name, kcalS, proteinS, carbsS, fatS, sugarS),
      source: "Open Food Facts"
    };
    if (sugarS != null) item.sugar = sugarS;
    return item;
  }

  /* ============ Menu merging helpers ============ */

  function dedupeItems(items) {
    const seen = new Set();
    const out = [];
    for (const it of items) {
      const key = `${normText(it.chain)}|${normText(it.name)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(it);
    }
    return out;
  }

  // Curated items use a few short category names ("Bowls", "Salad", "Chicken", ...).
  // Map them onto the same category set the Open Food Facts items use so filters don't fragment.
  const CURATED_CATEGORY_MAP = {
    bowl: "Mexican & Bowls",
    bowls: "Mexican & Bowls",
    salad: "Salads",
    salads: "Salads",
    chicken: "Chicken & Wings",
    sandwich: "Sandwiches",
    sandwiches: "Sandwiches",
    wrap: "Wraps & Paninis",
    wraps: "Wraps & Paninis",
    beef: "Entrees",
    sauce: "Sauces & Dips",
    sauces: "Sauces & Dips",
    rub: "Sauces & Dips",
    rubs: "Sauces & Dips",
    dip: "Sauces & Dips",
    dips: "Sauces & Dips",
    "sauces dips": "Sauces & Dips"
  };

  function canonicalCategory(raw, name) {
    const key = normText(raw);
    if (CURATED_CATEGORY_MAP[key]) return CURATED_CATEGORY_MAP[key];
    if (CATEGORY_RULES.some(([, cat]) => cat === raw)) return raw;
    return inferCategoryJS(name);
  }

  function normalizeCuratedItem(m) {
    return {
      ...m,
      image: m.image ?? null,
      category: canonicalCategory(m.category || m.cuisine, m.name)
    };
  }

  function getCuratedChainItems(chain) {
    return (window.REAL_CHAIN_MENUS || []).filter((m) => m.chain === chain).map(normalizeCuratedItem);
  }

  function getLocalOFFChainItems(chain) {
    const items = window.OFF_CHAIN_MENUS?.[chain] || [];
    // Skip any stored row with unusable nutrition (0-kcal rounding artefacts, >2000 kcal
    // outliers from community data-entry errors) — same limits the live normalizer uses.
    return items.filter(
      (it) =>
        it &&
        it.name &&
        Number(it.kcal) > 0 &&
        Number(it.kcal) <= 2000 &&
        [it.protein, it.carbs, it.fat].every((v) => typeof v === "number" && Number.isFinite(v) && v >= 0)
    );
  }

  function getAllChainLabels() {
    const labels = new Set(CHAIN_DEFS.map((c) => c.label));
    Object.keys(window.OFF_CHAIN_MENUS || {}).forEach((k) => labels.add(k));
    return Array.from(labels);
  }

  function getAllChainMenuItems() {
    const curated = (window.REAL_CHAIN_MENUS || []).map(normalizeCuratedItem);
    const offAll = [];
    const menus = window.OFF_CHAIN_MENUS || {};
    for (const chain of Object.keys(menus)) {
      for (const it of getLocalOFFChainItems(chain)) offAll.push(it);
    }
    return dedupeItems([...curated, ...offAll]);
  }

  /* ============ Live Open Food Facts lookup ============ */

  async function liveSearchOFF(query, brandLabels) {
    const url = `${OFF_SEARCH}?q=${encodeURIComponent(query)}&page_size=100&fields=${encodeURIComponent(OFF_FIELDS)}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    try {
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) return { items: [], ok: false };
      const data = await res.json();
      const hits = Array.isArray(data.hits) ? data.hits : [];

      // Name variants per label: as written, title-cased, and without a leading "The"
      // (e.g. "The Halal Guys" should still match a product called "Halal guys regular combo").
      const labelVariants = (brandLabels || []).map((b) =>
        Array.from(
          new Set([normText(b), normText(formatTitle(b)), normText(String(b).replace(/^the\s+/i, ""))])
        ).filter((v) => v.length >= 3)
      );

      const items = [];
      for (const h of hits) {
        const brandArr = Array.isArray(h.brands) ? h.brands : h.brands ? [h.brands] : [];
        const brandText = brandArr.map((b) => normText(String(b).replace(/^xx:/i, ""))).join(" ");
        const nameNorm = normText(h.product_name);
        const matchedBrand = labelVariants.some((variants) => variants.some((v) => brandText.includes(v)));
        const matchedName = labelVariants.some((variants) =>
          variants.some((v) => nameNorm === v || nameNorm.startsWith(`${v} `) || nameNorm.includes(` ${v} `))
        );
        if (brandLabels && brandLabels.length && !matchedBrand && !matchedName) continue;

        const chainLabel = brandLabels && brandLabels.length ? brandLabels[0] : formatTitle(brandArr[0] || query);
        const item = normalizeOFFProduct(h, chainLabel);
        if (item) items.push(item);
      }
      return { items: dedupeItems(items), ok: true };
    } catch {
      clearTimeout(timer);
      return { items: [], ok: false };
    }
  }

  /* ============ Public API ============ */

  window.NutriQuestAPI = {
    matchKnownChain,
    handoffUrl,
    handoffQuery,
    HANDOFF_PROVIDERS,
    // Sugar: 5 g or less of total sugars per serving counts as "Low Sugar".
    LOW_SUGAR_MAX,
    hasSugar,
    // Grocery mode
    GROCERY_HANDOFF_PROVIDERS,
    GROCERY_CHAINS,
    DEFAULT_GROCERY_PROVIDERS,
    matchGroceryChain,
    groceryChainForStore,
    groceryProvidersFor,
    groceryHandoffQuery,
    groceryHandoffUrl,
    getGroceryItems,
    searchGroceryItems,
    // Homemade recipes (grocery mode)
    INSTACART_UNITS,
    RECIPE_PANTRY_NOTE,
    getRecipes,
    recipeIngredients,
    recipeTotals,
    recipeTags,
    recipeToMeal,
    getRecipeMeals,
    searchRecipeMeals,
    recipeBuyLine,
    recipeShoppingList,
    createInstacartList,
    // Kroger hand-off (OAuth sign-in + reviewed cart add, via the kroger Edge Function)
    KROGER_PROVIDER_CHAINS,
    KROGER_LINK_STORAGE_KEY,
    KROGER_CART_URL,
    KROGER_CHECKOUT_URL,
    isKrogerProvider,
    krogerChainForProvider,
    krogerChainForStore,
    krogerLinkKey,
    krogerDefaultQuantity,
    kroger,
    MENU_CACHE_VERSION,
    CHAIN_DEFS,
    CHAIN_CATEGORIES,
    getAllChainLabels,
    getAllChainMenuItems,

    // 1) ZIP code -> City, State, lat, lon
    async lookupZip(zip) {
      const clean = String(zip || "").trim();
      if (!/^\d{5}$/.test(clean)) {
        throw new Error("Please enter a valid 5-digit US ZIP code.");
      }
      const res = await fetch(`https://api.zippopotam.us/us/${clean}`);
      if (!res.ok) throw new Error("ZIP code not found. Try another 5-digit US ZIP code.");
      const data = await res.json();
      const place = data.places?.[0];
      if (!place) throw new Error("No location found for that ZIP code.");
      return {
        zip: clean,
        city: place["place name"],
        state: place["state abbreviation"],
        lat: parseFloat(place.latitude),
        lon: parseFloat(place.longitude)
      };
    },

    // 2) Real nearby restaurants via OpenStreetMap Overpass API
    async fetchNearbyRestaurants(lat, lon) {
      const query = `[out:json][timeout:12];(node["amenity"="restaurant"](around:4500,${lat},${lon});node["amenity"="fast_food"](around:4000,${lat},${lon});way["amenity"="restaurant"](around:4500,${lat},${lon});way["amenity"="fast_food"](around:4000,${lat},${lon}););out center 60;`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10500);
      try {
        const res = await fetch("https://overpass-api.de/api/interpreter", {
          method: "POST",
          body: `data=${encodeURIComponent(query)}`,
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          signal: controller.signal
        });
        clearTimeout(timer);
        if (!res.ok) throw new Error("OpenStreetMap Overpass API is busy right now.");
        const data = await res.json();

        const seen = new Set();
        const items = (data.elements || [])
          .filter((el) => el.tags && el.tags.name)
          .map((el) => {
            const elLat = el.lat ?? el.center?.lat;
            const elLon = el.lon ?? el.center?.lon;
            if (elLat == null || elLon == null) return null;

            const name = el.tags.name.trim();
            const keyName = name.toLowerCase();
            if (seen.has(keyName)) return null;
            seen.add(keyName);

            const dist = haversineMiles(lat, lon, elLat, elLon);
            const rawCuisine = el.tags.cuisine || "";
            const cuisine = rawCuisine
              ? rawCuisine.split(";")[0].replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())
              : el.tags.amenity === "fast_food"
                ? "Fast Food"
                : "Restaurant";

            const addrParts = [el.tags["addr:housenumber"], el.tags["addr:street"]].filter(Boolean);
            const address = addrParts.join(" ") || "";
            const chainMatch = matchKnownChain(name);
            return {
              id: `osm-${el.id}`,
              name,
              cuisine,
              address,
              distance: Number(dist.toFixed(1)),
              chainMatch,
              // Independent spots can still be opened honestly: their own site / menu page when
              // OpenStreetMap lists one. Never a guessed menu.
              local: !chainMatch,
              website: httpUrl(el.tags.website || el.tags["contact:website"]),
              menuUrl: httpUrl(el.tags.menu),
              source: "OpenStreetMap"
            };
          })
          .filter(Boolean)
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 30);

        return { restaurants: items, live: true };
      } catch (err) {
        clearTimeout(timer);
        return { restaurants: [], live: false, error: err.message || "Could not load nearby restaurants." };
      }
    },

    // 2b) Real nearby grocery stores via OpenStreetMap Overpass API (supermarkets, grocers, wholesale clubs)
    async fetchNearbyGroceryStores(lat, lon) {
      const q = `shop~"^(supermarket|grocery|wholesale)$"`;
      const query = `[out:json][timeout:12];(node[${q}](around:6500,${lat},${lon});way[${q}](around:6500,${lat},${lon}););out center 80;`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10500);
      try {
        const res = await fetch("https://overpass-api.de/api/interpreter", {
          method: "POST",
          body: `data=${encodeURIComponent(query)}`,
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          signal: controller.signal
        });
        clearTimeout(timer);
        if (!res.ok) throw new Error("OpenStreetMap Overpass API is busy right now.");
        const data = await res.json();

        // Compute distance first, then keep the closest branch of each store name.
        const mapped = (data.elements || [])
          .filter((el) => el.tags && el.tags.name)
          .map((el) => {
            const elLat = el.lat ?? el.center?.lat;
            const elLon = el.lon ?? el.center?.lon;
            if (elLat == null || elLon == null) return null;
            const name = String(el.tags.name).trim();
            const dist = haversineMiles(lat, lon, elLat, elLon);
            const addrParts = [el.tags["addr:housenumber"], el.tags["addr:street"]].filter(Boolean);
            const chain = matchGroceryChain(name);
            return {
              id: `osm-${el.id}`,
              name,
              cuisine: chain ? chain.category : el.tags.shop === "grocery" ? "Grocery store" : el.tags.shop === "wholesale" ? "Wholesale" : "Supermarket",
              address: addrParts.join(" ") || "",
              distance: Number(dist.toFixed(1)),
              chainMatch: chain ? chain.label : null,
              storeType: "grocery",
              website: httpUrl(el.tags.website || el.tags["contact:website"]),
              source: "OpenStreetMap"
            };
          })
          .filter(Boolean)
          .sort((a, b) => a.distance - b.distance);

        const seen = new Set();
        const stores = [];
        for (const s of mapped) {
          const keyName = s.name.toLowerCase();
          if (seen.has(keyName)) continue;
          seen.add(keyName);
          stores.push(s);
          if (stores.length >= 30) break;
        }
        return { stores, live: true };
      } catch (err) {
        clearTimeout(timer);
        return { stores: [], live: false, error: err.message || "Could not load nearby grocery stores." };
      }
    },

    // 3) Automatically look up EVERY menu item for a restaurant (curated + full OFF DB + live OFF)
    async fetchRestaurantMenu(restaurant) {
      if (!restaurant || !restaurant.name) {
        return { items: [], sourceLabel: "No restaurant selected", found: false };
      }
      const key = String(restaurant.id || restaurant.name).toLowerCase();
      // A chain card from the search bar carries an explicit chain label. A real-world
      // place (an OpenStreetMap nearby spot, or a selection saved by an older version)
      // is always matched again with the current matcher, so a stale wrong match can't stick.
      const chain = restaurant.fromSearch
        ? restaurant.chainMatch || matchKnownChain(restaurant.name)
        : matchKnownChain(restaurant.name);

      const cached = window.NutriQuest?.loadState().localMenus?.[key];
      if (cached && cached.found && cached.items?.length && cached.cacheVersion === MENU_CACHE_VERSION) {
        return { items: cached.items, sourceLabel: cached.sourceLabel, found: true };
      }

      let combined = [];
      let liveOk = false;
      let liveCount = 0;

      if (chain) {
        const curated = getCuratedChainItems(chain);
        const localOff = getLocalOFFChainItems(chain);
        combined = dedupeItems([...curated, ...localOff]);

        // Also fetch the latest live OFF items (covers items added since build + extra coverage)
        const live = await liveSearchOFF(chain, [chain]);
        liveOk = live.ok;
        if (live.items.length) {
          const before = combined.length;
          combined = dedupeItems([...combined, ...live.items]);
          liveCount = Math.max(0, combined.length - before);
        }
      } else {
        // Independent local restaurant: strict brand/name match via live Open Food Facts
        const live = await liveSearchOFF(restaurant.name, [restaurant.name]);
        liveOk = live.ok;
        combined = live.items;
        liveCount = live.items.length;
      }

      const found = combined.length > 0;
      const sourceLabel = found
        ? chain
          ? `${chain}: ${combined.length} real items (published menu + Open Food Facts${liveCount ? " live +" + liveCount : ""})`
          : `${restaurant.name}: ${combined.length} items via Open Food Facts live`
        : liveOk
          ? "No menu found"
          : "Menu lookup temporarily unavailable";

      // Only cache successful lookups (never trap users with failed/empty caches)
      if (found) {
        window.NutriQuest?.updateState((s) => {
          s.localMenus[key] = {
            name: restaurant.name,
            items: combined,
            sourceLabel,
            found: true,
            cacheVersion: MENU_CACHE_VERSION,
            checkedAt: new Date().toISOString()
          };
        });
      }

      return { items: combined, sourceLabel, found };
    },

    // 4) USDA FoodData Central live search (optional supplement)
    async searchUSDA(query, pageSize = 12) {
      const url = `${USDA_BASE}?api_key=DEMO_KEY&query=${encodeURIComponent(query)}&pageSize=${pageSize}`;
      const res = await fetch(url);
      if (!res.ok) return [];
      const data = await res.json();
      return (data.foods || [])
        .map((f) => {
          const nutrients = f.foodNutrients || [];
          const kcalEntry = nutrients.find((n) => n.nutrientName === "Energy" && String(n.unitName).toUpperCase() === "KCAL");
          const kcal100 = Number(kcalEntry?.value || 0);
          if (kcal100 <= 0) return null;
          const get = (nm) => Number((nutrients.find((n) => n.nutrientName === nm) || {}).value || 0);
          const hasServing = f.servingSize && String(f.servingSizeUnit || "").toLowerCase() === "g" && Number(f.servingSize) >= 25 && Number(f.servingSize) <= 800;
          const factor = hasServing ? Number(f.servingSize) / 100 : 1;
          const serving = hasServing ? `1 serving (${Math.round(Number(f.servingSize))} g)` : "Per 100 g (USDA standard)";
          const brand = f.brandOwner || f.brandName || "";
          const name = formatTitle(f.description);
          const rawIng = String(f.ingredients || "").trim();
          const ingredients = rawIng
            ? rawIng.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 10).map((nm) => ({ name: formatTitle(nm), measure: "" }))
            : [{ name, measure: serving }];
          const kcal = Math.round(kcal100 * factor);
          const protein = Math.round(get("Protein") * factor * 10) / 10;
          const carbs = Math.round(get("Carbohydrate, by difference") * factor * 10) / 10;
          const fat = Math.round(get("Total lipid (fat)") * factor * 10) / 10;
          // Total sugars only when the USDA record actually lists the nutrient (never defaulted to 0).
          const sugarEntry = nutrients.find((n) =>
            /^(total sugars|sugars,?\s*total(\s+including\s+nlea)?|sugars,\s*total)$/i.test(String(n.nutrientName || "").trim())
          );
          const sugarRaw = sugarEntry ? Number(sugarEntry.value) : NaN;
          let sugar = Number.isFinite(sugarRaw) && sugarRaw >= 0 && sugarRaw <= 100 ? Math.round(sugarRaw * factor * 10) / 10 : null;
          if (sugar != null && sugar > carbs + 1) sugar = null; // sugars can't exceed total carbohydrate
          const item = {
            id: `usda-${f.fdcId}`,
            chain: brand ? formatTitle(brand) : "USDA FoodData Central",
            name,
            cuisine: f.foodCategory || "Verified Entry",
            category: inferCategoryJS(name),
            serving,
            image: null,
            ingredients,
            kcal,
            protein,
            carbs,
            fat,
            tags: inferTagsJS(name, kcal, protein, carbs, fat, sugar),
            source: brand ? `USDA · ${formatTitle(brand)}` : "USDA FoodData Central"
          };
          if (sugar != null) item.sugar = sugar;
          return item;
        })
        .filter(Boolean);
    },

    // 5) Live search across local menus + Open Food Facts + USDA
    async searchLive(query) {
      const q = String(query || "").trim();
      if (!q) return { meals: [], sourceLabel: "Enter a search term", found: false };
      const qNorm = normText(q);
      const chain = matchKnownChain(q);

      const localPool = chain ? dedupeItems([...getCuratedChainItems(chain), ...getLocalOFFChainItems(chain)]) : getAllChainMenuItems();
      const localMatches = localPool
        .filter((m) => {
          const hay = normText(`${m.chain} ${m.name} ${m.category} ${(m.tags || []).join(" ")}`);
          return qNorm.split(" ").every((w) => hay.includes(w));
        })
        .slice(0, 300);

      const [offLive, usdaLive] = await Promise.all([
        liveSearchOFF(chain || q, chain ? [chain] : null).catch(() => ({ items: [] })),
        this.searchUSDA(q, 12).catch(() => [])
      ]);

      // Only keep live items that match the full query (not just the chain name), so a
      // search like "chipotle steak" doesn't pull in every Chipotle sauce and side.
      const queryWords = qNorm.split(" ").filter(Boolean);
      const preciseOFF = (offLive.items || []).filter((it) => {
        const hay = normText(`${it.chain} ${it.name} ${it.category} ${(it.tags || []).join(" ")}`);
        return queryWords.every((w) => hay.includes(w));
      });

      const combined = dedupeItems([...localMatches, ...preciseOFF, ...(usdaLive || [])]);
      return {
        meals: combined.slice(0, 300),
        found: combined.length > 0,
        total: combined.length,
        sourceLabel: `Search "${q}": ${combined.length} real items`
      };
    },

    // 6) Load REAL items for the selected restaurant (or browse all chains / live search).
    //    In grocery mode the pool is homemade recipes built from USDA grocery data instead of
    //    restaurant menus; each recipe's per-serving nutrition comes from its USDA ingredients.
    async fetchMeals({ selectedRestaurant, customQuery = "", storeType = "" }) {
      const groceryMode = storeType === "grocery" || Boolean(selectedRestaurant && selectedRestaurant.storeType === "grocery");
      if (groceryMode) {
        const q = customQuery.trim();
        const meals = searchRecipeMeals(q);
        return {
          meals,
          found: meals.length > 0,
          storeType: "grocery",
          sourceLabel: q
            ? `Recipe search “${q}”: ${meals.length} homemade ${meals.length === 1 ? "meal" : "meals"}`
            : `Homemade recipes: ${meals.length} meals you can cook yourself`
        };
      }
      if (customQuery.trim()) {
        return this.searchLive(customQuery);
      }

      if (selectedRestaurant) {
        const menu = await this.fetchRestaurantMenu(selectedRestaurant);
        return { meals: menu.items, found: menu.found, sourceLabel: menu.sourceLabel };
      }

      const all = getAllChainMenuItems();
      return {
        meals: all,
        found: all.length > 0,
        sourceLabel: `All published chain menus: ${all.length.toLocaleString()} real items across ${new Set(all.map((it) => it.chain || it.source)).size} chains`
      };
    },

    // 7) Ingredient nutrition lookup (Open Food Facts Search-a-licious)
    async lookupIngredientNutrition(ingredientName) {
      const url = `${OFF_SEARCH}?q=${encodeURIComponent(ingredientName)}&page_size=5&fields=${encodeURIComponent("product_name,brands,nutriments,serving_size")}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Lookup failed");
      const data = await res.json();
      for (const h of data.hits || []) {
        const n = h.nutriments || {};
        const kcal = offToFloat(n["energy-kcal_100g"]);
        const protein = offToFloat(n.proteins_100g);
        if (kcal == null && protein == null) continue;
        const item = normalizeOFFProduct(h, null);
        const sugar100 = offToFloat(n.sugars_100g);
        const carbs100 = offToFloat(n.carbohydrates_100g) || 0;
        let sugar = sugar100 != null && sugar100 >= 0 && sugar100 <= 100 ? Math.round(sugar100 * 10) / 10 : null;
        if (sugar != null && sugar > carbs100 + 1) sugar = null; // sugars can't exceed total carbohydrate
        return {
          product: formatTitle(h.product_name || ingredientName),
          kcal: Math.round(kcal || item?.kcal || 0),
          protein: Math.round((protein || 0) * 10) / 10,
          carbs: Math.round(carbs100 * 10) / 10,
          fat: Math.round((offToFloat(n.fat_100g) || 0) * 10) / 10,
          // Grams of total sugars per 100 g, or null when Open Food Facts doesn't publish it.
          sugar,
          basis: item?.serving || "Per 100 g"
        };
      }
      return null;
    },

    // 8) Score a real meal against user preferences (0 - 99%)
    scoreMeal(meal, preferences) {
      const likes = (preferences?.likes || []).map((x) => x.toLowerCase());
      const dislikes = (preferences?.dislikes || []).map((x) => x.toLowerCase());
      const diets = (preferences?.diets || []).filter((d) => d !== "Anything");
      const targetKcal = Number(preferences?.calories || 600);
      const targetProtein = Number(preferences?.protein || 40);

      const baseParts = [
        meal.name,
        meal.chain,
        meal.cuisine,
        meal.category,
        ...(meal.ingredients || []).map((i) => i.name)
      ];
      const searchable = [...baseParts, ...(meal.tags || [])].join(" ").toLowerCase();
      // "Dairy-Free" / "Gluten-Free" tags must never count as containing the disliked "Dairy".
      const dislikeSearchable = [...baseParts, ...(meal.tags || []).filter((t) => !/-free$/i.test(String(t)))].join(" ").toLowerCase();

      let score = 68;
      const reasons = [];

      let likeHits = 0;
      for (const like of likes) {
        if (searchable.includes(like)) {
          likeHits++;
          score += 8;
        }
      }
      if (likeHits > 0) reasons.push(`Matches ${likeHits} like${likeHits > 1 ? "s" : ""}`);

      const dislikeHits = [];
      for (const d of dislikes) {
        if (dislikeSearchable.includes(d)) {
          dislikeHits.push(d);
          score -= 22;
        }
      }
      if (dislikeHits.length > 0) reasons.push(`Contains ${dislikeHits[0]}`);

      const kcalDiff = Math.abs(meal.kcal - targetKcal);
      if (kcalDiff <= 120) {
        score += 12;
        reasons.push("On-target kcal");
      } else if (kcalDiff <= 250) {
        score += 4;
      } else {
        score -= Math.min(18, Math.round((kcalDiff - 250) / 35));
      }

      const proteinDiff = meal.protein - targetProtein;
      if (proteinDiff >= -5) {
        score += 12;
        if (proteinDiff >= 0) reasons.push("Hits protein goal");
      } else {
        score -= Math.min(14, Math.round(Math.abs(proteinDiff) / 2.5));
      }

      const mealTagsLower = (meal.tags || []).map((t) => t.toLowerCase());
      let dietMatches = 0;
      for (const diet of diets) {
        if (mealTagsLower.includes(diet.toLowerCase())) {
          dietMatches++;
          score += 6;
        } else {
          score -= 8;
        }
      }
      if (dietMatches > 0) reasons.push(`${dietMatches} diet match${dietMatches > 1 ? "es" : ""}`);

      return {
        ...meal,
        matchScore: Math.max(15, Math.min(99, Math.round(score))),
        hasDislike: dislikeHits.length > 0,
        dislikeHits,
        reasons: reasons.slice(0, 3)
      };
    }
  };
})();
