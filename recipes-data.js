// Homemade recipes for NutriQuest grocery mode — "meals you can make yourself".
//
// Each recipe is just a list of ingredients that point at the USDA FoodData Central items in
// grocery-data.js (by FDC id) plus the amount the recipe uses in grams. api.js adds up those
// USDA values and divides by servings (recipeTotals), derives the diet tags (recipeTags), and
// builds the shopping list (recipeShoppingList) that order.html hands to Instacart or a
// grocery app. Nothing here is invented nutrition: if USDA doesn't publish the food, it can't
// be an ingredient.
//
// Ingredient fields:
//   item    USDA FoodData Central id — must exist in grocery-data.js (grocery-<item>)
//   grams   grams of the food the recipe uses (same basis as the USDA "per 100 g" values)
//   amount  how the recipe says it (shown in the ingredient list and steps)
//   buy     [quantity, unit] to buy at the store — unit must be on Instacart's supported list
//           (see INSTACART_UNITS in api.js / supabase/functions/grocery/index.ts)
//   shop    optional shopper-style product name for the grocery app (defaults to the item's
//           own searchTerm)
window.NUTRIQUEST_RECIPES = [
  /* ============================== Breakfast ============================== */
  {
    id: "recipe-greek-yogurt-berry-oats",
    name: "Greek Yogurt Berry Oat Bowl",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Creamy Greek yogurt, cold-soaked oats and berries — no stove needed.",
    steps: [
      "Stir the Greek yogurt and rolled oats together in a bowl or jar.",
      "Fold in the blueberries and honey, then top with chia seeds and chopped almonds.",
      "Eat straight away (the oats soften in about 10 minutes) or chill overnight."
    ],
    ingredients: [
      { item: "330137", grams: 200, amount: "¾ cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "2346396", grams: 40, amount: "½ cup old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "173950", grams: 70, amount: "½ cup frozen blueberries", buy: [12, "oz bag"], shop: "frozen blueberries" },
      { item: "169640", grams: 10, amount: "2 tsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170554", grams: 10, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" },
      { item: "170567", grams: 15, amount: "about 12 almonds, chopped", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-veggie-scramble-toast",
    name: "Veggie Scramble with Whole-Wheat Toast",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "Soft scrambled eggs with tomatoes, spinach and cheddar, plus two slices of toast.",
    steps: [
      "Toast the bread. Whisk the eggs with a pinch of salt and pepper.",
      "Warm the olive oil in a non-stick pan over medium heat. Add the tomatoes and spinach and cook until the spinach wilts, about 2 minutes.",
      "Pour in the eggs, stir gently until just set, then fold in the cheddar. Serve with the toast."
    ],
    ingredients: [
      { item: "171287", grams: 150, amount: "3 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "168462", grams: 30, amount: "1 handful baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170457", grams: 60, amount: "½ cup chopped tomatoes", buy: [1, "each"], shop: "tomatoes" },
      { item: "328637", grams: 20, amount: "2 tbsp shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "171413", grams: 5, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-overnight-oats-pb-banana",
    name: "Peanut Butter Banana Overnight Oats",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Mix it tonight, grab it tomorrow — oats, yogurt, peanut butter and banana.",
    steps: [
      "Stir the oats, milk, Greek yogurt and chia seeds together in a jar with a lid.",
      "Swirl in the peanut butter, cover and refrigerate overnight.",
      "In the morning, slice the banana over the top and stir before eating."
    ],
    ingredients: [
      { item: "2346396", grams: 50, amount: "½ cup old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "171267", grams: 180, amount: "¾ cup 2% milk", buy: [64, "fl oz ounce"], shop: "2% milk" },
      { item: "330137", grams: 100, amount: "⅓ cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170554", grams: 10, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" },
      { item: "324860", grams: 16, amount: "1 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "173944", grams: 118, amount: "1 medium banana, sliced", buy: [1, "bunch"], shop: "bananas" }
    ]
  },
  {
    id: "recipe-banana-pb-smoothie",
    name: "Banana Peanut Butter Smoothie",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "A filling breakfast shake — banana, milk, peanut butter and oats.",
    steps: [
      "Put the banana, milk, peanut butter, oats and chia seeds in a blender.",
      "Blend until smooth, about 45 seconds. Add a splash more milk if it's too thick.",
      "Pour and drink straight away."
    ],
    ingredients: [
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "171267", grams: 240, amount: "1 cup 2% milk", buy: [64, "fl oz ounce"], shop: "2% milk" },
      { item: "324860", grams: 32, amount: "2 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "2346396", grams: 30, amount: "3 tbsp old-fashioned rolled oats", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170554", grams: 10, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
    ]
  },
  {
    id: "recipe-avocado-toast-egg",
    name: "Avocado Toast with Eggs",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "Toast, smashed avocado and two eggs — the five-minute classic.",
    steps: [
      "Toast the bread. Mash the avocado with a squeeze of lemon and a pinch of salt.",
      "Fry or poach the eggs to your liking.",
      "Spread the avocado on the toast, top with the eggs and tomato slices."
    ],
    ingredients: [
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "171705", grams: 70, amount: "½ avocado", buy: [1, "each"], shop: "avocado" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "167746", grams: 10, amount: "1 lemon wedge", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170457", grams: 50, amount: "½ tomato, sliced", buy: [1, "each"], shop: "tomatoes" }
    ]
  },
  {
    id: "recipe-cottage-cheese-fruit",
    name: "Cottage Cheese & Fruit Plate",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "High-protein cottage cheese with fresh fruit and a few walnuts.",
    steps: [
      "Spoon the cottage cheese into a bowl.",
      "Slice the strawberries and banana and arrange them on top.",
      "Scatter over the walnuts and add a drizzle of honey if you like."
    ],
    ingredients: [
      { item: "172182", grams: 200, amount: "⅘ cup 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "167762", grams: 150, amount: "1 cup sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "173944", grams: 100, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170187", grams: 15, amount: "about 7 walnut halves", buy: [8, "oz"], shop: "walnuts" }
    ]
  },
  {
    id: "recipe-tofu-breakfast-hash",
    name: "Tofu & Sweet Potato Breakfast Hash",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 20,
    blurb: "Crispy sweet potato, peppers and onions with crumbled tofu and spinach.",
    steps: [
      "Dice the sweet potato into small cubes. Heat the olive oil in a large pan over medium-high heat.",
      "Cook the sweet potato for 8–10 minutes until browned and tender, stirring now and then.",
      "Add the onion and bell pepper and cook 4 minutes more. Crumble in the tofu, add the spinach and cook until warmed through and the spinach has wilted. Season with salt and pepper."
    ],
    ingredients: [
      { item: "172475", grams: 300, amount: "1 block firm tofu, drained and crumbled", buy: [16, "oz"], shop: "firm tofu" },
      { item: "168482", grams: 300, amount: "2 medium sweet potatoes, diced", buy: [2, "each"], shop: "sweet potato" },
      { item: "170427", grams: 100, amount: "1 green bell pepper, diced", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170000", grams: 80, amount: "½ onion, diced", buy: [1, "each"], shop: "onions" },
      { item: "168462", grams: 60, amount: "2 handfuls baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-english-muffin-sandwich",
    name: "Egg & Cheddar English Muffin Sandwich",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "A diner-style breakfast sandwich you can make at home in ten minutes.",
    steps: [
      "Toast the English muffin halves. Wilt the spinach in a hot pan for 30 seconds and set aside.",
      "Scramble the eggs in the same pan until just set, then fold in the cheddar.",
      "Pile the eggs and spinach onto the muffin and close the sandwich."
    ],
    ingredients: [
      { item: "175063", grams: 57, amount: "1 English muffin, split", buy: [6, "package"], shop: "english muffins" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "328637", grams: 20, amount: "2 tbsp shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "168462", grams: 20, amount: "1 small handful baby spinach", buy: [5, "oz"], shop: "baby spinach" }
    ]
  },

  /* ================================ Lunch ================================ */
  {
    id: "recipe-chicken-quinoa-bowl",
    name: "Chicken Quinoa Power Bowl",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 25,
    blurb: "Seared chicken, quinoa and broccoli with olive oil and lemon.",
    steps: [
      "Season the chicken with salt, pepper and half the lemon juice. Heat half the olive oil in a pan over medium-high heat and cook the chicken 5–6 minutes per side, until the centre is no longer pink (165°F). Rest, then slice.",
      "Meanwhile, steam or roast the broccoli until tender-crisp, about 5 minutes.",
      "Divide the quinoa and broccoli between two bowls, top with the sliced chicken, and finish with the remaining olive oil and lemon juice."
    ],
    ingredients: [
      { item: "171077", grams: 300, amount: "2 boneless skinless chicken breasts", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "168917", grams: 300, amount: "1½ cups cooked quinoa", buy: [1, "lb"], shop: "quinoa" },
      { item: "170379", grams: 200, amount: "2 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 20, amount: "½ lemon, juiced", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-chickpea-cucumber-salad",
    name: "Chickpea & Cucumber Salad",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "No-cook lunch: chickpeas, crunchy cucumber, tomatoes and romaine with lemon.",
    steps: [
      "Drain and rinse the chickpeas. Chop the cucumber, tomatoes and romaine.",
      "Toss everything in a big bowl with the olive oil, lemon juice, salt and pepper.",
      "Divide between two bowls. Keeps in the fridge for a day."
    ],
    ingredients: [
      { item: "173757", grams: 300, amount: "1½ cups cooked chickpeas (1 can), drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "168409", grams: 200, amount: "1 cucumber, chopped", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 200, amount: "1½ cups chopped tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "2346389", grams: 120, amount: "2 cups chopped romaine", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 20, amount: "½ lemon, juiced", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-tuna-lettuce-wraps",
    name: "Tuna Salad Lettuce Wraps",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 10,
    blurb: "Light tuna salad with Greek yogurt and avocado, spooned into crisp romaine leaves.",
    steps: [
      "Drain the tuna and flake it into a bowl. Mash in the avocado, then stir in the Greek yogurt, lemon juice and diced cucumber. Season with salt and pepper.",
      "Lay the romaine leaves on plates and spoon the tuna mixture along the centre of each.",
      "Fold and eat with your hands."
    ],
    ingredients: [
      { item: "334194", grams: 170, amount: "2 cans (5 oz each) tuna in water, drained", buy: [2, "oz can"], shop: "canned tuna in water" },
      { item: "2346389", grams: 150, amount: "8–10 romaine leaves", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "330137", grams: 100, amount: "⅓ cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "168409", grams: 100, amount: "½ cucumber, diced", buy: [1, "each"], shop: "cucumber" },
      { item: "171705", grams: 100, amount: "1 small avocado, mashed", buy: [1, "each"], shop: "avocado" },
      { item: "167746", grams: 15, amount: "½ lemon, juiced", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-turkey-avocado-wrap",
    name: "Turkey & Avocado Wrap",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 10,
    blurb: "A flour tortilla rolled up with seasoned ground turkey, avocado and crunchy veg.",
    steps: [
      "Brown the ground turkey in a non-stick pan over medium-high heat, breaking it up, until cooked through (165°F), about 6–7 minutes. Season with salt, pepper and a pinch of chili powder or cumin if you have it.",
      "Warm the tortilla for 15 seconds per side in the pan. Layer on the romaine, turkey, tomato, avocado and cheddar.",
      "Roll up tightly, tucking in the ends, and cut in half."
    ],
    ingredients: [
      { item: "167535", grams: 70, amount: "1 large flour tortilla", buy: [10, "package"], shop: "flour tortillas" },
      { item: "172850", grams: 120, amount: "½ cup cooked ground turkey (93/7)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "2346389", grams: 40, amount: "2 romaine leaves", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "170457", grams: 60, amount: "½ cup chopped tomatoes", buy: [1, "each"], shop: "tomatoes" },
      { item: "171705", grams: 50, amount: "¼ avocado, sliced", buy: [1, "each"], shop: "avocado" },
      { item: "328637", grams: 15, amount: "2 tbsp shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" }
    ]
  },
  {
    id: "recipe-black-bean-burrito-bowl",
    name: "Black Bean & Corn Burrito Bowl",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Rice, black beans, corn, tomato and avocado — a burrito bowl without the tortilla.",
    steps: [
      "Warm the black beans and corn in a small pan with a pinch of salt and cumin, about 3 minutes.",
      "Divide the rice between two bowls and top with the beans, corn, chopped tomato, shredded romaine and sliced avocado.",
      "Finish with a squeeze of lemon (or lime) and hot sauce if you like."
    ],
    ingredients: [
      { item: "173735", grams: 300, amount: "1½ cups cooked black beans (1 can), drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "169704", grams: 300, amount: "1½ cups cooked brown rice", buy: [1, "lb"], shop: "brown rice" },
      { item: "168398", grams: 150, amount: "1 cup frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "170457", grams: 150, amount: "1 cup chopped tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "171705", grams: 100, amount: "1 avocado, sliced", buy: [1, "each"], shop: "avocado" },
      { item: "2346389", grams: 80, amount: "1½ cups shredded romaine", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "167746", grams: 15, amount: "½ lemon or lime, juiced", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-lentil-veg-soup",
    name: "Lentil & Vegetable Soup",
    mealType: "Lunch",
    servings: 4,
    timeMinutes: 35,
    blurb: "A big pot of hearty lentil soup with carrots, onion, tomato and spinach — leftovers keep well.",
    steps: [
      "Heat the olive oil in a large pot over medium heat. Cook the diced onion and carrots for 5 minutes until softened.",
      "Add the tomato sauce and cooked lentils, plus 2 cups of water. Bring to a simmer and cook 15 minutes.",
      "Stir in the spinach and cook 2 minutes more. Season with salt, pepper and a pinch of dried oregano or cumin if you have it."
    ],
    ingredients: [
      { item: "172421", grams: 600, amount: "3 cups cooked lentils", buy: [1, "lb"], shop: "lentils" },
      { item: "170054", grams: 400, amount: "1 can (15 oz) tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170393", grams: 200, amount: "2 carrots, diced", buy: [1, "lb bag"], shop: "carrots" },
      { item: "170000", grams: 150, amount: "1 large onion, diced", buy: [1, "each"], shop: "onions" },
      { item: "168462", grams: 100, amount: "3 handfuls baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 21, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-grilled-chicken-salad",
    name: "Grilled Chicken & Veggie Salad",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "A big crunchy salad topped with warm chicken and shaved parmesan.",
    steps: [
      "Season the chicken with salt, pepper and a little olive oil. Cook in a hot pan or grill pan 5–6 minutes per side until cooked through (165°F). Rest 3 minutes, then slice.",
      "Toss the romaine, cucumber and tomatoes with the remaining olive oil and lemon juice.",
      "Top with the sliced chicken and parmesan."
    ],
    ingredients: [
      { item: "171077", grams: 300, amount: "2 boneless skinless chicken breasts", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "2346389", grams: 200, amount: "4 cups chopped romaine", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "168409", grams: 150, amount: "¾ cucumber, sliced", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 150, amount: "1 cup halved cherry or chopped tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "171247", grams: 20, amount: "¼ cup grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "167746", grams: 20, amount: "½ lemon, juiced", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-egg-salad-rye",
    name: "Greek Yogurt Egg Salad on Rye",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Chopped eggs bound with Greek yogurt instead of mayo, piled on rye with romaine.",
    steps: [
      "Place the eggs in a pan, cover with cold water and bring to a boil. Turn off the heat, cover and let stand 10 minutes, then cool in cold water and peel.",
      "Chop the eggs and mix with the Greek yogurt, salt, pepper and a pinch of paprika or mustard if you have it.",
      "Divide the egg salad and romaine between four slices of rye bread and close the sandwiches."
    ],
    ingredients: [
      { item: "171287", grams: 200, amount: "4 large eggs, hard-boiled", buy: [12, "large"], shop: "eggs" },
      { item: "330137", grams: 100, amount: "⅓ cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "172684", grams: 128, amount: "4 slices rye bread", buy: [1, "package"], shop: "rye bread" },
      { item: "2346389", grams: 40, amount: "2 romaine leaves", buy: [1, "head"], shop: "romaine lettuce" }
    ]
  },
  {
    id: "recipe-tomato-mozzarella-salad",
    name: "Tomato & Mozzarella Salad",
    mealType: "Side",
    servings: 2,
    timeMinutes: 10,
    blurb: "Sliced tomatoes and part-skim mozzarella with olive oil — a caprese-style side.",
    steps: [
      "Slice the tomatoes and mozzarella and arrange them on a plate, alternating slices.",
      "Drizzle with the olive oil, season with salt and pepper, and spoon over a little lemon juice.",
      "Tear over fresh basil if you have it."
    ],
    ingredients: [
      { item: "170457", grams: 300, amount: "2 large tomatoes, sliced", buy: [3, "each"], shop: "tomatoes" },
      { item: "170847", grams: 125, amount: "4½ oz part-skim mozzarella, sliced", buy: [8, "oz"], shop: "mozzarella cheese" },
      { item: "171413", grams: 10, amount: "2 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 10, amount: "1 lemon wedge", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },

  /* ================================ Dinner ================================ */
  {
    id: "recipe-salmon-sweet-potato-tray",
    name: "Sheet-Pan Salmon with Sweet Potato & Broccoli",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 35,
    blurb: "One tray, almost no cleanup: salmon, sweet potato and broccoli roasted together.",
    steps: [
      "Heat the oven to 425°F. Toss the diced sweet potato with half the olive oil on a sheet pan and roast for 12 minutes.",
      "Add the broccoli florets and the salmon fillets, brush the salmon with the rest of the oil and season everything with salt and pepper.",
      "Roast 12–15 minutes more, until the salmon flakes easily with a fork (145°F). Squeeze the lemon over the top before serving."
    ],
    ingredients: [
      { item: "175167", grams: 300, amount: "2 salmon fillets (about 5 oz each)", buy: [1, "lb"], shop: "atlantic salmon fillet" },
      { item: "168482", grams: 300, amount: "2 medium sweet potatoes, cubed", buy: [2, "each"], shop: "sweet potato" },
      { item: "170379", grams: 200, amount: "2 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 20, amount: "½ lemon", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-lemon-chicken-rice-green-beans",
    name: "Lemon Chicken with Rice & Green Beans",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 30,
    blurb: "Pan-seared lemon chicken over rice with garlicky green beans.",
    steps: [
      "Season the chicken with salt, pepper and half the lemon juice. Heat half the olive oil in a pan over medium-high heat and cook 5–6 minutes per side until cooked through (165°F). Rest, then slice.",
      "In the same pan, add the remaining oil and the green beans with a splash of water. Cover and cook 4–5 minutes until tender-crisp.",
      "Serve the chicken and green beans over the rice with the remaining lemon juice."
    ],
    ingredients: [
      { item: "171077", grams: 300, amount: "2 boneless skinless chicken breasts", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "168878", grams: 300, amount: "1½ cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "169961", grams: 200, amount: "2 cups green beans, trimmed", buy: [1, "lb"], shop: "green beans" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 20, amount: "½ lemon, juiced", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-turkey-taco-bowl",
    name: "Turkey Taco Bowl",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Seasoned ground turkey, black beans and corn over rice with cheddar and avocado.",
    steps: [
      "Brown the ground turkey in a pan over medium-high heat, breaking it up, until cooked through (165°F), about 7 minutes. Stir in a teaspoon of chili powder and a pinch of cumin and salt.",
      "Warm the black beans and corn in a small pan. Slice the avocado and shred the romaine.",
      "Pile everything into two bowls — rice on the bottom, then turkey, beans, corn, tomato, romaine, avocado and cheddar. Warm the tortillas on the side (or skip them)."
    ],
    ingredients: [
      { item: "172850", grams: 250, amount: "½ lb ground turkey (93/7)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "167535", grams: 100, amount: "2 small flour tortillas (on the side)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "173735", grams: 200, amount: "1 cup cooked black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "168398", grams: 100, amount: "⅔ cup frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "170457", grams: 100, amount: "⅔ cup chopped tomatoes", buy: [1, "each"], shop: "tomatoes" },
      { item: "328637", grams: 30, amount: "⅓ cup shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "2346389", grams: 60, amount: "1 cup shredded romaine", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "171705", grams: 100, amount: "1 avocado, sliced", buy: [1, "each"], shop: "avocado" }
    ]
  },
  {
    id: "recipe-shrimp-veggie-rice-bowl",
    name: "Shrimp & Veggie Rice Bowl",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 20,
    blurb: "Quick stir-fried shrimp with broccoli, pepper and carrot over brown rice.",
    steps: [
      "Heat the oil in a large pan or wok over high heat. Add the broccoli, bell pepper and carrot and stir-fry 4–5 minutes until just tender.",
      "Add the shrimp and cook 2–3 minutes more, until pink and opaque. Season with salt, pepper and a splash of lemon juice.",
      "Serve over the warm brown rice."
    ],
    ingredients: [
      { item: "174210", grams: 250, amount: "½ lb raw shrimp, peeled", buy: [1, "lb"], shop: "raw shrimp" },
      { item: "169704", grams: 300, amount: "1½ cups cooked brown rice", buy: [1, "lb"], shop: "brown rice" },
      { item: "170379", grams: 150, amount: "1½ cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "170427", grams: 100, amount: "1 green bell pepper, sliced", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170393", grams: 100, amount: "1 carrot, thinly sliced", buy: [1, "lb bag"], shop: "carrots" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-beef-veggie-skillet",
    name: "Ground Beef & Veggie Skillet",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Lean ground beef with crispy potatoes, green beans and onion in one pan.",
    steps: [
      "Dice the potatoes small. Heat the olive oil in a large pan over medium-high heat and cook the potatoes 10–12 minutes until browned and tender, stirring occasionally. Remove to a plate.",
      "In the same pan, brown the ground beef with the diced onion, breaking it up, until cooked through (160°F), about 7 minutes. Drain any excess fat.",
      "Return the potatoes to the pan with the green beans and a splash of water. Cover and cook 4 minutes. Season with salt, pepper and paprika."
    ],
    ingredients: [
      { item: "173110", grams: 250, amount: "½ lb ground beef (93/7)", buy: [1, "lb"], shop: "ground beef 93 lean" },
      { item: "170027", grams: 300, amount: "2 medium russet potatoes, diced", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "169961", grams: 150, amount: "1½ cups green beans, trimmed", buy: [1, "lb"], shop: "green beans" },
      { item: "170000", grams: 80, amount: "½ onion, diced", buy: [1, "each"], shop: "onions" },
      { item: "171413", grams: 10, amount: "2 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-baked-cod-potatoes",
    name: "Baked Cod with Potatoes & Green Beans",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 35,
    blurb: "Mild white fish baked with lemon, roasted potatoes and green beans.",
    steps: [
      "Heat the oven to 425°F. Toss the potato wedges with half the olive oil, salt and pepper on a sheet pan and roast 15 minutes.",
      "Add the green beans and lay the cod fillets on the pan. Drizzle with the remaining oil and lemon juice and season the fish.",
      "Bake 12–15 minutes more, until the fish is opaque and flakes easily with a fork (145°F)."
    ],
    ingredients: [
      { item: "174191", grams: 300, amount: "2 cod fillets (about 5 oz each)", buy: [1, "lb"], shop: "cod fillet" },
      { item: "170027", grams: 350, amount: "3 medium russet potatoes, cut into wedges", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "169961", grams: 200, amount: "2 cups green beans, trimmed", buy: [1, "lb"], shop: "green beans" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 25, amount: "½ lemon, juiced", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-pork-tenderloin-potatoes",
    name: "Pork Tenderloin with Roasted Potatoes & Green Beans",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 35,
    blurb: "Lean pork tenderloin roasted on one pan with potatoes and green beans.",
    steps: [
      "Heat the oven to 425°F. Toss the potato wedges with half the olive oil, salt and pepper on a sheet pan and roast 15 minutes.",
      "Rub the pork tenderloin with the remaining oil, salt, pepper and a pinch of dried thyme or paprika. Add it to the pan with the green beans.",
      "Roast 18–20 minutes, until the pork reaches 145°F in the centre. Rest 5 minutes, slice, and squeeze the lemon over everything."
    ],
    ingredients: [
      { item: "168249", grams: 250, amount: "½ pork tenderloin (about 9 oz)", buy: [1, "lb"], shop: "pork tenderloin" },
      { item: "170027", grams: 350, amount: "3 medium russet potatoes, cut into wedges", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "169961", grams: 200, amount: "2 cups green beans, trimmed", buy: [1, "lb"], shop: "green beans" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 20, amount: "½ lemon", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-chicken-broccoli-pasta",
    name: "Chicken & Broccoli Pasta",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Pasta tossed with seared chicken, broccoli, tomato sauce and parmesan.",
    steps: [
      "Cut the chicken into bite-size pieces and season with salt and pepper. Heat the olive oil in a large pan over medium-high heat and cook the chicken until golden and cooked through (165°F), about 6–7 minutes.",
      "Add the broccoli and 2 tablespoons of water, cover and cook 3 minutes. Pour in the tomato sauce and simmer 2 minutes.",
      "Toss with the cooked pasta and parmesan. (If your pasta is dry, boil 4 oz / 115 g dry pasta first — it makes about 2½ cups cooked.)"
    ],
    ingredients: [
      { item: "171077", grams: 250, amount: "2 small boneless skinless chicken breasts, cubed", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "169737", grams: 300, amount: "1½ cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "170379", grams: 200, amount: "2 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "170054", grams: 250, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "171247", grams: 20, amount: "¼ cup grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171413", grams: 10, amount: "2 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-tofu-veggie-rice-bowl",
    name: "Crispy Tofu & Veggie Rice Bowl",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Golden pan-fried tofu with broccoli, pepper and carrot over brown rice.",
    steps: [
      "Pat the tofu dry and cut it into cubes. Heat the oil in a large non-stick pan over medium-high heat and fry the tofu 8–10 minutes, turning, until golden on most sides. Season with salt and pepper and move to a plate.",
      "In the same pan, stir-fry the broccoli, bell pepper and carrot 4–5 minutes with a splash of water until tender-crisp.",
      "Return the tofu to the pan, add a squeeze of lemon and serve over the brown rice."
    ],
    ingredients: [
      { item: "172475", grams: 300, amount: "1 block firm tofu, cubed", buy: [16, "oz"], shop: "firm tofu" },
      { item: "169704", grams: 300, amount: "1½ cups cooked brown rice", buy: [1, "lb"], shop: "brown rice" },
      { item: "170379", grams: 150, amount: "1½ cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "170427", grams: 100, amount: "1 green bell pepper, sliced", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170393", grams: 100, amount: "1 carrot, thinly sliced", buy: [1, "lb bag"], shop: "carrots" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-tempeh-veggie-bowl",
    name: "Tempeh & Veggie Bowl",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Protein-packed tempeh seared with broccoli and carrot over brown rice.",
    steps: [
      "Cut the tempeh into cubes. Heat the oil in a large pan over medium-high heat and cook the tempeh 6–8 minutes, turning, until golden.",
      "Add the broccoli and carrot with 2 tablespoons of water, cover and cook 4–5 minutes until tender-crisp.",
      "Season with salt, pepper and a squeeze of lemon, and serve over the brown rice."
    ],
    ingredients: [
      { item: "174272", grams: 200, amount: "1 package (8 oz) tempeh, cubed", buy: [8, "oz"], shop: "tempeh" },
      { item: "169704", grams: 250, amount: "1¼ cups cooked brown rice", buy: [1, "lb"], shop: "brown rice" },
      { item: "170379", grams: 150, amount: "1½ cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "170393", grams: 80, amount: "1 carrot, thinly sliced", buy: [1, "lb bag"], shop: "carrots" },
      { item: "172336", grams: 10, amount: "2 tsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-fish-tacos-slaw",
    name: "Fish Tacos with Cabbage Slaw",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Baked tilapia in warm tortillas with crunchy cabbage, avocado and yogurt-lime sauce.",
    steps: [
      "Heat the oven to 400°F. Season the tilapia with salt, pepper, a pinch of chili powder and half the lemon (or lime) juice. Bake 10–12 minutes until it flakes easily (145°F).",
      "Toss the shredded cabbage with the Greek yogurt, the remaining lemon juice and a pinch of salt.",
      "Warm the tortillas in a dry pan. Flake the fish into them and top with the slaw, avocado and tomato."
    ],
    ingredients: [
      { item: "175176", grams: 250, amount: "2 tilapia fillets (about 4½ oz each)", buy: [1, "lb"], shop: "tilapia fillet" },
      { item: "167535", grams: 100, amount: "2 small flour tortillas", buy: [10, "package"], shop: "flour tortillas" },
      { item: "169975", grams: 150, amount: "2 cups shredded cabbage", buy: [1, "head"], shop: "cabbage" },
      { item: "171705", grams: 100, amount: "1 avocado, sliced", buy: [1, "each"], shop: "avocado" },
      { item: "330137", grams: 60, amount: "¼ cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 20, amount: "½ lemon or lime, juiced", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170457", grams: 80, amount: "½ cup chopped tomatoes", buy: [1, "each"], shop: "tomatoes" }
    ]
  },

  /* ============================ Snacks & sweets ============================ */
  {
    id: "recipe-berry-chia-parfait",
    name: "Berry Chia Yogurt Parfait",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Layered Greek yogurt, berries, chia and walnuts in a glass.",
    steps: [
      "Spoon half the yogurt into a glass, top with half the strawberries, blueberries and chia seeds.",
      "Repeat the layers, then finish with the walnuts and a drizzle of honey if you like."
    ],
    ingredients: [
      { item: "330137", grams: 170, amount: "⅔ cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167762", grams: 100, amount: "⅔ cup sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "173950", grams: 50, amount: "⅓ cup frozen blueberries", buy: [12, "oz bag"], shop: "frozen blueberries" },
      { item: "170554", grams: 10, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" },
      { item: "170187", grams: 10, amount: "about 5 walnut halves, chopped", buy: [8, "oz"], shop: "walnuts" }
    ]
  },
  {
    id: "recipe-pb-oat-energy-bites",
    name: "Peanut Butter Oat Energy Bites",
    mealType: "Snack",
    servings: 4,
    timeMinutes: 15,
    blurb: "No-bake bites of oats, peanut butter, honey and dark chocolate — two bites per serving.",
    steps: [
      "Warm the peanut butter and honey together for 20 seconds in the microwave, then stir until smooth.",
      "Mix in the oats, chia seeds and chopped dark chocolate until everything is coated.",
      "With damp hands, roll into 8 balls. Chill 20 minutes to firm up. Keep in the fridge for up to a week."
    ],
    ingredients: [
      { item: "2346396", grams: 80, amount: "¾ cup old-fashioned rolled oats", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "324860", grams: 64, amount: "¼ cup smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "169640", grams: 42, amount: "2 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170554", grams: 20, amount: "2 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" },
      { item: "170273", grams: 20, amount: "2 tbsp chopped dark chocolate (70–85%)", buy: [3, "oz"], shop: "dark chocolate 70%" }
    ]
  },
  {
    id: "recipe-berry-ice-cream-sundae",
    name: "Berry & Walnut Ice Cream Sundae",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 5,
    blurb: "Vanilla ice cream with warm berries, walnuts and a little dark chocolate.",
    steps: [
      "Warm the frozen blueberries and strawberries in a small pan over medium heat for 3–4 minutes until saucy.",
      "Scoop the ice cream into two bowls, spoon over the warm berries, and top with walnuts and shaved dark chocolate."
    ],
    ingredients: [
      { item: "167575", grams: 130, amount: "⅔ cup vanilla ice cream (about 2 small scoops)", buy: [1, "pint"], shop: "vanilla ice cream" },
      { item: "173950", grams: 70, amount: "½ cup frozen blueberries", buy: [12, "oz bag"], shop: "frozen blueberries" },
      { item: "168173", grams: 70, amount: "½ cup frozen strawberries", buy: [12, "oz bag"], shop: "frozen strawberries" },
      { item: "170187", grams: 15, amount: "about 7 walnut halves, chopped", buy: [8, "oz"], shop: "walnuts" },
      { item: "170273", grams: 10, amount: "1 tbsp shaved dark chocolate (70–85%)", buy: [3, "oz"], shop: "dark chocolate 70%" }
    ]
  },
  {
    id: "recipe-hummus-veggie-plate",
    name: "Hummus & Veggie Snack Plate",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 10,
    blurb: "Creamy hummus with crunchy cucumber, pepper, carrot and whole-wheat crackers.",
    steps: [
      "Spoon the hummus into two small bowls and drizzle with a little olive oil if you like.",
      "Cut the cucumber, bell pepper and carrot into dippers and divide between two plates with the crackers."
    ],
    ingredients: [
      { item: "321358", grams: 120, amount: "½ cup hummus", buy: [10, "oz container"], shop: "hummus" },
      { item: "168409", grams: 150, amount: "¾ cucumber, cut into sticks", buy: [1, "each"], shop: "cucumber" },
      { item: "170427", grams: 100, amount: "1 green bell pepper, sliced", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170393", grams: 100, amount: "1 carrot, cut into sticks", buy: [1, "lb bag"], shop: "carrots" },
      { item: "172749", grams: 30, amount: "about 10 whole-wheat crackers", buy: [8, "oz"], shop: "whole wheat crackers" }
    ]
  }
];
