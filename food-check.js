// Client-side food photo verification using TensorFlow.js + MobileNet
// Approves photos that appear to be food and declines non-food uploads.

(function () {
  let modelPromise = null;

  // ImageNet classes / substrings representing real food, dishes, ingredients, and drinks
  const FOOD_KEYWORDS = [
    "burger", "cheeseburger", "hotdog", "hot dog", "sandwich", "bagel", "pretzel",
    "pizza", "burrito", "taco", "guacamole", "hummus", "salsa", "sauce", "dip",
    "salad", "plate", "bowl", "platter", "soup", "consomme", "stew", "chili", "broth",
    "carbonara", "pasta", "spaghetti", "noodle", "ramen", "lasagna", "macaroni",
    "meatloaf", "potpie", "pot pie", "pastry", "pie", "tart", "quiche", "croissant",
    "bread", "french loaf", "toast", "bun", "roll", "muffin", "waffle", "pancake",
    "dough", "biscuit", "cracker", "cookie", "brownie", "cake", "cupcake", "donut",
    "ice cream", "sorbet", "pudding", "trifle", "chocolate", "confectionery", "candy",
    "chicken", "turkey", "wing", "drumstick", "roast", "steak", "beef", "meat",
    "pork", "bacon", "sausage", "pepperoni", "ham", "rib", "kebab", "barbecue",
    "fish", "salmon", "tuna", "shrimp", "lobster", "crab", "sushi", "seafood",
    "egg", "omelet", "omelette", "cheese", "butter", "cream", "yogurt", "milk",
    "rice", "grain", "oatmeal", "cereal", "granola", "bean", "lentil", "tofu",
    "broccoli", "cauliflower", "cabbage", "lettuce", "spinach", "kale", "cucumber",
    "zucchini", "squash", "carrot", "potato", "french fry", "fries", "onion",
    "garlic", "mushroom", "pepper", "bell pepper", "tomato", "corn", "artichoke",
    "asparagus", "avocado", "olive", "vegetable", "salad",
    "apple", "banana", "orange", "lemon", "lime", "strawberry", "berry", "grape",
    "pineapple", "mango", "peach", "pear", "melon", "fig", "pomegranate", "fruit",
    "nut", "almond", "peanut", "walnut", "cashew", "seed",
    "espresso", "coffee", "cappuccino", "latte", "tea", "juice", "smoothie",
    "milkshake", "egg nog", "eggnog", "burrito", "falafel", "wok", "frying pan",
    "dish", "meal", "food", "mashed potato", "baked", "grilled", "fried",
    "cornmeal", "cucumber", "head cabbage", "cardoon", "spaghetti squash",
    "butternut squash", "acorn squash", "custard apple", "granny smith"
  ];

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(s);
    });
  }

  async function ensureModel() {
    if (!modelPromise) {
      modelPromise = (async () => {
        await loadScript("https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js");
        await loadScript("https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js");
        return await window.mobilenet.load({ version: 2, alpha: 1.0 });
      })();
    }
    return modelPromise;
  }

  function readAndResizeImage(file, maxWidth = 640) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) {
        reject(new Error("Please choose a valid image file (JPG, PNG, or WebP)."));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read the uploaded file."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Could not decode the uploaded image."));
        img.onload = () => {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
          resolve({ img, dataUrl });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function isFoodClassName(className) {
    const lower = String(className || "").toLowerCase();
    return FOOD_KEYWORDS.some((kw) => lower.includes(kw));
  }

  window.NutriQuestFoodCheck = {
    async verifyAndPrepare(file) {
      const { img, dataUrl } = await readAndResizeImage(file);
      const model = await ensureModel();
      const predictions = await model.classify(img, 5);

      const foodHits = predictions.filter((p) => isFoodClassName(p.className));
      const bestFood = foodHits[0] || null;
      const totalFoodProb = foodHits.reduce((sum, p) => sum + p.probability, 0);
      const topGuess = predictions[0];

      // Strict food approval rule:
      // Approve if a food class is >= 12% OR combined food classes >= 25%
      const approved =
        (bestFood && bestFood.probability >= 0.12) || totalFoodProb >= 0.25;

      const label = (approved && bestFood ? bestFood.className : topGuess?.className || "unknown")
        .split(",")[0]
        .trim();
      const confidence = Math.round(
        ((approved && bestFood ? Math.max(bestFood.probability, totalFoodProb) : topGuess?.probability || 0)) * 100
      );

      return {
        approved,
        label,
        confidence,
        dataUrl: approved ? dataUrl : null,
        predictions
      };
    }
  };
})();
