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
  {
    id: "recipe-spinach-mozzarella-egg-white-omelet",
    name: "Spinach & Mozzarella Egg White Omelet",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "A light three-egg-white omelet folded around spinach, tomato and melted mozzarella.",
    steps: [
      "Whisk the egg whites with salt and pepper. Heat the olive oil in a non-stick pan over medium heat.",
      "Pour in the egg whites and cook for 2–3 minutes, pulling the set edges toward the middle, until almost firm.",
      "Scatter the spinach, tomato and mozzarella over one half, fold over and cook for 1 minute, until the cheese melts."
    ],
    ingredients: [
      { item: "172183", grams: 182, amount: "¾ cups egg whites", buy: [16, "oz container"], shop: "egg whites" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "170847", grams: 28, amount: "¼ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "171413", grams: 4, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-pineapple-yogurt-oat-bowl",
    name: "Pineapple & Yogurt Oat Bowl",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "Creamy Greek yogurt with pineapple, banana, oats and toasted cashews.",
    steps: [
      "Spoon the Greek yogurt into a bowl and stir in the oats and half the pineapple.",
      "Slice the banana and arrange it on top with the remaining pineapple.",
      "Scatter over the chopped cashews and a drizzle of honey."
    ],
    ingredients: [
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "2346396", grams: 20, amount: "¼ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "169124", grams: 124, amount: "¾ cups pineapple chunks", buy: [1, "each"], shop: "pineapple" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170162", grams: 9, amount: "1 tbsp chopped cashews", buy: [8, "oz"], shop: "cashews" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-egg-cheddar-avocado-bagel",
    name: "Egg, Cheddar & Avocado Bagel Sandwich",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 12,
    blurb: "A toasted bagel stacked with a fried egg, cheddar, creamy avocado and sautéed green pepper.",
    steps: [
      "Slice the bagel in half and toast the halves. Thinly slice the bell pepper.",
      "Fry the egg in a non-stick pan to your liking, seasoning with salt and pepper. In the same pan, cook the pepper strips for 1–2 minutes, until just softened.",
      "Mash the avocado over the bottom bagel half, layer with the cheddar, pepper and egg, then top with the bagel lid."
    ],
    ingredients: [
      { item: "174899", grams: 98, amount: "1 plain bagel", buy: [6, "package"], shop: "plain bagels" },
      { item: "171287", grams: 50, amount: "1 large egg", buy: [12, "large"], shop: "eggs" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "170427", grams: 38, amount: "¼ cups diced green bell pepper", buy: [1, "each"], shop: "green bell pepper" }
    ]
  },
  {
    id: "recipe-warm-spiced-pear-oatmeal",
    name: "Warm Spiced Pear Oatmeal",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 8,
    blurb: "Creamy stovetop oats with diced pear, chia seeds and toasted almonds.",
    steps: [
      "Put the oats, milk and a pinch of salt and cinnamon in a small saucepan and cook over medium heat for 4–5 minutes, stirring, until thick.",
      "Stir in half the diced pear and the chia seeds and cook for 1 minute more.",
      "Spoon into a bowl, top with the remaining pear, the almonds and a drizzle of honey."
    ],
    ingredients: [
      { item: "2346396", grams: 40, amount: "½ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "171269", grams: 245, amount: "1 cup skim milk", buy: [64, "fl oz ounce"], shop: "skim milk" },
      { item: "169118", grams: 178, amount: "1 medium pear", buy: [3, "each"], shop: "pears" },
      { item: "170554", grams: 4, amount: "1 tsp chia seeds", buy: [12, "oz"], shop: "chia seeds" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-cottage-cheese-berry-smoothie",
    name: "Cottage Cheese Berry Smoothie",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "A thick pink smoothie with cottage cheese, frozen strawberries, banana and milk.",
    steps: [
      "Put the cottage cheese, milk, frozen strawberries, banana and honey in a blender.",
      "Blend for 45–60 seconds, until completely smooth and creamy.",
      "Pour into a tall glass and drink straight away."
    ],
    ingredients: [
      { item: "172182", grams: 112, amount: "½ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "171267", grams: 244, amount: "1 cup 2% milk", buy: [64, "fl oz ounce"], shop: "2% milk" },
      { item: "168173", grams: 75, amount: "1 cup frozen strawberries", buy: [12, "oz bag"], shop: "frozen strawberries" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-spiced-hot-cocoa-maple",
    name: "Stovetop Hot Cocoa with Maple",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 8,
    blurb: "Rich whole milk hot cocoa sweetened with maple syrup and finished with a pinch of cinnamon.",
    steps: [
      "Warm the milk in a small saucepan over medium heat until steaming but not boiling.",
      "Add the chopped dark chocolate and whisk for 1–2 minutes, until melted and smooth.",
      "Stir in the maple syrup and a pinch of cinnamon, pour into two mugs and drink warm."
    ],
    ingredients: [
      { item: "171265", grams: 488, amount: "2 cups whole milk", buy: [64, "fl oz ounce"], shop: "whole milk" },
      { item: "170273", grams: 28, amount: "1 oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-soy-chai-style-latte",
    name: "Chai-Style Soy Milk Latte",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 8,
    blurb: "A cozy spiced soy milk latte with real coffee, maple syrup and a pinch of cinnamon.",
    steps: [
      "Warm the soy milk in a small saucepan with a pinch each of cinnamon and ground ginger until steaming.",
      "Whisk in the instant coffee and maple syrup until dissolved.",
      "Pour into two mugs and froth a little of the milk with a whisk if you like a foamy top."
    ],
    ingredients: [
      { item: "172456", grams: 486, amount: "2 cups soy milk", buy: [64, "fl oz container"], shop: "soy milk" },
      { item: "171893", grams: 2, amount: "1 tsp instant coffee", buy: [12, "oz"], shop: "instant coffee" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-cranberry-apple-yogurt-smoothie",
    name: "Cranberry-Apple Yogurt Smoothie",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 5,
    blurb: "A tangy pink smoothie with unsweetened cranberry and apple juices, Greek yogurt, banana and hemp seeds.",
    steps: [
      "Put the cranberry juice, apple juice, Greek yogurt, bananas and hemp seeds in a blender.",
      "Blend for 45–60 seconds, until smooth and creamy.",
      "Pour into two glasses and serve straight away, over ice if you like."
    ],
    ingredients: [
      { item: "168117", grams: 253, amount: "1 cup cranberry juice", buy: [64, "fl oz container"], shop: "cranberry juice" },
      { item: "173933", grams: 248, amount: "1 cup apple juice", buy: [64, "fl oz container"], shop: "apple juice" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" }
    ]
  },
  {
    id: "recipe-blueberry-hemp-smoothie",
    name: "Blueberry, Hemp & Oat Milk Smoothie",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "A creamy berry smoothie with frozen blueberries, oat milk, banana and hemp seeds.",
    steps: [
      "Put the oat milk, frozen blueberries, banana, hemp seeds and honey in a blender.",
      "Blend for 45–60 seconds, until completely smooth and creamy.",
      "Pour into a tall glass and drink straight away."
    ],
    ingredients: [
      { item: "2257046", grams: 240, amount: "1 cup unsweetened oat milk", buy: [64, "fl oz container"], shop: "unsweetened oat milk" },
      { item: "173950", grams: 78, amount: "1 cup frozen blueberries", buy: [12, "oz bag"], shop: "frozen blueberries" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-soy-mango-chia-smoothie",
    name: "Mango, Soy Milk & Chia Smoothie",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 5,
    blurb: "A tropical smoothie with mango, soy milk, banana and chia seeds.",
    steps: [
      "Put the soy milk, mango, bananas, chia seeds and maple syrup in a blender.",
      "Blend for 45–60 seconds, until smooth and creamy.",
      "Pour into two glasses and let the chia seeds swell for 2–3 minutes before drinking."
    ],
    ingredients: [
      { item: "172456", grams: 486, amount: "2 cups soy milk", buy: [64, "fl oz container"], shop: "soy milk" },
      { item: "169910", grams: 200, amount: "1 medium mango", buy: [1, "each"], shop: "mango" },
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "170554", grams: 12, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-egg-yolk-scrambled-cheddar-toast",
    name: "Rich Egg Scramble with Egg Whites & Cheddar",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "Creamy scrambled eggs folded with extra egg whites and cheddar, piled onto whole-wheat toast.",
    steps: [
      "Whisk the whole egg, egg whites, milk and a pinch of salt and pepper until well combined.",
      "Melt the butter in a non-stick skillet over medium heat. Add the egg mixture and stir gently for 2–3 minutes, until softly set. Fold in the cheddar.",
      "Pile the scramble onto the toast and serve straight away."
    ],
    ingredients: [
      { item: "171287", grams: 50, amount: "1 large egg", buy: [12, "large"], shop: "eggs" },
      { item: "172183", grams: 80, amount: "⅓ cups egg whites", buy: [16, "oz container"], shop: "egg whites" },
      { item: "170872", grams: 30, amount: "2 tbsp 1% milk", buy: [64, "fl oz ounce"], shop: "1% milk" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "172688", grams: 28, amount: "1 slice whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "173410", grams: 5, amount: "1 tsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-cheddar-tomato-melt-english-muffin",
    name: "Cheddar & Tomato Melt on English Muffin",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "A toasted English muffin with cream cheese, tomato and melted cheddar.",
    steps: [
      "Toast the English muffin halves.",
      "Spread the cream cheese over the halves and lay on the tomato slices. Top each half with the cheddar.",
      "Return the muffin to a hot oven or low grill for 2–3 minutes, until the cheddar melts and bubbles."
    ],
    ingredients: [
      { item: "175063", grams: 57, amount: "1 english muffin", buy: [6, "package"], shop: "english muffins" },
      { item: "328637", grams: 37, amount: "⅓ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "173418", grams: 29, amount: "2 tbsp cream cheese", buy: [8, "oz"], shop: "cream cheese" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" }
    ]
  },
  {
    id: "recipe-chocolate-oat-breakfast-smoothie",
    name: "Chocolate Oat Breakfast Smoothie",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 5,
    blurb: "A creamy chocolate smoothie with whole milk, oats, banana, almond butter and dark chocolate.",
    steps: [
      "Put the milk, bananas, oats, almond butter and chopped dark chocolate in a blender.",
      "Blend for 45–60 seconds, until completely smooth.",
      "Pour into two glasses and drink straight away."
    ],
    ingredients: [
      { item: "171265", grams: 366, amount: "1½ cups whole milk", buy: [64, "fl oz ounce"], shop: "whole milk" },
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "2346396", grams: 40, amount: "½ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "2262074", grams: 32, amount: "2 tbsp almond butter", buy: [16, "oz"], shop: "almond butter" },
      { item: "170273", grams: 14, amount: "½ oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" }
    ]
  },
  {
    id: "recipe-savory-tofu-avocado-toast",
    name: "Savory Tofu & Avocado Toast",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 10,
    blurb: "Golden tofu scrambled with onion and tomato, piled onto avocado toast.",
    steps: [
      "Mash the avocado with a squeeze of lemon and a pinch of salt.",
      "Cook the chopped onion in the olive oil for 3 minutes, then crumble in the tofu, add the chopped tomato and a pinch of turmeric or paprika and cook for 4 minutes, until hot.",
      "Toast the bread, spread with the avocado and pile the tofu scramble on top."
    ],
    ingredients: [
      { item: "172475", grams: 142, amount: "5 oz firm tofu", buy: [16, "oz"], shop: "firm tofu" },
      { item: "172688", grams: 28, amount: "1 slice whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "171705", grams: 75, amount: "½ medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 4, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 15, amount: "¼ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-golden-french-toast-strawberries",
    name: "Golden French Toast with Strawberries",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 15,
    blurb: "Pan-toasted bread soaked in egg, extra yolk and half-and-half, topped with warm strawberries and maple.",
    steps: [
      "Whisk the eggs, egg yolks, half-and-half and a pinch of salt in a shallow dish.",
      "Slice the strawberries. Melt half the butter in a skillet over medium heat and cook the strawberries with 1 tbsp of the maple syrup for 3 minutes, until glossy. Set aside.",
      "Soak each bread slice in the egg mixture for 20 seconds per side. Melt the remaining butter in the skillet and cook the toast for 2–3 minutes per side, until golden.",
      "Serve the French toast topped with the strawberries and a drizzle of the remaining maple syrup."
    ],
    ingredients: [
      { item: "171287", grams: 100, amount: "2 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "172184", grams: 34, amount: "2 large egg yolks", buy: [12, "oz container"], shop: "egg yolks" },
      { item: "171255", grams: 60, amount: "¼ cups half-and-half", buy: [16, "fl oz container"], shop: "half and half" },
      { item: "174924", grams: 112, amount: "4 slices white bread", buy: [1, "package"], shop: "white bread" },
      { item: "167762", grams: 228, amount: "1½ cups sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169661", grams: 40, amount: "2 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-iced-maple-oat-milk-latte",
    name: "Iced Maple Oat Milk Latte",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 5,
    blurb: "A creamy iced coffee with oat milk, a splash of half-and-half and a touch of maple syrup.",
    steps: [
      "Dissolve the instant coffee in 2 tbsp hot water in a small bowl or jug.",
      "Whisk in the maple syrup, half-and-half, oat milk and whole milk until smooth.",
      "Fill two glasses with ice, pour over the coffee mixture and stir well."
    ],
    ingredients: [
      { item: "2257046", grams: 240, amount: "1 cup unsweetened oat milk", buy: [64, "fl oz container"], shop: "unsweetened oat milk" },
      { item: "171265", grams: 244, amount: "1 cup whole milk", buy: [64, "fl oz ounce"], shop: "whole milk" },
      { item: "171893", grams: 2, amount: "1 tsp instant coffee", buy: [12, "oz"], shop: "instant coffee" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "171255", grams: 30, amount: "2 tbsp half-and-half", buy: [16, "fl oz container"], shop: "half and half" }
    ]
  },
  {
    id: "recipe-carrot-cake-overnight-oats",
    name: "Carrot Cake Overnight Oats",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 10,
    blurb: "Creamy oats soaked with whole milk yogurt, grated carrot, maple, walnuts and chia seeds.",
    steps: [
      "Grate the carrots finely. Stir the oats, yogurt, maple syrup and 2 tbsp water together in a bowl or jar.",
      "Fold in the carrots, chia seeds and half the walnuts. Cover and refrigerate overnight or for at least 4 hours.",
      "Top with the remaining walnuts before serving."
    ],
    ingredients: [
      { item: "2346396", grams: 60, amount: "¾ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "171284", grams: 245, amount: "1 cup plain whole milk yogurt", buy: [32, "oz container"], shop: "plain whole milk yogurt" },
      { item: "170393", grams: 61, amount: "1 medium carrot", buy: [1, "lb bag"], shop: "carrots" },
      { item: "169661", grams: 30, amount: "1½ tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "170187", grams: 15, amount: "2 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "170554", grams: 12, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
    ]
  },
  {
    id: "recipe-creamy-apple-granola-parfait",
    name: "Creamy Apple Granola Parfait",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 5,
    blurb: "Creamy low-fat Greek yogurt layered with crisp apple, peanut butter granola and a drizzle of honey.",
    steps: [
      "Core and dice the apple. Crumble the granola bars into rough pieces.",
      "Spoon half the yogurt into two bowls, add the apple and granola, then repeat the layers.",
      "Drizzle with the honey and serve."
    ],
    ingredients: [
      { item: "170903", grams: 245, amount: "1 cup plain lowfat Greek yogurt", buy: [32, "oz container"], shop: "plain lowfat greek yogurt" },
      { item: "169681", grams: 80, amount: "2 peanut butter granola bars", buy: [6, "package"], shop: "peanut butter granola bars" },
      { item: "171688", grams: 182, amount: "1 medium apple", buy: [3, "lb bag"], shop: "apples" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-chocolate-cherry-almond-smoothie",
    name: "Chocolate Cherry Almond Smoothie",
    mealType: "Breakfast",
    servings: 2,
    timeMinutes: 5,
    blurb: "A rich almond milk smoothie with sweet cherries, banana, almond butter and dark chocolate.",
    steps: [
      "Put the almond milk, pitted cherries, banana, almond butter and chopped dark chocolate in a blender.",
      "Blend for 45–60 seconds, until completely smooth and creamy.",
      "Pour into two glasses and drink straight away."
    ],
    ingredients: [
      { item: "174832", grams: 360, amount: "1½ cups unsweetened almond milk", buy: [64, "fl oz container"], shop: "unsweetened almond milk" },
      { item: "171719", grams: 231, amount: "1½ cups pitted cherries", buy: [1, "lb"], shop: "cherries" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "2262074", grams: 32, amount: "2 tbsp almond butter", buy: [16, "oz"], shop: "almond butter" },
      { item: "170273", grams: 28, amount: "1 oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" }
    ]
  },
  {
    id: "recipe-peanut-butter-strawberry-english-muffin",
    name: "Peanut Butter & Strawberry English Muffin",
    mealType: "Breakfast",
    servings: 1,
    timeMinutes: 5,
    blurb: "A toasted English muffin spread with peanut butter and piled with sliced strawberries and chia seeds.",
    steps: [
      "Split and toast the English muffin until golden.",
      "Spread both halves with the peanut butter.",
      "Top with the sliced strawberries, sprinkle with the chia seeds and serve."
    ],
    ingredients: [
      { item: "175063", grams: 57, amount: "1 english muffin", buy: [6, "package"], shop: "english muffins" },
      { item: "324860", grams: 24, amount: "1½ tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "167762", grams: 76, amount: "½ cups sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "170554", grams: 4, amount: "1 tsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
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
  {
    id: "recipe-chicken-apple-cashew-couscous-bowl",
    name: "Chicken, Apple & Cashew Couscous Bowl",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 20,
    blurb: "Fluffy couscous with seared chicken, crisp apple, baby spinach and toasted cashews in a light olive oil dressing.",
    steps: [
      "Season the chicken with salt and pepper and cook in a non-stick skillet over medium-high heat for 5–6 minutes per side, until cooked through. Rest for 5 minutes, then slice.",
      "Toast the cashews in a dry pan for 2 minutes, until golden, then chop them roughly. Core and dice the apple.",
      "Toss the couscous with the spinach, olive oil, a squeeze of lemon if you like and plenty of black pepper. Fold in the apple, chicken and cashews and serve."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "169700", grams: 314, amount: "2 cups cooked couscous", buy: [1, "lb"], shop: "couscous" },
      { item: "171688", grams: 182, amount: "1 medium apple", buy: [3, "lb bag"], shop: "apples" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170162", grams: 18, amount: "2 tbsp chopped cashews", buy: [8, "oz"], shop: "cashews" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-kidney-bean-quinoa-chili-bowl",
    name: "Kidney Bean & Quinoa Chili-Style Bowl",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 25,
    blurb: "A hearty tomato, kidney bean and quinoa bowl topped with cheddar and creamy avocado.",
    steps: [
      "Heat the olive oil in a saucepan over medium heat and cook the chopped onion for 4 minutes, until soft.",
      "Stir in the tomato sauce, kidney beans, quinoa, corn and ½ cup water. Simmer for 10–12 minutes, stirring now and then, until thick and hot. Season with salt, pepper and a pinch of chili powder or paprika.",
      "Divide between bowls and top with the cheddar and sliced avocado."
    ],
    ingredients: [
      { item: "175194", grams: 266, amount: "1½ cups canned kidney beans, drained", buy: [15, "oz can"], shop: "kidney beans" },
      { item: "168917", grams: 278, amount: "1½ cups cooked quinoa", buy: [1, "lb"], shop: "quinoa" },
      { item: "170054", grams: 368, amount: "1½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "168398", grams: 82, amount: "1 cup frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "171705", grams: 150, amount: "1 medium avocado", buy: [1, "each"], shop: "avocado" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-creamy-tuna-pea-pasta-salad",
    name: "Creamy Tuna Pasta Salad with Crisp Cucumber",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Short pasta tossed with flaky tuna, sweet peas, cucumber and a lemony Greek yogurt dressing.",
    steps: [
      "Cook the pasta in salted water according to the package directions, adding the peas for the last 2 minutes. Drain and rinse under cold water until cool.",
      "Whisk the Greek yogurt and lemon juice with a pinch of salt and plenty of black pepper in a large bowl.",
      "Fold in the pasta, peas, flaked tuna and diced cucumber. Chill for 10 minutes before serving if you like."
    ],
    ingredients: [
      { item: "169737", grams: 280, amount: "2 cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "334194", grams: 115, amount: "1 can (3 oz) tuna in water, drained", buy: [5, "oz can"], shop: "canned tuna in water" },
      { item: "170016", grams: 36, amount: "½ cups frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "330137", grams: 81, amount: "⅓ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-shrimp-salad-rye-sandwich",
    name: "Shrimp Salad on Rye",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Chilled shrimp folded with Greek yogurt, cucumber, lemon and spinach, piled onto toasted rye.",
    steps: [
      "Bring a small pan of water to a simmer, add the shrimp and cook for 2–3 minutes, until pink and opaque. Drain, rinse under cold water and chop roughly.",
      "Mix the shrimp with the Greek yogurt, lemon juice, diced cucumber and sliced spinach. Season with salt and black pepper.",
      "Toast the rye bread and divide the shrimp salad between the slices."
    ],
    ingredients: [
      { item: "174210", grams: 170, amount: "6 oz raw shrimp, peeled", buy: [1, "lb"], shop: "raw shrimp" },
      { item: "330137", grams: 81, amount: "⅓ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "172684", grams: 128, amount: "4 slices rye bread", buy: [1, "package"], shop: "rye bread" }
    ]
  },
  {
    id: "recipe-zucchini-pepper-mozzarella-melt",
    name: "Skillet Zucchini, Pepper & Mozzarella Melt",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "A toasted sandwich layered with skillet-softened zucchini, green pepper, onion and stretchy mozzarella.",
    steps: [
      "Heat the olive oil in a skillet over medium-high heat and cook the sliced zucchini, bell pepper and onion for 6–8 minutes, until tender and lightly golden. Season with salt and pepper.",
      "Toast the bread, then pile half the slices with the vegetables and the mozzarella.",
      "Return the sandwiches to the pan or a hot oven for 2–3 minutes, until the cheese melts, then close with the remaining toast."
    ],
    ingredients: [
      { item: "172688", grams: 112, amount: "4 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170427", grams: 60, amount: "½ medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170847", grams: 56, amount: "½ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-chicken-pasta-vegetable-soup",
    name: "Chicken, Pasta & Vegetable Soup",
    mealType: "Lunch",
    servings: 4,
    timeMinutes: 30,
    blurb: "A light tomato-based soup with shredded chicken, small pasta, carrots, peas and spinach.",
    steps: [
      "Heat the olive oil in a large pot over medium heat and cook the chopped onion and carrots for 5 minutes, until softened.",
      "Add the tomato sauce, pasta and 5 cups water, season with salt and pepper and simmer for 8 minutes.",
      "Stir in the chicken cut into small pieces and the peas and cook for 6–8 minutes more, until the chicken is cooked through and the pasta is tender.",
      "Stir in the spinach until wilted and serve."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "169736", grams: 113, amount: "4 oz dry pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "170393", grams: 122, amount: "2 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170016", grams: 54, amount: "¾ cups frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170054", grams: 184, amount: "¾ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-peanut-tofu-lettuce-wraps",
    name: "Peanut Tofu Lettuce Wraps",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Crumbled tofu and crisp vegetables tossed in a creamy peanut-lemon sauce, spooned into romaine leaves.",
    steps: [
      "Pat the tofu dry and crumble it into a bowl. Stir in the peanut butter, lemon juice and 3–4 tbsp warm water until the tofu is coated in a creamy sauce. Season with salt and a pinch of red pepper flakes if you like.",
      "Toss the shredded carrots, diced cucumber and sliced bell pepper with the tofu mixture.",
      "Separate the romaine leaves, rinse and dry them, then spoon in the filling and wrap up to eat."
    ],
    ingredients: [
      { item: "172475", grams: 227, amount: "8 oz firm tofu", buy: [16, "oz"], shop: "firm tofu" },
      { item: "324860", grams: 48, amount: "3 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170393", grams: 55, amount: "½ cups shredded carrot", buy: [1, "lb bag"], shop: "carrots" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "170427", grams: 60, amount: "½ medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" },
      { item: "2346389", grams: 150, amount: "½ heads romaine lettuce", buy: [1, "head"], shop: "romaine lettuce" }
    ]
  },
  {
    id: "recipe-corn-zucchini-cheddar-chowder",
    name: "Corn & Zucchini Cheddar Chowder",
    mealType: "Lunch",
    servings: 4,
    timeMinutes: 30,
    blurb: "A creamy corn chowder with zucchini, potato, sweet onion and a handful of cheddar.",
    steps: [
      "Heat the olive oil in a large pot over medium heat and cook the chopped onion for 4 minutes, until soft.",
      "Add the diced potato, corn and 2 cups water, cover and simmer for 12 minutes. Add the diced zucchini and cook for 5 minutes more, until the vegetables are tender.",
      "Stir in the milk and cheddar and heat gently for 3 minutes without boiling. Season with salt and plenty of black pepper."
    ],
    ingredients: [
      { item: "168398", grams: 164, amount: "2 cups frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "169291", grams: 300, amount: "2 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170027", grams: 340, amount: "2 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "171265", grams: 366, amount: "1½ cups whole milk", buy: [64, "fl oz ounce"], shop: "whole milk" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" }
    ]
  },
  {
    id: "recipe-lentil-sweet-potato-kale-bowl",
    name: "Lentil & Sweet Potato Bowl with Kale",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 30,
    blurb: "Roasted sweet potato and earthy lentils over tender kale with sweet onion and toasted almonds.",
    steps: [
      "Heat the oven to 425°F (220°C). Toss the diced sweet potato and sliced onion with half the olive oil, salt and pepper and roast for 20–25 minutes, until tender and browned.",
      "Meanwhile, warm the remaining olive oil in a large skillet over medium heat and cook the shredded kale with a pinch of salt for 3–4 minutes, until wilted and tender.",
      "Divide the kale between bowls and top with the lentils, sweet potato and onion. Toast the almonds, chop them and scatter over the top."
    ],
    ingredients: [
      { item: "168482", grams: 300, amount: "2 medium sweet potatoes", buy: [2, "each"], shop: "sweet potatoes" },
      { item: "172421", grams: 297, amount: "1½ cups cooked lentils", buy: [1, "lb"], shop: "lentils" },
      { item: "168421", grams: 201, amount: "3 cups chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-loaded-baked-potato-broccoli-cheddar",
    name: "Loaded Baked Potato with Broccoli & Cheddar",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 50,
    blurb: "Fluffy baked potatoes piled with steamed broccoli, cheddar and cool Greek yogurt.",
    steps: [
      "Heat the oven to 425°F (220°C). Prick the potatoes, rub with the olive oil and salt and bake for 40–45 minutes, until soft inside and crisp outside.",
      "Meanwhile, steam or boil the broccoli florets for 4–5 minutes, until tender, then drain and chop roughly.",
      "Split the potatoes, fluff the insides with a fork and top with the broccoli, cheddar and Greek yogurt. Return to the oven for 2–3 minutes to melt the cheese and season with black pepper."
    ],
    ingredients: [
      { item: "170027", grams: 340, amount: "2 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "170379", grams: 182, amount: "2 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "328637", grams: 37, amount: "⅓ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171413", grams: 7, amount: "½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-turkey-apple-cheddar-wrap",
    name: "Turkey, Apple & Cheddar Wrap",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 10,
    blurb: "A soft tortilla wrap with browned ground turkey, crisp apple, cheddar, spinach and a Greek yogurt spread.",
    steps: [
      "Season the ground turkey with salt and pepper and cook in a skillet over medium-high heat for 6–8 minutes, breaking it up, until browned and cooked through.",
      "Mix the Greek yogurt with a pinch of salt and pepper and spread it over the tortillas.",
      "Fill the tortillas with the spinach, turkey, thin apple slices and cheddar, roll up tightly and cut in half."
    ],
    ingredients: [
      { item: "167535", grams: 84, amount: "2 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "172850", grams: 170, amount: "6 oz ground turkey (93% lean)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "171688", grams: 182, amount: "1 medium apple", buy: [3, "lb bag"], shop: "apples" },
      { item: "328637", grams: 28, amount: "¼ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" }
    ]
  },
  {
    id: "recipe-tuna-potato-egg-green-bean-salad",
    name: "Tuna, Potato & Egg Salad with Green Beans",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 30,
    blurb: "A hearty salad of flaky tuna, potato chunks, green beans, tomatoes and jammy boiled eggs in olive oil.",
    steps: [
      "Boil the potatoes in salted water for 15–18 minutes, adding the green beans for the last 4 minutes. Drain and cool under cold water, then cut the potatoes into chunks.",
      "Boil the eggs for 9 minutes, cool them in cold water and peel. Cut into quarters.",
      "Arrange the potatoes, green beans, tomatoes and flaked tuna on a platter, top with the egg and drizzle with the olive oil. Season with salt and pepper."
    ],
    ingredients: [
      { item: "334194", grams: 230, amount: "2 cans (3 oz each) tuna in water, drained", buy: [5, "oz can"], shop: "canned tuna in water" },
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "169961", grams: 300, amount: "3 cups green beans", buy: [1, "lb"], shop: "green beans" },
      { item: "170457", grams: 200, amount: "2 medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "171287", grams: 150, amount: "3 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-turkey-barley-soup",
    name: "Turkey & Barley Soup",
    mealType: "Lunch",
    servings: 4,
    timeMinutes: 35,
    blurb: "A hearty tomato-based soup with ground turkey, pearl barley, carrots and spinach.",
    steps: [
      "Heat a large pot over medium-high heat and cook the ground turkey for 5–6 minutes, breaking it up, until browned. Add the chopped onion and carrots and cook for 4 minutes.",
      "Stir in the tomato sauce, barley and 4 cups water, season with salt and pepper and simmer for 15–18 minutes, until the barley and carrots are tender.",
      "Stir in the spinach until wilted, taste and adjust the seasoning, and serve."
    ],
    ingredients: [
      { item: "172850", grams: 227, amount: "8 oz ground turkey (93% lean)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "170285", grams: 236, amount: "1½ cups cooked pearl barley", buy: [1, "lb"], shop: "pearl barley" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170393", grams: 122, amount: "2 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" }
    ]
  },
  {
    id: "recipe-chicken-broccoli-cashew-rice-bowl",
    name: "Chicken, Broccoli & Cashew Rice Bowl",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 20,
    blurb: "Seared chicken, broccoli and carrots with toasted cashews over brown rice.",
    steps: [
      "Cut the chicken into bite-size pieces and season with salt and pepper. Heat the olive oil in a large skillet over medium-high heat and cook the chicken for 5–6 minutes, until golden and cooked through.",
      "Add the broccoli florets and sliced carrots with 2 tbsp water, cover and cook for 4–5 minutes, until crisp-tender.",
      "Stir in the brown rice and cashews, season with salt and black pepper and serve."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "169704", grams: 390, amount: "2 cups cooked brown rice", buy: [1, "lb"], shop: "brown rice" },
      { item: "170379", grams: 273, amount: "3 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "170393", grams: 122, amount: "2 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "170162", grams: 27, amount: "3 tbsp chopped cashews", buy: [8, "oz"], shop: "cashews" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-minestrone-style-pasta-bean-soup",
    name: "Minestrone-Style Pasta & Bean Soup",
    mealType: "Lunch",
    servings: 4,
    timeMinutes: 35,
    blurb: "A tomatoey soup packed with small pasta, kidney beans, zucchini and green beans, finished with parmesan.",
    steps: [
      "Heat the olive oil in a large pot over medium heat and cook the chopped onion for 4 minutes. Add the diced zucchini and green beans and cook for 3 minutes.",
      "Stir in the tomato sauce, pasta and 5 cups water, season with salt and pepper and simmer for 10–12 minutes, until the pasta and vegetables are tender.",
      "Add the kidney beans and cook for 3 minutes more. Taste, adjust the seasoning and serve topped with the parmesan."
    ],
    ingredients: [
      { item: "169736", grams: 85, amount: "3 oz dry pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "175194", grams: 266, amount: "1½ cups canned kidney beans, drained", buy: [15, "oz can"], shop: "kidney beans" },
      { item: "169291", grams: 300, amount: "2 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170054", grams: 490, amount: "2 cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "169961", grams: 200, amount: "2 cups green beans", buy: [1, "lb"], shop: "green beans" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "171247", grams: 10, amount: "2 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-chicken-pepper-quesadillas",
    name: "Chicken & Pepper Quesadillas",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Crisp tortillas filled with chicken, green pepper, onion and stretchy mozzarella, cut into shareable wedges.",
    steps: [
      "Cook the chicken breast in a skillet for 5–6 minutes per side, until cooked through. Rest, then cut into thin strips.",
      "Cook the sliced pepper and onion in the olive oil for 4 minutes. Wipe the pan, then layer half of each tortilla with mozzarella, chicken, pepper and onion and fold over.",
      "Toast the quesadillas for 2–3 minutes per side, until golden and melty. Cut into wedges and serve."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "167535", grams: 84, amount: "2 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "170847", grams: 56, amount: "½ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "170427", grams: 119, amount: "1 medium green bell pepper", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-salmon-barley-spinach-bowl",
    name: "Salmon & Barley Bowl with Spinach",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Warm pearl barley tossed with flaky salmon, spinach, olive oil, lemon and parmesan.",
    steps: [
      "Heat the barley in a saucepan with 2 tbsp water for 3 minutes, until steaming. Fold in the spinach until wilted.",
      "Stir in the lemon juice, the olive oil, the parmesan and a good grinding of black pepper.",
      "Flake the salmon, fold it in gently and serve with a little extra parmesan on top."
    ],
    ingredients: [
      { item: "175175", grams: 145, amount: "1 can (5 oz) canned salmon, drained", buy: [6, "oz can"], shop: "canned salmon" },
      { item: "170285", grams: 392, amount: "2½ cups cooked pearl barley", buy: [1, "lb"], shop: "pearl barley" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171247", grams: 10, amount: "2 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-roasted-pepper-couscous-chickpeas",
    name: "Roasted Pepper Couscous Salad with Chickpeas",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 25,
    blurb: "Fluffy couscous with roasted green pepper and onion, chickpeas, cucumber and a lemon olive oil dressing.",
    steps: [
      "Heat the oven to 425°F (220°C). Toss the sliced pepper and onion with half the olive oil and roast for 15–18 minutes, until soft and lightly charred.",
      "Whisk the remaining olive oil with the lemon juice, salt and pepper in a large bowl.",
      "Fold in the couscous, chickpeas, diced cucumber and the roasted vegetables. Taste, adjust the seasoning and serve warm or cold."
    ],
    ingredients: [
      { item: "173757", grams: 246, amount: "1½ cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "169700", grams: 314, amount: "2 cups cooked couscous", buy: [1, "lb"], shop: "couscous" },
      { item: "170427", grams: 238, amount: "2 medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "168409", grams: 100, amount: "½ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-pork-apple-spinach-salad-almonds",
    name: "Pork, Apple & Spinach Salad with Almonds",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 25,
    blurb: "Seared pork tenderloin with crisp apple, baby spinach and toasted almonds in a lemony dressing.",
    steps: [
      "Cut the pork into thin medallions and season with salt and pepper. Heat half the olive oil in a skillet over medium-high heat and cook for 2–3 minutes per side, until just cooked through.",
      "Toast the almonds in a dry pan for 2 minutes, then chop roughly. Core and thinly slice the apples.",
      "Whisk the remaining olive oil with the lemon juice and a pinch of salt. Toss the spinach, apple and pork with the dressing and scatter with the almonds."
    ],
    ingredients: [
      { item: "168249", grams: 360, amount: "6 raw pork tenderloin medallions", buy: [1, "lb"], shop: "pork tenderloin" },
      { item: "171688", grams: 364, amount: "2 medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "168462", grams: 180, amount: "6 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170567", grams: 27, amount: "3 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-chicken-salad-stuffed-avocados",
    name: "Chicken Salad Stuffed Avocados",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Creamy chicken salad with cottage cheese, cucumber, tomato and crunchy almonds spooned into avocado halves.",
    steps: [
      "Season the chicken with salt and pepper and cook in a skillet over medium-high heat for 5–6 minutes per side, until cooked through. Rest, then chop into small cubes.",
      "Mix the chicken with the cottage cheese, diced cucumber, chopped tomato and toasted almonds. Season with salt and black pepper.",
      "Halve and pit the avocados, spoon the chicken salad into the hollows and serve straight away."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "171705", grams: 300, amount: "2 medium avocados", buy: [1, "each"], shop: "avocado" },
      { item: "172182", grams: 74, amount: "⅓ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" }
    ]
  },
  {
    id: "recipe-grilled-cheddar-tomato-onion-sandwich",
    name: "Grilled Cheddar, Tomato & Onion Sandwich",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Golden toasted sandwiches filled with cheddar, sweet onion, tomato and spinach.",
    steps: [
      "Thinly slice the onion and tomato. Melt half the butter in a skillet over medium heat and cook the onion for 4–5 minutes, until soft.",
      "Spread a little butter on one side of each bread slice. Build two sandwiches with the cheddar, spinach, tomato and onion, buttered sides facing out.",
      "Toast in the skillet for 2–3 minutes per side, pressing lightly, until golden and the cheese has melted. Cut in half and serve."
    ],
    ingredients: [
      { item: "172688", grams: 112, amount: "4 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "170457", grams: 200, amount: "2 medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-roasted-veg-chickpea-plate-hummus",
    name: "Roasted Veg & Chickpea Plate with Hummus",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 25,
    blurb: "Roasted zucchini and green pepper with warm chickpeas, toast and a scoop of hummus.",
    steps: [
      "Heat the oven to 425°F (220°C). Toss the sliced zucchini and bell pepper with the olive oil, salt and pepper and roast for 15–18 minutes, until tender and browned at the edges.",
      "Warm the chickpeas in a small pan with a pinch of salt and a splash of water.",
      "Toast the bread, then arrange it on plates with the roasted vegetables, chickpeas and a generous spoonful of hummus."
    ],
    ingredients: [
      { item: "169291", grams: 300, amount: "2 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170427", grams: 119, amount: "1 medium green bell pepper", buy: [1, "each"], shop: "green bell pepper" },
      { item: "173757", grams: 246, amount: "1½ cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "321358", grams: 123, amount: "½ cups hummus", buy: [10, "oz container"], shop: "hummus" },
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-crispy-haddock-sandwich-slaw",
    name: "Crispy Haddock Sandwich with Slaw",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 20,
    blurb: "Golden pan-fried haddock fillets layered on toasted white bread with a creamy cabbage slaw and tomato.",
    steps: [
      "Pat the haddock dry and season with salt and pepper. Heat the olive oil in a skillet over medium-high heat and cook the fillets for 3–4 minutes per side, until golden and flaky.",
      "Toss the shredded cabbage with the Greek yogurt and lemon juice. Season with salt and pepper.",
      "Toast the bread, then build two sandwiches with the slaw, haddock and sliced tomato. Cut in half and serve."
    ],
    ingredients: [
      { item: "171964", grams: 300, amount: "2 raw haddock fillets (about 5 oz each)", buy: [1, "lb"], shop: "haddock fillet" },
      { item: "174924", grams: 112, amount: "4 slices white bread", buy: [1, "package"], shop: "white bread" },
      { item: "169975", grams: 178, amount: "2 cups shredded cabbage", buy: [1, "head"], shop: "cabbage" },
      { item: "330137", grams: 81, amount: "⅓ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-tempeh-apple-kale-walnut-salad",
    name: "Tempeh, Apple & Kale Salad with Walnuts",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 20,
    blurb: "Golden tempeh, massaged kale, crisp apple and toasted walnuts in a maple lemon dressing.",
    steps: [
      "Whisk the olive oil, lemon juice and maple syrup in a large bowl. Add the chopped kale and toss for 1 minute, until glossy and slightly softened.",
      "Cut the tempeh into cubes and season with salt and pepper. Cook in a skillet over medium-high heat for 5–6 minutes, turning, until golden on all sides.",
      "Slice the apples. Add the tempeh, apples and walnuts to the kale, toss gently and serve."
    ],
    ingredients: [
      { item: "174272", grams: 227, amount: "8 oz tempeh", buy: [8, "oz"], shop: "tempeh" },
      { item: "168421", grams: 335, amount: "5 cups chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "171688", grams: 364, amount: "2 medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "170187", grams: 22, amount: "3 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-ground-chicken-taco-salad",
    name: "Ground Chicken Taco Salad",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 20,
    blurb: "A loaded taco salad with warm ground chicken, cheddar, avocado, tomato and a cool Greek yogurt dressing.",
    steps: [
      "Heat a large skillet over medium-high heat. Add the ground chicken and cook for 6–7 minutes, breaking it up, until browned and cooked through. Season with salt and pepper.",
      "Whisk the Greek yogurt with 1 tbsp water and a pinch of salt and pepper to make a dressing.",
      "Toss the chopped romaine, diced tomatoes and sliced onion in a large bowl. Top with the warm chicken, avocado and cheddar, drizzle with the dressing and serve."
    ],
    ingredients: [
      { item: "171116", grams: 340, amount: "12 oz ground chicken", buy: [1, "lb"], shop: "ground chicken" },
      { item: "2346389", grams: 235, amount: "5 cups chopped romaine lettuce", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "170457", grams: 200, amount: "2 medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171705", grams: 150, amount: "1 medium avocado", buy: [1, "each"], shop: "avocado" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "330137", grams: 81, amount: "⅓ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" }
    ]
  },
  {
    id: "recipe-egg-salad-soft-white-bread",
    name: "Egg Salad on Soft White Bread",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Classic egg salad with Greek yogurt, cucumber and lemon piled onto soft white bread with baby spinach.",
    steps: [
      "Boil the eggs for 9 minutes, then cool in cold water, peel and chop.",
      "Mix the eggs with the Greek yogurt, lemon juice and diced cucumber. Season with salt and black pepper.",
      "Spread over half the bread slices, top with the spinach and the remaining bread and cut in half."
    ],
    ingredients: [
      { item: "171287", grams: 200, amount: "4 large eggs", buy: [12, "large"], shop: "eggs" },
      { item: "174924", grams: 112, amount: "4 slices white bread", buy: [1, "package"], shop: "white bread" },
      { item: "330137", grams: 81, amount: "⅓ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-beef-broccoli-brown-rice-bowl",
    name: "Beef & Broccoli Brown Rice Bowl",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 20,
    blurb: "A hearty bowl of ground beef, frozen broccoli and brown rice with sweet onion.",
    steps: [
      "Melt the butter in a large skillet over medium-high heat. Add the ground beef and chopped onion and cook for 6–7 minutes, breaking up the meat, until browned. Season with salt and pepper.",
      "Add the frozen broccoli and 3 tbsp water, cover and cook for 5–6 minutes, until tender.",
      "Stir in the brown rice, cook for 2–3 minutes more, until hot, then taste, adjust the seasoning and serve."
    ],
    ingredients: [
      { item: "2514743", grams: 284, amount: "10 oz ground beef (90% lean)", buy: [1, "lb"], shop: "ground beef 90% lean" },
      { item: "169968", grams: 276, amount: "3 cups frozen broccoli florets", buy: [12, "oz bag"], shop: "frozen broccoli" },
      { item: "169704", grams: 585, amount: "3 cups cooked brown rice", buy: [1, "lb"], shop: "brown rice" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-creamy-lemon-chicken-wraps",
    name: "Creamy Lemon Chicken Wraps",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "Soft tortillas filled with lemony chicken, crisp romaine, cucumber and tomato with a creamy yogurt sauce.",
    steps: [
      "Season the chicken with salt and pepper. Cook in a skillet over medium-high heat for 5–6 minutes per side, until cooked through. Rest, then slice into strips.",
      "Mix the Greek yogurt with the lemon juice and a pinch of salt to make a quick sauce.",
      "Warm the tortillas, spread with the sauce and fill with the romaine, cucumber, tomato and chicken. Roll up tightly and serve."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "167535", grams: 84, amount: "2 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "170903", grams: 81, amount: "⅓ cups plain lowfat Greek yogurt", buy: [32, "oz container"], shop: "plain lowfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "2346389", grams: 94, amount: "2 cups chopped romaine lettuce", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" }
    ]
  },
  {
    id: "recipe-baked-sweet-potatoes-lentils-spinach",
    name: "Baked Sweet Potatoes with Lentils & Spinach",
    mealType: "Lunch",
    servings: 3,
    timeMinutes: 45,
    blurb: "Fluffy baked sweet potatoes split and topped with lemony lentils, spinach and grated parmesan.",
    steps: [
      "Heat the oven to 400°F (200°C). Prick the sweet potatoes, rub with half the olive oil and bake for 40–45 minutes, until soft.",
      "Meanwhile, warm the lentils with the spinach and lemon juice in a small pan for 4–5 minutes, until hot. Season with salt and pepper.",
      "Split the sweet potatoes, pile in the lentils and spinach, drizzle with the remaining olive oil and scatter with the parmesan."
    ],
    ingredients: [
      { item: "168482", grams: 450, amount: "3 medium sweet potatoes", buy: [2, "each"], shop: "sweet potatoes" },
      { item: "172421", grams: 297, amount: "1½ cups cooked lentils", buy: [1, "lb"], shop: "lentils" },
      { item: "169287", grams: 142, amount: "1½ cups frozen spinach, thawed and squeezed dry", buy: [10, "oz bag"], shop: "frozen spinach" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171247", grams: 20, amount: "4 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-chicken-waldorf-salad",
    name: "Crisp Chicken Waldorf Salad",
    mealType: "Lunch",
    servings: 2,
    timeMinutes: 15,
    blurb: "A crisp salad of chicken, grapes, apple and walnuts in a creamy lemon Greek yogurt dressing.",
    steps: [
      "Season the chicken with salt and pepper and cook in a skillet over medium-high heat for 5–6 minutes per side, until cooked through. Rest, then cut into bite-size pieces.",
      "Whisk the Greek yogurt with the lemon juice and a pinch of salt in a large bowl. Add the chopped romaine, diced apple, halved grapes and walnuts and toss.",
      "Fold in the chicken and serve."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "2346389", grams: 141, amount: "3 cups chopped romaine lettuce", buy: [1, "head"], shop: "romaine lettuce" },
      { item: "171688", grams: 182, amount: "1 medium apple", buy: [3, "lb bag"], shop: "apples" },
      { item: "174683", grams: 151, amount: "1 cup grapes", buy: [1, "lb"], shop: "grapes" },
      { item: "170187", grams: 15, amount: "2 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "330137", grams: 81, amount: "⅓ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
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
  {
    id: "recipe-chicken-potato-curry-skillet",
    name: "Chicken & Potato Curry-Style Skillet",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 35,
    blurb: "Tender chicken and potatoes simmered in a spiced tomato-yogurt sauce with spinach.",
    steps: [
      "Cut the chicken into chunks and season with salt and pepper. Heat the olive oil in a deep skillet over medium-high heat and brown the chicken for 4 minutes. Set aside.",
      "Cook the diced onion and potato cubes in the same pan for 5 minutes. Stir in the tomato sauce, 1 cup water and a pinch of curry powder or turmeric, then cover and simmer for 12 minutes, until the potato is tender.",
      "Return the chicken and cook for 4 minutes, until cooked through. Fold in the spinach and Greek yogurt and season to taste."
    ],
    ingredients: [
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "170027", grams: 340, amount: "2 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "170054", grams: 368, amount: "1½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" }
    ]
  },
  {
    id: "recipe-creamy-salmon-potato-chowder",
    name: "Creamy Salmon & Potato Chowder",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 35,
    blurb: "A cozy milk-based chowder with canned salmon, potatoes, corn and sweet onion.",
    steps: [
      "Melt the butter in a large pot over medium heat and cook the chopped onion for 4 minutes, until soft.",
      "Add the diced potatoes, corn and 2 cups water, bring to a simmer and cook for 12–15 minutes, until the potatoes are tender.",
      "Stir in the milk and flaked salmon and heat gently for 4 minutes without boiling. Season with salt and plenty of black pepper."
    ],
    ingredients: [
      { item: "175175", grams: 290, amount: "2 cans (5 oz each) canned salmon, drained", buy: [6, "oz can"], shop: "canned salmon" },
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "168398", grams: 82, amount: "1 cup frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "171265", grams: 488, amount: "2 cups whole milk", buy: [64, "fl oz ounce"], shop: "whole milk" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" }
    ]
  },
  {
    id: "recipe-beef-cabbage-potato-skillet",
    name: "Beef & Cabbage Skillet with Potatoes",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 35,
    blurb: "Browned ground beef with potatoes, cabbage, onion and tomato — a hearty one-pan supper.",
    steps: [
      "Crumble the beef into a large skillet over medium-high heat and cook for 5 minutes, until browned. Drain off excess fat.",
      "Add the diced onion and potato and cook for 6 minutes, stirring. Stir in the shredded cabbage, tomato sauce and ½ cup water.",
      "Cover and cook for 12–15 minutes, stirring now and then, until the potatoes are tender. Season with salt and pepper."
    ],
    ingredients: [
      { item: "171796", grams: 227, amount: "8 oz ground beef (85% lean)", buy: [1, "lb"], shop: "ground beef 85% lean" },
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "169975", grams: 267, amount: "3 cups shredded cabbage", buy: [1, "head"], shop: "cabbage" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170054", grams: 122, amount: "½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" }
    ]
  },
  {
    id: "recipe-garlicky-shrimp-couscous-skillet",
    name: "Garlicky Shrimp Couscous Skillet",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 20,
    blurb: "Shrimp seared in butter with zucchini and tomato, served over fluffy couscous.",
    steps: [
      "Season the shrimp with salt, pepper and a pinch of garlic powder or paprika. Melt half the butter in a skillet over medium-high heat and cook the shrimp for 2 minutes per side, until pink. Set aside.",
      "Add the remaining butter, the diced zucchini and chopped tomato and cook for 4 minutes. Stir in the couscous and lemon juice and warm through.",
      "Return the shrimp, toss gently and serve."
    ],
    ingredients: [
      { item: "174210", grams: 227, amount: "8 oz raw shrimp, peeled", buy: [1, "lb"], shop: "raw shrimp" },
      { item: "169700", grams: 314, amount: "2 cups cooked couscous", buy: [1, "lb"], shop: "couscous" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-chicken-spinach-stuffed-sweet-potatoes",
    name: "Chicken & Spinach Stuffed Sweet Potatoes",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 45,
    blurb: "Baked sweet potatoes split and filled with chicken, spinach and melted cheddar, with cool yogurt.",
    steps: [
      "Heat the oven to 400°F (200°C). Prick the sweet potatoes and bake for 35–40 minutes, until soft. Heat the olive oil in a skillet and cook the chicken breast for 5–6 minutes per side; rest, then shred.",
      "Wilt the spinach in the same pan. Stir in the shredded chicken and half the cheddar and season with salt and pepper.",
      "Split the sweet potatoes, fill with the chicken mixture, top with the remaining cheddar and return to the oven for 4 minutes. Serve with the Greek yogurt."
    ],
    ingredients: [
      { item: "168482", grams: 450, amount: "3 medium sweet potatoes", buy: [2, "each"], shop: "sweet potatoes" },
      { item: "171077", grams: 170, amount: "1 boneless skinless chicken breast (about 6 oz)", buy: [1, "lb"], shop: "boneless skinless chicken breast" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-turkey-broccoli-rice-bake",
    name: "Turkey & Broccoli Rice Bake",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 40,
    blurb: "Ground turkey, broccoli and rice baked in a light cheese sauce with a parmesan top.",
    steps: [
      "Heat the oven to 400°F (200°C). Brown the ground turkey in a skillet for 5 minutes, breaking it up, then stir in the chopped onion and broccoli florets and cook for 3 minutes.",
      "Stir in the rice, milk and half the cheddar and season with salt and pepper. Spread in a baking dish.",
      "Top with the remaining cheddar, dot with the butter and bake for 20–25 minutes, until bubbling and golden."
    ],
    ingredients: [
      { item: "172850", grams: 227, amount: "8 oz ground turkey (93% lean)", buy: [1, "lb"], shop: "ground turkey" },
      { item: "170379", grams: 364, amount: "4 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "168878", grams: 585, amount: "3 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "171265", grams: 244, amount: "1 cup whole milk", buy: [64, "fl oz ounce"], shop: "whole milk" },
      { item: "328637", grams: 56, amount: "½ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-pork-pineapple-rice-bowl",
    name: "Pork & Pineapple Stir-Fry with Rice",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 20,
    blurb: "Golden pork strips with sweet pineapple and bell pepper over rice.",
    steps: [
      "Cut the pork tenderloin into thin strips and season with salt and pepper. Heat the olive oil in a large skillet over high heat and cook the pork for 4 minutes, until browned.",
      "Add the diced bell pepper and pineapple chunks and cook for 4–5 minutes, until the pepper is tender and the pineapple is lightly caramelized.",
      "Squeeze over the lemon juice, season with salt and pepper and serve over the warm rice."
    ],
    ingredients: [
      { item: "168249", grams: 227, amount: "8 oz pork tenderloin", buy: [1, "lb"], shop: "pork tenderloin" },
      { item: "169124", grams: 165, amount: "1 cup pineapple chunks", buy: [1, "each"], shop: "pineapple" },
      { item: "170427", grams: 60, amount: "½ medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" },
      { item: "168878", grams: 390, amount: "2 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-peanut-noodles-tofu-cucumber",
    name: "Peanut Noodles with Tofu & Cucumber",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 20,
    blurb: "Chewy noodles coated in a creamy peanut-lemon sauce with crisp cucumber and warm tofu.",
    steps: [
      "Cook the pasta in salted water until just tender, then drain and rinse briefly under warm water.",
      "Whisk the peanut butter with the lemon juice and 4–5 tbsp warm water until smooth and pourable. Season with salt and a pinch of red pepper flakes if you like.",
      "Pat the tofu dry, cut it into cubes and warm it in a non-stick pan for 3 minutes. Toss the noodles with the sauce, split between two bowls and top with the tofu and sliced cucumber."
    ],
    ingredients: [
      { item: "172475", grams: 227, amount: "8 oz firm tofu", buy: [16, "oz"], shop: "firm tofu" },
      { item: "169737", grams: 420, amount: "3 cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "324860", grams: 48, amount: "3 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "168409", grams: 100, amount: "½ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-ground-chicken-pasta-zucchini-mozzarella",
    name: "Ground Chicken Pasta with Zucchini & Mozzarella",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 30,
    blurb: "Short pasta tossed with browned ground chicken, zucchini, green pepper and tomato sauce under melted mozzarella.",
    steps: [
      "Heat the olive oil in a large skillet over medium-high heat. Cook the ground chicken for 5–6 minutes, breaking it up, until browned. Season with salt and pepper.",
      "Add the diced zucchini and bell pepper and cook for 4 minutes. Stir in the tomato sauce and cooked pasta and simmer for 3 minutes.",
      "Scatter the mozzarella over the top, cover and cook for 2 minutes, until melted. Serve straight from the pan."
    ],
    ingredients: [
      { item: "171116", grams: 284, amount: "10 oz ground chicken", buy: [1, "lb"], shop: "ground chicken" },
      { item: "169737", grams: 420, amount: "3 cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "170054", grams: 368, amount: "1½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170427", grams: 60, amount: "½ medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170847", grams: 56, amount: "½ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-haddock-barley-tomato-spinach",
    name: "Haddock with Pearl Barley & Spinach",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 30,
    blurb: "Flaky haddock steamed over pearl barley in a light tomato sauce with wilted spinach.",
    steps: [
      "Heat the olive oil in a deep skillet over medium heat and cook the chopped onion for 4 minutes, until soft.",
      "Stir in the tomato sauce, barley and 1 cup water and simmer for 5 minutes. Season the haddock with salt and pepper, lay it on top, cover and cook for 6–8 minutes, until the fish flakes easily.",
      "Fold in the spinach until wilted, season with black pepper and serve."
    ],
    ingredients: [
      { item: "171964", grams: 300, amount: "2 raw haddock fillets (about 5 oz each)", buy: [1, "lb"], shop: "haddock fillet" },
      { item: "170285", grams: 236, amount: "1½ cups cooked pearl barley", buy: [1, "lb"], shop: "pearl barley" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-tempeh-cabbage-rye-melt",
    name: "Tempeh & Cabbage Rye Melt",
    mealType: "Dinner",
    servings: 2,
    timeMinutes: 20,
    blurb: "Crispy tempeh and lemony cabbage piled onto rye toast under melted mozzarella.",
    steps: [
      "Heat half the olive oil in a skillet over medium heat. Crumble in the tempeh and cook for 6–8 minutes, stirring, until golden and crisp at the edges.",
      "Toss the shredded cabbage with the lemon juice and remaining olive oil. Toast the rye bread.",
      "Pile the tempeh and cabbage onto two toast slices, top with the mozzarella and close with the remaining toast. Return to the pan for 2 minutes, until the cheese melts."
    ],
    ingredients: [
      { item: "174272", grams: 170, amount: "6 oz tempeh", buy: [8, "oz"], shop: "tempeh" },
      { item: "172684", grams: 128, amount: "4 slices rye bread", buy: [1, "package"], shop: "rye bread" },
      { item: "169975", grams: 178, amount: "2 cups shredded cabbage", buy: [1, "head"], shop: "cabbage" },
      { item: "170847", grams: 56, amount: "½ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-roasted-cauliflower-potato-yogurt-tray",
    name: "Roasted Cauliflower & Potato Tray with Yogurt",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 40,
    blurb: "Golden roasted cauliflower and potato chunks with a lemony? no — with a cool yogurt drizzle and toasted almonds.",
    steps: [
      "Heat the oven to 425°F (220°C). Cut the cauliflower into florets and the potatoes into bite-size chunks. Toss with half the olive oil, salt and pepper on a large sheet pan.",
      "Roast for 30–35 minutes, turning once, until tender and golden at the edges.",
      "Stir the yogurt with a pinch of salt and a splash of water until pourable. Toast the almonds, chop them, and serve the vegetables with the yogurt drizzled over and the almonds scattered on top."
    ],
    ingredients: [
      { item: "169986", grams: 590, amount: "1 small head cauliflower", buy: [1, "head"], shop: "cauliflower" },
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "330137", grams: 184, amount: "¾ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171413", grams: 27, amount: "2 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170567", grams: 27, amount: "3 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-cod-vegetable-tray-yogurt",
    name: "Cod & Roasted Vegetable Tray with Yogurt",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 40,
    blurb: "Cod fillets roasted over potatoes and mixed vegetables, served with a cool lemon? no — with a cool yogurt sauce and black pepper.",
    steps: [
      "Heat the oven to 425°F (220°C). Toss the potato chunks and mixed vegetables with half the olive oil, salt and pepper on a large sheet pan. Roast for 20 minutes.",
      "Pat the cod dry, rub with the remaining oil and season. Nestle the fillets among the vegetables and roast for 10–12 minutes more, until the fish flakes easily.",
      "Stir the yogurt with a pinch of salt and a squeeze of lemon, if you like, and spoon it over the tray. Finish with plenty of black pepper."
    ],
    ingredients: [
      { item: "174191", grams: 300, amount: "2 raw cod fillets (about 5 oz each)", buy: [1, "lb"], shop: "cod fillet" },
      { item: "170472", grams: 225, amount: "3 cups frozen mixed vegetables", buy: [16, "oz bag"], shop: "frozen mixed vegetables" },
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-shrimp-enchilada-style-bake",
    name: "Shrimp Enchilada-Style Bake",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 40,
    blurb: "A bubbling bake of tortillas layered with shrimp, zucchini, onion and tomato sauce under melted mozzarella.",
    steps: [
      "Heat the oven to 400°F (200°C). Heat the olive oil in a skillet over medium heat and cook the chopped onion and diced zucchini for 4 minutes. Add the shrimp and cook for 2 minutes, until just pink.",
      "Stir in the tomato sauce and simmer for 2 minutes. Tear the tortillas into pieces and layer half in a baking dish, add the shrimp mixture, then the rest of the tortillas and the mozzarella.",
      "Bake for 18–20 minutes, until bubbling and golden. Rest for 5 minutes, cut into portions and serve with a spoonful of Greek yogurt."
    ],
    ingredients: [
      { item: "174210", grams: 284, amount: "10 oz raw shrimp, peeled", buy: [1, "lb"], shop: "raw shrimp" },
      { item: "167535", grams: 168, amount: "4 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "170054", grams: 368, amount: "1½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170847", grams: 85, amount: "¾ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" }
    ]
  },
  {
    id: "recipe-chicken-drumstick-pepper-rice-tray",
    name: "Baked Chicken Drumsticks with Peppers & Rice",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 50,
    blurb: "Crisp-skinned drumsticks baked with green pepper, onion and tomato over rice.",
    steps: [
      "Heat the oven to 425°F (220°C). Rub the drumsticks with half the olive oil, salt, pepper and a pinch of paprika and arrange in a baking dish.",
      "Toss the sliced pepper and onion with the remaining oil and scatter around the chicken. Roast for 35–40 minutes, until the chicken is cooked through and golden.",
      "Warm the rice and tomato sauce in a saucepan, spoon onto plates and top with the chicken and roasted vegetables."
    ],
    ingredients: [
      { item: "173614", grams: 570, amount: "6 raw chicken drumsticks", buy: [2, "lb"], shop: "chicken drumsticks" },
      { item: "168878", grams: 585, amount: "3 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170427", grams: 119, amount: "1 medium green bell pepper", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-black-bean-sweet-potato-tacos",
    name: "Roasted Sweet Potato & Black Bean Tacos",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 30,
    blurb: "Soft tortillas filled with roasted sweet potato, black beans, avocado and a spoonful of Greek yogurt.",
    steps: [
      "Heat the oven to 425°F (220°C). Toss the diced sweet potato with the olive oil, salt and a pinch of chili powder or paprika and roast for 20–22 minutes, until tender.",
      "Warm the black beans in a small pan and warm the tortillas in a dry skillet for 20 seconds per side.",
      "Fill the tortillas with the sweet potato, beans, sliced avocado and Greek yogurt. Squeeze over a little lemon and serve."
    ],
    ingredients: [
      { item: "168482", grams: 300, amount: "2 medium sweet potatoes", buy: [2, "each"], shop: "sweet potatoes" },
      { item: "173735", grams: 172, amount: "1 cup canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "167535", grams: 252, amount: "6 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "171705", grams: 150, amount: "1 medium avocado", buy: [1, "each"], shop: "avocado" },
      { item: "330137", grams: 81, amount: "⅓ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 15, amount: "¼ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-lemon-haddock-corn-cob-zucchini",
    name: "Lemon Haddock with Corn on the Cob & Zucchini",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 25,
    blurb: "Flaky haddock fillets pan-seared in butter with lemony zucchini and sweet corn on the cob.",
    steps: [
      "Boil the corn in a large pot of salted water for 6–8 minutes, until tender. Drain well.",
      "Meanwhile, slice the zucchini into half-moons. Melt the butter in a large skillet over medium-high heat and cook the zucchini for 4–5 minutes, until golden.",
      "Push the zucchini to one side of the pan, add the haddock and cook for 3–4 minutes per side, until opaque and flaky. Squeeze over the lemon and serve with the corn."
    ],
    ingredients: [
      { item: "171964", grams: 450, amount: "3 raw haddock fillets (about 5 oz each)", buy: [1, "lb"], shop: "haddock fillet" },
      { item: "169998", grams: 270, amount: "3 ears corn on the cob", buy: [4, "ears"], shop: "corn on the cob" },
      { item: "169291", grams: 300, amount: "2 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-pork-tenderloin-cherry-maple-glaze",
    name: "Pork Tenderloin with Cherry Maple Glaze",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 30,
    blurb: "Seared pork tenderloin glazed with cherries, maple and lemon, served over brown rice.",
    steps: [
      "Season the pork with salt and pepper. Heat the olive oil in a skillet over medium-high heat and sear the pork for 5–6 minutes, turning, until browned on all sides. Transfer to a plate.",
      "Add the butter, pitted cherries, maple syrup and lemon juice to the pan. Simmer for 3–4 minutes, crushing some of the cherries, until syrupy.",
      "Return the pork to the pan and cook for 3–4 minutes more, spooning the sauce over, until just cooked through.",
      "Rest the pork for 5 minutes, then slice and serve over the brown rice with the cherry glaze spooned on top."
    ],
    ingredients: [
      { item: "168249", grams: 340, amount: "12 oz pork tenderloin", buy: [1, "lb"], shop: "pork tenderloin" },
      { item: "171719", grams: 231, amount: "1½ cups pitted cherries", buy: [1, "lb"], shop: "cherries" },
      { item: "169661", grams: 40, amount: "2 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169704", grams: 390, amount: "2 cups cooked brown rice", buy: [1, "lb"], shop: "brown rice" }
    ]
  },
  {
    id: "recipe-tilapia-mango-black-bean-salad",
    name: "Tilapia with Mango & Black Bean Salad",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 20,
    blurb: "Pan-seared tilapia over a fresh mango, black bean and cucumber salad with orange and olive oil.",
    steps: [
      "Dice the mango and cucumber. Toss with the black beans, orange juice, chopped onion and half the olive oil. Season with salt.",
      "Pat the tilapia dry and season with salt and pepper. Heat the remaining olive oil in a skillet over medium-high heat and cook for 3–4 minutes per side, until golden and flaky.",
      "Spoon the mango black bean salad onto plates, top with the tilapia and serve."
    ],
    ingredients: [
      { item: "175176", grams: 390, amount: "3 raw tilapia fillets (about 4½ oz each)", buy: [1, "lb"], shop: "tilapia fillet" },
      { item: "169910", grams: 200, amount: "1 medium mango", buy: [1, "each"], shop: "mango" },
      { item: "173735", grams: 172, amount: "1 cup canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "169098", grams: 62, amount: "¼ cups orange juice", buy: [64, "fl oz container"], shop: "orange juice" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-creamy-bacon-spinach-pasta",
    name: "Creamy Bacon & Spinach Pasta",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 25,
    blurb: "A silky parmesan cream sauce with crisp bacon, spinach and pasta.",
    steps: [
      "Cook the pasta according to the package directions, adding the spinach for the last minute. Reserve ½ cup pasta water, then drain.",
      "Meanwhile, chop the bacon and cook in a large skillet over medium heat for 5–6 minutes, until crisp. Add the chopped onion and cook for 3 minutes.",
      "Pour in the cream and simmer for 2 minutes. Stir in the parmesan, the pasta and spinach with a splash of the pasta water, tossing until glossy.",
      "Season with black pepper and serve."
    ],
    ingredients: [
      { item: "169737", grams: 560, amount: "4 cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "168277", grams: 80, amount: "4 slices bacon", buy: [12, "oz"], shop: "bacon" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170859", grams: 119, amount: "½ cups heavy whipping cream", buy: [8, "fl oz container"], shop: "heavy whipping cream" },
      { item: "171247", grams: 33, amount: "⅓ cups grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "168462", grams: 60, amount: "2 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" }
    ]
  },
  {
    id: "recipe-crispy-chicken-thighs-potatoes-green-beans",
    name: "Crispy Chicken Thighs with Potatoes & Green Beans",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 45,
    blurb: "One-sheet chicken thighs roasted until golden with potato wedges, green beans and parmesan.",
    steps: [
      "Heat the oven to 425°F (220°C). Toss the potato wedges with half the melted butter, salt and pepper on a large baking sheet. Roast for 15 minutes.",
      "Rub the chicken thighs with the remaining butter and season with salt and pepper. Add them to the sheet with the green beans and roast for 20–25 minutes, until the chicken is cooked through and the potatoes are golden.",
      "Scatter with the parmesan and roast for 3 minutes more. Rest for 5 minutes and serve."
    ],
    ingredients: [
      { item: "173627", grams: 440, amount: "4 raw boneless chicken thighs", buy: [1, "lb"], shop: "boneless skinless chicken thighs" },
      { item: "170027", grams: 680, amount: "4 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "169961", grams: 400, amount: "4 cups green beans", buy: [1, "lb"], shop: "green beans" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "171247", grams: 33, amount: "⅓ cups grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-creamy-beef-mushroom-pasta",
    name: "Creamy Beef & Mushroom Pasta",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 25,
    blurb: "A comforting skillet of ground beef, sliced mushrooms, onion and pasta in a light Greek yogurt sauce.",
    steps: [
      "Cook the pasta according to the package directions, then drain.",
      "Heat the olive oil in a large skillet over medium-high heat. Add the ground beef and chopped onion and cook for 6–7 minutes, breaking up the meat, until browned. Season with salt and pepper.",
      "Add the sliced mushrooms and cook for 4–5 minutes, until they release their juices and soften.",
      "Stir in the Greek yogurt and the drained pasta, toss over low heat for 1 minute until creamy, then serve."
    ],
    ingredients: [
      { item: "171796", grams: 340, amount: "12 oz ground beef (85% lean)", buy: [1, "lb"], shop: "ground beef 85% lean" },
      { item: "169251", grams: 210, amount: "3 cups sliced mushrooms", buy: [8, "oz container"], shop: "white mushrooms" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "169737", grams: 420, amount: "3 cups cooked pasta", buy: [1, "lb"], shop: "pasta" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-salmon-pear-walnut-salad",
    name: "Warm Salmon, Pear & Walnut Salad",
    mealType: "Dinner",
    servings: 3,
    timeMinutes: 20,
    blurb: "Flaky pan-seared salmon over baby spinach, sweet pear and toasted walnuts in a lemon dressing.",
    steps: [
      "Pat the salmon dry and season with salt and pepper. Heat half the olive oil in a skillet over medium-high heat and cook the salmon for 3–4 minutes per side, until just cooked through. Flake into large pieces.",
      "Whisk the remaining olive oil with the lemon juice and a pinch of salt in a large bowl. Add the spinach, sliced pears and walnuts and toss gently.",
      "Divide the salad between plates, top with the warm salmon and serve."
    ],
    ingredients: [
      { item: "175167", grams: 280, amount: "2 raw salmon fillets (about 5 oz each)", buy: [1, "lb"], shop: "atlantic salmon fillet" },
      { item: "169118", grams: 356, amount: "2 medium pears", buy: [3, "each"], shop: "pears" },
      { item: "170187", grams: 22, amount: "3 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "168462", grams: 150, amount: "5 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 60, amount: "1 lemon", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-lentil-vegetable-cottage-pie",
    name: "Lentil & Vegetable Cottage Pie",
    mealType: "Dinner",
    servings: 4,
    timeMinutes: 50,
    blurb: "A cozy lentil and vegetable filling under a golden mashed potato crust.",
    steps: [
      "Heat the oven to 400°F (200°C). Boil the potatoes in salted water for 15–18 minutes, until tender. Drain, mash with the butter and skim milk and season with salt and pepper.",
      "Meanwhile, heat a large ovenproof skillet over medium heat. Cook the chopped onion for 4 minutes, then add the lentils, mixed vegetables and tomato sauce and simmer for 5 minutes. Season.",
      "Spoon the mashed potato over the lentils, rough up the top with a fork and bake for 20–25 minutes, until golden. Rest for 5 minutes before serving."
    ],
    ingredients: [
      { item: "170027", grams: 680, amount: "4 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "172421", grams: 297, amount: "1½ cups cooked lentils", buy: [1, "lb"], shop: "lentils" },
      { item: "170472", grams: 150, amount: "2 cups frozen mixed vegetables", buy: [16, "oz bag"], shop: "frozen mixed vegetables" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170054", grams: 245, amount: "1 cup canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "171269", grams: 61, amount: "¼ cups skim milk", buy: [64, "fl oz ounce"], shop: "skim milk" }
    ]
  },

  /* ================================ Sides ================================ */
  {
    id: "recipe-roasted-broccoli-parmesan-almonds",
    name: "Roasted Broccoli with Parmesan & Almonds",
    mealType: "Side",
    servings: 3,
    timeMinutes: 25,
    blurb: "Crisp-edged roasted broccoli with toasted almonds and plenty of parmesan.",
    steps: [
      "Heat the oven to 425°F (220°C). Cut the broccoli into bite-size florets and toss with the olive oil, salt and pepper on a sheet pan.",
      "Roast for 15–18 minutes, turning once, until the edges are crisp and browned.",
      "Scatter over the parmesan and chopped almonds and return to the oven for 2 minutes, until the cheese is just melted."
    ],
    ingredients: [
      { item: "170379", grams: 364, amount: "4 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "171247", grams: 20, amount: "4 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-green-beans-almonds",
    name: "Green Beans with Almonds",
    mealType: "Side",
    servings: 2,
    timeMinutes: 15,
    blurb: "Tender green beans tossed in butter with lemon and toasted almonds.",
    steps: [
      "Steam or boil the green beans in salted water for 4–5 minutes, until crisp-tender. Drain well.",
      "Melt the butter in a skillet over medium heat and cook the almonds for 2 minutes, until golden and fragrant.",
      "Add the green beans and lemon juice, toss for 1 minute and season with salt and pepper."
    ],
    ingredients: [
      { item: "169961", grams: 400, amount: "4 cups green beans", buy: [1, "lb"], shop: "green beans" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-wilted-spinach-lemon-parmesan",
    name: "Wilted Spinach with Lemon & Parmesan",
    mealType: "Side",
    servings: 2,
    timeMinutes: 10,
    blurb: "A quick skillet of garlicky-style spinach finished with lemon, parmesan and almonds.",
    steps: [
      "Heat the olive oil in a large skillet over medium heat. Add the spinach in handfuls with a pinch of salt and a splash of water.",
      "Cover and cook for 2 minutes, until wilted, then uncover and cook off any extra liquid.",
      "Squeeze over the lemon, toss with the parmesan and chopped almonds and serve straight away."
    ],
    ingredients: [
      { item: "168462", grams: 240, amount: "8 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "171247", grams: 20, amount: "4 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-maple-glazed-carrots",
    name: "Maple-Glazed Carrots",
    mealType: "Side",
    servings: 3,
    timeMinutes: 25,
    blurb: "Roasted carrots brushed with maple syrup, butter and toasted almonds.",
    steps: [
      "Heat the oven to 425°F (220°C). Cut the carrots into sticks and toss with the butter, half the maple syrup, salt and pepper on a sheet pan.",
      "Roast for 15–18 minutes, turning once, until tender and caramelized at the edges.",
      "Brush with the remaining maple syrup, scatter with the almonds and roast for 2 minutes more."
    ],
    ingredients: [
      { item: "170393", grams: 305, amount: "5 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "169661", grams: 30, amount: "1½ tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "170567", grams: 45, amount: "5 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-buttered-couscous-peas",
    name: "Buttered Couscous with Peas & Parmesan",
    mealType: "Side",
    servings: 3,
    timeMinutes: 15,
    blurb: "Fluffy couscous with sweet peas, butter and parmesan — an easy five-minute-style side.",
    steps: [
      "Put the couscous in a heatproof bowl, pour over 1½ cups boiling water, cover and leave for 5 minutes, then fluff with a fork.",
      "Meanwhile, cook the peas in a pan of boiling water for 3 minutes and drain.",
      "Stir the butter, parmesan, peas and a squeeze of lemon into the couscous and season with salt and pepper."
    ],
    ingredients: [
      { item: "169700", grams: 314, amount: "2 cups cooked couscous", buy: [1, "lb"], shop: "couscous" },
      { item: "170016", grams: 108, amount: "1½ cups frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-crispy-sweet-potato-fries-yogurt-dip",
    name: "Crispy Sweet Potato Fries with Yogurt Dip",
    mealType: "Side",
    servings: 3,
    timeMinutes: 35,
    blurb: "Oven fries with crisp edges, served with a cool lemony yogurt dip.",
    steps: [
      "Heat the oven to 425°F (220°C). Cut the sweet potatoes into thin wedges, toss with the olive oil, salt and pepper and spread on a large sheet pan in a single layer.",
      "Roast for 25–30 minutes, turning halfway, until crisp at the edges and tender inside.",
      "Stir the lemon juice and a pinch of salt into the Greek yogurt and serve alongside the fries for dipping."
    ],
    ingredients: [
      { item: "168482", grams: 450, amount: "3 medium sweet potatoes", buy: [2, "each"], shop: "sweet potatoes" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-lemon-parmesan-cauliflower",
    name: "Lemon & Parmesan Cauliflower",
    mealType: "Side",
    servings: 2,
    timeMinutes: 25,
    blurb: "Golden pan-roasted cauliflower with lemon, parmesan and a pinch of red pepper flakes.",
    steps: [
      "Cut the cauliflower into small florets. Heat the olive oil in a large skillet over medium-high heat and cook the cauliflower for 10–12 minutes, turning occasionally, until golden and tender.",
      "Add 2 tbsp water, cover and cook for 2 minutes, until the cauliflower is tender-crisp.",
      "Squeeze over the lemon, toss with the parmesan and season with salt, pepper and red pepper flakes if you like."
    ],
    ingredients: [
      { item: "169986", grams: 428, amount: "4 cups cauliflower florets", buy: [1, "head"], shop: "cauliflower" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-charred-corn-tomato-salad",
    name: "Charred Corn & Tomato Salad",
    mealType: "Side",
    servings: 3,
    timeMinutes: 15,
    blurb: "Sweet corn charred in a hot skillet, tossed with black beans, tomato, onion and lemon.",
    steps: [
      "Heat a dry skillet over high heat and cook the corn for 4–5 minutes, stirring now and then, until charred in spots. Tip into a bowl and cool for 5 minutes.",
      "Add the black beans, diced tomato, finely chopped onion, olive oil and lemon juice.",
      "Toss well, season with salt and pepper and let sit for 5 minutes before serving."
    ],
    ingredients: [
      { item: "168398", grams: 164, amount: "2 cups frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "173735", grams: 172, amount: "1 cup canned black beans, drained", buy: [15, "oz can"], shop: "black beans" },
      { item: "170457", grams: 200, amount: "2 medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 12, amount: "2 tbsp lemon juice", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-zucchini-marinara-mozzarella",
    name: "Zucchini Marinara with Mozzarella",
    mealType: "Side",
    servings: 3,
    timeMinutes: 30,
    blurb: "Sautéed zucchini baked under tomato sauce and bubbling mozzarella.",
    steps: [
      "Heat the oven to 400°F (200°C). Slice the zucchini into ½-inch rounds and cook in the olive oil in a large oven-safe skillet for 4–5 minutes, until lightly golden.",
      "Pour over the tomato sauce, season with salt and pepper and bring to a simmer for 2 minutes.",
      "Scatter over the mozzarella and parmesan and bake for 12–15 minutes, until bubbling and golden."
    ],
    ingredients: [
      { item: "169291", grams: 450, amount: "3 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170054", grams: 368, amount: "1½ cups canned tomato sauce", buy: [15, "oz can"], shop: "canned tomato sauce" },
      { item: "170847", grams: 113, amount: "1 cup shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "171247", grams: 10, amount: "2 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-lemony-rice-peas-almonds",
    name: "Lemony Rice with Peas & Almonds",
    mealType: "Side",
    servings: 4,
    timeMinutes: 15,
    blurb: "Warm rice tossed with buttery peas, toasted almonds and fresh lemon.",
    steps: [
      "Melt the butter in a large saucepan over medium heat and cook the peas for 3 minutes.",
      "Add the rice, 2 tbsp water and the lemon juice and cook for 3–4 minutes, stirring, until piping hot.",
      "Stir in the almonds, season with salt and pepper and serve."
    ],
    ingredients: [
      { item: "168878", grams: 585, amount: "3 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "170016", grams: 108, amount: "1½ cups frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-crispy-roasted-chickpeas-parmesan",
    name: "Crispy Roasted Chickpeas with Parmesan",
    mealType: "Side",
    servings: 3,
    timeMinutes: 30,
    blurb: "Crunchy oven-roasted chickpeas with parmesan and a hint of spice.",
    steps: [
      "Heat the oven to 400°F (200°C). Drain, rinse and dry the chickpeas well, then toss with the olive oil, parmesan, salt and a pinch of paprika or garlic powder if you have it.",
      "Spread on a sheet pan in a single layer and roast for 22–25 minutes, shaking the pan twice, until crisp.",
      "Cool for 5 minutes before serving — they crisp up even more as they cool."
    ],
    ingredients: [
      { item: "173757", grams: 410, amount: "2½ cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "171247", grams: 10, amount: "2 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-creamy-cucumber-salad-almonds",
    name: "Creamy Cucumber Salad with Toasted Almonds",
    mealType: "Side",
    servings: 2,
    timeMinutes: 10,
    blurb: "Cool cucumber ribbons tossed in lemony Greek yogurt with crunchy almonds and red onion.",
    steps: [
      "Slice the cucumber into thin rounds and finely chop the onion. Toast the almonds in a dry pan for 2 minutes, until golden.",
      "Whisk the Greek yogurt with the lemon juice, olive oil, salt and pepper.",
      "Toss the cucumber and onion with the dressing, scatter with the almonds and serve chilled."
    ],
    ingredients: [
      { item: "168409", grams: 400, amount: "2 medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170000", grams: 28, amount: "¼ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-crispy-potato-wedges-parmesan-dip",
    name: "Crispy Potato Wedges with Parmesan Dip",
    mealType: "Side",
    servings: 3,
    timeMinutes: 40,
    blurb: "Oven-baked potato wedges with a lemony, parmesan-flecked yogurt dip and a pinch of paprika.",
    steps: [
      "Heat the oven to 425°F (220°C). Cut the potatoes into wedges, toss with the olive oil, salt, pepper and a pinch of paprika and arrange on a sheet pan.",
      "Roast for 30–35 minutes, turning once, until golden and crisp.",
      "Stir the lemon juice, Greek yogurt and parmesan together, season with black pepper and serve with the hot wedges."
    ],
    ingredients: [
      { item: "170027", grams: 510, amount: "3 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171247", grams: 10, amount: "2 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-creamy-barley-mushrooms-peas",
    name: "Creamy Barley with Mushrooms & Peas",
    mealType: "Side",
    servings: 3,
    timeMinutes: 25,
    blurb: "Pearl barley simmered with golden mushrooms and peas, finished with yogurt and lemon.",
    steps: [
      "Melt the butter in a saucepan over medium heat and cook the sliced mushrooms for 5 minutes, until golden.",
      "Stir in the barley, 1¼ cups water, salt and pepper and simmer for 8 minutes. Add the peas and cook for 5 minutes more, until hot and creamy.",
      "Take off the heat, stir in the Greek yogurt and lemon juice and serve."
    ],
    ingredients: [
      { item: "170285", grams: 392, amount: "2½ cups cooked pearl barley", buy: [1, "lb"], shop: "pearl barley" },
      { item: "169251", grams: 140, amount: "2 cups sliced mushrooms", buy: [8, "oz container"], shop: "white mushrooms" },
      { item: "170016", grams: 72, amount: "1 cup frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-kale-butter-beans-style-greens",
    name: "Sautéed Kale with White-Style Beans & Lemon",
    mealType: "Side",
    servings: 3,
    timeMinutes: 15,
    blurb: "Kale and cannellini-style beans sautéed with onion, lemon and olive oil.",
    steps: [
      "Heat the olive oil in a large skillet over medium heat and cook the chopped onion for 3 minutes.",
      "Add the chopped kale and 3 tbsp water, cover and cook for 4 minutes, until wilted.",
      "Stir in the kidney beans and lemon juice and cook for 2 minutes more, until hot. Season with salt and pepper."
    ],
    ingredients: [
      { item: "168421", grams: 268, amount: "4 cups chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "175194", grams: 266, amount: "1½ cups canned kidney beans, drained", buy: [15, "oz can"], shop: "kidney beans" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-stuffed-mushroom-caps",
    name: "Baked Stuffed Mushroom Caps",
    mealType: "Side",
    servings: 3,
    timeMinutes: 30,
    blurb: "Mushroom caps filled with breadcrumbs, parmesan and mozzarella, baked until golden.",
    steps: [
      "Heat the oven to 400°F (200°C). Remove the mushroom stems and chop them finely. Toss the caps with half the olive oil and arrange on a baking sheet.",
      "Warm the remaining oil in a small pan and cook the chopped stems and onion for 3 minutes. Stir in the breadcrumbs and parmesan and season with salt and pepper.",
      "Spoon the filling into the caps, top with the mozzarella and bake for 15–18 minutes, until golden and bubbling."
    ],
    ingredients: [
      { item: "169251", grams: 210, amount: "3 cups sliced mushrooms", buy: [8, "oz container"], shop: "white mushrooms" },
      { item: "170847", grams: 56, amount: "½ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "172688", grams: 28, amount: "1 slice whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-broccoli-cheese-casserole-breadcrumbs",
    name: "Broccoli & Cheese Casserole with Breadcrumbs",
    mealType: "Side",
    servings: 4,
    timeMinutes: 35,
    blurb: "Tender broccoli in a light cheese sauce under a crisp breadcrumb and parmesan top.",
    steps: [
      "Heat the oven to 400°F (200°C). Boil the broccoli florets in salted water for 3 minutes, then drain well and arrange in a baking dish.",
      "Warm the milk with the butter in a saucepan, add half the cheddar and whisk until melted. Season with salt and pepper and pour over the broccoli.",
      "Blitz or crumble the bread into crumbs, toss with the parmesan and remaining cheddar, scatter over the top and bake for 15–18 minutes, until golden."
    ],
    ingredients: [
      { item: "170379", grams: 455, amount: "5 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "328637", grams: 85, amount: "¾ cups shredded cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "171269", grams: 245, amount: "1 cup skim milk", buy: [64, "fl oz ounce"], shop: "skim milk" },
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "171247", grams: 10, amount: "2 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-honey-butter-skillet-corn",
    name: "Honey Butter Skillet Corn",
    mealType: "Side",
    servings: 2,
    timeMinutes: 12,
    blurb: "Sweet corn kernels sautéed in honey butter with lemon and toasted almonds.",
    steps: [
      "Melt the butter in a large skillet over medium-high heat. Add the corn and cook for 5–6 minutes, stirring now and then, until lightly golden.",
      "Stir in the honey and lemon juice and cook for 1 minute more.",
      "Toast the almonds in a dry pan for 2 minutes, scatter over the corn, season with salt and pepper and serve warm."
    ],
    ingredients: [
      { item: "168398", grams: 246, amount: "3 cups frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-green-beans-tomatoes-mushrooms-parmesan",
    name: "Skillet Green Beans with Tomatoes, Mushrooms & Parmesan",
    mealType: "Side",
    servings: 2,
    timeMinutes: 20,
    blurb: "Crisp-tender green beans tossed in a skillet with golden mushrooms, sweet tomatoes, lemon and parmesan.",
    steps: [
      "Boil or steam the green beans in salted water for 4–5 minutes, until crisp-tender. Drain well.",
      "Warm the olive oil in a large skillet over medium-high heat and cook the sliced mushrooms for 3–4 minutes, until golden. Add the chopped tomatoes and cook for 2 minutes more.",
      "Add the green beans and toss for 2 minutes. Squeeze over the lemon, toss with the parmesan and season with salt and black pepper."
    ],
    ingredients: [
      { item: "169961", grams: 400, amount: "4 cups green beans", buy: [1, "lb"], shop: "green beans" },
      { item: "169251", grams: 105, amount: "1½ cups sliced mushrooms", buy: [8, "oz container"], shop: "white mushrooms" },
      { item: "170457", grams: 200, amount: "2 medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-roasted-tomatoes-zucchini-parmesan-crumb",
    name: "Roasted Tomatoes & Zucchini with Parmesan Crumb",
    mealType: "Side",
    servings: 3,
    timeMinutes: 30,
    blurb: "Jammy tomatoes and zucchini coins roasted under a crisp parmesan, whole-wheat and almond crumb.",
    steps: [
      "Heat the oven to 400°F (200°C). Halve the tomatoes and slice the zucchini into coins. Toss with half the olive oil, salt and pepper and arrange in a single layer in a baking dish.",
      "Blitz or finely crumble the bread and mix with the parmesan, chopped almonds and remaining olive oil.",
      "Scatter the crumb over the vegetables and bake for 18–20 minutes, until the tomatoes are soft and the topping is golden."
    ],
    ingredients: [
      { item: "170457", grams: 400, amount: "4 medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "171247", grams: 20, amount: "4 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "172688", grams: 28, amount: "1 slice whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-zucchini-corn-saute",
    name: "Zucchini & Corn Sauté",
    mealType: "Side",
    servings: 3,
    timeMinutes: 15,
    blurb: "Diced zucchini and sweet corn sautéed with onion, lemon and a little parmesan.",
    steps: [
      "Heat the olive oil in a large skillet over medium-high heat and cook the diced onion for 2 minutes.",
      "Add the diced zucchini and corn and cook for 6–7 minutes, stirring now and then, until tender and lightly golden.",
      "Squeeze over the lemon, season with salt and pepper and finish with the parmesan."
    ],
    ingredients: [
      { item: "169291", grams: 300, amount: "2 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "168398", grams: 164, amount: "2 cups frozen corn", buy: [16, "oz bag"], shop: "frozen corn" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "171247", grams: 10, amount: "2 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-spinach-strawberry-almond-salad",
    name: "Spinach, Strawberry & Almond Salad with Orange Dressing",
    mealType: "Side",
    servings: 2,
    timeMinutes: 10,
    blurb: "Baby spinach with sweet strawberries, crunchy almonds and a bright orange vinaigrette.",
    steps: [
      "Whisk the olive oil and orange juice with a pinch of salt and pepper in a large bowl.",
      "Toast the almonds in a dry pan for 2 minutes, then chop them roughly.",
      "Add the spinach and sliced strawberries to the bowl, toss gently and scatter with the almonds."
    ],
    ingredients: [
      { item: "168462", grams: 180, amount: "6 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "167762", grams: 152, amount: "1 cup sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "169098", grams: 31, amount: "⅛ cups orange juice", buy: [64, "fl oz container"], shop: "orange juice" }
    ]
  },
  {
    id: "recipe-baked-sweet-potato-mash-orange",
    name: "Mashed Sweet Potato with Orange & Butter",
    mealType: "Side",
    servings: 3,
    timeMinutes: 25,
    blurb: "Silky mashed sweet potato brightened with orange juice, butter, Greek yogurt and a pinch of cinnamon.",
    steps: [
      "Peel and chunk the sweet potatoes, then boil in salted water for 15 minutes, until tender. Drain well.",
      "Mash with the butter, Greek yogurt, orange juice and a pinch of cinnamon until smooth.",
      "Season with salt and pepper and serve warm."
    ],
    ingredients: [
      { item: "168482", grams: 450, amount: "3 medium sweet potatoes", buy: [2, "each"], shop: "sweet potatoes" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169098", grams: 31, amount: "⅛ cups orange juice", buy: [64, "fl oz container"], shop: "orange juice" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" }
    ]
  },
  {
    id: "recipe-quinoa-cucumber-herb-salad",
    name: "Quinoa, Cucumber & Herb Salad",
    mealType: "Side",
    servings: 3,
    timeMinutes: 15,
    blurb: "Fluffy quinoa tossed with cucumber, tomato, spinach, lemon, dill and toasted almonds.",
    steps: [
      "Whisk the olive oil and lemon juice with salt and pepper in a large bowl.",
      "Add the quinoa, diced cucumber, chopped tomato and chopped spinach and toss well.",
      "Fold in the toasted almonds, taste and adjust the seasoning before serving."
    ],
    ingredients: [
      { item: "168917", grams: 370, amount: "2 cups cooked quinoa", buy: [1, "lb"], shop: "quinoa" },
      { item: "168409", grams: 100, amount: "½ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "168462", grams: 30, amount: "1 cup baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-cabbage-bacon-onion-skillet",
    name: "Cabbage & Bacon Skillet",
    mealType: "Side",
    servings: 4,
    timeMinutes: 25,
    blurb: "Golden cabbage and sweet onion sautéed with crispy bacon and a splash of apple juice.",
    steps: [
      "Cook the chopped bacon in a large skillet over medium heat for 5–6 minutes, until crisp. Lift out with a slotted spoon and set aside, leaving a little fat in the pan.",
      "Add the sliced onion and cook for 3 minutes, then stir in the shredded cabbage and cook for 10–12 minutes, until tender and golden at the edges. Season with salt and plenty of black pepper.",
      "Pour in the apple juice, cook for 2 minutes more, then stir the bacon back in and serve."
    ],
    ingredients: [
      { item: "169975", grams: 534, amount: "6 cups shredded cabbage", buy: [1, "head"], shop: "cabbage" },
      { item: "168277", grams: 80, amount: "4 slices bacon", buy: [12, "oz"], shop: "bacon" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "173933", grams: 82, amount: "⅓ cups apple juice", buy: [64, "fl oz container"], shop: "apple juice" }
    ]
  },
  {
    id: "recipe-roasted-carrots-chickpeas-lemon",
    name: "Roasted Carrots & Chickpeas with Lemon & Almonds",
    mealType: "Side",
    servings: 3,
    timeMinutes: 35,
    blurb: "Roasted carrot coins and crisp chickpeas finished with lemon and toasted almonds.",
    steps: [
      "Heat the oven to 425°F (220°C). Toss the sliced carrots and drained chickpeas with the olive oil, salt and pepper on a sheet pan.",
      "Roast for 22–25 minutes, stirring once, until the carrots are tender and the chickpeas are golden and crisp at the edges.",
      "Toast the almonds, chop them roughly, then squeeze the lemon over the hot carrots and chickpeas and scatter with the almonds."
    ],
    ingredients: [
      { item: "170393", grams: 244, amount: "4 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "173757", grams: 246, amount: "1½ cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-honey-orange-glazed-carrots-walnuts",
    name: "Honey-Orange Glazed Carrots with Walnuts",
    mealType: "Side",
    servings: 2,
    timeMinutes: 20,
    blurb: "Tender carrot coins glazed with honey, butter and orange, finished with toasted walnuts.",
    steps: [
      "Slice the carrots into coins. Melt the butter in a large skillet over medium-high heat and cook the carrots for 6–8 minutes, until lightly golden.",
      "Add the honey and orange juice and cook for 3–4 minutes more, until the liquid thickens into a glaze.",
      "Toast the walnuts in a dry pan, chop them and scatter over the carrots. Season with a pinch of salt and serve."
    ],
    ingredients: [
      { item: "170393", grams: 305, amount: "5 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169098", grams: 31, amount: "⅛ cups orange juice", buy: [64, "fl oz container"], shop: "orange juice" },
      { item: "170187", grams: 38, amount: "5 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" }
    ]
  },
  {
    id: "recipe-green-peas-butter-onion",
    name: "Sweet Peas with Butter & Onion",
    mealType: "Side",
    servings: 2,
    timeMinutes: 15,
    blurb: "Tender green peas sautéed with sweet onion and butter, finished with a little lemon.",
    steps: [
      "Melt the butter in a saucepan over medium heat and cook the chopped onion with a pinch of salt for 5 minutes, until soft and sweet.",
      "Stir in the peas and 2 tbsp water, cover and cook for 4–5 minutes, until tender.",
      "Squeeze over the lemon, season with black pepper and serve."
    ],
    ingredients: [
      { item: "170016", grams: 216, amount: "3 cups frozen peas", buy: [16, "oz bag"], shop: "frozen peas" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "167746", grams: 15, amount: "¼ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-zucchini-ribbons-lemon-almonds",
    name: "Zucchini Ribbons with Lemon & Almonds",
    mealType: "Side",
    servings: 2,
    timeMinutes: 15,
    blurb: "Raw zucchini ribbons tossed in a lemony olive oil dressing with toasted almonds.",
    steps: [
      "Use a vegetable peeler to slice the zucchini into thin ribbons lengthways.",
      "Whisk the olive oil and lemon juice with salt and pepper in a large bowl.",
      "Add the zucchini ribbons and toss gently. Toast the almonds, chop them and scatter over the top just before serving."
    ],
    ingredients: [
      { item: "169291", grams: 300, amount: "2 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170567", grams: 27, amount: "3 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-lemon-butter-broccoli",
    name: "Lemon Butter Broccoli",
    mealType: "Side",
    servings: 2,
    timeMinutes: 15,
    blurb: "Bright green broccoli florets tossed in a lemon butter sauce with a pinch of black pepper.",
    steps: [
      "Steam or boil the broccoli florets in salted water for 4–5 minutes, until crisp-tender. Drain well.",
      "Melt the butter in a large skillet over medium heat, add the broccoli and toss for 1 minute.",
      "Squeeze over the lemon and season with salt and black pepper."
    ],
    ingredients: [
      { item: "170379", grams: 455, amount: "5 cups broccoli florets", buy: [1, "head"], shop: "broccoli" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-brown-rice-pilaf-onion",
    name: "Onion Brown Rice Pilaf",
    mealType: "Side",
    servings: 3,
    timeMinutes: 25,
    blurb: "Brown rice pilaf with sweet caramelized onion.",
    steps: [
      "Heat the olive oil in a large saucepan and cook the sliced onion for 8–10 minutes, until golden. Season with salt, pepper and a pinch of paprika.",
      "Add the brown rice and stir for 2 minutes.",
      "Add ½ cup water and cook for 4–5 minutes more, until the liquid is absorbed. Serve warm."
    ],
    ingredients: [
      { item: "169704", grams: 585, amount: "3 cups cooked brown rice", buy: [1, "lb"], shop: "brown rice" },
      { item: "170000", grams: 110, amount: "1 medium yellow onion", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-parmesan-butter-corn-on-cob",
    name: "Parmesan Butter Corn on the Cob",
    mealType: "Side",
    servings: 3,
    timeMinutes: 15,
    blurb: "Sweet corn on the cob brushed with melted butter, parmesan and a squeeze of lemon.",
    steps: [
      "Boil the corn in a large pot of salted water for 6–8 minutes, until tender. Drain well.",
      "Mash the butter with the parmesan and a pinch of black pepper. Rub the mixture all over the hot corn.",
      "Squeeze over the lemon and serve."
    ],
    ingredients: [
      { item: "169998", grams: 360, amount: "4 ears corn on the cob", buy: [4, "ears"], shop: "corn on the cob" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "171247", grams: 20, amount: "4 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" }
    ]
  },
  {
    id: "recipe-creamy-cauliflower-mash-parmesan",
    name: "Creamy Cauliflower Mash with Parmesan",
    mealType: "Side",
    servings: 3,
    timeMinutes: 25,
    blurb: "Silky steamed cauliflower whipped with Greek yogurt, parmesan and a little butter.",
    steps: [
      "Cut the cauliflower into florets and steam in a covered pot with 2 tbsp water for 8–10 minutes, until very tender.",
      "Drain well, then mash or pulse in a food processor with the Greek yogurt, parmesan and butter until smooth.",
      "Season with salt and black pepper, reheat gently if needed and serve."
    ],
    ingredients: [
      { item: "169986", grams: 590, amount: "1 small head cauliflower", buy: [1, "head"], shop: "cauliflower" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171247", grams: 33, amount: "⅓ cups grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-creamed-spinach-parmesan",
    name: "Creamed Spinach with Parmesan",
    mealType: "Side",
    servings: 2,
    timeMinutes: 15,
    blurb: "Tender spinach in a light parmesan cream sauce with sweet cooked onion.",
    steps: [
      "Heat the olive oil in a skillet over medium heat and cook the chopped onion for 4 minutes, until soft.",
      "Add the spinach and cook for 3–4 minutes, until hot. Stir in the cream and simmer for 2 minutes.",
      "Stir in the parmesan, season with salt and black pepper and serve hot."
    ],
    ingredients: [
      { item: "169287", grams: 190, amount: "2 cups frozen spinach, thawed and squeezed dry", buy: [10, "oz bag"], shop: "frozen spinach" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170859", grams: 60, amount: "¼ cups heavy whipping cream", buy: [8, "fl oz container"], shop: "heavy whipping cream" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-skillet-green-beans-bacon",
    name: "Skillet Green Beans with Bacon",
    mealType: "Side",
    servings: 3,
    timeMinutes: 15,
    blurb: "Tender green beans skillet-cooked with crisp bacon, sweet onion and a touch of maple.",
    steps: [
      "Chop the bacon and cook in a large skillet over medium heat for 5–6 minutes, until crisp. Transfer to a plate, leaving the fat in the pan.",
      "Add the chopped onion to the pan and cook for 3 minutes, then stir in the green beans and maple syrup. Cover and cook for 5–6 minutes, until tender.",
      "Stir the bacon back in, season with black pepper and serve."
    ],
    ingredients: [
      { item: "169962", grams: 272, amount: "4 cups frozen green beans", buy: [16, "oz bag"], shop: "frozen green beans" },
      { item: "168277", grams: 60, amount: "3 slices bacon", buy: [12, "oz"], shop: "bacon" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-skillet-chickpeas-tomatoes-spinach",
    name: "Skillet Chickpeas with Tomatoes & Spinach",
    mealType: "Side",
    servings: 3,
    timeMinutes: 15,
    blurb: "Warm chickpeas simmered with sweet tomatoes, onion and tender baby spinach in olive oil.",
    steps: [
      "Heat the olive oil in a large skillet over medium heat and cook the chopped onion for 4 minutes, until soft.",
      "Add the chickpeas and chopped tomatoes and cook for 5–6 minutes, until the tomatoes soften and release their juices. Season with salt and pepper.",
      "Fold in the spinach and cook for 2 minutes more, until wilted. Taste, adjust the seasoning and serve."
    ],
    ingredients: [
      { item: "173757", grams: 328, amount: "2 cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "170457", grams: 300, amount: "3 medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "168462", grams: 120, amount: "4 cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "170000", grams: 55, amount: "½ medium yellow onions", buy: [2, "lb bag"], shop: "yellow onions" },
      { item: "171413", grams: 20, amount: "1½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" }
    ]
  },
  {
    id: "recipe-creamy-greek-yogurt-mashed-potatoes",
    name: "Creamy Greek Yogurt Mashed Potatoes",
    mealType: "Side",
    servings: 3,
    timeMinutes: 25,
    blurb: "Fluffy mashed potatoes whipped with Greek yogurt, a little butter and warm skim milk.",
    steps: [
      "Peel and cut the potatoes into chunks. Boil in salted water for 15–18 minutes, until tender. Drain well.",
      "Mash the potatoes with the butter, then stir in the Greek yogurt and skim milk until smooth and fluffy.",
      "Season with salt and black pepper and serve hot."
    ],
    ingredients: [
      { item: "170027", grams: 680, amount: "4 medium russet potatoes", buy: [2, "lb bag"], shop: "russet potatoes" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "171269", grams: 61, amount: "¼ cups skim milk", buy: [64, "fl oz ounce"], shop: "skim milk" }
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
  },
  {
    id: "recipe-apple-almond-butter-rye-rounds",
    name: "Apple & Almond Butter Snack Rounds",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Rye crispbread rounds with almond butter, crisp apple and a dusting of chia seeds.",
    steps: [
      "Toast the rye bread until crisp and cut each slice in half.",
      "Spread each piece with the almond butter and top with thin apple slices.",
      "Sprinkle with the chia seeds and a pinch of cinnamon if you have it."
    ],
    ingredients: [
      { item: "172684", grams: 32, amount: "1 slice rye bread", buy: [1, "package"], shop: "rye bread" },
      { item: "2262074", grams: 16, amount: "1 tbsp almond butter", buy: [16, "oz"], shop: "almond butter" },
      { item: "171688", grams: 91, amount: "½ medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "170554", grams: 4, amount: "1 tsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
    ]
  },
  {
    id: "recipe-peaches-raspberries-cottage-cheese",
    name: "Peaches & Raspberries over Whipped Cottage Cheese",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Whipped cottage cheese topped with juicy peach slices, raspberries and toasted almonds.",
    steps: [
      "Mash or blend the cottage cheese until smooth and spoon it into a bowl.",
      "Slice the peach and arrange it on top with the raspberries.",
      "Scatter over the chopped almonds and a pinch of cinnamon if you like."
    ],
    ingredients: [
      { item: "172182", grams: 169, amount: "¾ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "169928", grams: 150, amount: "1 medium peach", buy: [4, "each"], shop: "peaches" },
      { item: "167755", grams: 62, amount: "½ cups raspberries", buy: [1, "pint"], shop: "raspberries" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-cucumber-hummus-bites",
    name: "Cucumber Hummus Bites",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Cool cucumber rounds topped with hummus, tomato and a sprinkle of parmesan.",
    steps: [
      "Slice the cucumber into thick rounds and pat dry.",
      "Spoon about 1 tsp hummus onto each round.",
      "Top with a little diced tomato, a few baby spinach leaves, the parmesan and a grind of black pepper."
    ],
    ingredients: [
      { item: "168409", grams: 100, amount: "½ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "321358", grams: 62, amount: "¼ cups hummus", buy: [10, "oz container"], shop: "hummus" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "168462", grams: 15, amount: "½ cups baby spinach", buy: [5, "oz"], shop: "baby spinach" },
      { item: "171247", grams: 5, amount: "1 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" }
    ]
  },
  {
    id: "recipe-creamy-yogurt-veggie-dip-cups",
    name: "Creamy Yogurt Veggie Dip Cups",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 10,
    blurb: "Crunchy carrot, cucumber and pepper sticks with a creamy lemon-yogurt dip and toasted almonds.",
    steps: [
      "Whisk the Greek yogurt with the lemon juice, salt, pepper and a pinch of dried dill or oregano if you have it. Toast the almonds in a dry pan and chop them.",
      "Cut the carrots, cucumber and bell pepper into sticks.",
      "Spoon the dip into two small cups, scatter with the almonds, pack the vegetables alongside and chill until ready to eat."
    ],
    ingredients: [
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170393", grams: 122, amount: "2 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "168409", grams: 50, amount: "¼ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "170427", grams: 60, amount: "½ medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-blueberry-almond-yogurt-cup",
    name: "Blueberry & Almond Butter Yogurt Cup",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Whole milk yogurt with blueberries, almond butter, hemp seeds and a little honey.",
    steps: [
      "Spoon the yogurt into a glass or bowl.",
      "Swirl in the almond butter and top with the blueberries.",
      "Scatter over the hemp seeds and a drizzle of honey."
    ],
    ingredients: [
      { item: "171284", grams: 184, amount: "¾ cups plain whole milk yogurt", buy: [32, "oz container"], shop: "plain whole milk yogurt" },
      { item: "171711", grams: 148, amount: "1 cup fresh blueberries", buy: [1, "pint"], shop: "blueberries" },
      { item: "2262074", grams: 16, amount: "1 tbsp almond butter", buy: [16, "oz"], shop: "almond butter" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-crispy-chickpeas-paprika-cup",
    name: "Crispy Spiced Chickpeas",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 30,
    blurb: "Roasted chickpeas with a smoky-sweet honey and paprika coating.",
    steps: [
      "Heat the oven to 400°F (200°C). Drain, rinse and dry the chickpeas, then toss with half the olive oil, salt and a pinch of smoked paprika or cumin.",
      "Roast on a sheet pan for 20–22 minutes, shaking twice, until crisp.",
      "Warm the honey with the remaining olive oil and toss the hot chickpeas in it. Cool for 5 minutes before eating."
    ],
    ingredients: [
      { item: "173757", grams: 246, amount: "1½ cups canned chickpeas, drained", buy: [15, "oz can"], shop: "chickpeas" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-rye-avocado-cucumber-toast-snack",
    name: "Avocado & Cucumber Rye Toasts",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 10,
    blurb: "Crisp rye toasts with smashed avocado, cucumber ribbons, lemon and hemp seeds.",
    steps: [
      "Toast the rye bread until crisp.",
      "Mash the avocado with the lemon juice and a pinch of salt, then spread it over the toast.",
      "Top with thin cucumber slices, a pinch of black pepper and the hemp seeds. Cut each slice in half."
    ],
    ingredients: [
      { item: "172684", grams: 64, amount: "2 slices rye bread", buy: [1, "package"], shop: "rye bread" },
      { item: "171705", grams: 150, amount: "1 medium avocado", buy: [1, "each"], shop: "avocado" },
      { item: "168409", grams: 100, amount: "½ medium cucumbers", buy: [1, "each"], shop: "cucumber" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" }
    ]
  },
  {
    id: "recipe-banana-hemp-oat-bites",
    name: "No-Bake Banana Hemp Oat Bites",
    mealType: "Snack",
    servings: 3,
    timeMinutes: 15,
    blurb: "Soft no-bake oat bites with mashed banana, peanut butter, hemp seeds and honey.",
    steps: [
      "Mash the bananas in a bowl, then stir in the peanut butter, honey, hemp seeds and oats until the mixture holds together.",
      "Chill the mixture for 10 minutes so it is easier to roll.",
      "Roll into 9 bite-size balls, place on a tray and chill for 15 minutes, until firm. Keep leftovers in the fridge."
    ],
    ingredients: [
      { item: "2346396", grams: 120, amount: "1½ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "324860", grams: 48, amount: "3 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "169640", grams: 42, amount: "2 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170148", grams: 20, amount: "2 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" },
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" }
    ]
  },
  {
    id: "recipe-cheese-apple-crackers",
    name: "Apple & Cheddar Cracker Stackers",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Whole-wheat crackers layered with sharp cheddar and crisp apple slices.",
    steps: [
      "Break the crackers in half and slice the cheddar into thin squares.",
      "Cut the apple into thin wedges and pat dry.",
      "Stack each cracker with a slice of cheese and a piece of apple, and finish with a grind of black pepper."
    ],
    ingredients: [
      { item: "172749", grams: 96, amount: "6 whole-wheat crackers", buy: [8, "oz"], shop: "whole wheat crackers" },
      { item: "328637", grams: 28, amount: "1 oz cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "171688", grams: 91, amount: "½ medium apples", buy: [3, "lb bag"], shop: "apples" }
    ]
  },
  {
    id: "recipe-walnut-grape-yogurt-bowl",
    name: "Grape & Walnut Yogurt Bowl",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Whole milk yogurt with sweet grapes, crunchy cashews and a drizzle of maple syrup.",
    steps: [
      "Spoon the yogurt into a bowl.",
      "Halve the grapes and scatter them over the top with the chopped cashews.",
      "Drizzle with the maple syrup and serve straight away."
    ],
    ingredients: [
      { item: "171284", grams: 245, amount: "1 cup plain whole milk yogurt", buy: [32, "oz container"], shop: "plain whole milk yogurt" },
      { item: "174683", grams: 151, amount: "1 cup grapes", buy: [1, "lb"], shop: "grapes" },
      { item: "170162", grams: 9, amount: "1 tbsp chopped cashews", buy: [8, "oz"], shop: "cashews" },
      { item: "169661", grams: 13, amount: "2 tsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-pear-cheddar-rye-snack-plate",
    name: "Pear & Cheddar Snack Plate",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "A simple plate of crisp pear, cheddar, whole-wheat crackers and toasted almonds.",
    steps: [
      "Slice the pear and the cheddar into thin wedges.",
      "Arrange the pear, cheddar, crackers and almonds on a plate.",
      "Season the pear with a little black pepper and eat straight away."
    ],
    ingredients: [
      { item: "169118", grams: 178, amount: "1 medium pear", buy: [3, "each"], shop: "pears" },
      { item: "328637", grams: 28, amount: "1 oz cheddar", buy: [8, "oz"], shop: "cheddar cheese" },
      { item: "172749", grams: 64, amount: "4 whole-wheat crackers", buy: [8, "oz"], shop: "whole wheat crackers" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-baked-apple-yogurt-cup",
    name: "Cinnamon Baked Apple Yogurt Cup",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 30,
    blurb: "Warm baked apple with cinnamon and maple spooned over cold Greek yogurt with crunchy granola.",
    steps: [
      "Heat the oven to 375°F (190°C). Dice the apples and toss with the butter, cinnamon and 1 tbsp water in a small baking dish.",
      "Cover with foil and bake for 15–18 minutes, until tender and syrupy.",
      "Divide the Greek yogurt between two bowls, spoon the warm apple over the top and finish with the crushed granola bar and maple syrup."
    ],
    ingredients: [
      { item: "171688", grams: 364, amount: "2 medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167542", grams: 25, amount: "1 granola bar", buy: [6, "package"], shop: "granola bars" },
      { item: "173410", grams: 5, amount: "1 tsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169661", grams: 13, amount: "2 tsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-cucumber-tomato-cottage-cheese-cup",
    name: "Cucumber & Tomato Cottage Cheese Cup",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Salted cucumber and tomato with cottage cheese, olive oil and hemp seeds.",
    steps: [
      "Dice the cucumber and tomato and stir them into the cottage cheese.",
      "Season with salt and plenty of black pepper.",
      "Drizzle with the olive oil and sprinkle with the hemp seeds."
    ],
    ingredients: [
      { item: "172182", grams: 169, amount: "¾ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 50, amount: "½ medium tomatoes", buy: [2, "each"], shop: "tomatoes" },
      { item: "171413", grams: 4, amount: "1 tsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" }
    ]
  },
  {
    id: "recipe-trail-mix-yogurt-cup",
    name: "Trail Mix Yogurt Cup",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "A five-minute snack cup of Greek yogurt layered with trail mix and honey.",
    steps: [
      "Spoon half the yogurt into a small jar or cup.",
      "Add half of the trail mix, then the remaining yogurt.",
      "Top with the rest of the trail mix and a drizzle of honey."
    ],
    ingredients: [
      { item: "330137", grams: 184, amount: "¾ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167969", grams: 28, amount: "1 oz trail mix", buy: [12, "oz bag"], shop: "trail mix" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-grape-sunflower-cottage-cheese-bowl",
    name: "Grape & Sunflower Cottage Cheese Bowl",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Creamy cottage cheese with sweet grapes, crunchy sunflower seeds and a drizzle of honey.",
    steps: [
      "Spoon the cottage cheese into a bowl.",
      "Halve the grapes and scatter them over the top.",
      "Sprinkle with the sunflower seeds and drizzle with honey."
    ],
    ingredients: [
      { item: "172182", grams: 169, amount: "¾ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "174683", grams: 113, amount: "¾ cups grapes", buy: [1, "lb"], shop: "grapes" },
      { item: "170562", grams: 9, amount: "1 tbsp sunflower seeds", buy: [8, "oz"], shop: "sunflower seeds" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-apple-nachos-peanut-butter-granola",
    name: "Apple Nachos with Peanut Butter & Granola",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 8,
    blurb: "Thin apple slices drizzled with warm peanut butter, crushed granola bar and shaved dark chocolate.",
    steps: [
      "Core and thinly slice the apples and arrange them on a plate.",
      "Warm the peanut butter in the microwave for 15–20 seconds, until runny, and drizzle it over the apples.",
      "Crumble the granola bar over the top, shave over the dark chocolate and serve straight away."
    ],
    ingredients: [
      { item: "171688", grams: 364, amount: "2 medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "324860", grams: 24, amount: "1½ tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "167542", grams: 25, amount: "1 granola bar", buy: [6, "package"], shop: "granola bars" },
      { item: "170273", grams: 14, amount: "½ oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" }
    ]
  },
  {
    id: "recipe-parmesan-kale-chips",
    name: "Parmesan Kale Chips",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 25,
    blurb: "Oven-crisped kale leaves with olive oil, a snow of parmesan and a sprinkle of hemp seeds.",
    steps: [
      "Heat the oven to 350°F (175°C). Rinse and thoroughly dry the kale, tear it into bite-size pieces and discard the thick stems.",
      "Toss the kale with the olive oil and a pinch of salt, spread in a single layer on a baking sheet and bake for 12–15 minutes, until crisp.",
      "Toss the warm chips with the parmesan and hemp seeds and serve straight away."
    ],
    ingredients: [
      { item: "168421", grams: 268, amount: "4 cups chopped kale", buy: [1, "bunch"], shop: "kale" },
      { item: "171413", grams: 14, amount: "1 tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "171247", grams: 15, amount: "3 tbsp grated parmesan", buy: [8, "oz"], shop: "grated parmesan cheese" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" }
    ]
  },
  {
    id: "recipe-cherries-cottage-cheese-dark-chocolate",
    name: "Cherries & Cottage Cheese with Dark Chocolate",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 5,
    blurb: "Creamy cottage cheese with sweet cherries, toasted almonds and a little shaved dark chocolate.",
    steps: [
      "Halve and pit the cherries. Toast the almonds in a dry pan for 2 minutes, then chop them roughly.",
      "Divide the cottage cheese between two bowls and top with the cherries.",
      "Scatter over the almonds and shaved dark chocolate and serve straight away."
    ],
    ingredients: [
      { item: "171719", grams: 231, amount: "1½ cups pitted cherries", buy: [1, "lb"], shop: "cherries" },
      { item: "172182", grams: 169, amount: "¾ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "170273", grams: 7, amount: "¼ oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" }
    ]
  },
  {
    id: "recipe-watermelon-cucumber-mozzarella-skewers",
    name: "Watermelon, Cucumber & Mozzarella Skewers",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 10,
    blurb: "Cool watermelon, cucumber and mozzarella pearls threaded on skewers with lemon and hemp seeds.",
    steps: [
      "Cut the watermelon, cucumber and mozzarella into bite-size cubes.",
      "Thread them onto small skewers, alternating the colors, and lay them on a plate.",
      "Squeeze over the lemon, scatter with the hemp seeds and a pinch of black pepper, and chill until serving."
    ],
    ingredients: [
      { item: "167765", grams: 304, amount: "2 cups watermelon cubes", buy: [1, "each"], shop: "personal watermelon" },
      { item: "168409", grams: 104, amount: "1 cup diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "170847", grams: 56, amount: "½ cups shredded mozzarella", buy: [8, "oz"], shop: "shredded mozzarella cheese" },
      { item: "167746", grams: 15, amount: "¼ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" }
    ]
  },
  {
    id: "recipe-rice-cakes-cottage-cheese-tomato",
    name: "Rice Cakes with Cottage Cheese & Tomato",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Crunchy rice cakes spread with seasoned cottage cheese and topped with juicy tomato slices and hemp seeds.",
    steps: [
      "Mash the cottage cheese with a pinch of salt and black pepper.",
      "Spread it over the rice cakes and top with thin tomato slices.",
      "Scatter over the hemp seeds and eat straight away, while the rice cakes are still crisp."
    ],
    ingredients: [
      { item: "170250", grams: 18, amount: "2 plain rice cakes", buy: [4, "oz bag"], shop: "rice cakes" },
      { item: "172182", grams: 112, amount: "½ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" }
    ]
  },
  {
    id: "recipe-tofu-veggie-dip-cups",
    name: "Creamy Tofu Dip with Veggie Sticks",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 10,
    blurb: "A smooth tofu and lemon dip with crisp zucchini, carrot and pepper sticks for dunking.",
    steps: [
      "Pat the tofu dry and blend or mash it with the lemon juice, olive oil and a pinch of salt until smooth and creamy.",
      "Cut the zucchini, carrot and bell pepper into sticks.",
      "Spoon the dip into two small cups and pack the vegetable sticks alongside for dipping."
    ],
    ingredients: [
      { item: "172475", grams: 170, amount: "6 oz firm tofu", buy: [16, "oz"], shop: "firm tofu" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "171413", grams: 7, amount: "½ tbsp olive oil", buy: [17, "fl oz container"], shop: "olive oil" },
      { item: "169291", grams: 150, amount: "1 medium zucchini", buy: [1, "each"], shop: "zucchini" },
      { item: "170393", grams: 61, amount: "1 medium carrot", buy: [1, "lb bag"], shop: "carrots" },
      { item: "170427", grams: 60, amount: "½ medium green bell peppers", buy: [1, "each"], shop: "green bell pepper" }
    ]
  },
  {
    id: "recipe-cinnamon-rice-cake-almond-butter",
    name: "Cinnamon Rice Cakes with Almond Butter & Pear",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Crunchy rice cakes spread with almond butter and topped with thin pear slices and chia seeds.",
    steps: [
      "Spread the almond butter over the rice cakes and dust with a pinch of cinnamon.",
      "Core the pear and cut it into thin slices.",
      "Arrange the pear over the rice cakes and sprinkle with the chia seeds."
    ],
    ingredients: [
      { item: "170250", grams: 18, amount: "2 plain rice cakes", buy: [4, "oz bag"], shop: "rice cakes" },
      { item: "2262074", grams: 24, amount: "1½ tbsp almond butter", buy: [16, "oz"], shop: "almond butter" },
      { item: "169118", grams: 89, amount: "½ medium pears", buy: [3, "each"], shop: "pears" },
      { item: "170554", grams: 4, amount: "1 tsp chia seeds", buy: [12, "oz"], shop: "chia seeds" }
    ]
  },
  {
    id: "recipe-tuna-cream-cheese-cracker-plate",
    name: "Tuna & Cream Cheese Cracker Plate",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 8,
    blurb: "A no-cook snack plate of flaky tuna mixed with cream cheese, cucumber slices and crunchy whole-wheat crackers.",
    steps: [
      "Mash the cream cheese with the drained tuna and a pinch of black pepper until spreadable.",
      "Slice the cucumber into thin rounds.",
      "Arrange the crackers, tuna salad and cucumber on two plates and serve straight away."
    ],
    ingredients: [
      { item: "334194", grams: 115, amount: "1 can (3 oz) tuna in water, drained", buy: [5, "oz can"], shop: "canned tuna in water" },
      { item: "173418", grams: 29, amount: "2 tbsp cream cheese", buy: [8, "oz"], shop: "cream cheese" },
      { item: "172749", grams: 96, amount: "6 whole-wheat crackers", buy: [8, "oz"], shop: "whole wheat crackers" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" }
    ]
  },
  {
    id: "recipe-peanut-butter-banana-rice-cakes",
    name: "Peanut Butter & Banana Rice Cakes",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Crisp rice cakes spread with peanut butter and topped with banana coins and a drizzle of honey.",
    steps: [
      "Spread the peanut butter over the rice cakes.",
      "Slice the banana into coins and arrange them on top.",
      "Drizzle with the honey and eat straight away."
    ],
    ingredients: [
      { item: "170250", grams: 18, amount: "2 plain rice cakes", buy: [4, "oz bag"], shop: "rice cakes" },
      { item: "324860", grams: 24, amount: "1½ tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-chewy-oat-fruit-bars",
    name: "Chewy Oat & Apple Bars",
    mealType: "Snack",
    servings: 3,
    timeMinutes: 15,
    blurb: "No-bake oat bars with grated apple, peanut butter, maple syrup and chopped walnuts.",
    steps: [
      "Grate the apple and squeeze out the excess juice. Stir it with the peanut butter, maple syrup and chopped walnuts.",
      "Fold in the oats until the mixture holds together.",
      "Press into a small lined loaf pan and chill for 30 minutes. Cut into bars and keep leftovers in the fridge."
    ],
    ingredients: [
      { item: "2346396", grams: 100, amount: "1¼ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "324860", grams: 48, amount: "3 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "169661", grams: 40, amount: "2 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "170187", grams: 15, amount: "2 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "171688", grams: 182, amount: "1 medium apple", buy: [3, "lb bag"], shop: "apples" }
    ]
  },
  {
    id: "recipe-cinnamon-orange-cottage-cheese-cup",
    name: "Cinnamon Orange & Cottage Cheese Cup",
    mealType: "Snack",
    servings: 1,
    timeMinutes: 5,
    blurb: "Creamy cottage cheese with juicy orange segments, cinnamon and crunchy walnuts.",
    steps: [
      "Peel the orange and cut it into segments over the bowl so you catch the juice.",
      "Spoon the cottage cheese into a bowl and top with the orange segments.",
      "Dust with a pinch of cinnamon, scatter with the chopped walnuts and drizzle with honey."
    ],
    ingredients: [
      { item: "172182", grams: 169, amount: "¾ cups 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "169097", grams: 140, amount: "1 medium orange", buy: [3, "lb bag"], shop: "oranges" },
      { item: "170187", grams: 8, amount: "1 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-watermelon-kiwi-cottage-cheese-cups",
    name: "Watermelon, Kiwi & Cottage Cheese Cups",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 10,
    blurb: "Chilled watermelon cubes and kiwi with creamy cottage cheese, lemon and a little honey.",
    steps: [
      "Cut the watermelon into cubes and peel and dice the kiwi.",
      "Divide the cottage cheese between two cups or bowls and top with the watermelon and kiwi.",
      "Squeeze over the lemon, drizzle with the honey and chill until serving."
    ],
    ingredients: [
      { item: "167765", grams: 456, amount: "3 cups watermelon cubes", buy: [1, "each"], shop: "personal watermelon" },
      { item: "168153", grams: 150, amount: "2 medium kiwis", buy: [4, "each"], shop: "kiwi" },
      { item: "172182", grams: 225, amount: "1 cup 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "167746", grams: 15, amount: "¼ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-apple-peanut-butter-pretzel-plate",
    name: "Apple & Peanut Butter Pretzel Plate",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 5,
    blurb: "Crunchy apple slices and pretzels with a pot of peanut butter for dipping.",
    steps: [
      "Core and slice the apples into wedges.",
      "Divide the apple slices and pretzels between two plates and spoon the peanut butter into small dishes for dipping."
    ],
    ingredients: [
      { item: "171688", grams: 364, amount: "2 medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "167555", grams: 43, amount: "1½ oz pretzels", buy: [16, "oz bag"], shop: "pretzels" },
      { item: "324860", grams: 48, amount: "3 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" }
    ]
  },
  {
    id: "recipe-tuna-salad-saltine-crackers",
    name: "Tuna Salad on Saltine Crackers",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 10,
    blurb: "Crunchy saltine crackers topped with creamy tuna salad, cucumber and tomato.",
    steps: [
      "Drain the tuna and mix with the Greek yogurt, diced cucumber and chopped tomato. Season with salt and black pepper.",
      "Spoon the tuna salad onto the saltine crackers, sprinkle with black pepper and serve straight away."
    ],
    ingredients: [
      { item: "334194", grams: 115, amount: "1 can (3 oz) tuna in water, drained", buy: [5, "oz can"], shop: "canned tuna in water" },
      { item: "172746", grams: 36, amount: "12 saltine crackers", buy: [16, "oz container"], shop: "saltine crackers" },
      { item: "330137", grams: 61, amount: "¼ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "168409", grams: 52, amount: "½ cups diced cucumber", buy: [1, "each"], shop: "cucumber" },
      { item: "170457", grams: 100, amount: "1 medium tomato", buy: [2, "each"], shop: "tomatoes" }
    ]
  },
  {
    id: "recipe-frozen-greek-yogurt-grapes",
    name: "Frozen Greek Yogurt Grapes",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 10,
    blurb: "Sweet grapes coated in honey Greek yogurt and frozen into cool, creamy bites.",
    steps: [
      "Stir the Greek yogurt with the honey in a bowl.",
      "Add the grapes and toss gently until evenly coated.",
      "Spread on a parchment-lined tray and freeze for at least 2 hours, until firm. Serve straight from the freezer."
    ],
    ingredients: [
      { item: "174683", grams: 302, amount: "2 cups grapes", buy: [1, "lb"], shop: "grapes" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-granola-crunch-apple-sandwiches",
    name: "Granola Crunch Apple Sandwiches",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 5,
    blurb: "Crisp apple rounds sandwiched with peanut butter and crunchy granola bar pieces.",
    steps: [
      "Core the apples and cut them into thin rounds.",
      "Spread half the rounds with peanut butter, sprinkle with crumbled granola bar and top with the remaining apple rounds to make little sandwiches."
    ],
    ingredients: [
      { item: "171688", grams: 364, amount: "2 medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "324860", grams: 48, amount: "3 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "169681", grams: 40, amount: "1 peanut butter granola bar", buy: [6, "package"], shop: "peanut butter granola bars" }
    ]
  },
  {
    id: "recipe-pineapple-cottage-cheese-bowl",
    name: "Pineapple Cottage Cheese Bowl",
    mealType: "Snack",
    servings: 2,
    timeMinutes: 5,
    blurb: "Creamy cottage cheese with sweet pineapple, toasted cashews and a drizzle of honey.",
    steps: [
      "Toast the cashews in a dry pan for 2 minutes, until golden, then chop roughly.",
      "Divide the cottage cheese between two bowls and top with the pineapple chunks.",
      "Scatter with the cashews, drizzle with the honey and serve chilled."
    ],
    ingredients: [
      { item: "172182", grams: 225, amount: "1 cup 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "169124", grams: 248, amount: "1½ cups pineapple chunks", buy: [1, "each"], shop: "pineapple" },
      { item: "170162", grams: 18, amount: "2 tbsp chopped cashews", buy: [8, "oz"], shop: "cashews" },
      { item: "169640", grams: 14, amount: "2 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-grilled-banana-chocolate-quesadilla",
    name: "Banana & Dark Chocolate Quesadilla",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 10,
    blurb: "Crisp tortillas folded around melted dark chocolate and banana slices.",
    steps: [
      "Mash the bananas with a pinch of cinnamon, if you like.",
      "Spread the banana over one half of each tortilla, scatter with the chopped chocolate and fold over.",
      "Cook in a non-stick pan over medium heat for 2 minutes per side, until crisp and melty. Cut in half and serve warm."
    ],
    ingredients: [
      { item: "167535", grams: 84, amount: "2 medium flour tortillas (6-inch)", buy: [10, "package"], shop: "flour tortillas" },
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "170273", grams: 43, amount: "1½ oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "173410", grams: 5, amount: "1 tsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-baked-apple-crisp-oat-walnut",
    name: "Apple Crisp with Oat & Walnut Crumble",
    mealType: "Dessert",
    servings: 4,
    timeMinutes: 40,
    blurb: "Tender cinnamon apples under a buttery oat and walnut crumble.",
    steps: [
      "Heat the oven to 375°F (190°C). Toss the sliced apples with the honey, half the butter and a pinch of cinnamon in a baking dish.",
      "Rub the remaining butter into the oats, chopped walnuts and a pinch of salt, then scatter over the apples.",
      "Bake for 25–30 minutes, until the fruit is bubbling and the crumble is golden. Cool for 5 minutes before serving."
    ],
    ingredients: [
      { item: "171688", grams: 728, amount: "4 medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "2346396", grams: 80, amount: "1 cup old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170187", grams: 22, amount: "3 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169640", grams: 42, amount: "2 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-peach-berry-crumble-almond",
    name: "Peach & Berry Almond Crumble",
    mealType: "Dessert",
    servings: 4,
    timeMinutes: 35,
    blurb: "Juicy peaches and berries topped with a crisp oat and almond crumble.",
    steps: [
      "Heat the oven to 375°F (190°C). Toss the sliced peaches and berries with the honey and half the butter in a baking dish.",
      "Mix the oats, chopped almonds, remaining butter and a pinch of salt, then scatter over the fruit.",
      "Bake for 22–25 minutes, until bubbling at the edges and golden on top. Serve warm."
    ],
    ingredients: [
      { item: "169928", grams: 450, amount: "3 medium peaches", buy: [4, "each"], shop: "peaches" },
      { item: "167755", grams: 123, amount: "1 cup raspberries", buy: [1, "pint"], shop: "raspberries" },
      { item: "2346396", grams: 60, amount: "¾ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-strawberry-banana-ice-cream",
    name: "Strawberry Banana Nice Cream",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 10,
    blurb: "Frozen strawberries, banana and Greek yogurt blended into a creamy, spoonable ice cream.",
    steps: [
      "Put the frozen strawberries, frozen banana chunks, Greek yogurt and honey in a food processor.",
      "Blend for 2–3 minutes, scraping down the sides, until smooth and creamy.",
      "Spoon into two bowls and top with the chopped almonds. Serve straight away."
    ],
    ingredients: [
      { item: "168173", grams: 150, amount: "2 cups frozen strawberries", buy: [12, "oz bag"], shop: "frozen strawberries" },
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-mango-yogurt-frozen-bark",
    name: "Mango Yogurt Bark",
    mealType: "Dessert",
    servings: 4,
    timeMinutes: 15,
    blurb: "A frozen sheet of mango and Greek yogurt topped with blueberries and almonds.",
    steps: [
      "Line a small baking sheet with parchment. Mash half the mango and swirl it through the Greek yogurt and honey.",
      "Spread the mixture about ½ inch thick on the sheet. Chop the remaining mango and scatter it over with the blueberries and chopped almonds.",
      "Freeze for at least 3 hours, then break into rough pieces. Store in the freezer."
    ],
    ingredients: [
      { item: "169910", grams: 200, amount: "1 medium mango", buy: [1, "each"], shop: "mango" },
      { item: "330137", grams: 368, amount: "1½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171711", grams: 74, amount: "½ cups fresh blueberries", buy: [1, "pint"], shop: "blueberries" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-pb-chocolate-banana-bites",
    name: "Peanut Butter Chocolate Banana Bites",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 15,
    blurb: "Banana coins sandwiched with peanut butter and dipped in dark chocolate.",
    steps: [
      "Slice the bananas into ½-inch coins and sandwich them in pairs with the peanut butter. Freeze on a tray for 20 minutes.",
      "Melt the chocolate with the canola oil in short bursts in the microwave, stirring until smooth.",
      "Dip each frozen sandwich in the chocolate, return to the tray and freeze for 10 minutes, until set."
    ],
    ingredients: [
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "324860", grams: 80, amount: "5 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "170273", grams: 43, amount: "1½ oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "172336", grams: 4, amount: "1 tsp canola oil", buy: [24, "fl oz container"], shop: "canola oil" }
    ]
  },
  {
    id: "recipe-vanilla-roasted-berries-ice-cream",
    name: "Roasted Berry & Vanilla Ice Cream Bowls",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 20,
    blurb: "Warm roasted strawberries spooned over cold vanilla ice cream.",
    steps: [
      "Heat the oven to 400°F (200°C). Toss the strawberries with the honey and bake for 10–12 minutes, until soft and syrupy.",
      "Let the berries cool for 5 minutes.",
      "Scoop the ice cream into bowls, spoon the warm berries over the top and finish with chopped almonds."
    ],
    ingredients: [
      { item: "167575", grams: 198, amount: "3 scoops vanilla ice cream (about ½ cup each)", buy: [1, "pint"], shop: "vanilla ice cream" },
      { item: "167762", grams: 304, amount: "2 cups sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-chocolate-avocado-style-mousse",
    name: "Dark Chocolate Greek Yogurt Mousse",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 10,
    blurb: "Whipped Greek yogurt folded with melted dark chocolate and topped with raspberries.",
    steps: [
      "Melt the dark chocolate and let it cool for 5 minutes.",
      "Whisk the Greek yogurt with the honey, then fold in the chocolate until smooth and glossy.",
      "Spoon into two glasses, top with the raspberries and chill for 10 minutes before serving."
    ],
    ingredients: [
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170273", grams: 28, amount: "1 oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "167755", grams: 62, amount: "½ cups raspberries", buy: [1, "pint"], shop: "raspberries" },
      { item: "169640", grams: 7, amount: "1 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-banana-oat-cookies-dark-chocolate",
    name: "Banana Oat Cookies with Dark Chocolate & Almonds",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 25,
    blurb: "Chewy banana-sweetened oat cookies studded with dark chocolate chunks and toasted almonds.",
    steps: [
      "Heat the oven to 350°F (175°C) and line a baking sheet with parchment.",
      "Mash the bananas, then stir in the oats, half the chocolate, the chopped almonds and a pinch of salt.",
      "Spoon into 6 mounds, flatten slightly, top with the remaining chocolate and bake for 15–18 minutes, until golden."
    ],
    ingredients: [
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "2346396", grams: 60, amount: "¾ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170273", grams: 28, amount: "1 oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-peanut-butter-oat-cookie-skillet",
    name: "Peanut Butter Oat Skillet Cookie",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 25,
    blurb: "A warm, gooey peanut butter oat cookie baked in a skillet and scooped while soft.",
    steps: [
      "Heat the oven to 350°F (175°C). Mash the bananas and stir in the peanut butter and maple syrup, then fold in the oats and half the dark chocolate.",
      "Press the mixture into a small oven-safe skillet and scatter the remaining chocolate over the top.",
      "Bake for 15–18 minutes, until set at the edges but still soft in the middle. Cool for 5 minutes and spoon out."
    ],
    ingredients: [
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "324860", grams: 80, amount: "5 tbsp smooth peanut butter", buy: [16, "oz"], shop: "peanut butter" },
      { item: "2346396", grams: 120, amount: "1½ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170273", grams: 28, amount: "1 oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-walnut-maple-yogurt-parfait",
    name: "Walnut & Maple Yogurt Parfait",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 8,
    blurb: "Layers of Greek yogurt, maple syrup, toasted walnuts and grated apple.",
    steps: [
      "Toast the walnuts in a dry pan for 2 minutes, until fragrant, then chop.",
      "Spoon a third of the yogurt into two glasses, drizzle with maple syrup and add some grated apple. Repeat the layers.",
      "Finish with the remaining yogurt, walnuts and a final drizzle of maple syrup."
    ],
    ingredients: [
      { item: "330137", grams: 368, amount: "1½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170187", grams: 15, amount: "2 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "171688", grams: 182, amount: "1 medium apple", buy: [3, "lb bag"], shop: "apples" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-chocolate-strawberry-yogurt-cups",
    name: "Chocolate Strawberry Yogurt Cups",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 10,
    blurb: "Cold Greek yogurt cups with strawberries, banana, dark chocolate and toasted almonds.",
    steps: [
      "Melt the chocolate, then let it cool for 5 minutes while you hull and slice the strawberries and banana.",
      "Spoon the Greek yogurt into two small glasses.",
      "Top with the strawberries and banana, drizzle over the chocolate and finish with chopped almonds."
    ],
    ingredients: [
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167762", grams: 152, amount: "1 cup sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170273", grams: 21, amount: "¾ oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-orange-yogurt-pops",
    name: "Orange & Yogurt Ice Pops",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 10,
    blurb: "Creamy orange-yogurt ice pops with a little honey — make them in small paper cups.",
    steps: [
      "Whisk the Greek yogurt with the orange juice, honey and half the orange segments, crushed with a fork.",
      "Divide between 3 small paper cups and push a wooden stick into each.",
      "Freeze for at least 4 hours. Peel off the cups to serve; top with the remaining orange segments if you like."
    ],
    ingredients: [
      { item: "330137", grams: 368, amount: "1½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "169098", grams: 248, amount: "1 cup orange juice", buy: [64, "fl oz container"], shop: "orange juice" },
      { item: "169097", grams: 140, amount: "1 medium orange", buy: [3, "lb bag"], shop: "oranges" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-rice-cake-almond-butter-chocolate",
    name: "Rice Cakes with Almond Butter & Chocolate",
    mealType: "Dessert",
    servings: 1,
    timeMinutes: 5,
    blurb: "Crisp rice cakes with almond butter, banana and a drizzle of melted dark chocolate.",
    steps: [
      "Spread the almond butter over the rice cakes.",
      "Top with the sliced banana.",
      "Melt the chocolate and drizzle it over the top. Chill for 5 minutes if you like a firmer chocolate."
    ],
    ingredients: [
      { item: "170250", grams: 18, amount: "2 plain rice cakes", buy: [4, "oz bag"], shop: "rice cakes" },
      { item: "2262074", grams: 16, amount: "1 tbsp almond butter", buy: [16, "oz"], shop: "almond butter" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170273", grams: 14, amount: "½ oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" }
    ]
  },
  {
    id: "recipe-creamy-cinnamon-rice-pudding",
    name: "Creamy Cinnamon Rice Pudding",
    mealType: "Dessert",
    servings: 4,
    timeMinutes: 30,
    blurb: "A stove-top rice pudding with milk, honey, cinnamon and toasted almonds.",
    steps: [
      "Combine the rice, milk and a pinch of salt in a saucepan. Cook over low-medium heat for 15–18 minutes, stirring often, until thick and creamy.",
      "Stir in the honey and a pinch of cinnamon and cook for 2 minutes more.",
      "Spoon into bowls and top with the toasted almonds and a little more cinnamon."
    ],
    ingredients: [
      { item: "168878", grams: 390, amount: "2 cups cooked white rice", buy: [1, "lb"], shop: "white rice" },
      { item: "171265", grams: 732, amount: "3 cups whole milk", buy: [64, "fl oz ounce"], shop: "whole milk" },
      { item: "169661", grams: 40, amount: "2 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-frozen-chocolate-banana-bark",
    name: "Frozen Chocolate Banana Yogurt Bark",
    mealType: "Dessert",
    servings: 4,
    timeMinutes: 15,
    blurb: "Frozen yogurt bark swirled with mashed banana, dark chocolate and crunchy walnuts.",
    steps: [
      "Mash the banana and stir it into the Greek yogurt with the honey.",
      "Spread the mixture about ½ inch thick on a parchment-lined tray. Scatter with the chopped chocolate and walnuts.",
      "Freeze for at least 3 hours, then break into pieces. Store in the freezer."
    ],
    ingredients: [
      { item: "330137", grams: 368, amount: "1½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "170273", grams: 28, amount: "1 oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "170187", grams: 15, amount: "2 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-strawberry-shortcake-parfait",
    name: "Strawberry Shortcake-Style Yogurt Parfait",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 10,
    blurb: "Layers of crushed whole-wheat crackers, strawberries, Greek yogurt and whipped cream.",
    steps: [
      "Toss the sliced strawberries with half the honey and let them sit for 5 minutes.",
      "Whip the cream with the remaining honey until soft peaks form, then fold in the Greek yogurt.",
      "Crumble half the crackers into two glasses, add half the strawberries, then the cream and the rest of the berries and crackers."
    ],
    ingredients: [
      { item: "167762", grams: 304, amount: "2 cups sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170859", grams: 60, amount: "¼ cups heavy whipping cream", buy: [8, "fl oz container"], shop: "heavy whipping cream" },
      { item: "172749", grams: 64, amount: "4 whole-wheat crackers", buy: [8, "oz"], shop: "whole wheat crackers" },
      { item: "169640", grams: 14, amount: "2 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-warm-apple-almond-butter-toast",
    name: "Warm Apple Almond Butter Toast",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 12,
    blurb: "Whole-wheat toast with almond butter, warm cinnamon apples and melted dark chocolate.",
    steps: [
      "Toast the bread. Melt the butter in a small pan and cook the diced apple with a pinch of cinnamon for 5–6 minutes, until tender.",
      "Spread the toast with the almond butter and spoon the warm apple over the top.",
      "Shave or grate the chocolate over the toast and serve warm."
    ],
    ingredients: [
      { item: "172688", grams: 56, amount: "2 slices whole-wheat bread", buy: [1, "package"], shop: "whole wheat bread" },
      { item: "171688", grams: 364, amount: "2 medium apples", buy: [3, "lb bag"], shop: "apples" },
      { item: "2262074", grams: 32, amount: "2 tbsp almond butter", buy: [16, "oz"], shop: "almond butter" },
      { item: "170273", grams: 21, amount: "¾ oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "173410", grams: 5, amount: "1 tsp salted butter", buy: [16, "oz"], shop: "salted butter" }
    ]
  },
  {
    id: "recipe-lemon-yogurt-mousse-berry",
    name: "Lemon Yogurt Mousse with Blueberries",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 10,
    blurb: "Airy whipped Greek yogurt with lemon and honey, topped with blueberries and crushed crackers.",
    steps: [
      "Whisk the Greek yogurt with 1 tbsp of the honey and the lemon juice until smooth.",
      "Whip the cream with the remaining honey to soft peaks, then fold it into the yogurt mixture.",
      "Spoon into two glasses, top with the blueberries and crushed crackers and chill for 10 minutes."
    ],
    ingredients: [
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170859", grams: 60, amount: "¼ cups heavy whipping cream", buy: [8, "fl oz container"], shop: "heavy whipping cream" },
      { item: "171711", grams: 148, amount: "1 cup fresh blueberries", buy: [1, "pint"], shop: "blueberries" },
      { item: "172749", grams: 32, amount: "2 whole-wheat crackers", buy: [8, "oz"], shop: "whole wheat crackers" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "169640", grams: 14, amount: "2 tsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-warm-maple-milk-peaches",
    name: "Warm Maple Peaches with Vanilla Ice Cream",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 15,
    blurb: "Skillet-caramelized peaches with maple syrup and butter, spooned over vanilla ice cream.",
    steps: [
      "Melt the butter in a skillet over medium heat. Add the sliced peaches and cook for 4–5 minutes, turning, until golden.",
      "Stir in the maple syrup and a pinch of salt and cook for 1 minute more.",
      "Scoop the ice cream into bowls, spoon the warm peaches and syrup over the top and finish with the toasted almonds."
    ],
    ingredients: [
      { item: "169928", grams: 450, amount: "3 medium peaches", buy: [4, "each"], shop: "peaches" },
      { item: "167575", grams: 198, amount: "3 scoops vanilla ice cream (about ½ cup each)", buy: [1, "pint"], shop: "vanilla ice cream" },
      { item: "169661", grams: 30, amount: "1½ tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "173410", grams: 14, amount: "1 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-cottage-cheese-raspberry-chia-cup",
    name: "Raspberry & Chia Cottage Cheese Cup",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 8,
    blurb: "Whipped cottage cheese sweetened with honey, layered with raspberries and chia seeds.",
    steps: [
      "Mash or blend the cottage cheese with the honey until smooth.",
      "Crush half the raspberries with a fork and swirl them through the cottage cheese.",
      "Spoon into two small glasses, top with the remaining raspberries, the chia seeds and chopped almonds."
    ],
    ingredients: [
      { item: "172182", grams: 225, amount: "1 cup 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "167755", grams: 123, amount: "1 cup raspberries", buy: [1, "pint"], shop: "raspberries" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170554", grams: 12, amount: "1 tbsp chia seeds", buy: [12, "oz"], shop: "chia seeds" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-cherry-oat-crumble",
    name: "Warm Cherry Oat Crumble",
    mealType: "Dessert",
    servings: 4,
    timeMinutes: 40,
    blurb: "Sweet cherries baked under a buttery oat and almond crumble.",
    steps: [
      "Heat the oven to 375°F (190°C). Pit the cherries, toss with the maple syrup and spread in a baking dish.",
      "Rub the butter into the oats, almonds and a pinch of salt until crumbly, then scatter over the fruit.",
      "Bake for 22–25 minutes, until golden and bubbling. Cool for 5 minutes and serve warm."
    ],
    ingredients: [
      { item: "171719", grams: 462, amount: "3 cups pitted cherries", buy: [1, "lb"], shop: "cherries" },
      { item: "2346396", grams: 60, amount: "¾ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "173410", grams: 28, amount: "2 tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169661", grams: 30, amount: "1½ tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" }
    ]
  },
  {
    id: "recipe-pineapple-strawberry-frozen-yogurt-cups",
    name: "Pineapple & Strawberry Frozen Yogurt Cups",
    mealType: "Dessert",
    servings: 4,
    timeMinutes: 10,
    blurb: "Tangy-sweet frozen yogurt cups with pineapple, strawberries, maple syrup and toasted cashews.",
    steps: [
      "Drain the pineapple if it is very juicy, then stir it with the chopped strawberries, Greek yogurt and maple syrup.",
      "Spoon into four small paper cups and scatter the chopped cashews on top.",
      "Freeze for at least 3 hours, until firm. Let the cups sit at room temperature for 5 minutes before eating."
    ],
    ingredients: [
      { item: "169124", grams: 330, amount: "2 cups pineapple chunks", buy: [1, "each"], shop: "pineapple" },
      { item: "330137", grams: 368, amount: "1½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167762", grams: 228, amount: "1½ cups sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "169661", grams: 20, amount: "1 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "170162", grams: 18, amount: "2 tbsp chopped cashews", buy: [8, "oz"], shop: "cashews" }
    ]
  },
  {
    id: "recipe-strawberry-cheesecake-style-cups",
    name: "Strawberry Cream Cheese Cups",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 10,
    blurb: "No-bake cups of whipped cream cheese, Greek yogurt and strawberries over a crushed cracker base.",
    steps: [
      "Beat the cream cheese with the Greek yogurt and honey until smooth and fluffy.",
      "Crush the crackers coarsely and divide between two glasses. Spoon over the cream cheese mixture.",
      "Top with the sliced strawberries and a few toasted? no — and a few chopped almonds. Chill until serving."
    ],
    ingredients: [
      { item: "173418", grams: 58, amount: "4 tbsp cream cheese", buy: [8, "oz"], shop: "cream cheese" },
      { item: "330137", grams: 122, amount: "½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "167762", grams: 152, amount: "1 cup sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "172749", grams: 48, amount: "3 whole-wheat crackers", buy: [8, "oz"], shop: "whole wheat crackers" },
      { item: "170567", grams: 9, amount: "1 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-chocolate-dipped-orange-slices",
    name: "Chocolate-Dipped Orange Slices with Almonds",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 15,
    blurb: "Juicy orange rounds half-dipped in dark chocolate and finished with chopped toasted almonds.",
    steps: [
      "Peel the oranges and slice them into rounds about ½ inch thick. Pat dry with paper towel.",
      "Melt the dark chocolate in short bursts in the microwave, stirring until smooth.",
      "Dip half of each orange slice in the chocolate, lay on a parchment-lined tray and sprinkle with the chopped almonds. Chill for 15 minutes, until set."
    ],
    ingredients: [
      { item: "169097", grams: 420, amount: "3 medium oranges", buy: [3, "lb bag"], shop: "oranges" },
      { item: "170273", grams: 57, amount: "2 oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "170567", grams: 36, amount: "4 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-blueberry-yogurt-popsicles",
    name: "Blueberry Yogurt Popsicles",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 10,
    blurb: "Creamy Greek yogurt and blueberry ice pops with banana and a little honey.",
    steps: [
      "Blend the Greek yogurt, blueberries, banana and honey until smooth.",
      "Pour into three ice-pop molds or small paper cups with wooden sticks inserted.",
      "Freeze for at least 4 hours, until solid. Run the mold under warm water briefly to release."
    ],
    ingredients: [
      { item: "330137", grams: 368, amount: "1½ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "171711", grams: 148, amount: "1 cup fresh blueberries", buy: [1, "pint"], shop: "blueberries" },
      { item: "173944", grams: 118, amount: "1 medium banana", buy: [1, "bunch"], shop: "bananas" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-kiwi-orange-berry-honey-yogurt-salad",
    name: "Kiwi, Orange & Berry Salad with Honey Yogurt",
    mealType: "Dessert",
    servings: 4,
    timeMinutes: 10,
    blurb: "A bright fruit salad of kiwi, orange and berries in a honey yogurt dressing with hemp seeds.",
    steps: [
      "Peel and slice the kiwi and oranges. Hull and halve the strawberries.",
      "Whisk the Greek yogurt with the honey and lemon juice in a large bowl.",
      "Fold in the kiwi, oranges, strawberries and blueberries. Chill for 10 minutes, then scatter with the hemp seeds and serve."
    ],
    ingredients: [
      { item: "168153", grams: 300, amount: "4 medium kiwis", buy: [4, "each"], shop: "kiwi" },
      { item: "169097", grams: 280, amount: "2 medium oranges", buy: [3, "lb bag"], shop: "oranges" },
      { item: "167762", grams: 304, amount: "2 cups sliced strawberries", buy: [1, "lb container"], shop: "strawberries" },
      { item: "171711", grams: 148, amount: "1 cup fresh blueberries", buy: [1, "pint"], shop: "blueberries" },
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "167746", grams: 30, amount: "½ lemons", buy: [2, "lb bag"], shop: "lemons" },
      { item: "170148", grams: 20, amount: "2 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" }
    ]
  },
  {
    id: "recipe-mango-cottage-cheese-whip",
    name: "Mango Cottage Cheese Whip",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 8,
    blurb: "Whipped cottage cheese and ripe mango with a hint of lemon and crunchy hemp seeds.",
    steps: [
      "Blend or mash the cottage cheese with the mango, honey and a pinch of salt until smooth and thick.",
      "Spoon into two glasses and chill for 10 minutes, until firm.",
      "Top with the hemp seeds and a few extra mango cubes before serving."
    ],
    ingredients: [
      { item: "172182", grams: 225, amount: "1 cup 2% cottage cheese", buy: [16, "oz container"], shop: "cottage cheese 2%" },
      { item: "169910", grams: 200, amount: "1 medium mango", buy: [1, "each"], shop: "mango" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170148", grams: 10, amount: "1 tbsp hemp seeds", buy: [8, "oz"], shop: "hemp seeds" }
    ]
  },
  {
    id: "recipe-creamy-berry-orange-ice-pops",
    name: "Creamy Berry-Orange Ice Pops",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 10,
    blurb: "Creamy ice pops of orange juice, frozen berries, Greek yogurt and a little honey.",
    steps: [
      "Blend the orange juice, strawberries, blueberries, Greek yogurt and honey until smooth.",
      "Pour into three ice-pop molds or small paper cups with wooden sticks inserted.",
      "Freeze for at least 4 hours, until solid. Release from the molds and serve cold."
    ],
    ingredients: [
      { item: "169098", grams: 496, amount: "2 cups orange juice", buy: [64, "fl oz container"], shop: "orange juice" },
      { item: "168173", grams: 75, amount: "1 cup frozen strawberries", buy: [12, "oz bag"], shop: "frozen strawberries" },
      { item: "173950", grams: 78, amount: "1 cup frozen blueberries", buy: [12, "oz bag"], shop: "frozen blueberries" },
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-cherry-maple-sundaes-almonds",
    name: "Cherry Maple Sundaes with Almonds",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 10,
    blurb: "Vanilla ice cream with warm maple cherries, toasted almonds and a little dark chocolate.",
    steps: [
      "Slice the almonds and toast in a dry pan for 2 minutes. Set aside.",
      "Warm the cherries with the maple syrup in a small saucepan for 3–4 minutes, until juicy and syrupy.",
      "Divide the ice cream between three bowls, spoon over the warm cherries and scatter with the almonds and shaved dark chocolate."
    ],
    ingredients: [
      { item: "167575", grams: 264, amount: "4 scoops vanilla ice cream (about ½ cup each)", buy: [1, "pint"], shop: "vanilla ice cream" },
      { item: "171719", grams: 231, amount: "1½ cups pitted cherries", buy: [1, "lb"], shop: "cherries" },
      { item: "169661", grams: 40, amount: "2 tbsp maple syrup", buy: [12, "fl oz container"], shop: "maple syrup" },
      { item: "170567", grams: 27, amount: "3 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" },
      { item: "170273", grams: 14, amount: "½ oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" }
    ]
  },
  {
    id: "recipe-poached-pears-honey-yogurt-walnuts",
    name: "Poached Pears with Honey Yogurt & Walnuts",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 25,
    blurb: "Tender pears poached in apple juice and honey, served with Greek yogurt and toasted walnuts.",
    steps: [
      "Peel, halve and core the pears. Put them in a saucepan with the apple juice and honey and bring to a gentle simmer.",
      "Cover and poach over low heat for 12–15 minutes, turning once, until tender. Lift out and cool for 5 minutes.",
      "Serve the pears with a spoonful of Greek yogurt, the poaching syrup and the toasted walnuts scattered on top."
    ],
    ingredients: [
      { item: "169118", grams: 534, amount: "3 medium pears", buy: [3, "each"], shop: "pears" },
      { item: "173933", grams: 372, amount: "1½ cups apple juice", buy: [64, "fl oz container"], shop: "apple juice" },
      { item: "169640", grams: 42, amount: "2 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "330137", grams: 184, amount: "¾ cups plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "170187", grams: 22, amount: "3 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" }
    ]
  },
  {
    id: "recipe-chocolate-pots-half-and-half",
    name: "Chocolate Pots with Half-and-Half",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 20,
    blurb: "Silky dark chocolate custard pots made with half-and-half, egg yolks and a touch of honey.",
    steps: [
      "Warm the half-and-half in a small saucepan over medium-low heat until steaming, then whisk in the chopped dark chocolate until smooth. Remove from the heat.",
      "Whisk the egg yolks with the honey in a bowl. Slowly whisk in a little of the warm chocolate mixture, then pour it all back into the saucepan.",
      "Cook over low heat for 3–4 minutes, stirring constantly, until slightly thickened. Do not let it boil.",
      "Pour into three small glasses and chill for at least 2 hours before serving."
    ],
    ingredients: [
      { item: "171255", grams: 363, amount: "1½ cups half-and-half", buy: [16, "fl oz container"], shop: "half and half" },
      { item: "170273", grams: 85, amount: "3 oz dark chocolate (70-85%)", buy: [3, "oz"], shop: "dark chocolate 70%" },
      { item: "172184", grams: 51, amount: "3 large egg yolks", buy: [12, "oz container"], shop: "egg yolks" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-peach-granola-yogurt-parfait",
    name: "Peach & Granola Yogurt Parfait",
    mealType: "Dessert",
    servings: 2,
    timeMinutes: 10,
    blurb: "Layers of creamy Greek yogurt, juicy peaches, crunchy granola and toasted almonds with a honey drizzle.",
    steps: [
      "Slice the peaches. Crumble the granola bars into rough pieces.",
      "Spoon half the Greek yogurt into two glasses, add a layer of peaches and granola, then repeat.",
      "Drizzle with the honey, scatter with the almonds and serve."
    ],
    ingredients: [
      { item: "169928", grams: 300, amount: "2 medium peaches", buy: [4, "each"], shop: "peaches" },
      { item: "167542", grams: 50, amount: "2 granola bars", buy: [6, "package"], shop: "granola bars" },
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170567", grams: 18, amount: "2 tbsp chopped almonds", buy: [8, "oz"], shop: "almonds" }
    ]
  },
  {
    id: "recipe-cranberry-apple-yogurt-ice-pops",
    name: "Cranberry Apple Yogurt Ice Pops",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 10,
    blurb: "Tangy ice pops of cranberry juice, apple juice and creamy Greek yogurt with a little honey.",
    steps: [
      "Whisk the cranberry juice, apple juice, Greek yogurt and honey until smooth.",
      "Pour into three ice-pop molds or small paper cups with wooden sticks inserted.",
      "Freeze for at least 4 hours, until solid. Release from the molds and serve cold."
    ],
    ingredients: [
      { item: "168117", grams: 253, amount: "1 cup cranberry juice", buy: [64, "fl oz container"], shop: "cranberry juice" },
      { item: "173933", grams: 124, amount: "½ cups apple juice", buy: [64, "fl oz container"], shop: "apple juice" },
      { item: "330137", grams: 245, amount: "1 cup plain nonfat Greek yogurt", buy: [32, "oz container"], shop: "plain nonfat greek yogurt" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" }
    ]
  },
  {
    id: "recipe-carrot-cake-oat-cookies",
    name: "Carrot Cake Oat Cookies",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 15,
    blurb: "Soft banana-sweetened oat cookies packed with grated carrot, walnuts and a touch of honey.",
    steps: [
      "Heat the oven to 350°F (175°C). Mash the bananas, then stir in the honey, grated carrots, oats and walnuts until well combined.",
      "Drop heaped tablespoons of the mixture onto a parchment-lined baking sheet, flattening each slightly.",
      "Bake for 15–18 minutes, until set and lightly golden. Cool on the sheet for 5 minutes before serving."
    ],
    ingredients: [
      { item: "2346396", grams: 100, amount: "1¼ cups old-fashioned rolled oats (dry)", buy: [1, "lb"], shop: "old fashioned rolled oats" },
      { item: "170393", grams: 122, amount: "2 medium carrots", buy: [1, "lb bag"], shop: "carrots" },
      { item: "173944", grams: 236, amount: "2 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "169640", grams: 21, amount: "1 tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170187", grams: 22, amount: "3 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" }
    ]
  },
  {
    id: "recipe-caramelized-bananas-vanilla-ice-cream",
    name: "Caramelized Bananas with Vanilla Ice Cream",
    mealType: "Dessert",
    servings: 3,
    timeMinutes: 15,
    blurb: "Golden caramelized bananas with honey and toasted walnuts spooned over cold vanilla ice cream.",
    steps: [
      "Slice the bananas in half lengthwise. Melt the butter in a large skillet over medium-high heat.",
      "Add the bananas cut side down and cook for 2–3 minutes, until golden. Turn carefully, drizzle with the honey and scatter over the walnuts. Cook for 1 minute more.",
      "Divide the ice cream between three bowls, top with the warm bananas, sauce and walnuts and serve straight away."
    ],
    ingredients: [
      { item: "173944", grams: 354, amount: "3 medium bananas", buy: [1, "bunch"], shop: "bananas" },
      { item: "173410", grams: 21, amount: "1½ tbsp salted butter", buy: [16, "oz"], shop: "salted butter" },
      { item: "169640", grams: 32, amount: "1½ tbsp honey", buy: [12, "oz"], shop: "honey" },
      { item: "170187", grams: 22, amount: "3 tbsp chopped walnuts", buy: [8, "oz"], shop: "walnuts" },
      { item: "167575", grams: 198, amount: "3 scoops vanilla ice cream (about ½ cup each)", buy: [1, "pint"], shop: "vanilla ice cream" }
    ]
  }
];
