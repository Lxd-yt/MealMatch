// Shared preference options & REAL published restaurant menu items for NutriQuest
// Nutrition figures are based on published US chain nutrition guides (standard single serving).

window.NUTRIQUEST_OPTIONS = {
  likes: [
    "Chicken", "Salmon", "Steak", "Beef", "Turkey",
    "Tofu", "Falafel", "Avocado", "Rice", "Beans",
    "Mexican", "Mediterranean", "Asian", "Salad",
    "Bowls", "Sandwich", "Wrap", "Tacos", "Spicy"
  ],
  dislikes: [
    "Mushrooms", "Cilantro", "Olives", "Onions", "Tomatoes",
    "Cheese", "Dairy", "Eggs", "Pork", "Nuts",
    "Beans", "Corn", "Spicy", "Bell Peppers", "Seafood"
  ],
  diets: [
    "Anything",
    "High Protein",
    "Low Carb",
    "Keto",
    "Vegetarian",
    "Vegan",
    "Gluten-Free",
    "Dairy-Free",
    "Low Calorie",
    // Low Sugar = 5 g or less of total sugars per serving (FDA "low" level). Only meals whose
    // source publishes sugar can match it; items without a published value don't.
    "Low Sugar"
  ]
};

// Real menu items from major US chains with published nutrition data (per serving)
window.REAL_CHAIN_MENUS = [
  // ---------- CHIPOTLE ----------
  {
    id: "chipotle-chicken-bowl",
    chain: "Chipotle",
    name: "Chicken Burrito Bowl",
    cuisine: "Mexican",
    category: "Bowls",
    serving: "1 bowl (~540 g)",
    image: null,
    ingredients: [
      { name: "Grilled chicken", measure: "4 oz" },
      { name: "Cilantro-lime white rice", measure: "4 oz" },
      { name: "Black beans", measure: "4 oz" },
      { name: "Fajita veggies", measure: "2 oz" },
      { name: "Fresh tomato salsa", measure: "2 oz" },
      { name: "Romaine lettuce", measure: "1 oz" }
    ],
    kcal: 555,
    protein: 44,
    carbs: 63,
    fat: 14,
    tags: ["High Protein", "Gluten-Free", "Dairy-Free"],
    source: "Chipotle Published Menu"
  },
  {
    id: "chipotle-steak-salad",
    chain: "Chipotle",
    name: "Steak High-Protein Salad Bowl",
    cuisine: "Mexican",
    category: "Salad",
    serving: "1 bowl (~430 g)",
    image: null,
    ingredients: [
      { name: "Grilled steak", measure: "4 oz" },
      { name: "Supergreens lettuce blend", measure: "3 oz" },
      { name: "Black beans", measure: "4 oz" },
      { name: "Tomatillo-green chili salsa", measure: "2 oz" },
      { name: "Guacamole (avocado)", measure: "4 oz" }
    ],
    kcal: 530,
    protein: 32,
    carbs: 35,
    fat: 30,
    tags: ["High Protein", "Gluten-Free", "Dairy-Free"],
    source: "Chipotle Published Menu"
  },
  {
    id: "chipotle-sofritas-bowl",
    chain: "Chipotle",
    name: "Sofritas Vegan Burrito Bowl",
    cuisine: "Mexican",
    category: "Bowls",
    serving: "1 bowl (~500 g)",
    image: null,
    ingredients: [
      { name: "Sofritas (braised organic tofu)", measure: "4 oz" },
      { name: "Cilantro-lime brown rice", measure: "4 oz" },
      { name: "Black beans", measure: "4 oz" },
      { name: "Roasted chili-corn salsa", measure: "2 oz" },
      { name: "Romaine lettuce", measure: "1 oz" }
    ],
    kcal: 575,
    protein: 22,
    carbs: 78,
    fat: 20,
    tags: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free"],
    source: "Chipotle Published Menu"
  },
  {
    id: "chipotle-keto-salad",
    chain: "Chipotle",
    name: "Keto Salad Bowl (Chicken)",
    cuisine: "Mexican",
    category: "Salad",
    serving: "1 bowl (~380 g)",
    image: null,
    ingredients: [
      { name: "Grilled chicken", measure: "4 oz" },
      { name: "Supergreens lettuce blend", measure: "3 oz" },
      { name: "Fresh tomato salsa", measure: "2 oz" },
      { name: "Monterey Jack cheese", measure: "1 oz" },
      { name: "Guacamole (avocado)", measure: "4 oz" }
    ],
    kcal: 590,
    protein: 42,
    carbs: 15,
    fat: 42,
    tags: ["Keto", "Low Carb", "High Protein", "Gluten-Free"],
    source: "Chipotle Published Menu"
  },

  // ---------- CHICK-FIL-A ----------
  {
    id: "cfa-grilled-nuggets-12",
    chain: "Chick-fil-A",
    name: "Grilled Nuggets (12-count)",
    cuisine: "American",
    category: "Chicken",
    serving: "12 pieces (~170 g)",
    image: null,
    ingredients: [
      { name: "Boneless skinless chicken breast", measure: "12 pcs" },
      { name: "Garlic & herb seasoning", measure: "lightly seasoned" },
      { name: "Apple cider vinegar marinade", measure: "trace" }
    ],
    kcal: 200,
    protein: 38,
    carbs: 1,
    fat: 4.5,
    tags: ["High Protein", "Low Carb", "Keto", "Low Calorie", "Gluten-Free", "Dairy-Free"],
    source: "Chick-fil-A Published Menu"
  },
  {
    id: "cfa-grilled-sandwich",
    chain: "Chick-fil-A",
    name: "Grilled Chicken Sandwich",
    cuisine: "American",
    category: "Sandwich",
    serving: "1 sandwich (~210 g)",
    image: null,
    ingredients: [
      { name: "Grilled chicken breast", measure: "1 fillet" },
      { name: "Multigrain brioche bun", measure: "1 bun" },
      { name: "Green leaf lettuce", measure: "1 leaf" },
      { name: "Tomato", measure: "2 slices" },
      { name: "Honey roasted BBQ sauce", measure: "1 packet" }
    ],
    kcal: 390,
    protein: 28,
    carbs: 44,
    fat: 12,
    tags: ["Low Calorie", "Dairy-Free"],
    source: "Chick-fil-A Published Menu"
  },
  {
    id: "cfa-cool-wrap",
    chain: "Chick-fil-A",
    name: "Grilled Chicken Cool Wrap",
    cuisine: "American",
    category: "Wrap",
    serving: "1 wrap (~209 g)",
    image: null,
    ingredients: [
      { name: "Sliced grilled chicken breast", measure: "1 serving" },
      { name: "Flaxseed flour flat bread", measure: "1 wrap" },
      { name: "Green leaf lettuce", measure: "mix" },
      { name: "Monterey Jack & cheddar cheese", measure: "blend" }
    ],
    kcal: 350,
    protein: 43,
    carbs: 32,
    fat: 13,
    tags: ["High Protein", "Low Calorie"],
    source: "Chick-fil-A Published Menu"
  },
  {
    id: "cfa-spicy-sw-salad",
    chain: "Chick-fil-A",
    name: "Spicy Southwest Salad (Grilled Chicken)",
    cuisine: "Mexican",
    category: "Salad",
    serving: "1 salad (~366 g)",
    image: null,
    ingredients: [
      { name: "Grilled spicy chicken breast", measure: "1 serving" },
      { name: "Mixed greens", measure: "base" },
      { name: "Black beans & roasted corn", measure: "blend" },
      { name: "Grape tomatoes", measure: "handful" },
      { name: "Monterey Jack & cheddar cheese", measure: "shredded" },
      { name: "Poblano chiles", measure: "diced" }
    ],
    kcal: 450,
    protein: 33,
    carbs: 30,
    fat: 23,
    tags: ["High Protein", "Low Calorie", "Gluten-Free"],
    source: "Chick-fil-A Published Menu"
  },

  // ---------- PANDA EXPRESS ----------
  {
    id: "panda-teriyaki-chicken",
    chain: "Panda Express",
    name: "Grilled Teriyaki Chicken (with Super Greens)",
    cuisine: "Asian",
    category: "Bowls",
    serving: "1 entree + side (~370 g)",
    image: null,
    ingredients: [
      { name: "Grilled chicken thigh", measure: "6 oz" },
      { name: "Teriyaki glaze", measure: "1 oz" },
      { name: "Broccoli", measure: "side" },
      { name: "Kale & cabbage", measure: "side" }
    ],
    kcal: 365,
    protein: 39,
    carbs: 18,
    fat: 14,
    tags: ["High Protein", "Low Carb", "Low Calorie", "Dairy-Free"],
    source: "Panda Express Published Menu"
  },
  {
    id: "panda-broccoli-beef",
    chain: "Panda Express",
    name: "Broccoli Beef",
    cuisine: "Asian",
    category: "Beef",
    serving: "1 entree (~153 g)",
    image: null,
    ingredients: [
      { name: "Tender marinated beef", measure: "1 serving" },
      { name: "Fresh broccoli florets", measure: "1 serving" },
      { name: "Ginger soy sauce", measure: "glaze" }
    ],
    kcal: 150,
    protein: 9,
    carbs: 13,
    fat: 7,
    tags: ["Low Carb", "Low Calorie", "Dairy-Free"],
    source: "Panda Express Published Menu"
  },
  {
    id: "panda-kung-pao",
    chain: "Panda Express",
    name: "Kung Pao Chicken",
    cuisine: "Asian",
    category: "Chicken",
    serving: "1 entree (~164 g)",
    image: null,
    ingredients: [
      { name: "Diced chicken breast", measure: "1 serving" },
      { name: "Peanuts", measure: "garnish" },
      { name: "Red bell peppers", measure: "diced" },
      { name: "Zucchini", measure: "diced" },
      { name: "Chili peppers", measure: "spicy" }
    ],
    kcal: 290,
    protein: 16,
    carbs: 14,
    fat: 19,
    tags: ["Low Carb", "Low Calorie", "Dairy-Free"],
    source: "Panda Express Published Menu"
  },

  // ---------- SWEETGREEN ----------
  {
    id: "sg-harvest-bowl",
    chain: "Sweetgreen",
    name: "Harvest Bowl",
    cuisine: "Salad",
    category: "Bowls",
    serving: "1 bowl (~450 g)",
    image: null,
    ingredients: [
      { name: "Roasted chicken", measure: "1 serving" },
      { name: "Roasted sweet potatoes", measure: "1 serving" },
      { name: "Organic wild rice", measure: "base" },
      { name: "Shredded kale", measure: "base" },
      { name: "Apples & toasted almonds", measure: "topping" },
      { name: "Goat cheese", measure: "crumbled" }
    ],
    kcal: 685,
    protein: 36,
    carbs: 54,
    fat: 36,
    tags: ["High Protein", "Gluten-Free"],
    source: "Sweetgreen Published Menu"
  },
  {
    id: "sg-shroomami",
    chain: "Sweetgreen",
    name: "Shroomami Bowl (Vegan)",
    cuisine: "Asian",
    category: "Bowls",
    serving: "1 bowl (~430 g)",
    image: null,
    ingredients: [
      { name: "Roasted organic tofu", measure: "1 serving" },
      { name: "Warm portobello mushrooms", measure: "1 serving" },
      { name: "Organic wild rice", measure: "base" },
      { name: "Shredded kale", measure: "base" },
      { name: "Cucumber & shredded cabbage", measure: "topping" },
      { name: "Miso sesame ginger dressing", measure: "dressing" }
    ],
    kcal: 640,
    protein: 24,
    carbs: 58,
    fat: 34,
    tags: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free"],
    source: "Sweetgreen Published Menu"
  },
  {
    id: "sg-guacamole-greens",
    chain: "Sweetgreen",
    name: "Guacamole Greens",
    cuisine: "Mexican",
    category: "Salad",
    serving: "1 bowl (~410 g)",
    image: null,
    ingredients: [
      { name: "Roasted chicken", measure: "1 serving" },
      { name: "Avocado", measure: "1/2 sliced" },
      { name: "Tomatoes & red onions", measure: "topping" },
      { name: "Tortilla chips", measure: "crush" },
      { name: "Spring mix & romaine", measure: "base" },
      { name: "Lime cilantro jalapeno vinaigrette", measure: "dressing" }
    ],
    kcal: 530,
    protein: 32,
    carbs: 28,
    fat: 33,
    tags: ["High Protein", "Gluten-Free", "Dairy-Free"],
    source: "Sweetgreen Published Menu"
  },

  // ---------- CAVA ----------
  {
    id: "cava-harissa-avocado",
    chain: "CAVA",
    name: "Harissa Avocado Bowl",
    cuisine: "Mediterranean",
    category: "Bowls",
    serving: "1 bowl (~490 g)",
    image: null,
    ingredients: [
      { name: "Harissa honey chicken", measure: "1 serving" },
      { name: "Brown rice & supergreens", measure: "base" },
      { name: "Avocado", measure: "sliced" },
      { name: "Fire-roasted corn", measure: "topping" },
      { name: "Crumbled feta cheese", measure: "topping" },
      { name: "Hummus & red pepper hummus", measure: "dips" }
    ],
    kcal: 730,
    protein: 41,
    carbs: 59,
    fat: 38,
    tags: ["High Protein", "Gluten-Free"],
    source: "CAVA Published Menu"
  },
  {
    id: "cava-falafel-crunch",
    chain: "CAVA",
    name: "Falafel Crunch Salad",
    cuisine: "Mediterranean",
    category: "Salad",
    serving: "1 bowl (~440 g)",
    image: null,
    ingredients: [
      { name: "Falafel", measure: "4 pcs" },
      { name: "Supergreens", measure: "base" },
      { name: "Hummus & tzatziki", measure: "dips" },
      { name: "Persian cucumber", measure: "diced" },
      { name: "Pickled onions", measure: "topping" }
    ],
    kcal: 540,
    protein: 17,
    carbs: 47,
    fat: 31,
    tags: ["Vegetarian", "Gluten-Free"],
    source: "CAVA Published Menu"
  },

  // ---------- PANERA BREAD ----------
  {
    id: "panera-green-goddess-cobb",
    chain: "Panera Bread",
    name: "Green Goddess Cobb Salad with Chicken",
    cuisine: "American",
    category: "Salad",
    serving: "1 whole salad (~410 g)",
    image: null,
    ingredients: [
      { name: "Grilled chicken", measure: "1 serving" },
      { name: "Hard-boiled egg", measure: "1 egg" },
      { name: "Avocado", measure: "sliced" },
      { name: "Applewood-smoked bacon", measure: "bits" },
      { name: "Pickled red onions & tomatoes", measure: "topping" },
      { name: "Mixed greens", measure: "base" }
    ],
    kcal: 500,
    protein: 42,
    carbs: 26,
    fat: 27,
    tags: ["High Protein", "Gluten-Free", "Low Calorie"],
    source: "Panera Bread Published Menu"
  },
  {
    id: "panera-med-veggie",
    chain: "Panera Bread",
    name: "Mediterranean Veggie Sandwich",
    cuisine: "Mediterranean",
    category: "Sandwich",
    serving: "1 whole sandwich (~340 g)",
    image: null,
    ingredients: [
      { name: "Tomato basil bread", measure: "2 slices" },
      { name: "Hummus", measure: "spread" },
      { name: "Feta cheese", measure: "crumbled" },
      { name: "Cucumber & tomatoes", measure: "sliced" },
      { name: "Red onions & emerald greens", measure: "layers" }
    ],
    kcal: 640,
    protein: 23,
    carbs: 98,
    fat: 18,
    tags: ["Vegetarian"],
    source: "Panera Bread Published Menu"
  },

  // ---------- SUBWAY ----------
  {
    id: "subway-turkey-bowl",
    chain: "Subway",
    name: "Oven-Roasted Turkey Protein Bowl",
    cuisine: "American",
    category: "Bowls",
    serving: "1 bowl (~360 g)",
    image: null,
    ingredients: [
      { name: "Oven-roasted turkey breast", measure: "double portion" },
      { name: "Lettuce & spinach", measure: "base" },
      { name: "Cucumber & green peppers", measure: "diced" },
      { name: "Red onions & tomatoes", measure: "diced" }
    ],
    kcal: 220,
    protein: 37,
    carbs: 12,
    fat: 3.5,
    tags: ["High Protein", "Low Carb", "Keto", "Low Calorie", "Gluten-Free", "Dairy-Free"],
    source: "Subway Published Menu"
  },
  {
    id: "subway-steak-cheese-bowl",
    chain: "Subway",
    name: "Steak & Cheese Protein Bowl",
    cuisine: "American",
    category: "Bowls",
    serving: "1 bowl (~380 g)",
    image: null,
    ingredients: [
      { name: "Shaved steak", measure: "double portion" },
      { name: "American or provolone cheese", measure: "2 slices" },
      { name: "Bell peppers & onions", measure: "sliced" },
      { name: "Lettuce & spinach", measure: "base" }
    ],
    kcal: 420,
    protein: 45,
    carbs: 15,
    fat: 20,
    tags: ["High Protein", "Low Carb", "Keto", "Low Calorie", "Gluten-Free"],
    source: "Subway Published Menu"
  },

  // ---------- STARBUCKS ----------
  {
    id: "sbux-eggs-cheddar-box",
    chain: "Starbucks",
    name: "Eggs & Cheddar Protein Box",
    cuisine: "American",
    category: "Bowls",
    serving: "1 box (~220 g)",
    image: null,
    ingredients: [
      { name: "Cage-free hard-boiled eggs", measure: "2 eggs" },
      { name: "White cheddar cheese", measure: "slices" },
      { name: "Peanut butter", measure: "1 pack" },
      { name: "Multigrain muesli bread", measure: "1 slice" },
      { name: "Apples & grapes", measure: "side" }
    ],
    kcal: 460,
    protein: 23,
    carbs: 40,
    fat: 24,
    tags: ["Vegetarian", "Low Calorie"],
    source: "Starbucks Published Menu"
  },
  {
    id: "sbux-spinach-feta-wrap",
    chain: "Starbucks",
    name: "Spinach, Feta & Egg White Wrap",
    cuisine: "Mediterranean",
    category: "Wrap",
    serving: "1 wrap (~155 g)",
    image: null,
    ingredients: [
      { name: "Cage-free egg whites", measure: "base" },
      { name: "Spinach", measure: "wilted" },
      { name: "Feta cheese", measure: "crumbled" },
      { name: "Sun-dried tomato cream cheese", measure: "spread" },
      { name: "Whole-wheat wrap", measure: "1 wrap" }
    ],
    kcal: 290,
    protein: 20,
    carbs: 34,
    fat: 8,
    tags: ["Vegetarian", "Low Calorie"],
    source: "Starbucks Published Menu"
  },

  // ---------- MCDONALD'S ----------
  {
    id: "mcd-egg-mcmuffin",
    chain: "McDonald's",
    name: "Egg McMuffin",
    cuisine: "American",
    category: "Sandwich",
    serving: "1 sandwich (~137 g)",
    image: null,
    ingredients: [
      { name: "Toasted English muffin", measure: "1 muffin" },
      { name: "Freshly cracked egg", measure: "1 egg" },
      { name: "Canadian bacon", measure: "1 slice" },
      { name: "American cheese", measure: "1 slice" }
    ],
    kcal: 310,
    protein: 17,
    carbs: 30,
    fat: 13,
    tags: ["Low Calorie"],
    source: "McDonald's Published Menu"
  },
  {
    id: "mcd-mcchicken-double",
    chain: "McDonald's",
    name: "Double Cheeseburger",
    cuisine: "Burgers",
    category: "Sandwich",
    serving: "1 burger (~165 g)",
    image: null,
    ingredients: [
      { name: "Beef patties", measure: "2 patties" },
      { name: "American cheese", measure: "2 slices" },
      { name: "Regular bun", measure: "1 bun" },
      { name: "Pickles, onions, ketchup & mustard", measure: "standard" }
    ],
    kcal: 450,
    protein: 25,
    carbs: 34,
    fat: 24,
    tags: ["High Protein"],
    source: "McDonald's Published Menu"
  },
  {
    id: "mcd-mcnuggets-10",
    chain: "McDonald's",
    name: "Chicken McNuggets (10-piece)",
    cuisine: "American",
    category: "Chicken",
    serving: "10 pieces (~162 g)",
    image: null,
    ingredients: [
      { name: "White meat chicken", measure: "10 pcs" },
      { name: "Seasoned batter", measure: "light coating" }
    ],
    kcal: 410,
    protein: 23,
    carbs: 26,
    fat: 24,
    tags: ["High Protein", "Dairy-Free"],
    source: "McDonald's Published Menu"
  },

  // ---------- TACO BELL ----------
  {
    id: "tb-cantina-chicken-bowl",
    chain: "Taco Bell",
    name: "Cantina Chicken Bowl",
    cuisine: "Mexican",
    category: "Bowls",
    serving: "1 bowl (~360 g)",
    image: null,
    ingredients: [
      { name: "Slow-roasted chicken", measure: "1 serving" },
      { name: "Seasoned rice & black beans", measure: "base" },
      { name: "Guacamole & pico de gallo", measure: "topping" },
      { name: "Cheddar cheese & lettuce", measure: "topping" },
      { name: "Reduced-fat sour cream", measure: "drizzle" }
    ],
    kcal: 490,
    protein: 24,
    carbs: 44,
    fat: 24,
    tags: ["High Protein", "Low Calorie", "Gluten-Free"],
    source: "Taco Bell Published Menu"
  },
  {
    id: "tb-power-veggie-bowl",
    chain: "Taco Bell",
    name: "Veggie Bowl",
    cuisine: "Mexican",
    category: "Bowls",
    serving: "1 bowl (~320 g)",
    image: null,
    ingredients: [
      { name: "Black beans", measure: "1 serving" },
      { name: "Seasoned rice", measure: "base" },
      { name: "Guacamole & pico de gallo", measure: "topping" },
      { name: "Lettuce & cheddar cheese", measure: "topping" }
    ],
    kcal: 420,
    protein: 13,
    carbs: 49,
    fat: 20,
    tags: ["Vegetarian", "Low Calorie", "Gluten-Free"],
    source: "Taco Bell Published Menu"
  },

  // ---------- WENDY'S ----------
  {
    id: "wendys-chili-large",
    chain: "Wendy's",
    name: "Wendy's Chili (Large)",
    cuisine: "American",
    category: "Bowls",
    serving: "1 large cup (~340 g)",
    image: null,
    ingredients: [
      { name: "Seasoned ground beef", measure: "base" },
      { name: "Kidney & pinto beans", measure: "base" },
      { name: "Tomatoes, onions & celery", measure: "simmered" },
      { name: "Green bell peppers", measure: "diced" }
    ],
    kcal: 340,
    protein: 22,
    carbs: 31,
    fat: 14,
    tags: ["High Protein", "Low Calorie", "Gluten-Free", "Dairy-Free"],
    source: "Wendy's Published Menu"
  },
  {
    id: "wendys-grilled-chicken-wrap",
    chain: "Wendy's",
    name: "Grilled Chicken Ranch Wrap",
    cuisine: "American",
    category: "Wrap",
    serving: "1 wrap (~208 g)",
    image: null,
    ingredients: [
      { name: "Diced grilled chicken breast", measure: "1 serving" },
      { name: "Flour tortilla", measure: "1 wrap" },
      { name: "Cheddar cheese & lettuce", measure: "blend" },
      { name: "Ranch sauce", measure: "drizzle" }
    ],
    kcal: 420,
    protein: 27,
    carbs: 30,
    fat: 21,
    tags: ["High Protein", "Low Calorie"],
    source: "Wendy's Published Menu"
  },

  // ---------- BURGER KING ----------
  {
    id: "bk-whopper-jr",
    chain: "Burger King",
    name: "Whopper Jr.",
    cuisine: "Burgers",
    category: "Sandwich",
    serving: "1 burger (~146 g)",
    image: null,
    ingredients: [
      { name: "Flame-grilled beef patty", measure: "1 patty" },
      { name: "Sesame seed bun", measure: "1 bun" },
      { name: "Tomatoes, lettuce, onions & pickles", measure: "topping" },
      { name: "Mayonnaise & ketchup", measure: "condiments" }
    ],
    kcal: 330,
    protein: 15,
    carbs: 28,
    fat: 18,
    tags: ["Low Calorie", "Dairy-Free"],
    source: "Burger King Published Menu"
  },
  {
    id: "bk-whopper",
    chain: "Burger King",
    name: "Whopper Sandwich",
    cuisine: "Burgers",
    category: "Sandwich",
    serving: "1 burger (~270 g)",
    image: null,
    ingredients: [
      { name: "Quarter-lb flame-grilled beef", measure: "1 patty" },
      { name: "Sesame seed bun", measure: "1 bun" },
      { name: "Tomatoes, lettuce, onions & pickles", measure: "topping" },
      { name: "Mayonnaise & ketchup", measure: "condiments" }
    ],
    kcal: 670,
    protein: 28,
    carbs: 49,
    fat: 40,
    tags: ["High Protein", "Dairy-Free"],
    source: "Burger King Published Menu"
  },

  // ---------- KFC ----------
  {
    id: "kfc-original-breast",
    chain: "KFC",
    name: "Original Recipe Chicken Breast",
    cuisine: "American",
    category: "Chicken",
    serving: "1 piece (~161 g)",
    image: null,
    ingredients: [
      { name: "Bone-in chicken breast", measure: "1 piece" },
      { name: "11 herbs & spices breading", measure: "coating" }
    ],
    kcal: 390,
    protein: 39,
    carbs: 11,
    fat: 21,
    tags: ["High Protein", "Low Carb", "Low Calorie"],
    source: "KFC Published Menu"
  },

  // ---------- POPEYES ----------
  {
    id: "popeyes-blackened-tenders-5",
    chain: "Popeyes",
    name: "Blackened Chicken Tenders (5-piece)",
    cuisine: "American",
    category: "Chicken",
    serving: "5 pieces (~165 g)",
    image: null,
    ingredients: [
      { name: "Chicken breast tenders (unbreaded)", measure: "5 pcs" },
      { name: "Cajun blackened seasoning", measure: "rub" }
    ],
    kcal: 283,
    protein: 43,
    carbs: 3,
    fat: 3,
    tags: ["High Protein", "Low Carb", "Keto", "Low Calorie", "Gluten-Free", "Dairy-Free"],
    source: "Popeyes Published Menu"
  },

  // ---------- JIMMY JOHN'S ----------
  {
    id: "jj-turkey-tom-unwich",
    chain: "Jimmy John's",
    name: "Turkey Tom Unwich (Lettuce Wrap)",
    cuisine: "American",
    category: "Wrap",
    serving: "1 unwich (~240 g)",
    image: null,
    ingredients: [
      { name: "Oven-roasted turkey breast", measure: "1 serving" },
      { name: "Lettuce wrap", measure: "outer wrap" },
      { name: "Tomatoes & cucumbers", measure: "sliced" },
      { name: "Mayonnaise", measure: "light spread" }
    ],
    kcal: 230,
    protein: 19,
    carbs: 6,
    fat: 14,
    tags: ["Low Carb", "Keto", "Low Calorie", "Gluten-Free", "Dairy-Free"],
    source: "Jimmy John's Published Menu"
  },

  // ---------- JERSEY MIKE'S ----------
  {
    id: "jm-club-sub-tub",
    chain: "Jersey Mike's",
    name: "Club Sub in a Tub (No Bread)",
    cuisine: "American",
    category: "Bowls",
    serving: "1 regular tub (~340 g)",
    image: null,
    ingredients: [
      { name: "Roasted turkey & ham", measure: "sliced" },
      { name: "Applewood-smoked bacon", measure: "strips" },
      { name: "Provolone cheese", measure: "sliced" },
      { name: "Lettuce, tomatoes & onions", measure: "chopped" }
    ],
    kcal: 470,
    protein: 39,
    carbs: 11,
    fat: 30,
    tags: ["High Protein", "Low Carb", "Keto", "Low Calorie", "Gluten-Free"],
    source: "Jersey Mike's Published Menu"
  },

  // ---------- FIVE GUYS ----------
  {
    id: "fg-little-hamburger-bowl",
    chain: "Five Guys",
    name: "Little Hamburger Bowl (No Bun)",
    cuisine: "Burgers",
    category: "Bowls",
    serving: "1 patty + toppings",
    image: null,
    ingredients: [
      { name: "Fresh ground beef patty", measure: "1 patty" },
      { name: "Lettuce, tomatoes & pickles", measure: "fresh" },
      { name: "Grilled onions & jalapeños", measure: "optional" }
    ],
    kcal: 280,
    protein: 19,
    carbs: 2,
    fat: 22,
    tags: ["Low Carb", "Keto", "Low Calorie", "Gluten-Free", "Dairy-Free"],
    source: "Five Guys Published Menu"
  },

  // ---------- DUNKIN' ----------
  {
    id: "dunkin-turkey-sausage-wrap",
    chain: "Dunkin'",
    name: "Turkey Sausage, Egg & Cheese Wake-Up Wrap",
    cuisine: "American",
    category: "Wrap",
    serving: "1 wrap (~110 g)",
    image: null,
    ingredients: [
      { name: "Turkey sausage patty", measure: "1/2 patty" },
      { name: "Egg & American cheese", measure: "folded" },
      { name: "Flour tortilla", measure: "small wrap" }
    ],
    kcal: 270,
    protein: 13,
    carbs: 15,
    fat: 18,
    tags: ["Low Carb", "Low Calorie"],
    source: "Dunkin' Published Menu"
  },

  // ---------- DOMINO'S ----------
  {
    id: "dominos-thin-cheese-slice",
    chain: "Domino's",
    name: "Crunchy Thin Crust Cheese Pizza (2 slices)",
    cuisine: "Italian",
    category: "Pizza",
    serving: "2 medium slices",
    image: null,
    ingredients: [
      { name: "Thin wheat crust", measure: "2 slices" },
      { name: "Tomato pizza sauce", measure: "layer" },
      { name: "Mozzarella cheese", measure: "melted" }
    ],
    kcal: 360,
    protein: 16,
    carbs: 34,
    fat: 18,
    tags: ["Vegetarian", "Low Calorie"],
    source: "Domino's Published Menu"
  },

  // ---------- ARBY'S ----------
  {
    id: "arbys-classic-roast-beef",
    chain: "Arby's",
    name: "Classic Roast Beef Sandwich",
    cuisine: "American",
    category: "Sandwich",
    serving: "1 sandwich (~154 g)",
    image: null,
    ingredients: [
      { name: "Thinly sliced roast beef", measure: "3 oz" },
      { name: "Sesame seed bun", measure: "1 bun" }
    ],
    kcal: 360,
    protein: 23,
    carbs: 37,
    fat: 14,
    tags: ["High Protein", "Low Calorie", "Dairy-Free"],
    source: "Arby's Published Menu"
  },

  // ---------- WINGSTOP ----------
  {
    id: "wingstop-classic-lemon-pepper",
    chain: "Wingstop",
    name: "Classic Wings – Lemon Pepper (6-piece)",
    cuisine: "American",
    category: "Chicken",
    serving: "6 bone-in wings",
    image: null,
    ingredients: [
      { name: "Bone-in chicken wings", measure: "6 wings" },
      { name: "Lemon pepper dry rub", measure: "seasoning" }
    ],
    kcal: 540,
    protein: 36,
    carbs: 1,
    fat: 42,
    tags: ["High Protein", "Low Carb", "Keto", "Gluten-Free"],
    source: "Wingstop Published Menu"
  },

  // ---------- SHAKE SHACK ----------
  {
    id: "shakeshack-shackburger-lettuce",
    chain: "Shake Shack",
    name: "Single ShackBurger (Lettuce Wrap)",
    cuisine: "Burgers",
    category: "Wrap",
    serving: "1 burger",
    image: null,
    ingredients: [
      { name: "Angus beef patty", measure: "1 patty" },
      { name: "American cheese", measure: "1 slice" },
      { name: "Lettuce wrap & tomato", measure: "fresh" },
      { name: "ShackSauce", measure: "drizzle" }
    ],
    kcal: 370,
    protein: 24,
    carbs: 4,
    fat: 28,
    tags: ["High Protein", "Low Carb", "Keto", "Low Calorie", "Gluten-Free"],
    source: "Shake Shack Published Menu"
  },

  // ---------- QDOBA ----------
  {
    id: "qdoba-grilled-chicken-bowl",
    chain: "Qdoba",
    name: "Grilled Adobo Chicken Burrito Bowl",
    cuisine: "Mexican",
    category: "Bowls",
    serving: "1 bowl (~520 g)",
    image: null,
    ingredients: [
      { name: "Grilled adobo chicken", measure: "4 oz" },
      { name: "Cilantro-lime rice", measure: "4 oz" },
      { name: "Black beans", measure: "4 oz" },
      { name: "Pico de gallo & guacamole", measure: "topping" },
      { name: "Romaine lettuce", measure: "topping" }
    ],
    kcal: 560,
    protein: 38,
    carbs: 58,
    fat: 19,
    tags: ["High Protein", "Gluten-Free", "Dairy-Free"],
    source: "Qdoba Published Menu"
  },

  // ---------- SONIC ----------
  {
    id: "sonic-grilled-chicken-wrap",
    chain: "Sonic",
    name: "Crispy Tender Wrap (Regular)",
    cuisine: "American",
    category: "Wrap",
    serving: "1 wrap",
    image: null,
    ingredients: [
      { name: "Chicken tender", measure: "1 tender" },
      { name: "Flour tortilla", measure: "1 wrap" },
      { name: "Shredded cheddar & lettuce", measure: "topping" },
      { name: "Ranch dressing", measure: "drizzle" }
    ],
    kcal: 450,
    protein: 17,
    carbs: 37,
    fat: 26,
    tags: ["Low Calorie"],
    source: "Sonic Published Menu"
  },

  // ---------- RAISING CANE'S ----------
  {
    id: "canes-3-finger-combo",
    chain: "Raising Cane's",
    name: "Chicken Fingers (3-piece, no fries)",
    cuisine: "American",
    category: "Chicken",
    serving: "3 fingers",
    image: null,
    ingredients: [
      { name: "Hand-battered chicken tenderloins", measure: "3 pcs" },
      { name: "Cane's seasoning", measure: "coating" }
    ],
    kcal: 390,
    protein: 33,
    carbs: 15,
    fat: 21,
    tags: ["High Protein", "Low Carb", "Low Calorie", "Dairy-Free"],
    source: "Raising Cane's Published Menu"
  },

  // ---------- CHILI'S ----------
  {
    id: "chilis-margarita-grilled-chicken",
    chain: "Chili's",
    name: "Margarita Grilled Chicken",
    cuisine: "Mexican",
    category: "Chicken",
    serving: "1 entree w/ rice & black beans",
    image: null,
    ingredients: [
      { name: "Grilled chicken breast", measure: "1 entree" },
      { name: "Citrus chile marinade", measure: "glaze" },
      { name: "Citrus-chile rice & black beans", measure: "sides" },
      { name: "Pico de gallo", measure: "topping" }
    ],
    kcal: 630,
    protein: 45,
    carbs: 63,
    fat: 18,
    tags: ["High Protein", "Gluten-Free", "Dairy-Free"],
    source: "Chili's Published Menu"
  },

  // ---------- OLIVE GARDEN ----------
  {
    id: "og-herb-grilled-salmon",
    chain: "Olive Garden",
    name: "Herb-Grilled Salmon with Broccoli",
    cuisine: "Italian",
    category: "Seafood",
    serving: "1 entree",
    image: null,
    ingredients: [
      { name: "Atlantic salmon fillet", measure: "1 fillet" },
      { name: "Garlic herb butter", measure: "baste" },
      { name: "Steamed parmesan broccoli", measure: "side" }
    ],
    kcal: 460,
    protein: 45,
    carbs: 9,
    fat: 28,
    tags: ["High Protein", "Low Carb", "Keto", "Low Calorie", "Gluten-Free"],
    source: "Olive Garden Published Menu"
  },

  // ---------- DETROIT WING COMPANY ----------
  // Source: DWC's own published nutrition sheet (detroitwingco.com, PDF updated 4.14.2026).
  // Classic wings, boneless wings, chicken tenders and plant-based tenders are published per single piece.
  {
    id: "dwc-truffle-parm-fries-regular",
    chain: "Detroit Wing Company",
    name: "Truffle Parm Fries - Regular",
    cuisine: "American",
    category: "Sides",
    serving: "1 regular order",
    image: null,
    ingredients: [
      { name: "Truffle Parm Fries - Regular", measure: "1 regular order" }
    ],
    kcal: 730,
    protein: 8,
    carbs: 52,
    fat: 55,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-truffle-parm-fries-large",
    chain: "Detroit Wing Company",
    name: "Truffle Parm Fries - Large",
    cuisine: "American",
    category: "Sides",
    serving: "1 large order",
    image: null,
    ingredients: [
      { name: "Truffle Parm Fries - Large", measure: "1 large order" }
    ],
    kcal: 1420,
    protein: 16,
    carbs: 103,
    fat: 105,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-texas-toast-nashville-hot",
    chain: "Detroit Wing Company",
    name: "Texas Toast - Nashville Hot",
    cuisine: "American",
    category: "Sides",
    serving: "1 piece",
    image: null,
    ingredients: [
      { name: "Texas Toast - Nashville Hot", measure: "1 piece" }
    ],
    kcal: 240,
    protein: 4,
    carbs: 22,
    fat: 17,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-texas-toast-lemon-pepper",
    chain: "Detroit Wing Company",
    name: "Texas Toast - Lemon Pepper",
    cuisine: "American",
    category: "Sides",
    serving: "1 piece",
    image: null,
    ingredients: [
      { name: "Texas Toast - Lemon Pepper", measure: "1 piece" }
    ],
    kcal: 230,
    protein: 3,
    carbs: 23,
    fat: 15,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-dill-pickle-sauce-classic-and-spicy",
    chain: "Detroit Wing Company",
    name: "Dill Pickle Sauce (Classic & Spicy)",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Dill Pickle Sauce (Classic & Spicy)", measure: "2 fl oz" }
    ],
    kcal: 300,
    protein: 0,
    carbs: 1,
    fat: 32,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-dill-pickle-fries-regular",
    chain: "Detroit Wing Company",
    name: "Dill Pickle Fries - Regular",
    cuisine: "American",
    category: "Sides",
    serving: "1 regular order",
    image: null,
    ingredients: [
      { name: "Dill Pickle Fries - Regular", measure: "1 regular order" }
    ],
    kcal: 810,
    protein: 6,
    carbs: 54,
    fat: 64,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-dill-pickle-fries-large",
    chain: "Detroit Wing Company",
    name: "Dill Pickle Fries - Large",
    cuisine: "American",
    category: "Sides",
    serving: "1 large order",
    image: null,
    ingredients: [
      { name: "Dill Pickle Fries - Large", measure: "1 large order" }
    ],
    kcal: 1170,
    protein: 12,
    carbs: 115,
    fat: 73,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-dill-pickle-wrap",
    chain: "Detroit Wing Company",
    name: "Dill Pickle Wrap",
    cuisine: "American",
    category: "Wraps & Paninis",
    serving: "1 wrap",
    image: null,
    ingredients: [
      { name: "Dill Pickle Wrap", measure: "1 wrap" }
    ],
    kcal: 1230,
    protein: 49,
    carbs: 89,
    fat: 74,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-plain",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Plain",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Plain", measure: "1 wing" }
    ],
    kcal: 130,
    protein: 7,
    carbs: 8,
    fat: 8,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-buffalo",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Buffalo",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Buffalo", measure: "1 wing" }
    ],
    kcal: 150,
    protein: 7,
    carbs: 9,
    fat: 10,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-buffalo-parmesan",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Buffalo Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Buffalo Parmesan", measure: "1 wing" }
    ],
    kcal: 170,
    protein: 7,
    carbs: 9,
    fat: 12,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-butter-cheese",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Butter Cheese",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Butter Cheese", measure: "1 wing" }
    ],
    kcal: 190,
    protein: 9,
    carbs: 8,
    fat: 13,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-cajun",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Cajun",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Cajun", measure: "1 wing" }
    ],
    kcal: 170,
    protein: 7,
    carbs: 9,
    fat: 12,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-creole-parmesan",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Creole Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Creole Parmesan", measure: "1 wing" }
    ],
    kcal: 170,
    protein: 7,
    carbs: 8,
    fat: 12,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-firecracker",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Firecracker",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Firecracker", measure: "1 wing" }
    ],
    kcal: 170,
    protein: 7,
    carbs: 12,
    fat: 11,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-garlic-parmesan",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Garlic Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Garlic Parmesan", measure: "1 wing" }
    ],
    kcal: 190,
    protein: 8,
    carbs: 9,
    fat: 13,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-korean-bbq",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Korean BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Korean BBQ", measure: "1 wing" }
    ],
    kcal: 144,
    protein: 7,
    carbs: 10.8,
    fat: 8,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-nashville-hot",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Nashville Hot",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Nashville Hot", measure: "1 wing" }
    ],
    kcal: 210,
    protein: 7,
    carbs: 9,
    fat: 17,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-habanero-ranch",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Habanero Ranch",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Habanero Ranch", measure: "1 wing" }
    ],
    kcal: 170,
    protein: 7,
    carbs: 8,
    fat: 11,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-honey-bbq",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Honey BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Honey BBQ", measure: "1 wing" }
    ],
    kcal: 150,
    protein: 7,
    carbs: 12,
    fat: 8,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-honey-chipotle",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Honey Chipotle",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Honey Chipotle", measure: "1 wing" }
    ],
    kcal: 150,
    protein: 7,
    carbs: 12,
    fat: 8,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-lemon-pepper",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Lemon Pepper",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Lemon Pepper", measure: "1 wing" }
    ],
    kcal: 170,
    protein: 7,
    carbs: 9,
    fat: 12,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-mango-habanero",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Mango Habanero",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Mango Habanero", measure: "1 wing" }
    ],
    kcal: 160,
    protein: 7,
    carbs: 14,
    fat: 8,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-whiskey-bbq",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Whiskey BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Whiskey BBQ", measure: "1 wing" }
    ],
    kcal: 150,
    protein: 7,
    carbs: 12,
    fat: 8,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-boneless-wings-truffle-parm",
    chain: "Detroit Wing Company",
    name: "Boneless Wings - Truffle Parm",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Boneless Wings - Truffle Parm", measure: "1 wing" }
    ],
    kcal: 200,
    protein: 7,
    carbs: 8,
    fat: 16,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-plain",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Plain",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Plain", measure: "1 wing" }
    ],
    kcal: 90,
    protein: 6,
    carbs: 0,
    fat: 7,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-buffalo",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Buffalo",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Buffalo", measure: "1 wing" }
    ],
    kcal: 110,
    protein: 6,
    carbs: 0,
    fat: 9,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-buffalo-parmesan",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Buffalo Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Buffalo Parmesan", measure: "1 wing" }
    ],
    kcal: 130,
    protein: 7,
    carbs: 0,
    fat: 11,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-butter-cheese",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Butter Cheese",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Butter Cheese", measure: "1 wing" }
    ],
    kcal: 140,
    protein: 8,
    carbs: 0,
    fat: 12,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-cajun",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Cajun",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Cajun", measure: "1 wing" }
    ],
    kcal: 120,
    protein: 6,
    carbs: 0,
    fat: 10,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-creole-parmesan",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Creole Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Creole Parmesan", measure: "1 wing" }
    ],
    kcal: 130,
    protein: 6,
    carbs: 0,
    fat: 11,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-firecracker",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Firecracker",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Firecracker", measure: "1 wing" }
    ],
    kcal: 130,
    protein: 6,
    carbs: 3,
    fat: 10,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-garlic-parmesan",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Garlic Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Garlic Parmesan", measure: "1 wing" }
    ],
    kcal: 140,
    protein: 6,
    carbs: 0,
    fat: 12,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-korean-bbq",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Korean BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Korean BBQ", measure: "1 wing" }
    ],
    kcal: 104,
    protein: 6,
    carbs: 2.8,
    fat: 7,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-nashville-hot",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Nashville Hot",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Nashville Hot", measure: "1 wing" }
    ],
    kcal: 170,
    protein: 6,
    carbs: 1,
    fat: 16,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-habanero-ranch",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Habanero Ranch",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Habanero Ranch", measure: "1 wing" }
    ],
    kcal: 120,
    protein: 6,
    carbs: 0,
    fat: 10,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-honey-bbq",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Honey BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Honey BBQ", measure: "1 wing" }
    ],
    kcal: 100,
    protein: 6,
    carbs: 3,
    fat: 7,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-honey-chipotle",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Honey Chipotle",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Honey Chipotle", measure: "1 wing" }
    ],
    kcal: 100,
    protein: 6,
    carbs: 4,
    fat: 7,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-lemon-pepper",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Lemon Pepper",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Lemon Pepper", measure: "1 wing" }
    ],
    kcal: 120,
    protein: 6,
    carbs: 1,
    fat: 10,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-mango-habanero",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Mango Habanero",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Mango Habanero", measure: "1 wing" }
    ],
    kcal: 110,
    protein: 6,
    carbs: 7,
    fat: 7,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-whiskey-bbq",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Whiskey BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Whiskey BBQ", measure: "1 wing" }
    ],
    kcal: 110,
    protein: 6,
    carbs: 3,
    fat: 7,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-wings-truffle-parm",
    chain: "Detroit Wing Company",
    name: "Classic Wings - Truffle Parm",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 wing",
    image: null,
    ingredients: [
      { name: "Classic Wings - Truffle Parm", measure: "1 wing" }
    ],
    kcal: 160,
    protein: 6,
    carbs: 0,
    fat: 15,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-plain",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Plain",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Plain", measure: "1 tender" }
    ],
    kcal: 110,
    protein: 7,
    carbs: 11,
    fat: 4,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-buffalo",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Buffalo",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Buffalo", measure: "1 tender" }
    ],
    kcal: 173,
    protein: 7,
    carbs: 12,
    fat: 10,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-buffalo-parmesan",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Buffalo Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Buffalo Parmesan", measure: "1 tender" }
    ],
    kcal: 190,
    protein: 7,
    carbs: 12,
    fat: 12,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-butter-cheese",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Butter Cheese",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Butter Cheese", measure: "1 tender" }
    ],
    kcal: 287,
    protein: 9,
    carbs: 12,
    fat: 24,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-cajun",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Cajun",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Cajun", measure: "1 tender" }
    ],
    kcal: 283,
    protein: 7,
    carbs: 14,
    fat: 23,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-creamy-dill-pickle",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Creamy Dill Pickle",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Creamy Dill Pickle", measure: "1 tender" }
    ],
    kcal: 210,
    protein: 7,
    carbs: 11,
    fat: 15,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-creole-parmesan",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Creole Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Creole Parmesan", measure: "1 tender" }
    ],
    kcal: 163,
    protein: 7,
    carbs: 12,
    fat: 10,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-firecracker",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Firecracker",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Firecracker", measure: "1 tender" }
    ],
    kcal: 277,
    protein: 7,
    carbs: 19,
    fat: 18,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-garlic-parmesan",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Garlic Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Garlic Parmesan", measure: "1 tender" }
    ],
    kcal: 297,
    protein: 8,
    carbs: 13,
    fat: 23,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-korean-bbq",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Korean BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Korean BBQ", measure: "1 tender" }
    ],
    kcal: 133,
    protein: 7,
    carbs: 16,
    fat: 4,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-nashville-hot",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Nashville Hot",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Nashville Hot", measure: "1 tender" }
    ],
    kcal: 280,
    protein: 7,
    carbs: 13,
    fat: 23,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-habanero-ranch",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Habanero Ranch",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Habanero Ranch", measure: "1 tender" }
    ],
    kcal: 237,
    protein: 8,
    carbs: 12,
    fat: 18,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-honey-bbq",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Honey BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Honey BBQ", measure: "1 tender" }
    ],
    kcal: 147,
    protein: 7,
    carbs: 20,
    fat: 4,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-honey-chipotle",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Honey Chipotle",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Honey Chipotle", measure: "1 tender" }
    ],
    kcal: 163,
    protein: 7,
    carbs: 24,
    fat: 4,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-hot-sauce",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Hot Sauce",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Hot Sauce", measure: "1 tender" }
    ],
    kcal: 117,
    protein: 7,
    carbs: 11,
    fat: 4,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-lemon-pepper",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Lemon Pepper",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Lemon Pepper", measure: "1 tender" }
    ],
    kcal: 117,
    protein: 7,
    carbs: 11,
    fat: 4,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-mango-habanero",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Mango Habanero",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Mango Habanero", measure: "1 tender" }
    ],
    kcal: 137,
    protein: 7,
    carbs: 17,
    fat: 4,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-sweet-heat",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Sweet Heat",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Sweet Heat", measure: "1 tender" }
    ],
    kcal: 170,
    protein: 7,
    carbs: 26,
    fat: 4,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-whiskey",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Whiskey",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Whiskey", measure: "1 tender" }
    ],
    kcal: 157,
    protein: 15,
    carbs: 22,
    fat: 4,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chicken-tenders-truffle-parm",
    chain: "Detroit Wing Company",
    name: "Chicken Tenders - Truffle Parm",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Chicken Tenders - Truffle Parm", measure: "1 tender" }
    ],
    kcal: 360,
    protein: 16,
    carbs: 18,
    fat: 25,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-combo-cole-slaw",
    chain: "Detroit Wing Company",
    name: "Combo Cole Slaw",
    cuisine: "American",
    category: "Sides",
    serving: "3 fl oz",
    image: null,
    ingredients: [
      { name: "Combo Cole Slaw", measure: "3 fl oz" }
    ],
    kcal: 340,
    protein: 1,
    carbs: 15,
    fat: 31,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-combo-fry",
    chain: "Detroit Wing Company",
    name: "Combo Fry",
    cuisine: "American",
    category: "Sides",
    serving: "5 oz",
    image: null,
    ingredients: [
      { name: "Combo Fry", measure: "5 oz" }
    ],
    kcal: 240,
    protein: 3,
    carbs: 31,
    fat: 11,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-plain",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Plain",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Plain", measure: "1 tender" }
    ],
    kcal: 100,
    protein: 6,
    carbs: 7,
    fat: 6,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-buffalo",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Buffalo",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Buffalo", measure: "1 tender" }
    ],
    kcal: 120,
    protein: 6,
    carbs: 8,
    fat: 7,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-butter-cheese",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Butter Cheese",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Butter Cheese", measure: "1 tender" }
    ],
    kcal: 150,
    protein: 8,
    carbs: 8,
    fat: 11,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-cajun",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Cajun",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Cajun", measure: "1 tender" }
    ],
    kcal: 130,
    protein: 6,
    carbs: 8,
    fat: 9,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-creole-parmesan",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Creole Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Creole Parmesan", measure: "1 tender" }
    ],
    kcal: 140,
    protein: 6,
    carbs: 7,
    fat: 10,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-firecracker",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Firecracker",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Firecracker", measure: "1 tender" }
    ],
    kcal: 140,
    protein: 6,
    carbs: 11,
    fat: 8,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-garlic-parmesan",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Garlic Parmesan",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Garlic Parmesan", measure: "1 tender" }
    ],
    kcal: 150,
    protein: 6,
    carbs: 8,
    fat: 10,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-habanero-ranch",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Habanero Ranch",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Habanero Ranch", measure: "1 tender" }
    ],
    kcal: 130,
    protein: 6,
    carbs: 8,
    fat: 9,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-honey-bbq",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Honey BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Honey BBQ", measure: "1 tender" }
    ],
    kcal: 110,
    protein: 6,
    carbs: 11,
    fat: 6,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-honey-chipotle",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Honey Chipotle",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Honey Chipotle", measure: "1 tender" }
    ],
    kcal: 110,
    protein: 6,
    carbs: 11,
    fat: 6,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-korean-bbq",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Korean BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Korean BBQ", measure: "1 tender" }
    ],
    kcal: 114,
    protein: 6,
    carbs: 9.8,
    fat: 6,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-lemon-pepper",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Lemon Pepper",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Lemon Pepper", measure: "1 tender" }
    ],
    kcal: 130,
    protein: 6,
    carbs: 8,
    fat: 9,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-plant-based-tenders-whisky-bbq",
    chain: "Detroit Wing Company",
    name: "Plant-Based Tenders - Whisky BBQ",
    cuisine: "American",
    category: "Chicken & Wings",
    serving: "1 tender",
    image: null,
    ingredients: [
      { name: "Plant-Based Tenders - Whisky BBQ", measure: "1 tender" }
    ],
    kcal: 120,
    protein: 6,
    carbs: 11,
    fat: 6,
    tags: ["Low Calorie", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-crispy-chicken-blt-sandwich",
    chain: "Detroit Wing Company",
    name: "Crispy Chicken BLT Sandwich",
    cuisine: "American",
    category: "Sandwiches",
    serving: "1 sandwich",
    image: null,
    ingredients: [
      { name: "Crispy Chicken BLT Sandwich", measure: "1 sandwich" }
    ],
    kcal: 880,
    protein: 50,
    carbs: 88,
    fat: 34,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-crispy-chicken-sandwich",
    chain: "Detroit Wing Company",
    name: "Classic Crispy Chicken Sandwich",
    cuisine: "American",
    category: "Sandwiches",
    serving: "1 sandwich",
    image: null,
    ingredients: [
      { name: "Classic Crispy Chicken Sandwich", measure: "1 sandwich" }
    ],
    kcal: 770,
    protein: 52,
    carbs: 85,
    fat: 22,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-signature-chicken-bacon-ranch-wrap",
    chain: "Detroit Wing Company",
    name: "Signature Chicken Bacon Ranch Wrap",
    cuisine: "American",
    category: "Wraps & Paninis",
    serving: "1 wrap",
    image: null,
    ingredients: [
      { name: "Signature Chicken Bacon Ranch Wrap", measure: "1 wrap" }
    ],
    kcal: 920,
    protein: 46,
    carbs: 56,
    fat: 56,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-chicken-wrap-baked",
    chain: "Detroit Wing Company",
    name: "Classic Chicken Wrap - Baked",
    cuisine: "American",
    category: "Wraps & Paninis",
    serving: "1 wrap",
    image: null,
    ingredients: [
      { name: "Classic Chicken Wrap - Baked", measure: "1 wrap" }
    ],
    kcal: 680,
    protein: 39,
    carbs: 84,
    fat: 21,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-chicken-wrap-crispy-chicken",
    chain: "Detroit Wing Company",
    name: "Classic Chicken Wrap - Crispy Chicken",
    cuisine: "American",
    category: "Wraps & Paninis",
    serving: "1 wrap",
    image: null,
    ingredients: [
      { name: "Classic Chicken Wrap - Crispy Chicken", measure: "1 wrap" }
    ],
    kcal: 1060,
    protein: 50,
    carbs: 120,
    fat: 42,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-signature-chicken-bacon-ranch-salad-baked",
    chain: "Detroit Wing Company",
    name: "Signature Chicken Bacon Ranch Salad - Baked",
    cuisine: "American",
    category: "Salads",
    serving: "1 salad",
    image: null,
    ingredients: [
      { name: "Signature Chicken Bacon Ranch Salad - Baked", measure: "1 salad" }
    ],
    kcal: 920,
    protein: 46,
    carbs: 56,
    fat: 56,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-chicken-salad-baked-chicken",
    chain: "Detroit Wing Company",
    name: "Classic Chicken Salad - Baked Chicken",
    cuisine: "American",
    category: "Salads",
    serving: "1 salad",
    image: null,
    ingredients: [
      { name: "Classic Chicken Salad - Baked Chicken", measure: "1 salad" }
    ],
    kcal: 580,
    protein: 33,
    carbs: 10,
    fat: 45,
    tags: ["High Protein", "Low Carb"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-classic-chicken-salad-crispy-chicken",
    chain: "Detroit Wing Company",
    name: "Classic Chicken Salad - Crispy Chicken",
    cuisine: "American",
    category: "Salads",
    serving: "1 salad",
    image: null,
    ingredients: [
      { name: "Classic Chicken Salad - Crispy Chicken", measure: "1 salad" }
    ],
    kcal: 970,
    protein: 44,
    carbs: 46,
    fat: 67,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-carrots-and-celery-no-dip",
    chain: "Detroit Wing Company",
    name: "Carrots and Celery (no dip)",
    cuisine: "American",
    category: "Sides",
    serving: "134 g",
    image: null,
    ingredients: [
      { name: "Carrots and Celery (no dip)", measure: "134 g" }
    ],
    kcal: 35,
    protein: 1,
    carbs: 8,
    fat: 0,
    tags: ["Low Calorie", "Vegan", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-cheese-stick-bites-6-ct",
    chain: "Detroit Wing Company",
    name: "Cheese Stick Bites (6 ct.)",
    cuisine: "American",
    category: "Sides",
    serving: "83 g",
    image: null,
    ingredients: [
      { name: "Cheese Stick Bites (6 ct.)", measure: "83 g" }
    ],
    kcal: 260,
    protein: 13,
    carbs: 11,
    fat: 19,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-cheese-stick-bites-10-ct",
    chain: "Detroit Wing Company",
    name: "Cheese Stick Bites (10 ct.)",
    cuisine: "American",
    category: "Sides",
    serving: "84 g",
    image: null,
    ingredients: [
      { name: "Cheese Stick Bites (10 ct.)", measure: "84 g" }
    ],
    kcal: 430,
    protein: 21,
    carbs: 18,
    fat: 31,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-cheese-fries-reg",
    chain: "Detroit Wing Company",
    name: "Cheese Fries (Reg)",
    cuisine: "American",
    category: "Sides",
    serving: "1 regular order",
    image: null,
    ingredients: [
      { name: "Cheese Fries (Reg)", measure: "1 regular order" }
    ],
    kcal: 630,
    protein: 13,
    carbs: 54,
    fat: 41,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-cheese-fries-large",
    chain: "Detroit Wing Company",
    name: "Cheese Fries (Large)",
    cuisine: "American",
    category: "Sides",
    serving: "1 large order",
    image: null,
    ingredients: [
      { name: "Cheese Fries (Large)", measure: "1 large order" }
    ],
    kcal: 1260,
    protein: 25,
    carbs: 107,
    fat: 82,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-coleslaw-reg",
    chain: "Detroit Wing Company",
    name: "Coleslaw (Reg)",
    cuisine: "American",
    category: "Sides",
    serving: "4.2 oz",
    image: null,
    ingredients: [
      { name: "Coleslaw (Reg)", measure: "4.2 oz" }
    ],
    kcal: 480,
    protein: 1,
    carbs: 21,
    fat: 43,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-coleslaw-large",
    chain: "Detroit Wing Company",
    name: "Coleslaw (Large)",
    cuisine: "American",
    category: "Sides",
    serving: "12.6 oz",
    image: null,
    ingredients: [
      { name: "Coleslaw (Large)", measure: "12.6 oz" }
    ],
    kcal: 1430,
    protein: 3,
    carbs: 64,
    fat: 130,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-dill-pickle-fries",
    chain: "Detroit Wing Company",
    name: "Dill Pickle Fries",
    cuisine: "American",
    category: "Sides",
    serving: "14 oz",
    image: null,
    ingredients: [
      { name: "Dill Pickle Fries", measure: "14 oz" }
    ],
    kcal: 1160,
    protein: 12,
    carbs: 113,
    fat: 73,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-french-fries-reg-no-sauce-rub",
    chain: "Detroit Wing Company",
    name: "French Fries (Reg) (No Sauce/Rub)",
    cuisine: "American",
    category: "Sides",
    serving: "8 oz",
    image: null,
    ingredients: [
      { name: "French Fries (Reg) (No Sauce/Rub)", measure: "8 oz" }
    ],
    kcal: 510,
    protein: 5,
    carbs: 51,
    fat: 31,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-french-fries-large-no-sauce-rub",
    chain: "Detroit Wing Company",
    name: "French Fries (Large) (No Sauce/Rub)",
    cuisine: "American",
    category: "Sides",
    serving: "16 oz",
    image: null,
    ingredients: [
      { name: "French Fries (Large) (No Sauce/Rub)", measure: "16 oz" }
    ],
    kcal: 1020,
    protein: 11,
    carbs: 103,
    fat: 63,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-garlic-parm-fries-regular",
    chain: "Detroit Wing Company",
    name: "Garlic Parm Fries - Regular",
    cuisine: "American",
    category: "Sides",
    serving: "1 regular order",
    image: null,
    ingredients: [
      { name: "Garlic Parm Fries - Regular", measure: "1 regular order" }
    ],
    kcal: 750,
    protein: 13,
    carbs: 53,
    fat: 55,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-garlic-parm-fries-large",
    chain: "Detroit Wing Company",
    name: "Garlic Parm Fries - Large",
    cuisine: "American",
    category: "Sides",
    serving: "1 large order",
    image: null,
    ingredients: [
      { name: "Garlic Parm Fries - Large", measure: "1 large order" }
    ],
    kcal: 1130,
    protein: 18,
    carbs: 103,
    fat: 73,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-nashville-hot-fries-regular",
    chain: "Detroit Wing Company",
    name: "Nashville Hot Fries - Regular",
    cuisine: "American",
    category: "Sides",
    serving: "1 regular order",
    image: null,
    ingredients: [
      { name: "Nashville Hot Fries - Regular", measure: "1 regular order" }
    ],
    kcal: 710,
    protein: 7,
    carbs: 57,
    fat: 52,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-nashville-hot-fries-large",
    chain: "Detroit Wing Company",
    name: "Nashville Hot Fries - Large",
    cuisine: "American",
    category: "Sides",
    serving: "1 large order",
    image: null,
    ingredients: [
      { name: "Nashville Hot Fries - Large", measure: "1 large order" }
    ],
    kcal: 1250,
    protein: 14,
    carbs: 109,
    fat: 87,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-mac-n-cheese-reg",
    chain: "Detroit Wing Company",
    name: "Mac N' Cheese (Reg)",
    cuisine: "American",
    category: "Sides",
    serving: "5 oz",
    image: null,
    ingredients: [
      { name: "Mac N' Cheese (Reg)", measure: "5 oz" }
    ],
    kcal: 210,
    protein: 7,
    carbs: 27,
    fat: 8,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-mac-n-cheese-large",
    chain: "Detroit Wing Company",
    name: "Mac N' Cheese (Large)",
    cuisine: "American",
    category: "Sides",
    serving: "14 oz",
    image: null,
    ingredients: [
      { name: "Mac N' Cheese (Large)", measure: "14 oz" }
    ],
    kcal: 640,
    protein: 20,
    carbs: 80,
    fat: 23,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-poutine-regular",
    chain: "Detroit Wing Company",
    name: "Poutine (Regular)",
    cuisine: "American",
    category: "Sides",
    serving: "410 g",
    image: null,
    ingredients: [
      { name: "Poutine (Regular)", measure: "410 g" }
    ],
    kcal: 770,
    protein: 18,
    carbs: 62,
    fat: 47,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-poutine-large",
    chain: "Detroit Wing Company",
    name: "Poutine (Large)",
    cuisine: "American",
    category: "Sides",
    serving: "820 g",
    image: null,
    ingredients: [
      { name: "Poutine (Large)", measure: "820 g" }
    ],
    kcal: 1330,
    protein: 33,
    carbs: 114,
    fat: 79,
    tags: ["High Protein"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-texas-toast",
    chain: "Detroit Wing Company",
    name: "Texas Toast",
    cuisine: "American",
    category: "Sides",
    serving: "1 piece",
    image: null,
    ingredients: [
      { name: "Texas Toast", measure: "1 piece" }
    ],
    kcal: 220,
    protein: 3,
    carbs: 22,
    fat: 15,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-chocolate-chip-cookie",
    chain: "Detroit Wing Company",
    name: "Chocolate Chip Cookie",
    cuisine: "American",
    category: "Desserts",
    serving: "1.5 oz",
    image: null,
    ingredients: [
      { name: "Chocolate Chip Cookie", measure: "1.5 oz" }
    ],
    kcal: 180,
    protein: 2,
    carbs: 27,
    fat: 8,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-funnel-cake-fries",
    chain: "Detroit Wing Company",
    name: "Funnel Cake Fries",
    cuisine: "American",
    category: "Desserts",
    serving: "5 oz",
    image: null,
    ingredients: [
      { name: "Funnel Cake Fries", measure: "5 oz" }
    ],
    kcal: 500,
    protein: 4,
    carbs: 78,
    fat: 19,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-stuffed-peanut-butter-cookie",
    chain: "Detroit Wing Company",
    name: "Stuffed Peanut Butter Cookie",
    cuisine: "American",
    category: "Desserts",
    serving: "113 g",
    image: null,
    ingredients: [
      { name: "Stuffed Peanut Butter Cookie", measure: "113 g" }
    ],
    kcal: 530,
    protein: 10,
    carbs: 63,
    fat: 29,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-stuffed-strawberry-shortcake-cookie",
    chain: "Detroit Wing Company",
    name: "Stuffed Strawberry Shortcake Cookie",
    cuisine: "American",
    category: "Desserts",
    serving: "113 g",
    image: null,
    ingredients: [
      { name: "Stuffed Strawberry Shortcake Cookie", measure: "113 g" }
    ],
    kcal: 500,
    protein: 5,
    carbs: 67,
    fat: 24,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-buffalo-sauce",
    chain: "Detroit Wing Company",
    name: "Buffalo Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Buffalo Sauce", measure: "2 fl oz" }
    ],
    kcal: 270,
    protein: 0,
    carbs: 6,
    fat: 24,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-buffalo-parmesan-sauce",
    chain: "Detroit Wing Company",
    name: "Buffalo Parmesan Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Buffalo Parmesan Sauce", measure: "2 fl oz" }
    ],
    kcal: 300,
    protein: 2,
    carbs: 4,
    fat: 30,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-creamy-dill-pickle-sauce",
    chain: "Detroit Wing Company",
    name: "Creamy Dill Pickle Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Creamy Dill Pickle Sauce", measure: "2 fl oz" }
    ],
    kcal: 300,
    protein: 0,
    carbs: 1,
    fat: 32,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-creole-parmesan-sauce",
    chain: "Detroit Wing Company",
    name: "Creole Parmesan Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Creole Parmesan Sauce", measure: "2 fl oz" }
    ],
    kcal: 260,
    protein: 0,
    carbs: 6,
    fat: 29,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-firecracker-sauce",
    chain: "Detroit Wing Company",
    name: "Firecracker Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Firecracker Sauce", measure: "2 fl oz" }
    ],
    kcal: 370,
    protein: 0,
    carbs: 31,
    fat: 26,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-garlic-parmesan-sauce",
    chain: "Detroit Wing Company",
    name: "Garlic Parmesan Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Garlic Parmesan Sauce", measure: "2 fl oz" }
    ],
    kcal: 400,
    protein: 3,
    carbs: 4,
    fat: 42,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-honey-bbq-sauce",
    chain: "Detroit Wing Company",
    name: "Honey BBQ Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Honey BBQ Sauce", measure: "2 fl oz" }
    ],
    kcal: 100,
    protein: 0,
    carbs: 24,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-honey-chipotle-sauce",
    chain: "Detroit Wing Company",
    name: "Honey Chipotle Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Honey Chipotle Sauce", measure: "2 fl oz" }
    ],
    kcal: 130,
    protein: 0,
    carbs: 29,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-hot-sauce",
    chain: "Detroit Wing Company",
    name: "Hot Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Hot Sauce", measure: "2 fl oz" }
    ],
    kcal: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    tags: ["Vegan", "Vegetarian"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-korean-bbq-sauce",
    chain: "Detroit Wing Company",
    name: "Korean BBQ Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Korean BBQ Sauce", measure: "2 fl oz" }
    ],
    kcal: 70,
    protein: 0,
    carbs: 14,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-mango-habanero-sauce",
    chain: "Detroit Wing Company",
    name: "Mango Habanero Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Mango Habanero Sauce", measure: "2 fl oz" }
    ],
    kcal: 132,
    protein: 0,
    carbs: 33,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-margarita-bbq-sauce",
    chain: "Detroit Wing Company",
    name: "Margarita BBQ Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Margarita BBQ Sauce", measure: "2 fl oz" }
    ],
    kcal: 100,
    protein: 0,
    carbs: 26,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-whiskey-bbq-sauce",
    chain: "Detroit Wing Company",
    name: "Whiskey BBQ Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Whiskey BBQ Sauce", measure: "2 fl oz" }
    ],
    kcal: 200,
    protein: 0,
    carbs: 49,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-truffle-parm-sauce",
    chain: "Detroit Wing Company",
    name: "Truffle Parm Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "2 fl oz",
    image: null,
    ingredients: [
      { name: "Truffle Parm Sauce", measure: "2 fl oz" }
    ],
    kcal: 350,
    protein: 1,
    carbs: 0,
    fat: 39,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-cajun-rub",
    chain: "Detroit Wing Company",
    name: "Cajun Rub",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "54 g",
    image: null,
    ingredients: [
      { name: "Cajun Rub", measure: "54 g" }
    ],
    kcal: 520,
    protein: 1,
    carbs: 9,
    fat: 58,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-butter-cheese-rub",
    chain: "Detroit Wing Company",
    name: "Butter Cheese Rub",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "52 g",
    image: null,
    ingredients: [
      { name: "Butter Cheese Rub", measure: "52 g" }
    ],
    kcal: 530,
    protein: 5,
    carbs: 4,
    fat: 60,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-habanero-ranch-rub",
    chain: "Detroit Wing Company",
    name: "Habanero Ranch Rub",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "54 g",
    image: null,
    ingredients: [
      { name: "Habanero Ranch Rub", measure: "54 g" }
    ],
    kcal: 500,
    protein: 2,
    carbs: 4,
    fat: 58,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-lemon-pepper-rub",
    chain: "Detroit Wing Company",
    name: "Lemon Pepper Rub",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "51 g",
    image: null,
    ingredients: [
      { name: "Lemon Pepper Rub", measure: "51 g" }
    ],
    kcal: 510,
    protein: 0,
    carbs: 8,
    fat: 57,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-nashville-hot-rub",
    chain: "Detroit Wing Company",
    name: "Nashville Hot Rub",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "56 g",
    image: null,
    ingredients: [
      { name: "Nashville Hot Rub", measure: "56 g" }
    ],
    kcal: 510,
    protein: 1,
    carbs: 6,
    fat: 57,
    tags: [],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-lemon-pepper-ranch-dip",
    chain: "Detroit Wing Company",
    name: "Lemon Pepper Ranch Dip",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "76 g",
    image: null,
    ingredients: [
      { name: "Lemon Pepper Ranch Dip", measure: "76 g" }
    ],
    kcal: 290,
    protein: 1,
    carbs: 3,
    fat: 30,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-spicy-ranch-dip",
    chain: "Detroit Wing Company",
    name: "Spicy Ranch Dip",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "76 g",
    image: null,
    ingredients: [
      { name: "Spicy Ranch Dip", measure: "76 g" }
    ],
    kcal: 360,
    protein: 1,
    carbs: 4,
    fat: 37,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-ranch-dip",
    chain: "Detroit Wing Company",
    name: "DWC Ranch Dip",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "76 g",
    image: null,
    ingredients: [
      { name: "DWC Ranch Dip", measure: "76 g" }
    ],
    kcal: 280,
    protein: 1,
    carbs: 2,
    fat: 30,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-bleu-cheese-dip",
    chain: "Detroit Wing Company",
    name: "Bleu Cheese Dip",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "75 g",
    image: null,
    ingredients: [
      { name: "Bleu Cheese Dip", measure: "75 g" }
    ],
    kcal: 360,
    protein: 2,
    carbs: 1,
    fat: 38,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-sauce",
    chain: "Detroit Wing Company",
    name: "DWC Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "75 g",
    image: null,
    ingredients: [
      { name: "DWC Sauce", measure: "75 g" }
    ],
    kcal: 350,
    protein: 0,
    carbs: 12,
    fat: 34,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-fry-sauce",
    chain: "Detroit Wing Company",
    name: "Fry Sauce",
    cuisine: "American",
    category: "Sauces & Dips",
    serving: "96 g",
    image: null,
    ingredients: [
      { name: "Fry Sauce", measure: "96 g" }
    ],
    kcal: 370,
    protein: 0,
    carbs: 22,
    fat: 31,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-watermelon-lime-energy-lemonade",
    chain: "Detroit Wing Company",
    name: "Watermelon Lime Energy Lemonade",
    cuisine: "American",
    category: "Drinks",
    serving: "16 fl oz",
    image: null,
    ingredients: [
      { name: "Watermelon Lime Energy Lemonade", measure: "16 fl oz" }
    ],
    kcal: 350,
    protein: 0,
    carbs: 84,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-green-apple-lime-energy-lemonade",
    chain: "Detroit Wing Company",
    name: "Green Apple Lime Energy Lemonade",
    cuisine: "American",
    category: "Drinks",
    serving: "16 fl oz",
    image: null,
    ingredients: [
      { name: "Green Apple Lime Energy Lemonade", measure: "16 fl oz" }
    ],
    kcal: 370,
    protein: 0,
    carbs: 94,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-craft-strawberry-lemonade",
    chain: "Detroit Wing Company",
    name: "DWC Craft Strawberry Lemonade",
    cuisine: "American",
    category: "Drinks",
    serving: "16 fl oz",
    image: null,
    ingredients: [
      { name: "DWC Craft Strawberry Lemonade", measure: "16 fl oz" }
    ],
    kcal: 330,
    protein: 0,
    carbs: 84,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  },
  {
    id: "dwc-sweet-tea",
    chain: "Detroit Wing Company",
    name: "DWC Sweet Tea",
    cuisine: "American",
    category: "Drinks",
    serving: "16 fl oz",
    image: null,
    ingredients: [
      { name: "DWC Sweet Tea", measure: "16 fl oz" }
    ],
    kcal: 270,
    protein: 0,
    carbs: 71,
    fat: 0,
    tags: ["Low Calorie"],
    source: "Detroit Wing Company Published Nutrition (updated 4/14/2026)"
  }
];
