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
  {
    id: "recipe-apple-walnut-overnight-oats",
    name: "Apple & Walnut Overnight Oats",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Creamy make-ahead oats with crisp apple, walnuts and a touch of honey.",
    steps: [
      "Stir the oats, milk, Greek yogurt and chia seeds together in a jar with a lid.",
      "Grate half of the apple and stir it in with the honey.",
      "Cover and chill overnight, then top with the rest of the apple and the chopped walnuts before eating."
    ],
    ingredients: [
      { item: "2346396", grams: 40, amount: "½ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "171267", grams: 183, amount: "¾ cups 2% milk", buy: [64, "fl oz ounce"], shop: "2% milk" },
      { item: "330137", grams: 82, amount: "⅓ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171688", grams: 91, amount: "½ medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "170187", grams: 8, amount: "1 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "170554", grams: 12, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-mango-yogurt-smoothie",
    name: "Mango Yogurt Smoothie",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Thick and sunny: ripe mango, whole milk yogurt and a splash of orange juice.",
    steps: [
      "Put the mango, yogurt, milk, banana, hemp seeds and orange juice in a blender.",
      "Blend until completely smooth, about 45 seconds.",
      "Pour into a tall glass and drink straight away."
    ],
    ingredients: [
      { item: "169910", grams: 165, amount: "1 cup diced mango", buy: [1, "each"], shop: "mango" },
      { item: "171284", grams: 122, amount: "½ cups plain whole milk yogurt", buy: [32, "oz container"], shop: "plain whole milk yogurt" },
      { item: "170872", grams: 122, amount: "½ cups 1% milk", buy: [64, "fl oz ounce"], shop: "1% milk" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" },
      { item: "169098", grams: 62, amount: "¼ cups orange juice", buy: [64, "fl oz container"], shop: "orange juice" }
    ]
  },
  {
    id: "recipe-strawberry-banana-smoothie",
    name: "Strawberry Banana Smoothie",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "The classic pink smoothie, made filling with Greek yogurt and chia seeds.",
    steps: [
      "Hull the strawberries and break the banana into pieces.",
      "Blend everything together with the milk, Greek yogurt and chia seeds until smooth.",
      "Taste and add a little honey if your berries are tart."
    ],
    ingredients: [
      { item: "167762", grams: 152, amount: "1 cup sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "171267", grams: 244, amount: "1 cup 2% milk", buy: [64, "fl oz ounce"], shop: "2% milk" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170554", grams: 4, amount: "1 tsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
    ]
  },
  {
    id: "recipe-blueberry-almond-butter-smoothie",
    name: "Blueberry Almond Butter Smoothie",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Frozen blueberries, almond butter and oats blended into a filling shake.",
    steps: [
      "Put the blueberries, milk, Greek yogurt, almond butter and oats in a blender.",
      "Blend until thick and creamy, about 1 minute.",
      "Add a splash more milk if it is too thick to pour, then drink straight away."
    ],
    ingredients: [
      { item: "173950", grams: 78, amount: "1 cup frozen blueberries", buy: [12, "oz bag"], shop: "frozen blueberries" },
      { item: "2262074", grams: 16, amount: "1 tbsp almond butter", buy: [16, "oz"], shop: "almond butter" },
      { item: "170872", grams: 245, amount: "1 cup 1% milk", buy: [64, "fl oz ounce"], shop: "1% milk" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "2346396", grams: 20, amount: "¼ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-green-kiwi-smoothie",
    name: "Green Kiwi Smoothie",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Kale, kiwi and banana with almond milk — light, fresh and ready in five minutes.",
    steps: [
      "Wash the kale and tear it into pieces, removing any thick stems.",
      "Peel the kiwi and banana and add them to the blender with the kale, almond milk and chia seeds.",
      "Blend until smooth, then pour and drink."
    ],
    ingredients: [
      { item: "168421", grams: 67, amount: "1 cup chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "168153", grams: 150, amount: "2 medium kiwis", buy: [4, "each"], shop: "kiwi" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "174832", grams: 240, amount: "1 cup unsweetened almond milk", buy: [64, "fl oz container"], shop: "unsweetened almond milk" },
      { item: "170554", grams: 12, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
    ]
  },
  {
    id: "recipe-fluffy-banana-oat-pancakes",
    name: "Fluffy Banana Oat Pancakes",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 20,
    blurb: "Blender pancakes made from oats and banana, stacked with warm maple syrup.",
    steps: [
      "Blend the oats to a rough flour, then add the banana, eggs and milk and blend to a smooth batter.",
      "Warm a little of the canola oil in a non-stick pan over medium heat and cook the pancakes in batches, about 2 minutes per side.",
      "Stack them on two plates and drizzle with the maple syrup."
    ],
    ingredients: [
      { item: "2346396", grams: 80, amount: "1 cup old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "171267", grams: 61, amount: "¼ cups 2% milk", buy: [64, "fl oz ounce"], shop: "2% milk" },
      { item: "172336", grams: 4, amount: "1 tsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" },
      { item: "169661", grams: 40, amount: "2 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-blueberry-oat-pancakes",
    name: "Blueberry Oat Pancakes",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 20,
    blurb: "Hearty oat pancakes with blueberries cooked right into them and a drizzle of honey.",
    steps: [
      "Blend the oats, eggs and milk into a smooth batter and let it rest for 5 minutes.",
      "Heat a little canola oil in a non-stick pan, pour small rounds of batter and scatter the blueberries over each one.",
      "Flip when bubbles appear, cook 1–2 minutes more, then serve drizzled with honey."
    ],
    ingredients: [
      { item: "2346396", grams: 80, amount: "1 cup old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "170872", grams: 122, amount: "½ cups 1% milk", buy: [64, "fl oz ounce"], shop: "1% milk" },
      { item: "173950", grams: 39, amount: "½ cups frozen blueberries", buy: [12, "oz bag"], shop: "frozen blueberries" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-peanut-butter-banana-toast",
    name: "Loaded Peanut Butter Banana Toast",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Two slices of whole-wheat toast piled with peanut butter, banana and chia seeds.",
    steps: [
      "Toast the bread until golden.",
      "Spread both slices with the peanut butter.",
      "Layer on the sliced banana, sprinkle with chia seeds and eat while the toast is warm."
    ],
    ingredients: [
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "324860", grams: 32, amount: "2 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170554", grams: 4, amount: "1 tsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
    ]
  },
  {
    id: "recipe-peach-cottage-cheese-toast",
    name: "Peach & Cottage Cheese Toast",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Whipped cottage cheese on toast with sweet peach slices and toasted almonds.",
    steps: [
      "Toast the bread. Blend or mash the cottage cheese until it is smooth and creamy.",
      "Slice the peach into thin wedges.",
      "Spread the cottage cheese over the toast, top with the peach, almonds and a drizzle of honey."
    ],
    ingredients: [
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "172182", grams: 112, amount: "½ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "169928", grams: 150, amount: "1 medium peach", buy: [4, "each"], shop: "peaches" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-hummus-avocado-rye-toast",
    name: "Hummus & Avocado Rye Toast",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 8,
    blurb: "Rye toast with hummus, smashed avocado, tomato and a squeeze of lemon.",
    steps: [
      "Toast the rye bread until crisp.",
      "Mash the avocado with the lemon juice and a pinch of salt.",
      "Spread the toast with hummus, pile on the avocado and sliced tomato, and finish with black pepper."
    ],
    ingredients: [
      { item: "172684", grams: 64, amount: "2 slices rye bread", buy: [1, "package"], shop: "rye bread" },
      { item: "321358", grams: 30, amount: "2 tbsp hummus", buy: [10, "oz container"], shop: "hummus" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "167746", grams: 15, amount: "¼ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-salmon-cream-cheese-bagel",
    name: "Salmon & Cream Cheese Bagel",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "A deli-style bagel with cream cheese, canned salmon, cucumber and lemon.",
    steps: [
      "Slice the bagel in half and toast the halves.",
      "Spread both halves with the cream cheese and flake the salmon over the bottom half.",
      "Top with thin cucumber slices, a squeeze of lemon and the bagel lid."
    ],
    ingredients: [
      { item: "174899", grams: 98, amount: "1 plain bagel", buy: [6, "package"], shop: "plain bagels" },
      { item: "173418", grams: 29, amount: "2 tbsp cream cheese", buy: [8, "oz"], shop: "cream cheese" },
      { item: "175175", grams: 72, amount: "½ cans (5 oz each) canned salmon, drained", buy: [6, "oz can"], shop: "canned salmon" },
      { item: "168409", grams: 50, amount: "¼ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "167746", grams: 3, amount: "½ tbsp lemon juice", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-egg-avocado-breakfast-wrap",
    name: "Egg & Avocado Breakfast Wrap",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "Soft scrambled eggs, avocado and spinach rolled into a warm flour tortilla.",
    steps: [
      "Whisk the eggs with a pinch of salt and pepper and scramble them gently in a non-stick pan until just set.",
      "Warm the tortilla in the pan for a few seconds on each side.",
      "Fill it with the spinach, scrambled eggs, sliced avocado and tomato, then roll up tightly."
    ],
    ingredients: [
      { item: "167535", grams: 42, amount: "1 medium flour tortilla (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" }
    ]
  },
  {
    id: "recipe-egg-black-bean-breakfast-wrap",
    name: "Egg & Black Bean Breakfast Wrap",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 12,
    blurb: "A hearty burrito stuffed with scrambled eggs, black beans, cheddar and tomato.",
    steps: [
      "Warm the black beans in a small pan with a splash of water and a pinch of salt.",
      "Scramble the eggs until softly set, then fold in the cheddar.",
      "Pile the beans, eggs, tomato and spinach onto the tortilla, fold in the sides and roll up."
    ],
    ingredients: [
      { item: "167535", grams: 42, amount: "1 medium flour tortilla (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "173735", grams: 86, amount: "½ cups canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "168462", grams: 15, amount: "½ cups baby spinach", buy: [5, "oz"], shop: "baby spinach" }
    ]
  },
  {
    id: "recipe-egg-black-bean-breakfast-bowl",
    name: "Fried Egg Rice & Bean Bowl",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 15,
    blurb: "A filling breakfast bowl: fried eggs over brown rice, black beans and avocado.",
    steps: [
      "Warm the brown rice and black beans together in a small pan with 1 tbsp of water.",
      "Heat the olive oil in a non-stick pan and fry the eggs until the whites are set.",
      "Spoon the rice and beans into a bowl, top with the tomato, avocado and eggs, and season with salt and pepper."
    ],
    ingredients: [
      { item: "169704", grams: 98, amount: "½ cups cooked brown rice", buy: [1, "lb"], shop: "brown rice" },
      { item: "173735", grams: 86, amount: "½ cups canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "170457", grams: 90, amount: "½ cups chopped tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "171413", grams: 4, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-spinach-parmesan-egg-muffins",
    name: "Spinach & Parmesan Egg Muffins",
    mealType: "Breakfast",
    servings: 3,
    timeMinutes: 30,
    blurb: "Bake a batch of these little egg muffins for grab-and-go breakfasts all week.",
    steps: [
      "Heat the oven to 350°F (175°C) and grease 6 cups of a muffin tin with the olive oil.",
      "Whisk the eggs, egg whites, parmesan, salt and pepper. Stir in the spinach, cheddar and finely chopped onion.",
      "Divide between the cups and bake for 20–22 minutes, until puffed and set. Cool for 5 minutes before lifting out."
    ],
    ingredients: [
      { item: "171287", grams: 300, amount: "6 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "172183", grams: 122, amount: "½ cups egg whites", buy: [16, "oz container"], shop: "egg whites" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171247", grams: 10, amount: "2 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171413", grams: 4, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-broccoli-cheddar-frittata",
    name: "Broccoli & Cheddar Frittata",
    mealType: "Breakfast",
    servings: 3,
    timeMinutes: 25,
    blurb: "A quick stovetop-to-oven frittata with broccoli, onion and cheddar.",
    steps: [
      "Heat the oven to 375°F (190°C). Warm the olive oil in an oven-safe skillet and soften the onion and broccoli for 4–5 minutes.",
      "Whisk the eggs with the milk, salt and pepper, then stir in the cheddar and pour over the vegetables.",
      "Cook undisturbed for 4 minutes, then transfer to the oven for 10–12 minutes until set. Cut into wedges."
    ],
    ingredients: [
      { item: "171287", grams: 300, amount: "6 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "171267", grams: 61, amount: "¼ cups 2% milk", buy: [64, "fl oz ounce"], shop: "2% milk" },
      { item: "170379", grams: 91, amount: "1 cup broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" }
    ]
  },
  {
    id: "recipe-quinoa-breakfast-porridge",
    name: "Quinoa Breakfast Porridge with Berries",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "Warm quinoa simmered in milk with strawberries, almonds and maple syrup.",
    steps: [
      "Put the cooked quinoa and milk in a small saucepan and simmer for 4–5 minutes until creamy.",
      "Stir in the maple syrup and half of the strawberries and cook 1 minute more.",
      "Pour into a bowl and top with the remaining strawberries, the chia seeds and chopped almonds."
    ],
    ingredients: [
      { item: "168917", grams: 185, amount: "1 cup cooked quinoa", buy: [1, "lb"], shop: "quinoa" },
      { item: "170872", grams: 245, amount: "1 cup 1% milk", buy: [64, "fl oz ounce"], shop: "1% milk" },
      { item: "167762", grams: 76, amount: "½ cups sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "170554", grams: 4, amount: "1 tsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
    ]
  },
  {
    id: "recipe-cottage-cheese-tomato-rye-toast",
    name: "Cottage Cheese & Tomato Rye Toast",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Rye toast with creamy cottage cheese, sliced tomato and a thread of olive oil.",
    steps: [
      "Toast the rye bread until crisp.",
      "Spread each slice with the cottage cheese and top with the tomato slices.",
      "Drizzle with the olive oil, season with salt and pepper and finish with torn basil if you have it."
    ],
    ingredients: [
      { item: "172684", grams: 64, amount: "2 slices rye bread", buy: [1, "package"], shop: "rye bread" },
      { item: "172182", grams: 112, amount: "½ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "171413", grams: 4, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-peanut-butter-apple-breakfast-wrap",
    name: "Peanut Butter Apple Breakfast Wrap",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "A five-minute wrap with peanut butter, crisp apple, banana and chia seeds.",
    steps: [
      "Warm the tortilla in a dry pan for 20 seconds so it rolls without cracking.",
      "Spread the peanut butter over it, leaving a small border.",
      "Lay the sliced apple and banana along one side, sprinkle with chia seeds, roll up and cut in half."
    ],
    ingredients: [
      { item: "167535", grams: 42, amount: "1 medium flour tortilla (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "324860", grams: 32, amount: "2 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "171688", grams: 91, amount: "½ medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170554", grams: 4, amount: "1 tsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
    ]
  },
  {
    id: "recipe-layered-berry-yogurt-bowl",
    name: "Layered Berry Yogurt Bowl",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Layers of Greek yogurt, raspberries, strawberries and crunchy almonds.",
    steps: [
      "Spoon a third of the yogurt into a glass or bowl and top with half of the raspberries and strawberries.",
      "Repeat the layers, finishing with the last of the yogurt.",
      "Scatter over the almonds and a drizzle of honey just before serving."
    ],
    ingredients: [
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167755", grams: 62, amount: "½ cups raspberries", buy: [1, "pint"], shop: "raspberries" },
      { item: "167762", grams: 76, amount: "½ cups sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-banana-oat-breakfast-cookies",
    name: "Banana Oat Breakfast Cookies",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 25,
    blurb: "Three-ingredient-style oat cookies sweetened only with banana and a little honey.",
    steps: [
      "Heat the oven to 350°F (175°C) and line a baking sheet with parchment.",
      "Mash the bananas well, then stir in the oats, chopped almonds, chia seeds and honey until everything is coated.",
      "Spoon into 6 mounds on the sheet, flatten slightly and bake for 15–18 minutes until golden at the edges."
    ],
    ingredients: [
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "2346396", grams: 80, amount: "1 cup old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "170554", grams: 12, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-salmon-cheddar-omelet",
    name: "Salmon & Cheddar Omelet",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "A three-egg omelet folded around canned salmon, cheddar and scallion-style onion.",
    steps: [
      "Whisk the eggs with salt and pepper. Flake the salmon and finely chop the onion.",
      "Melt the butter in a non-stick pan over medium heat, pour in the eggs and stir gently until they begin to set.",
      "Scatter the salmon, cheddar and onion over one half, fold the omelet over and slide onto a plate."
    ],
    ingredients: [
      { item: "171287", grams: 150, amount: "3 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "175175", grams: 72, amount: "½ cans (5 oz each) canned salmon, drained", buy: [6, "oz can"], shop: "canned salmon" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "170000", grams: 28, amount: "¼ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "173410", grams: 5, amount: "1 tsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-carrot-oat-breakfast-bars",
    name: "Carrot & Oat Breakfast Bars",
    mealType: "Breakfast",
    servings: 4,
    timeMinutes: 35,
    blurb: "Soft baked oat bars with grated carrot, apple and sunflower seeds — breakfast for the week.",
    steps: [
      "Heat the oven to 350°F (175°C) and line an 8-inch square pan with parchment.",
      "Mix the oats, grated carrot, grated apple, sunflower seeds and cinnamon in a bowl.",
      "Whisk the eggs, milk and maple syrup, stir into the dry mix, press into the pan and bake for 25–28 minutes. Cool before cutting into 4 bars."
    ],
    ingredients: [
      { item: "2346396", grams: 120, amount: "1½ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170393", grams: 122, amount: "2 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "171688", grams: 182, amount: "1 medium apple", buy: [3, "lb bag"], shop: "apples" },
      { item: "170562", grams: 18, amount: "2 tbsp sunflower seeds", buy: [8, "oz"], shop: "sunflower seeds" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "171267", grams: 122, amount: "½ cups 2% milk", buy: [64, "fl oz ounce"], shop: "2% milk" },
      { item: "169661", grams: 40, amount: "2 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-warm-apple-quinoa-bowl",
    name: "Warm Apple Quinoa Breakfast Bowl",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "Cinnamon-scented quinoa with sautéed apple, walnuts and maple syrup.",
    steps: [
      "Dice the apple. Melt half the butter in a small pan and cook the apple for 4–5 minutes until tender and golden.",
      "Add the cooked quinoa, milk, remaining butter and a pinch of cinnamon and simmer for 3 minutes.",
      "Spoon into a bowl, drizzle with maple syrup and top with the walnuts."
    ],
    ingredients: [
      { item: "168917", grams: 185, amount: "1 cup cooked quinoa", buy: [1, "lb"], shop: "quinoa" },
      { item: "171688", grams: 182, amount: "1 medium apple", buy: [3, "lb bag"], shop: "apples" },
      { item: "170872", grams: 122, amount: "½ cups 1% milk", buy: [64, "fl oz ounce"], shop: "1% milk" },
      { item: "170187", grams: 8, amount: "1 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "173410", grams: 5, amount: "1 tsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-egg-white-veggie-scramble-wrap",
    name: "Egg White Veggie Scramble Wrap",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "A lighter wrap: egg whites scrambled with mushrooms, pepper and spinach.",
    steps: [
      "Heat the olive oil in a non-stick pan and cook the sliced mushrooms and diced pepper for 3 minutes.",
      "Add the spinach and cook until wilted, then pour in the egg whites, season and stir until just set.",
      "Spoon into the warm tortilla, roll up and serve."
    ],
    ingredients: [
      { item: "172183", grams: 182, amount: "¾ cups egg whites", buy: [16, "oz container"], shop: "egg whites" },
      { item: "167535", grams: 42, amount: "1 medium flour tortilla (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "169251", grams: 35, amount: "½ cups sliced mushrooms", buy: [8, "oz container"], shop: "white mushrooms" },
      { item: "170427", grams: 60, amount: "½ medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 4, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-banana-walnut-baked-oatmeal",
    name: "Banana Walnut Baked Oatmeal",
    mealType: "Breakfast",
    servings: 4,
    timeMinutes: 40,
    blurb: "One dish, four breakfasts: custardy baked oats with banana and walnuts.",
    steps: [
      "Heat the oven to 350°F (175°C) and lightly grease an 8-inch baking dish with a little of the butter.",
      "Slice the bananas and layer them over the bottom of the dish.",
      "Whisk the eggs, milk, maple syrup, melted butter and cinnamon, stir in the oats, then pour over the bananas. Scatter with walnuts and bake for 30–35 minutes until set and golden."
    ],
    ingredients: [
      { item: "2346396", grams: 160, amount: "2 cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "171265", grams: 366, amount: "1½ cups whole milk", buy: [64, "fl oz ounce"], shop: "whole milk" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "169661", grams: 60, amount: "3 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "170187", grams: 15, amount: "2 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" }
    ]
  },
  {
    id: "recipe-spinach-mushroom-breakfast-quesadilla",
    name: "Spinach & Mushroom Breakfast Quesadilla",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 12,
    blurb: "A crisp tortilla folded around eggs, mushrooms, spinach and melted mozzarella.",
    steps: [
      "Sauté the mushrooms in half the olive oil until golden, add the spinach and cook until wilted; set aside.",
      "Scramble the eggs in the same pan until softly set.",
      "Fill the tortilla with eggs, vegetables and mozzarella, fold in half and toast in the pan with the remaining oil until golden on both sides."
    ],
    ingredients: [
      { item: "167535", grams: 42, amount: "1 medium flour tortilla (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "169251", grams: 35, amount: "½ cups sliced mushrooms", buy: [8, "oz container"], shop: "white mushrooms" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170847", grams: 28, amount: "¼ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "171413", grams: 9, amount: "2 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-blueberry-cottage-cheese-pancakes",
    name: "Blueberry Cottage Cheese Pancakes",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 20,
    blurb: "Hearty blender pancakes with cottage cheese, oats and blueberries.",
    steps: [
      "Blend the cottage cheese, eggs, oats and a pinch of salt until smooth, then rest the batter for 5 minutes.",
      "Cook small pancakes in a non-stick pan greased with a little canola oil, scattering blueberries over each before flipping.",
      "Cook until golden on both sides and serve with the remaining blueberries."
    ],
    ingredients: [
      { item: "172182", grams: 225, amount: "1 cup 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "2346396", grams: 60, amount: "¾ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "171711", grams: 74, amount: "½ cups fresh blueberries", buy: [1, "pint"], shop: "blueberries" },
      { item: "172336", grams: 4, amount: "1 tsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-sweet-potato-hash-with-egg",
    name: "Sweet Potato Hash with Fried Egg",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 20,
    blurb: "Crispy diced sweet potato, onion and kale topped with a fried egg.",
    steps: [
      "Dice the sweet potato into small cubes and finely chop the onion.",
      "Heat the olive oil in a skillet over medium-high heat and cook the sweet potato for 8–10 minutes, turning now and then, until nearly tender. Add the onion and kale and cook 3–4 minutes more.",
      "Push the hash to one side, fry the egg in the same pan, then slide it on top and season with salt and pepper."
    ],
    ingredients: [
      { item: "168482", grams: 150, amount: "1 medium sweet potato", buy: [2, "each"], shop: "sweet potatoes" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "168421", grams: 67, amount: "1 cup chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "171287", grams: 50, amount: "1 large egg", buy: [12, "large"], shop: "eggs" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-orange-creamsicle-smoothie",
    name: "Orange Creamsicle Smoothie",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Orange juice, banana and Greek yogurt blended into a creamy, zesty shake.",
    steps: [
      "Peel the orange and remove as much of the white pith as you can.",
      "Blend the orange with the banana, orange juice, Greek yogurt and milk until smooth.",
      "Pour over ice if you like and drink straight away."
    ],
    ingredients: [
      { item: "169097", grams: 140, amount: "1 medium orange", buy: [3, "lb bag"], shop: "oranges" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "169098", grams: 124, amount: "½ cups orange juice", buy: [64, "fl oz container"], shop: "orange juice" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171269", grams: 61, amount: "¼ cups skim milk", buy: [64, "fl oz ounce"], shop: "skim milk" }
    ]
  },
  {
    id: "recipe-tofu-scramble-rye-toast",
    name: "Tofu Scramble on Rye Toast",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 12,
    blurb: "Golden crumbled tofu with onion and spinach piled onto toasted rye.",
    steps: [
      "Heat the olive oil in a non-stick pan and soften the finely chopped onion for 3 minutes.",
      "Crumble in the tofu, add a pinch of salt, pepper and a little ground turmeric if you have it, and cook for 4–5 minutes until lightly golden.",
      "Fold in the spinach until wilted, then spoon over the toast and top with sliced tomato."
    ],
    ingredients: [
      { item: "172475", grams: 170, amount: "½ blocks firm tofu", buy: [16, "oz"], shop: "firm tofu" },
      { item: "172684", grams: 64, amount: "2 slices rye bread", buy: [1, "package"], shop: "rye bread" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170000", grams: 28, amount: "¼ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "171413", grams: 4, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-pear-almond-butter-oatmeal",
    name: "Pear & Almond Butter Oatmeal",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 8,
    blurb: "Creamy stovetop oats with diced pear and a swirl of almond butter.",
    steps: [
      "Put the oats, milk and a pinch of salt in a small saucepan and cook over medium heat for 4–5 minutes, stirring, until thick and creamy.",
      "Stir in the diced pear and cook for 1 minute more.",
      "Spoon into a bowl, swirl in the almond butter and top with the honey."
    ],
    ingredients: [
      { item: "2346396", grams: 40, amount: "½ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "171269", grams: 245, amount: "1 cup skim milk", buy: [64, "fl oz ounce"], shop: "skim milk" },
      { item: "169118", grams: 178, amount: "1 medium pear", buy: [3, "each"], shop: "pears" },
      { item: "2262074", grams: 16, amount: "1 tbsp almond butter", buy: [16, "oz"], shop: "almond butter" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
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
  {
    id: "recipe-chicken-parmesan-chopped-salad",
    name: "Chicken Parmesan Chopped Salad",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Chopped romaine, seared chicken, parmesan and toasted almonds with a lemony yogurt dressing.",
    steps: [
      "Whisk the Greek yogurt, lemon juice, half the parmesan, 1 tbsp water, salt and pepper into a dressing.",
      "Season the chicken with salt and pepper and cook in a non-stick pan over medium-high heat for 5–6 minutes per side, until cooked through. Rest, then slice.",
      "Toss the romaine with the dressing, divide between two bowls and top with the chicken, remaining parmesan and the almonds."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "2346389", grams: 141, amount: "3 cups chopped romaine lettuce", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-tuna-melt-rye",
    name: "Tuna Melt on Rye",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 12,
    blurb: "A diner classic made lighter: tuna and Greek yogurt on rye with melted cheddar and tomato.",
    steps: [
      "Drain the tuna and mix it with the Greek yogurt, a pinch of salt and plenty of black pepper.",
      "Spread the tuna over one slice of rye, top with the tomato slices and cheddar, and close the sandwich.",
      "Toast in a dry skillet over medium heat for 2–3 minutes per side, until the bread is crisp and the cheese has melted."
    ],
    ingredients: [
      { item: "334194", grams: 115, amount: "1 can (3 oz) tuna in water, drained", buy: [5, "oz can"], shop: "canned tuna in water" },
      { item: "172684", grams: 64, amount: "2 slices rye bread", buy: [1, "package"], shop: "rye bread" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "330137", grams: 15, amount: "1 tbsp plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" }
    ]
  },
  {
    id: "recipe-crunchy-chicken-salad-sandwich",
    name: "Crunchy Chicken Salad Sandwich",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Shredded chicken tossed with yogurt, grapes, almonds and lemon, piled onto whole-wheat bread.",
    steps: [
      "Poach the chicken breast in gently simmering salted water for 12–14 minutes, until cooked through. Cool, then shred with two forks.",
      "Mix the chicken with the Greek yogurt, lemon juice, halved grapes and chopped almonds. Season with salt and pepper.",
      "Divide between two slices of bread, top with the remaining slices and cut in half."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "174683", grams: 76, amount: "½ cups grapes", buy: [1, "lb"], shop: "grapes" },
      { item: "172688", grams: 112, amount: "4 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-egg-salad-sandwich",
    name: "Egg Salad Sandwich",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 15,
    blurb: "Chopped hard-boiled eggs folded with Greek yogurt and piled onto whole-wheat toast.",
    steps: [
      "Put the eggs in a small pan of water, bring to a boil and simmer for 9 minutes. Cool in cold water, peel and chop.",
      "Mix the eggs with the Greek yogurt, salt and pepper. Fold in the chopped spinach.",
      "Toast the bread, pile the egg salad onto one slice, top with the tomato slices and the second slice of toast."
    ],
    ingredients: [
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "330137", grams: 30, amount: "2 tbsp plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "168462", grams: 15, amount: "½ cups baby spinach", buy: [5, "oz"], shop: "baby spinach" }
    ]
  },
  {
    id: "recipe-turkey-mozzarella-panini",
    name: "Turkey & Mozzarella Panini",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 12,
    blurb: "A warm pressed sandwich with ground turkey, mozzarella, tomato and spinach.",
    steps: [
      "Shape the ground turkey into a thin patty, season with salt and pepper and cook in a non-stick pan for 3–4 minutes per side, until cooked through.",
      "Layer one slice of bread with the turkey, mozzarella, tomato and spinach, then top with the second slice.",
      "Brush the outside of the sandwich with the olive oil and press in the pan for 2 minutes per side, until golden and melty."
    ],
    ingredients: [
      { item: "172850", grams: 85, amount: "3 oz ground turkey (93% lean)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "170847", grams: 28, amount: "¼ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "168462", grams: 15, amount: "½ cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 4, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-chicken-burrito-bowl",
    name: "Chicken Burrito Bowl",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 20,
    blurb: "Seared chicken, rice, black beans and corn with cheddar, tomato and a dollop of yogurt.",
    steps: [
      "Season the chicken with salt and pepper and cook in a non-stick pan over medium-high heat for 5–6 minutes per side. Rest, then slice.",
      "Meanwhile, warm the rice, black beans and corn together in a small saucepan with 2 tbsp water.",
      "Spoon into a bowl, top with the sliced chicken, tomato, cheddar and Greek yogurt, and finish with a squeeze of lime or lemon if you have it."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "168878", grams: 146, amount: "¾ cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "173735", grams: 86, amount: "½ cups canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "168398", grams: 41, amount: "½ cups frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "330137", grams: 30, amount: "2 tbsp plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" }
    ]
  },
  {
    id: "recipe-lentil-kale-chopped-salad",
    name: "Lentil & Kale Chopped Salad",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Hearty lentils and massaged kale with cucumber, tomato and a lemon-olive oil dressing.",
    steps: [
      "Whisk the olive oil, lemon juice, salt and pepper in a large bowl.",
      "Add the shredded kale and massage it with the dressing for 30 seconds, until glossy and slightly softened.",
      "Fold in the lentils, cucumber and tomato, then divide between two plates."
    ],
    ingredients: [
      { item: "172421", grams: 396, amount: "2 cups cooked lentils", buy: [1, "lb"], shop: "lentils" },
      { item: "168421", grams: 134, amount: "2 cups chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "168409", grams: 100, amount: "½ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "171413", grams: 27, amount: "2 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-hearty-black-bean-soup",
    name: "Hearty Black Bean Soup with Cheddar",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 30,
    blurb: "A thick, smoky-style black bean soup with corn, onion and a swirl of yogurt and cheddar.",
    steps: [
      "Warm the olive oil in a saucepan over medium heat and cook the diced onion for 4 minutes, until soft.",
      "Add the black beans, tomato sauce, corn and 1 cup water. Simmer for 15 minutes, mashing some of the beans against the side of the pan to thicken the soup.",
      "Season with salt, pepper and a pinch of smoked paprika if you have it. Ladle into bowls and top with the cheddar and Greek yogurt."
    ],
    ingredients: [
      { item: "173735", grams: 344, amount: "2 cups canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "170054", grams: 368, amount: "1½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "168398", grams: 82, amount: "1 cup frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" }
    ]
  },
  {
    id: "recipe-roasted-tomato-soup-parmesan-toasts",
    name: "Roasted Tomato Soup with Parmesan Toasts",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 35,
    blurb: "Roasted tomatoes and onion blended into a smooth soup, served with crisp parmesan whole-wheat toasts.",
    steps: [
      "Heat the oven to 400°F (200°C). Toss the halved tomatoes and quartered onion with half the olive oil, salt and pepper on a sheet pan and roast for 20 minutes.",
      "Blend the roasted vegetables with the tomato sauce and ½ cup water until smooth. Simmer in a saucepan for 5 minutes and season to taste.",
      "Brush the bread with the remaining oil, scatter with parmesan and bake for 5 minutes, until golden. Serve alongside the soup."
    ],
    ingredients: [
      { item: "170054", grams: 490, amount: "2 cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170457", grams: 200, amount: "2 medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-crunchy-hummus-wrap",
    name: "Crunchy Hummus Wrap",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 10,
    blurb: "A five-minute wrap packed with hummus, avocado, cucumber, carrot and spinach.",
    steps: [
      "Warm the tortilla in a dry pan for 20 seconds so it folds without cracking.",
      "Spread the hummus over the tortilla, leaving a border, and mash the avocado over one half.",
      "Pile the cucumber, grated carrot and spinach along the middle, roll up tightly and cut in half."
    ],
    ingredients: [
      { item: "167535", grams: 42, amount: "1 medium flour tortilla (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "321358", grams: 82, amount: "⅓ cups hummus", buy: [10, "oz container"], shop: "hummus" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "170393", grams: 61, amount: "1 medium carrot", buy: [1, "lb bag"], shop: "carrots" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" }
    ]
  },
  {
    id: "recipe-lemon-chicken-couscous-bowl",
    name: "Lemon Chicken Couscous Bowl",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 25,
    blurb: "Golden couscous with seared chicken, zucchini, bell pepper and a bright lemon dressing.",
    steps: [
      "Season the chicken with salt and pepper and cook in a non-stick pan over medium-high heat for 5–6 minutes per side. Rest and slice.",
      "Add the olive oil, diced zucchini and bell pepper to the same pan and cook for 4–5 minutes, until tender. Stir in the couscous and tomato.",
      "Divide between two bowls, top with the chicken and drizzle with the lemon juice."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "169700", grams: 314, amount: "2 cups cooked couscous", buy: [1, "lb"], shop: "couscous" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170427", grams: 119, amount: "1 medium green bell pepper", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-chickpea-couscous-bowl",
    name: "Chickpea Couscous Bowl with Yogurt Dressing",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Fluffy couscous with chickpeas and crunchy vegetables, drizzled with lemony yogurt.",
    steps: [
      "Whisk the Greek yogurt with the lemon juice and a pinch of salt to make the dressing.",
      "Toss the couscous with the chickpeas, diced cucumber, chopped tomato and spinach.",
      "Divide between two bowls and spoon the yogurt dressing over the top."
    ],
    ingredients: [
      { item: "173757", grams: 328, amount: "2 cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "169700", grams: 314, amount: "2 cups cooked couscous", buy: [1, "lb"], shop: "couscous" },
      { item: "168409", grams: 100, amount: "½ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-shrimp-avocado-lettuce-cups",
    name: "Shrimp & Avocado Lettuce Cups",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Garlicky seared shrimp with avocado and tomato spooned into crisp romaine cups.",
    steps: [
      "Pat the shrimp dry and season with salt, pepper and a pinch of garlic powder or paprika if you have it.",
      "Heat the olive oil in a skillet over medium-high heat and cook the shrimp for 2 minutes per side, until pink and opaque. Squeeze over the lemon juice.",
      "Toss the chopped romaine, tomato and avocado and divide between four lettuce cups or two plates. Top with the shrimp."
    ],
    ingredients: [
      { item: "174210", grams: 170, amount: "6 oz raw shrimp, peeled", buy: [1, "lb"], shop: "raw shrimp" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "2346389", grams: 94, amount: "2 cups chopped romaine lettuce", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" }
    ]
  },
  {
    id: "recipe-beef-taco-lettuce-wraps",
    name: "Beef Taco Lettuce Wraps",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Seasoned ground beef, corn, tomato and cheddar piled into cool romaine leaves with yogurt.",
    steps: [
      "Brown the ground beef in a skillet over medium-high heat for 5–6 minutes, breaking it up, then season with salt, pepper and a pinch of chili powder or cumin.",
      "Stir in the corn and cook for 2 minutes more, until hot.",
      "Fill the romaine leaves with the beef mixture, top with the tomato, cheddar and a spoonful of Greek yogurt, and serve."
    ],
    ingredients: [
      { item: "173110", grams: 170, amount: "6 oz ground beef (93% lean)", buy: [1, "lb"], shop: "ground beef 93% lean" },
      { item: "2346389", grams: 94, amount: "2 cups chopped romaine lettuce", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "168398", grams: 41, amount: "½ cups frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" }
    ]
  },
  {
    id: "recipe-tuna-kidney-bean-salad",
    name: "Tuna & Kidney Bean Salad",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 10,
    blurb: "A pantry lunch: tuna, kidney beans, spinach and tomato with a sharp lemon dressing.",
    steps: [
      "Drain the tuna and the kidney beans and add them to a large bowl.",
      "Whisk the olive oil, lemon juice, salt and pepper, then pour over the beans and toss gently.",
      "Fold in the spinach, tomato and finely chopped onion and divide between two plates."
    ],
    ingredients: [
      { item: "334194", grams: 115, amount: "1 can (3 oz) tuna in water, drained", buy: [5, "oz can"], shop: "canned tuna in water" },
      { item: "175194", grams: 177, amount: "1 cup canned kidney beans, drained", buy: [15, "oz can"], shop: "kidney beans" },
      { item: "170000", grams: 28, amount: "¼ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-salmon-rice-bowl-cucumber",
    name: "Salmon Rice Bowl with Cucumber",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 10,
    blurb: "Canned salmon and cool cucumber over rice with avocado, tomato and lemon.",
    steps: [
      "Warm the rice in the microwave or a small pan with a splash of water.",
      "Dice the cucumber, avocado and tomato, and flake the salmon.",
      "Spoon the rice into a bowl and arrange the salmon, cucumber, avocado and tomato on top. Finish with the lemon juice, salt and pepper."
    ],
    ingredients: [
      { item: "175175", grams: 145, amount: "1 can (5 oz) canned salmon, drained", buy: [6, "oz can"], shop: "canned salmon" },
      { item: "168878", grams: 195, amount: "1 cup cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" }
    ]
  },
  {
    id: "recipe-crispy-tofu-slaw-wrap",
    name: "Crispy Tofu Slaw Wrap",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Pan-crisped tofu with a crunchy cabbage-carrot slaw and lemony yogurt in warm tortillas.",
    steps: [
      "Pat the tofu dry, crumble it and season with salt and pepper. Heat the canola oil in a non-stick pan over medium-high heat and cook the tofu for 6–7 minutes, turning, until golden.",
      "Toss the shredded cabbage and grated carrot with the lemon juice and a pinch of salt. Divide the yogurt between the tortillas and spread it over the middle.",
      "Pile on the slaw and crispy tofu, roll up tightly and toast in a dry pan for 1 minute per side, if you like."
    ],
    ingredients: [
      { item: "172475", grams: 227, amount: "8 oz firm tofu", buy: [16, "oz"], shop: "firm tofu" },
      { item: "167535", grams: 84, amount: "2 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "169975", grams: 178, amount: "2 cups shredded cabbage", buy: [1, "head"], shop: "cabbage" },
      { item: "170393", grams: 122, amount: "2 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-vegetable-barley-soup",
    name: "Vegetable Barley Soup",
    mealType: "Lunch",
    servings: 4,
    timeMinutes: 45,
    blurb: "A big pot of comforting barley soup with mixed vegetables, peas and tomato.",
    steps: [
      "Melt the butter in a large pot over medium heat and cook the chopped onion and carrots for 5 minutes, until softened.",
      "Add the tomato sauce, frozen mixed vegetables, barley and 5 cups water. Bring to a boil, then simmer for 25 minutes, until the barley is tender.",
      "Stir in the peas and cook for 3 minutes more. Season with salt and pepper and ladle into bowls."
    ],
    ingredients: [
      { item: "170285", grams: 471, amount: "3 cups cooked pearl barley", buy: [1, "lb"], shop: "pearl barley" },
      { item: "170472", grams: 150, amount: "2 cups frozen mixed vegetables", buy: [16, "oz bag"], shop: "frozen mixed vegetables" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170393", grams: 122, amount: "2 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "170016", grams: 72, amount: "1 cup frozen peas", buy: [16, "oz bag"], shop: "frozen peas" }
    ]
  },
  {
    id: "recipe-turkey-spinach-meatballs",
    name: "Turkey & Spinach Meatballs",
    mealType: "Lunch",
    servings: 4,
    timeMinutes: 40,
    blurb: "Tender ground turkey meatballs with spinach and onion, simmered in tomato sauce.",
    steps: [
      "Heat the oven to 400°F (200°C). Mix the ground turkey, finely chopped onion, half the parmesan, half the spinach, salt and pepper. Roll into 16 meatballs.",
      "Brown the meatballs in an oven-safe skillet with the olive oil for 5 minutes, turning, then pour in the tomato sauce and scatter over the remaining spinach.",
      "Bake for 18–20 minutes, until cooked through. Serve sprinkled with the remaining parmesan."
    ],
    ingredients: [
      { item: "172850", grams: 681, amount: "1½ lb ground turkey (93% lean)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "168462", grams: 90, amount: "3 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170054", grams: 490, amount: "2 cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "171247", grams: 20, amount: "4 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-chicken-tortilla-soup",
    name: "Chicken Tortilla Soup",
    mealType: "Lunch",
    servings: 4,
    timeMinutes: 40,
    blurb: "A brothy soup with shredded chicken, corn, black beans and tomato, topped with crisp tortilla strips and avocado.",
    steps: [
      "Cook the chicken breasts in a large pot of gently simmering salted water for 14–16 minutes, until cooked through. Shred with two forks and set aside; wipe the pot.",
      "Warm the olive oil in the pot and cook the onion, black beans, corn, tomato sauce and 4 cups water for 15 minutes. Add the shredded chicken.",
      "Meanwhile, toast the tortillas in a dry pan until crisp and slice into strips. Ladle the soup into bowls and top with the tortilla strips, avocado and a squeeze of lemon."
    ],
    ingredients: [
      { item: "171077", grams: 340, amount: "2 boneless skinless chicken breasts (about 6 oz each)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "173735", grams: 172, amount: "1 cup canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "168398", grams: 82, amount: "1 cup frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "167535", grams: 84, amount: "2 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "171705", grams: 150, amount: "1 medium avocado", buy: [1, "each"], shop: "avocado" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-tuna-rice-bowl-cucumber-tomato",
    name: "Tuna Rice Bowl with Cucumber & Tomato",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 10,
    blurb: "Rice topped with tuna, cucumber, tomato and chickpeas with a spoonful of Greek yogurt.",
    steps: [
      "Warm the rice and spoon it into a bowl.",
      "Drain the tuna and arrange it over the rice with the chickpeas, diced cucumber and chopped tomato.",
      "Season with salt, pepper and a squeeze of lemon if you have it, and spoon the Greek yogurt over the top."
    ],
    ingredients: [
      { item: "334194", grams: 115, amount: "1 can (3 oz) tuna in water, drained", buy: [5, "oz can"], shop: "canned tuna in water" },
      { item: "168878", grams: 195, amount: "1 cup cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "173757", grams: 82, amount: "½ cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "330137", grams: 30, amount: "2 tbsp plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" }
    ]
  },
  {
    id: "recipe-crispy-bean-cheese-quesadilla",
    name: "Crispy Bean & Cheese Quesadilla",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Crisp tortillas filled with black beans, corn, cheddar and spinach, with cool yogurt for dipping.",
    steps: [
      "Mash the black beans lightly with a fork and season with salt and pepper. Stir in the corn and chopped spinach.",
      "Spread the mixture over one half of each tortilla, scatter with cheddar, fold over and brush the outside with olive oil.",
      "Toast in a skillet over medium heat for 2–3 minutes per side, until golden. Slice and serve with the Greek yogurt for dipping."
    ],
    ingredients: [
      { item: "173735", grams: 172, amount: "1 cup canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "167535", grams: 84, amount: "2 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "168398", grams: 41, amount: "½ cups frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-salmon-avocado-rice-cakes",
    name: "Salmon & Avocado Rice Cakes",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 10,
    blurb: "Crisp rice cakes topped with canned salmon, smashed avocado, cucumber and lemon.",
    steps: [
      "Mash the avocado with the lemon juice and a pinch of salt.",
      "Spread the avocado over the rice cakes and flake the salmon on top.",
      "Finish with thin cucumber slices, a grind of black pepper and a pinch of hemp seeds."
    ],
    ingredients: [
      { item: "170250", grams: 27, amount: "3 plain rice cakes", buy: [4, "oz bag"], shop: "rice cakes" },
      { item: "175175", grams: 145, amount: "1 can (5 oz) canned salmon, drained", buy: [6, "oz can"], shop: "canned salmon" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "168409", grams: 50, amount: "¼ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "167746", grams: 15, amount: "¼ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" }
    ]
  },
  {
    id: "recipe-chicken-fajita-rice-bowl",
    name: "Chicken Fajita Rice Bowl",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 25,
    blurb: "Sizzling chicken, bell pepper and onion over rice with cool Greek yogurt and fresh tomato.",
    steps: [
      "Slice the chicken breast into strips and season with salt, pepper and a pinch of chili powder or cumin.",
      "Heat the olive oil in a skillet over medium-high heat and cook the chicken, sliced bell pepper and onion for 6–7 minutes, until the chicken is cooked through.",
      "Spoon over the warm rice, then top with the chopped tomato and the Greek yogurt."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "168878", grams: 390, amount: "2 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "170427", grams: 119, amount: "1 medium green bell pepper", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-pork-cabbage-rice-bowl",
    name: "Pork & Cabbage Rice Bowl",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Ground-style pork tenderloin sautéed with cabbage and carrot, served over rice.",
    steps: [
      "Cut the pork tenderloin into thin strips and season with salt and pepper.",
      "Heat the olive oil in a skillet over medium-high heat and cook the pork for 4–5 minutes, until browned. Add the shredded cabbage and carrot and cook 4 minutes more.",
      "Spoon the rice into two bowls, pile the pork and vegetables on top and add a squeeze of lemon and a pinch of red pepper flakes if you like."
    ],
    ingredients: [
      { item: "168249", grams: 227, amount: "8 oz pork tenderloin", buy: [1, "lb"], shop: "pork tenderloin" },
      { item: "168878", grams: 390, amount: "2 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "169975", grams: 178, amount: "2 cups shredded cabbage", buy: [1, "head"], shop: "cabbage" },
      { item: "170393", grams: 61, amount: "1 medium carrot", buy: [1, "lb bag"], shop: "carrots" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 15, amount: "¼ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-chickpea-kale-pasta",
    name: "Chickpea & Kale Pasta",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 25,
    blurb: "Pasta tossed with chickpeas, kale and tomato sauce, finished with parmesan.",
    steps: [
      "Boil the pasta in salted water until al dente, adding the chopped kale for the last 2 minutes. Drain, keeping ½ cup of the pasta water.",
      "Meanwhile, warm the olive oil in a skillet and cook the chickpeas and tomato sauce for 4 minutes. Season with salt, pepper and a pinch of red pepper flakes.",
      "Toss the pasta and kale with the sauce, adding a splash of pasta water to loosen it. Finish with the parmesan and a squeeze of lemon."
    ],
    ingredients: [
      { item: "169737", grams: 420, amount: "3 cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "173757", grams: 164, amount: "1 cup canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "168421", grams: 134, amount: "2 cups chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-tofu-fried-rice",
    name: "Tofu Fried Rice",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 25,
    blurb: "Golden tofu, peas, carrot and rice tossed in a hot pan with sesame-style seeds.",
    steps: [
      "Press the tofu dry, cut it into cubes and season with salt and pepper. Heat half the canola oil in a large skillet over medium-high heat and fry the tofu for 6–8 minutes, turning, until golden. Set aside.",
      "Add the remaining oil, the diced carrot and onion and cook for 3 minutes. Stir in the rice, peas and tofu and cook for 4 minutes more, stirring.",
      "Season with salt, pepper and a dash of soy sauce or vinegar if you have it. Sprinkle with the sunflower seeds before serving."
    ],
    ingredients: [
      { item: "172475", grams: 227, amount: "8 oz firm tofu", buy: [16, "oz"], shop: "firm tofu" },
      { item: "168878", grams: 585, amount: "3 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "170016", grams: 72, amount: "1 cup frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "170393", grams: 122, amount: "2 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" },
      { item: "170562", grams: 18, amount: "2 tbsp sunflower seeds", buy: [8, "oz"], shop: "sunflower seeds" }
    ]
  },
  {
    id: "recipe-turkey-couscous-stuffed-pepper",
    name: "Turkey Couscous Stuffed Pepper",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 45,
    blurb: "Halved bell peppers stuffed with ground turkey, couscous, tomato and cheddar, then baked.",
    steps: [
      "Heat the oven to 375°F (190°C). Halve the bell peppers through the stem and scoop out the seeds.",
      "Brown the ground turkey in a skillet for 5 minutes, breaking it up. Stir in the chopped onion, couscous, tomato sauce and half the cheddar; season with salt and pepper.",
      "Pack the filling into the peppers, top with the remaining cheddar and bake for 25–30 minutes, until the peppers are tender."
    ],
    ingredients: [
      { item: "170427", grams: 238, amount: "2 medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" },
      { item: "172850", grams: 227, amount: "8 oz ground turkey (93% lean)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "169700", grams: 157, amount: "1 cup cooked couscous", buy: [1, "lb"], shop: "couscous" },
      { item: "170054", grams: 122, amount: "½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" }
    ]
  },
  {
    id: "recipe-ham-style-egg-muffin-melt",
    name: "Egg & Cheddar Rye Melt",
    mealType: "Lunch",
    servings: 1,
    timeMinutes: 12,
    blurb: "A knife-and-fork open melt: rye toast topped with spinach, tomato, egg and cheddar.",
    steps: [
      "Toast the rye bread. Wilt the spinach in a non-stick pan for 1 minute and set aside.",
      "Fry the egg in the same pan to your liking, seasoning with salt and pepper.",
      "Layer the toast with spinach, tomato and cheddar, slide the egg on top and return to the pan, covered, for 1 minute, until the cheese melts."
    ],
    ingredients: [
      { item: "172684", grams: 64, amount: "2 slices rye bread", buy: [1, "package"], shop: "rye bread" },
      { item: "171287", grams: 50, amount: "1 large egg", buy: [12, "large"], shop: "eggs" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" }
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
  {
    id: "recipe-honey-glazed-salmon-quinoa-kale",
    name: "Honey-Glazed Salmon with Quinoa & Kale",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Seared salmon lacquered with honey and lemon over fluffy quinoa and garlicky-style kale.",
    steps: [
      "Rinse the quinoa if needed, then simmer it with 1½ cups water for 12–15 minutes, until tender. Fluff and keep covered.",
      "Season the salmon with salt and pepper. Heat the olive oil in a skillet over medium-high heat and cook the fillets for 3–4 minutes per side, until just cooked through.",
      "Mix the honey with the lemon juice and brush it over the salmon. Wilt the kale in the same pan for 2 minutes, then serve with the quinoa."
    ],
    ingredients: [
      { item: "175167", grams: 280, amount: "2 raw salmon fillets (about 5 oz each)", buy: [1, "lb"], shop: "atlantic salmon fillet" },
      { item: "168917", grams: 278, amount: "1½ cups cooked quinoa", buy: [1, "lb"], shop: "quinoa" },
      { item: "168421", grams: 134, amount: "2 cups chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-chicken-thigh-tray-bake",
    name: "Chicken Thigh Tray Bake with Potatoes & Carrots",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 45,
    blurb: "One tray of crisp-skinned chicken thighs roasted with potatoes, carrots and onion.",
    steps: [
      "Heat the oven to 425°F (220°C). Cut the potatoes and carrots into chunks and quarter the onion, then toss with the olive oil, salt and pepper on a large sheet pan.",
      "Nestle the chicken thighs among the vegetables, season them well and roast for 20 minutes.",
      "Squeeze over the lemon, turn the vegetables and roast for 20–25 minutes more, until the chicken is cooked through and the potatoes are golden."
    ],
    ingredients: [
      { item: "173627", grams: 440, amount: "4 raw boneless chicken thighs", buy: [1, "lb"], shop: "boneless skinless chicken thighs" },
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "170393", grams: 183, amount: "3 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-beef-broccoli-stir-fry",
    name: "Beef & Broccoli Stir-Fry over Rice",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 20,
    blurb: "Thin slices of beef seared with broccoli and onion, served over steamed rice.",
    steps: [
      "Slice the beef thinly against the grain and season with salt and pepper. Cut the broccoli into small florets and slice the onion.",
      "Heat the canola oil in a large skillet or wok over high heat. Sear the beef for 2 minutes, then add the broccoli, onion and 2 tbsp water and cook for 4–5 minutes, until crisp-tender.",
      "Season with a splash of soy sauce or a pinch of red pepper flakes if you have them, and serve over the warm rice."
    ],
    ingredients: [
      { item: "173110", grams: 227, amount: "8 oz ground beef (93% lean)", buy: [1, "lb"], shop: "ground beef 93% lean" },
      { item: "170379", grams: 273, amount: "3 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "168878", grams: 390, amount: "2 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-chicken-parmesan-bake-pasta",
    name: "Chicken Parmesan Bake with Pasta",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 40,
    blurb: "Pasta baked in tomato sauce with chicken, spinach, mozzarella and parmesan.",
    steps: [
      "Heat the oven to 400°F (200°C). Cut the chicken breasts into bite-size pieces and season with salt and pepper.",
      "Cook the pasta 2 minutes short of the package time and drain. Mix it in a baking dish with the chicken, tomato sauce, spinach, half the mozzarella and half the parmesan.",
      "Scatter with the remaining cheeses and bake for 20–25 minutes, until bubbling and golden."
    ],
    ingredients: [
      { item: "171077", grams: 340, amount: "2 boneless skinless chicken breasts (about 6 oz each)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "169737", grams: 560, amount: "4 cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "170054", grams: 490, amount: "2 cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170847", grams: 113, amount: "1 cup shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "171247", grams: 20, amount: "4 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" }
    ]
  },
  {
    id: "recipe-turkey-oat-meatloaf",
    name: "Turkey & Oat Meatloaf with Tomato Glaze",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 55,
    blurb: "A lighter meatloaf made with ground turkey and oats, brushed with a sweet tomato glaze.",
    steps: [
      "Heat the oven to 375°F (190°C). Mix the ground turkey, oats, half the tomato sauce, the finely chopped onion, eggs, salt and pepper.",
      "Pack the mixture into a loaf pan or shape it into a loaf on a lined sheet pan.",
      "Stir the honey into the remaining tomato sauce and brush it over the top. Bake for 40–45 minutes, until cooked through. Rest for 5 minutes before slicing."
    ],
    ingredients: [
      { item: "172850", grams: 681, amount: "1½ lb ground turkey (93% lean)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "2346396", grams: 60, amount: "¾ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-lemon-cod-couscous-zucchini",
    name: "Lemon Cod with Couscous & Zucchini",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Golden pan-seared cod on couscous with sautéed zucchini, spinach and lemon.",
    steps: [
      "Season the cod fillets with salt and pepper. Heat half the olive oil in a skillet over medium-high heat and cook the fish for 3–4 minutes per side, until it flakes easily. Set aside.",
      "Add the remaining oil, the diced zucchini and 2 tbsp water to the pan and cook for 4 minutes. Stir in the spinach and couscous and warm through.",
      "Serve the cod on the couscous with a squeeze of lemon."
    ],
    ingredients: [
      { item: "174191", grams: 300, amount: "2 raw cod fillets (about 5 oz each)", buy: [1, "lb"], shop: "cod fillet" },
      { item: "169700", grams: 314, amount: "2 cups cooked couscous", buy: [1, "lb"], shop: "couscous" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" }
    ]
  },
  {
    id: "recipe-garlicky-shrimp-pasta-spinach",
    name: "Garlicky Shrimp Pasta with Spinach",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 25,
    blurb: "Shrimp tossed with pasta, spinach, butter, lemon and plenty of parmesan.",
    steps: [
      "Cook the pasta in salted water until al dente, saving ½ cup of the pasta water. Drain.",
      "Melt the butter in a large skillet over medium heat and cook the shrimp for 2 minutes per side, until pink. Add the spinach and cook until wilted.",
      "Toss in the pasta, parmesan, lemon juice and a splash of pasta water, and season with salt, pepper and a pinch of red pepper flakes."
    ],
    ingredients: [
      { item: "174210", grams: 227, amount: "8 oz raw shrimp, peeled", buy: [1, "lb"], shop: "raw shrimp" },
      { item: "169737", grams: 420, amount: "3 cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "168462", grams: 90, amount: "3 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-chicken-zucchini-rice-skillet",
    name: "One-Pan Chicken & Zucchini Rice",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 35,
    blurb: "Seared chicken and rice simmered with zucchini, onion and tomato sauce in one skillet.",
    steps: [
      "Season the chicken breasts with salt and pepper and sear in a deep skillet with the olive oil for 4 minutes per side. Set aside.",
      "Add the diced onion and zucchini to the pan and cook for 3 minutes. Stir in the tomato sauce, 1 cup water and the rice.",
      "Nestle the chicken back in, cover and simmer for 15 minutes, until the rice is tender and the chicken is cooked through."
    ],
    ingredients: [
      { item: "171077", grams: 340, amount: "2 boneless skinless chicken breasts (about 6 oz each)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "168878", grams: 390, amount: "2 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" }
    ]
  },
  {
    id: "recipe-chicken-chickpea-tomato-stew",
    name: "Chicken & Chickpea Tomato Stew",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 35,
    blurb: "A rustic one-pot stew of chicken thighs, chickpeas and zucchini in tomato sauce, finished with yogurt.",
    steps: [
      "Season the chicken thighs with salt and pepper. Heat the olive oil in a heavy pot over medium-high heat and brown them for 3 minutes per side. Set aside.",
      "Cook the chopped onion and zucchini in the same pot for 4 minutes. Stir in the tomato sauce, chickpeas and ½ cup water.",
      "Return the chicken, cover and simmer for 20 minutes, until cooked through. Swirl in the Greek yogurt and season to taste."
    ],
    ingredients: [
      { item: "173627", grams: 330, amount: "3 raw boneless chicken thighs", buy: [1, "lb"], shop: "boneless skinless chicken thighs" },
      { item: "173757", grams: 246, amount: "1½ cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "170054", grams: 368, amount: "1½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" }
    ]
  },
  {
    id: "recipe-stuffed-zucchini-boats",
    name: "Turkey Stuffed Zucchini Boats",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 40,
    blurb: "Zucchini halves filled with ground turkey, couscous, tomato and melted mozzarella.",
    steps: [
      "Heat the oven to 400°F (200°C). Halve the zucchini lengthwise, scoop out the flesh and chop it. Arrange the shells in a baking dish.",
      "Brown the ground turkey in a skillet for 5 minutes, breaking it up. Add the chopped zucchini flesh, onion, couscous and tomato sauce and cook for 3 minutes; season with salt and pepper.",
      "Spoon the filling into the shells, top with mozzarella and bake for 20–22 minutes, until the zucchini is tender and the cheese is golden."
    ],
    ingredients: [
      { item: "169291", grams: 450, amount: "3 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "172850", grams: 227, amount: "8 oz ground turkey (93% lean)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "169700", grams: 157, amount: "1 cup cooked couscous", buy: [1, "lb"], shop: "couscous" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170847", grams: 56, amount: "½ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" }
    ]
  },
  {
    id: "recipe-pork-mushroom-barley-risotto-style",
    name: "Pork & Mushroom Barley Skillet",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 35,
    blurb: "Creamy pearl barley cooked with pork tenderloin, mushrooms, onion and parmesan.",
    steps: [
      "Cut the pork tenderloin into thin strips and season with salt and pepper. Heat the olive oil in a deep skillet over medium-high heat and brown the pork for 4 minutes. Set aside.",
      "Cook the sliced mushrooms and chopped onion in the same pan for 5 minutes, until golden. Stir in the barley and 1½ cups water.",
      "Simmer for 12 minutes, then return the pork with the butter and parmesan. Cook for 2 minutes more, until saucy, and season to taste."
    ],
    ingredients: [
      { item: "168249", grams: 227, amount: "8 oz pork tenderloin", buy: [1, "lb"], shop: "pork tenderloin" },
      { item: "170285", grams: 392, amount: "2½ cups cooked pearl barley", buy: [1, "lb"], shop: "pearl barley" },
      { item: "169251", grams: 140, amount: "2 cups sliced mushrooms", buy: [8, "oz container"], shop: "white mushrooms" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-tuna-noodle-style-casserole",
    name: "Tuna & Pea Pasta Bake",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 40,
    blurb: "A comforting pasta bake with canned tuna, peas, cheddar and a crisp parmesan top.",
    steps: [
      "Heat the oven to 400°F (200°C). Cook the pasta 2 minutes short of the package time, adding the peas for the last minute. Drain.",
      "Mix the pasta and peas with the tuna, milk, half the cheddar, salt and pepper and spread in a baking dish.",
      "Scatter with the remaining cheddar and parmesan and bake for 20–22 minutes, until bubbling and golden."
    ],
    ingredients: [
      { item: "334194", grams: 230, amount: "2 cans (3 oz each) tuna in water, drained", buy: [5, "oz can"], shop: "canned tuna in water" },
      { item: "169737", grams: 560, amount: "4 cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "170016", grams: 108, amount: "1½ cups frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "328637", grams: 85, amount: "¾ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171269", grams: 368, amount: "1½ cups skim milk", buy: [64, "fl oz ounce"], shop: "skim milk" }
    ]
  },
  {
    id: "recipe-bacon-spinach-frittata",
    name: "Bacon & Spinach Frittata",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 30,
    blurb: "A hearty oven frittata with crisp bacon, potato, spinach and cheddar.",
    steps: [
      "Heat the oven to 375°F (190°C). Cook the chopped bacon in an oven-safe skillet for 5 minutes, until crisp, then scoop out. Cook the diced potato in the bacon fat for 8 minutes, until nearly tender, adding the spinach for the last minute.",
      "Whisk the eggs with half the cheddar, salt and pepper and pour over the vegetables. Scatter with the bacon and remaining cheddar.",
      "Cook for 3 minutes on the stovetop, then bake for 12–15 minutes, until set and golden. Cut into wedges."
    ],
    ingredients: [
      { item: "168277", grams: 120, amount: "6 slices bacon", buy: [12, "oz"], shop: "bacon" },
      { item: "171287", grams: 400, amount: "8 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "170027", grams: 340, amount: "2 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "171269", grams: 61, amount: "¼ cups skim milk", buy: [64, "fl oz ounce"], shop: "skim milk" }
    ]
  },
  {
    id: "recipe-baked-haddock-potato-peas",
    name: "Baked Haddock with Crushed Potatoes & Peas",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 35,
    blurb: "Lemon-baked haddock with creamy crushed potatoes, buttery peas and a yogurt drizzle.",
    steps: [
      "Heat the oven to 400°F (200°C). Put the haddock on a lined sheet pan, season with salt and pepper, squeeze over half the lemon and bake for 12–14 minutes, until it flakes.",
      "Meanwhile, boil the potatoes in salted water for 15–18 minutes, until tender. Drain, crush lightly with the butter and Greek yogurt and season with salt and pepper.",
      "Cook the peas in a pan with the olive oil for 4 minutes. Serve the haddock with the crushed potatoes and peas, with the remaining lemon on the side."
    ],
    ingredients: [
      { item: "171964", grams: 300, amount: "2 raw haddock fillets (about 5 oz each)", buy: [1, "lb"], shop: "haddock fillet" },
      { item: "170027", grams: 340, amount: "2 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "170016", grams: 108, amount: "1½ cups frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-crispy-tilapia-potato-cabbage",
    name: "Crispy Tilapia with Potato & Cabbage",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 40,
    blurb: "Golden pan-fried tilapia with buttery mashed potatoes and sautéed cabbage with corn.",
    steps: [
      "Boil the potatoes in salted water for 15–18 minutes, until tender. Drain and mash with the butter, milk and a pinch of salt.",
      "Heat half the olive oil in a skillet and cook the shredded cabbage and corn for 7–8 minutes, until tender and lightly golden; season with salt and pepper. Set aside.",
      "Season the tilapia with salt and pepper, squeeze over the lemon and cook in the remaining oil over medium-high heat for 3–4 minutes per side, until crisp and flaky. Serve on two plates with the mash and cabbage."
    ],
    ingredients: [
      { item: "175176", grams: 260, amount: "2 raw tilapia fillets (about 4½ oz each)", buy: [1, "lb"], shop: "tilapia fillet" },
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "170859", grams: 30, amount: "2 tbsp heavy whipping cream", buy: [8, "fl oz container"], shop: "heavy whipping cream" },
      { item: "171269", grams: 61, amount: "¼ cups skim milk", buy: [64, "fl oz ounce"], shop: "skim milk" },
      { item: "169975", grams: 267, amount: "3 cups shredded cabbage", buy: [1, "head"], shop: "cabbage" },
      { item: "168398", grams: 82, amount: "1 cup frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-mushroom-swiss-style-chicken",
    name: "Mushroom & Mozzarella Chicken Skillet",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Seared chicken breasts topped with mushrooms, mozzarella and spinach.",
    steps: [
      "Season the chicken breasts with salt and pepper. Heat half the olive oil in a skillet over medium-high heat and cook for 5–6 minutes per side, until cooked through. Set aside.",
      "Add the remaining oil, the sliced mushrooms and chopped onion and cook for 6 minutes, until golden. Stir in the spinach until wilted.",
      "Return the chicken to the pan, pile the mushroom mixture on top, cover with mozzarella and cover the pan for 2 minutes, until melted."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "169251", grams: 140, amount: "2 cups sliced mushrooms", buy: [8, "oz container"], shop: "white mushrooms" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170847", grams: 56, amount: "½ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-salmon-cakes-potato",
    name: "Salmon & Potato Cakes with Yogurt Dip",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 30,
    blurb: "Crisp pan-fried salmon and potato cakes with a lemony yogurt dip.",
    steps: [
      "Boil the potatoes in salted water for 15 minutes, until tender. Drain and mash roughly, then cool slightly.",
      "Mix the potatoes with the flaked salmon, finely chopped onion, half the lemon juice, salt and pepper. Shape into 8 patties.",
      "Warm the canola oil in a non-stick pan and fry the cakes for 3–4 minutes per side, until crisp. Stir the remaining lemon juice into the yogurt and serve with the cakes and a handful of spinach."
    ],
    ingredients: [
      { item: "175175", grams: 290, amount: "2 cans (5 oz each) canned salmon, drained", buy: [6, "oz can"], shop: "canned salmon" },
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-turmeric-tofu-sweet-potato-bowl",
    name: "Turmeric-Style Tofu & Sweet Potato Bowl",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 30,
    blurb: "Golden tofu and sweet potato simmered in tomato sauce with kale, served over quinoa.",
    steps: [
      "Heat the olive oil in a skillet and cook the diced sweet potato for 8 minutes, until nearly tender. Add the crumbled tofu and a pinch of turmeric or curry powder if you have it, and cook for 4 minutes.",
      "Stir in the tomato sauce and ½ cup water, season with salt and pepper, and simmer for 5 minutes.",
      "Fold in the chopped kale and cook for 2 minutes, until wilted. Serve over the warm quinoa."
    ],
    ingredients: [
      { item: "172475", grams: 227, amount: "8 oz firm tofu", buy: [16, "oz"], shop: "firm tofu" },
      { item: "168482", grams: 300, amount: "2 medium sweet potatoes", buy: [2, "each"], shop: "sweet potatoes" },
      { item: "168421", grams: 134, amount: "2 cups chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "168917", grams: 370, amount: "2 cups cooked quinoa", buy: [1, "lb"], shop: "quinoa" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-tempeh-black-bean-taco",
    name: "Tempeh & Black Bean Tacos",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 20,
    blurb: "Crumbled tempeh and black beans cooked with onion and tomato, tucked into warm tortillas with avocado.",
    steps: [
      "Crumble the tempeh and finely chop the onion. Warm the canola oil in a skillet over medium-high heat and cook the onion for 2 minutes.",
      "Add the tempeh, black beans, chopped tomato and 3 tbsp water and cook for 6 minutes, until the mixture is thick. Season with salt, pepper and a pinch of cumin or chili powder.",
      "Warm the tortillas in a dry pan, fill with the tempeh mixture and top with sliced avocado and a squeeze of lemon."
    ],
    ingredients: [
      { item: "174272", grams: 227, amount: "8 oz tempeh", buy: [8, "oz"], shop: "tempeh" },
      { item: "173735", grams: 172, amount: "1 cup canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "167535", grams: 168, amount: "4 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-pork-fried-rice",
    name: "Pork & Veggie Fried Rice",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 20,
    blurb: "A quick fried rice with pork tenderloin, mixed vegetables and eggs.",
    steps: [
      "Cut the pork into small dice and season with salt and pepper. Heat half the canola oil in a large skillet over high heat and cook the pork for 3–4 minutes, until browned. Set aside.",
      "Add the remaining oil and the frozen mixed vegetables and cook for 3 minutes. Push them to one side, pour in the beaten eggs and scramble.",
      "Stir in the rice, pork, spring-style onion if you have it and a dash of soy sauce, and cook for 3 minutes more, until piping hot."
    ],
    ingredients: [
      { item: "168249", grams: 227, amount: "8 oz pork tenderloin", buy: [1, "lb"], shop: "pork tenderloin" },
      { item: "168878", grams: 585, amount: "3 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "170472", grams: 112, amount: "1½ cups frozen mixed vegetables", buy: [16, "oz bag"], shop: "frozen mixed vegetables" },
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" }
    ]
  },
  {
    id: "recipe-chicken-yogurt-marinade-skewers",
    name: "Yogurt-Marinated Chicken with Tomato Salad",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 25,
    blurb: "Spiced-style yogurt-marinated chicken cooked in a hot pan, served with a cool tomato and avocado salad.",
    steps: [
      "Mix the Greek yogurt with the lemon juice, salt, pepper and a pinch of cumin or paprika. Add the chicken cut into chunks and toss to coat.",
      "Thread the chicken onto skewers if you have them, or cook the pieces directly in a hot non-stick pan for 8–10 minutes, turning, until lightly charred and cooked through.",
      "Toss the chopped tomato and avocado with the olive oil and a pinch of salt, and serve alongside the chicken."
    ],
    ingredients: [
      { item: "171077", grams: 340, amount: "2 boneless skinless chicken breasts (about 6 oz each)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170457", grams: 200, amount: "2 medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-beef-stuffed-bell-pepper",
    name: "Beef & Rice Stuffed Peppers",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 60,
    blurb: "Bell peppers stuffed with rice, ground beef and tomato, topped with cheddar and baked.",
    steps: [
      "Heat the oven to 375°F (190°C). Cut the tops off the bell peppers, scoop out the seeds and stand them in a baking dish.",
      "Brown the beef in a skillet for 6 minutes, breaking it up. Stir in the tomato sauce, onion and 1 cup water and simmer for 5 minutes. Stir in the rice and half the cheddar; season with salt and pepper.",
      "Fill the peppers, top with the remaining cheddar, cover with foil and bake for 30 minutes. Uncover and bake 10 minutes more, until tender."
    ],
    ingredients: [
      { item: "170427", grams: 476, amount: "4 medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" },
      { item: "171796", grams: 340, amount: "12 oz ground beef (85% lean)", buy: [1, "lb"], shop: "ground beef 85% lean" },
      { item: "168878", grams: 390, amount: "2 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "170054", grams: 368, amount: "1½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" }
    ]
  },
  {
    id: "recipe-chicken-drumstick-potato-tray",
    name: "Drumstick & Sweet Potato Tray Bake",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 50,
    blurb: "Chicken drumsticks roasted on one tray with sweet potato, broccoli and onion.",
    steps: [
      "Heat the oven to 425°F (220°C). Toss the sweet potato chunks, broccoli florets and onion wedges with the olive oil, salt and pepper on a large sheet pan.",
      "Season the drumsticks and arrange them on top. Roast for 25 minutes.",
      "Turn the vegetables and roast for 20–25 minutes more, until the chicken is cooked through and the vegetables are browned at the edges."
    ],
    ingredients: [
      { item: "173614", grams: 570, amount: "6 raw chicken drumsticks", buy: [2, "lb"], shop: "chicken drumsticks" },
      { item: "168482", grams: 450, amount: "3 medium sweet potatoes", buy: [2, "each"], shop: "sweet potatoes" },
      { item: "170379", grams: 273, amount: "3 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-shrimp-cod-stew",
    name: "Shrimp & Cod Tomato Stew",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 30,
    blurb: "A light fish stew with cod, shrimp, tomato, onion and spinach.",
    steps: [
      "Heat the olive oil in a wide pot over medium heat and cook the chopped onion for 4 minutes. Stir in the tomato sauce, 1 cup water, salt and pepper and simmer for 8 minutes.",
      "Cut the cod into large chunks and add them to the pot with the shrimp. Simmer gently for 5–6 minutes, until the cod flakes and the shrimp are pink.",
      "Fold in the spinach and lemon juice and serve in bowls."
    ],
    ingredients: [
      { item: "174210", grams: 227, amount: "8 oz raw shrimp, peeled", buy: [1, "lb"], shop: "raw shrimp" },
      { item: "174191", grams: 300, amount: "2 raw cod fillets (about 5 oz each)", buy: [1, "lb"], shop: "cod fillet" },
      { item: "170054", grams: 490, amount: "2 cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-cashew-chicken-veggie-skillet",
    name: "Cashew Chicken & Veggie Skillet",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 20,
    blurb: "Chicken, broccoli, bell pepper and cashews tossed in a hot pan, served over rice.",
    steps: [
      "Cut the chicken into bite-size pieces and season with salt and pepper. Heat the canola oil in a large skillet over high heat and cook the chicken for 5 minutes, until golden.",
      "Add the broccoli florets and sliced bell pepper and cook for 5 minutes more, adding 2 tbsp water to steam them. Season with a dash of soy sauce or vinegar if you have it.",
      "Stir in the cashews and serve over the warm rice."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "170162", grams: 28, amount: "1 oz cashews", buy: [8, "oz"], shop: "cashews" },
      { item: "170379", grams: 182, amount: "2 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "170427", grams: 119, amount: "1 medium green bell pepper", buy: [1, "each"], shop: "green bell pepper" },
      { item: "168878", grams: 390, amount: "2 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "172336", grams: 14, amount: "1 tbsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-baked-salmon-cabbage",
    name: "Baked Salmon with Braised Cabbage",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 30,
    blurb: "Butter-baked salmon fillets with tender braised cabbage and peas.",
    steps: [
      "Heat the oven to 400°F (200°C). Put the salmon on a lined sheet pan, season with salt and pepper, dot with half the butter and bake for 12–14 minutes.",
      "Meanwhile, melt the remaining butter in a large skillet over medium heat and cook the shredded cabbage with ¼ cup water for 10 minutes, until tender.",
      "Stir in the peas and lemon juice and cook for 3 minutes more. Serve the salmon on top of the cabbage."
    ],
    ingredients: [
      { item: "175167", grams: 280, amount: "2 raw salmon fillets (about 5 oz each)", buy: [1, "lb"], shop: "atlantic salmon fillet" },
      { item: "169975", grams: 356, amount: "4 cups shredded cabbage", buy: [1, "head"], shop: "cabbage" },
      { item: "170016", grams: 72, amount: "1 cup frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-kale-potato-chickpea-tray",
    name: "Crispy Chickpea & Potato Tray Bake",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 45,
    blurb: "Potatoes, chickpeas and kale roasted until crisp with lemon and a yogurt drizzle.",
    steps: [
      "Heat the oven to 425°F (220°C). Cut the potatoes into small wedges and toss with the chickpeas, olive oil, salt and pepper on a large sheet pan.",
      "Roast for 25 minutes, then add the chopped kale, toss gently and roast for 10 minutes more, until the potatoes are golden and the kale is crisp.",
      "Squeeze over the lemon and drizzle with the Greek yogurt before serving."
    ],
    ingredients: [
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "173757", grams: 328, amount: "2 cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "168421", grams: 201, amount: "3 cups chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-cauliflower-chicken-pan",
    name: "Golden Cauliflower & Chicken Pan",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 30,
    blurb: "Seared chicken with cauliflower, onion and tomato sauce, finished with parmesan.",
    steps: [
      "Cut the chicken into strips and season with salt and pepper. Heat the olive oil in a large skillet over medium-high heat and cook for 4 minutes, until golden. Set aside.",
      "Cook the cauliflower florets and sliced onion in the same pan for 8 minutes, adding 3 tbsp water and covering for 4 of those minutes, until nearly tender.",
      "Return the chicken, add the tomato sauce and simmer for 4 minutes. Sprinkle with parmesan and serve."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "169986", grams: 321, amount: "3 cups cauliflower florets", buy: [1, "head"], shop: "cauliflower" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "171247", grams: 10, amount: "2 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-turkey-zucchini-patties",
    name: "Turkey & Zucchini Patties",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 25,
    blurb: "Pan-fried turkey patties with grated zucchini, oats and parmesan.",
    steps: [
      "Grate the zucchini, squeeze out the excess liquid and mix with the ground turkey, oats, parmesan, salt and pepper. Shape into 6 patties.",
      "Heat the olive oil in a large non-stick skillet over medium heat and cook the patties for 4–5 minutes per side, until golden and cooked through.",
      "Serve with a squeeze of lemon and a crisp spinach salad, if you like."
    ],
    ingredients: [
      { item: "172850", grams: 340, amount: "12 oz ground turkey (93% lean)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "2346396", grams: 40, amount: "½ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" }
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
