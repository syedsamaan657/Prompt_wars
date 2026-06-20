// ==========================================
// ChefAI - Core Application Logic (INR & Pan-Indian & Non-Veg)
// ==========================================

// Global State
let currentPlan = {
  meals: { breakfast: null, lunch: null, dinner: null },
  activeSubstitutions: {}, // Key: original ingredient name, Value: substitution object
  targetBudget: 500.00
};

// ==========================================
// 1. Pan-Indian Recipe Database
// ==========================================
const RECIPE_POOL = [
  // --- BREAKFASTS ---
  {
    id: "bf-poha-vegan",
    title: "Masala Kanda Poha with Peanuts",
    type: "breakfast",
    prepTime: 8,
    cookTime: 10,
    tags: { diet: ["vegan", "vegetarian", "dairy-free", "gluten-free", "none"], energy: ["low", "medium"], schedule: ["busy", "balanced"] },
    ingredients: [
      { name: "Poha (Flattened Rice)", amount: "1.5 cups", cost: 30.00, category: "Pantry", subs: [{ name: "Quinoa Flakes", cost: 90.00, desc: "High protein modern swap" }] },
      { name: "Raw Peanuts", amount: "3 tbsp", cost: 20.00, category: "Pantry", subs: [] },
      { name: "Onion & Green Chillies", amount: "1 medium", cost: 15.00, category: "Produce", subs: [] },
      { name: "Mustard Seeds & Curry Leaves", amount: "1 tsp", cost: 10.00, category: "Pantry", subs: [] },
      { name: "Fresh Lemon & Coriander", amount: "garnish", cost: 10.00, category: "Produce", subs: [] }
    ],
    steps: [
      "Wash poha in a colander until soft, drain water and add a pinch of turmeric and salt.",
      "Heat vegetable oil in a pan, fry peanuts until golden brown, then set them aside.",
      "In the same oil, temper mustard seeds, curry leaves, and green chillies.",
      "Add finely chopped onions and sauté until translucent.",
      "Add poha and fried peanuts, mix gently, cover and steam for 3 minutes. Garnish with fresh coriander and lemon juice."
    ]
  },
  {
    id: "bf-idlisambar-south",
    title: "South Indian Idli with Sambar & Coconut Chutney",
    type: "breakfast",
    prepTime: 5,
    cookTime: 12,
    tags: { diet: ["vegan", "vegetarian", "dairy-free", "gluten-free", "none"], energy: ["low", "medium", "high"], schedule: ["busy", "balanced"] },
    ingredients: [
      { name: "Fermented Idli Batter", amount: "2 cups", cost: 60.00, category: "Pantry", subs: [] },
      { name: "Mixed Sambar Veggies", amount: "1 cup", cost: 40.00, category: "Produce", subs: [] },
      { name: "Tamarind & Sambar Masala", amount: "2 tbsp", cost: 20.00, category: "Pantry", subs: [] },
      { name: "Fresh Coconut Chutney", amount: "1/2 cup", cost: 30.00, category: "Dairy/Proteins", subs: [{ name: "Peanut Chutney", cost: 20.00, desc: "Cheaper option" }] }
    ],
    steps: [
      "Pour batter into greased idli molds and steam for 10-12 minutes.",
      "Boil sambar veggies with toor dal, tamarind pulp, and sambar masala powder in a pot.",
      "Temper the sambar with mustard seeds, dried red chillies, and curry leaves.",
      "Serve warm, fluffy idlis with hot sambar and fresh coconut chutney."
    ]
  },
  {
    id: "bf-paneerbhurji-north",
    title: "Spiced Paneer Bhurji & Toast",
    type: "breakfast",
    prepTime: 12,
    cookTime: 10,
    tags: { diet: ["vegetarian", "none"], energy: ["medium", "high"], schedule: ["busy", "balanced"] },
    ingredients: [
      { name: "Fresh Paneer", amount: "150g", cost: 100.00, category: "Dairy/Proteins", subs: [{ name: "Organic Tofu", cost: 60.00, desc: "Vegan/Dairy-free option" }] },
      { name: "Whole Wheat Bread", amount: "4 slices", cost: 30.00, category: "Pantry", subs: [{ name: "Lettuce Wraps", cost: 15.00, desc: "Low carb option" }] },
      { name: "Onions & Tomatoes", amount: "1 cup chopped", cost: 25.00, category: "Produce", subs: [] },
      { name: "Garam Masala & Turmeric", amount: "1 tsp", cost: 10.00, category: "Pantry", subs: [] },
      { name: "Butter", amount: "1 tbsp", cost: 20.00, category: "Dairy/Proteins", subs: [{ name: "Mustard Oil", cost: 8.00, desc: "Dairy-free & cheaper" }] }
    ],
    steps: [
      "Crumble fresh paneer with your fingers and set aside.",
      "Heat butter/oil in a pan, sauté onions and green chillies until light brown.",
      "Add tomatoes, turmeric, red chilli powder, and salt. Cook until mushy.",
      "Add crumbled paneer, cook for 3 minutes, sprinkle garam masala and chopped coriander.",
      "Serve hot with toasted whole wheat bread slices."
    ]
  },
  {
    id: "bf-keemaghotala-nonveg",
    title: "Spiced Chicken Keema Ghotala & Pav",
    type: "breakfast",
    prepTime: 15,
    cookTime: 15,
    tags: { diet: ["non-veg", "none"], energy: ["medium", "high"], schedule: ["balanced", "relaxed"] },
    ingredients: [
      { name: "Minced Chicken Keema", amount: "200g", cost: 120.00, category: "Dairy/Proteins", subs: [{ name: "Soya Keema", cost: 50.00, desc: "Vegetarian/Vegan option" }, { name: "Mutton Keema", cost: 220.00, desc: "Premium meat option" }] },
      { name: "Soft Pav Buns", amount: "2 pieces", cost: 25.00, category: "Pantry", subs: [{ name: "Wheat Toast", cost: 15.00, desc: "Healthy swap" }] },
      { name: "Onions, Chillies & Ginger", amount: "1 cup chopped", cost: 20.00, category: "Produce", subs: [] },
      { name: "Garam Masala & Coriander", amount: "1 tsp", cost: 15.00, category: "Pantry", subs: [] },
      { name: "Farm Egg", amount: "1 large", cost: 10.00, category: "Dairy/Proteins", subs: [{ name: "No Egg", cost: 0.00, desc: "Omit egg topper" }] }
    ],
    steps: [
      "Heat oil in a pan, sauté onions and ginger-garlic paste until brown.",
      "Add tomatoes, green chillies, red chilli powder, and minced keema. Sauté for 5 minutes.",
      "Add a splash of water, cover and cook for 8 minutes until chicken is cooked.",
      "Mash in a soft-boiled egg (optional) or serve topped with a sunny-side-up fried egg.",
      "Serve hot with butter-toasted pav buns."
    ]
  },
  {
    id: "bf-omelette-nonveg",
    title: "Spiced Indian Masala Omelette & Pav",
    type: "breakfast",
    prepTime: 5,
    cookTime: 5,
    tags: { diet: ["non-veg", "none", "dairy-free"], energy: ["low", "medium"], schedule: ["busy", "balanced"] },
    ingredients: [
      { name: "Farm Eggs", amount: "2 large", cost: 20.00, category: "Dairy/Proteins", subs: [] },
      { name: "Soft Pav Bun", amount: "1 piece", cost: 10.00, category: "Pantry", subs: [{ name: "Lettuce Wrap", cost: 5.00, desc: "Keto/Low carb swap" }] },
      { name: "Onions & Green Chillies", amount: "1/2 cup chopped", cost: 15.00, category: "Produce", subs: [] },
      { name: "Turmeric & Pepper", amount: "1/2 tsp", cost: 5.00, category: "Pantry", subs: [] },
      { name: "Refined Oil", amount: "1 tbsp", cost: 5.00, category: "Pantry", subs: [{ name: "Ghee", cost: 15.00, desc: "Premium butter flavor" }] }
    ],
    steps: [
      "Whisk eggs with finely chopped onions, green chillies, fresh coriander, turmeric, salt, and pepper.",
      "Heat oil or ghee in a flat skillet over medium heat.",
      "Pour egg mixture and tilt pan to spread evenly. Cook for 2 minutes until base is set.",
      "Flip and cook the other side for 1 minute.",
      "Fold and serve hot inside toasted pav bun."
    ]
  },

  // --- LUNCHES ---
  {
    id: "lh-lemonrice-south",
    title: "Tangy Lemon Basmati Rice with Papad",
    type: "lunch",
    prepTime: 10,
    cookTime: 10,
    tags: { diet: ["vegan", "vegetarian", "dairy-free", "gluten-free", "none"], energy: ["low", "medium"], schedule: ["busy", "balanced"] },
    ingredients: [
      { name: "Basmati Rice", amount: "1 cup", cost: 50.00, category: "Pantry", subs: [{ name: "Cauliflower Rice", cost: 110.00, desc: "Keto/Low Carb option" }] },
      { name: "Lemon Juice & Turmeric", amount: "1 lemon", cost: 15.00, category: "Produce", subs: [] },
      { name: "Mustard & Cashews", amount: "1 tbsp", cost: 35.00, category: "Pantry", subs: [{ name: "Peanuts only", cost: 15.00, desc: "Budget swap" }] },
      { name: "Curry Leaves & Green Chillies", amount: "1 tsp", cost: 10.00, category: "Produce", subs: [] },
      { name: "Lijjat Urad Papad", amount: "2 pieces", cost: 15.00, category: "Pantry", subs: [] }
    ],
    steps: [
      "Cook Basmati rice and spread it out on a plate to cool slightly.",
      "Heat oil in a pan, temper mustard seeds, urad dal, curry leaves, green chillies, and cashews.",
      "Turn off the heat, add turmeric powder and fresh lemon juice to the pan.",
      "Pour this tempering over the cooled rice, mix well, and serve with roasted papad."
    ]
  },
  {
    id: "lh-cholebhature-north",
    title: "Amritsari Chole Bhature",
    type: "lunch",
    prepTime: 20,
    cookTime: 25,
    tags: { diet: ["vegetarian", "none"], energy: ["high"], schedule: ["relaxed"] },
    ingredients: [
      { name: "Kabuli Chana (Chickpeas)", amount: "1 cup dry", cost: 50.00, category: "Pantry", subs: [] },
      { name: "All-Purpose Flour (Maida)", amount: "1.5 cups", cost: 30.00, category: "Pantry", subs: [{ name: "Wheat Flour", cost: 20.00, desc: "Healthy alternative" }] },
      { name: "Onions, Tomatoes & Ginger", amount: "1.5 cups", cost: 40.00, category: "Produce", subs: [] },
      { name: "Chole Spice Blend", amount: "2 tbsp", cost: 20.00, category: "Pantry", subs: [] },
      { name: "Frying Oil", amount: "1 cup", cost: 60.00, category: "Pantry", subs: [] }
    ],
    steps: [
      "Pressure cook soaked chickpeas with tea bag (for dark color) and spices until soft.",
      "Knead Bhatura dough with flour, yogurt, pinch of baking soda, and rest for 2 hours.",
      "Prepare a rich gravy by sautéing onions, ginger-garlic paste, tomatoes, and chole masala.",
      "Toss in chickpeas and simmer until the gravy thickens.",
      "Roll out circles of dough and deep fry in hot oil until they puff up fully. Serve hot."
    ]
  },
  {
    id: "lh-chickenkathi-nonveg",
    title: "Dhaba Style Chicken Kathi Roll",
    type: "lunch",
    prepTime: 15,
    cookTime: 12,
    tags: { diet: ["non-veg", "none"], energy: ["medium", "high"], schedule: ["busy", "balanced"] },
    ingredients: [
      { name: "Boneless Chicken Strips", amount: "150g", cost: 120.00, category: "Dairy/Proteins", subs: [{ name: "Paneer Cubes", cost: 90.00, desc: "Vegetarian option" }, { name: "Tofu Strips", cost: 50.00, desc: "Vegan/Dairy-free" }] },
      { name: "Wheat Parathas", amount: "2 wraps", cost: 30.00, category: "Pantry", subs: [{ name: "Lettuce Wraps", cost: 15.00, desc: "Low carb wrap option" }] },
      { name: "Capsicum & Onion slices", amount: "1 cup", cost: 25.00, category: "Produce", subs: [] },
      { name: "Mint & Coriander Chutney", amount: "2 tbsp", cost: 20.00, category: "Pantry", subs: [] }
    ],
    steps: [
      "Sauté boneless chicken strips in a skillet with ginger-garlic, turmeric, and tikka spices until tender.",
      "Toss in sliced onions and capsicum, sautéing for another 2 minutes.",
      "Warm the paratha wraps on a tawa.",
      "Spread mint chutney, fill with chicken-veggie mixture, roll tight and wrap in foil."
    ]
  },
  {
    id: "lh-eggbhurji-street",
    title: "Mumbai Egg Bhurji Pav",
    type: "lunch",
    prepTime: 10,
    cookTime: 10,
    tags: { diet: ["non-veg", "none", "dairy-free"], energy: ["medium"], schedule: ["busy", "balanced"] },
    ingredients: [
      { name: "Farm Eggs", amount: "3 large", cost: 30.00, category: "Dairy/Proteins", subs: [{ name: "Tofu Scramble", cost: 60.00, desc: "Vegetarian swap" }] },
      { name: "Soft Pav Buns", amount: "2 pieces", cost: 20.00, category: "Pantry", subs: [{ name: "Lettuce Wrap", cost: 15.00, desc: "Keto/Gluten-Free option" }] },
      { name: "Onions, Green Chilli & Tomatoes", amount: "1 cup", cost: 20.00, category: "Produce", subs: [] },
      { name: "Pav Bhaji Masala & Butter", amount: "1.5 tbsp", cost: 35.00, category: "Dairy/Proteins", subs: [{ name: "Mustard Oil", cost: 10.00, desc: "Dairy-free/Budget" }] }
    ],
    steps: [
      "Whisk eggs in a bowl with a pinch of salt.",
      "Heat butter/oil in a pan, sauté onions, green chillies, and ginger-garlic paste until brown.",
      "Add tomatoes, turmeric, and pav bhaji masala, cooking until soft.",
      "Pour in whisked eggs and stir constantly until scrambled and moist.",
      "Toast pav buns with butter on the pan. Serve bhurji inside hot pav."
    ]
  },

  // --- DINNERS ---
  {
    id: "dn-daltadka-north",
    title: "Dhaba Dal Tadka with Jeera Rice",
    type: "dinner",
    prepTime: 10,
    cookTime: 20,
    tags: { diet: ["vegan", "vegetarian", "dairy-free", "gluten-free", "none"], energy: ["low", "medium"], schedule: ["busy", "balanced"] },
    ingredients: [
      { name: "Toor & Masoor Dal", amount: "1/2 cup", cost: 30.00, category: "Pantry", subs: [] },
      { name: "Basmati Rice", amount: "1 cup", cost: 50.00, category: "Pantry", subs: [{ name: "Cauliflower Rice", cost: 110.00, desc: "Keto/Low Carb option" }] },
      { name: "Pure Ghee & Cumin Seeds", amount: "2 tbsp", cost: 50.00, category: "Dairy/Proteins", subs: [{ name: "Vegetable Oil", cost: 15.00, desc: "Vegan/Budget saver" }] },
      { name: "Onion, Garlic & Red Chilli", amount: "1/2 cup", cost: 20.00, category: "Produce", subs: [] }
    ],
    steps: [
      "Pressure cook dal with salt, turmeric, and water until soft.",
      "Cook jeera rice by sautéing cumin seeds in oil/ghee and cooking basmati rice in water.",
      "In a separate small pan, heat ghee/oil, fry minced garlic, chopped onions, and dry red chillies until fragrant.",
      "Add red chilli powder and pour this hot sizzling tempering (tadka) directly onto the cooked dal. Serve with rice."
    ]
  },
  {
    id: "dn-butterchicken-royal",
    title: "Mughlai Butter Chicken & Garlic Naan",
    type: "dinner",
    prepTime: 20,
    cookTime: 20,
    tags: { diet: ["non-veg", "none"], energy: ["medium", "high"], schedule: ["balanced", "relaxed"] },
    ingredients: [
      { name: "Boneless Chicken", amount: "200g", cost: 180.00, category: "Dairy/Proteins", subs: [{ name: "Paneer Cubes", cost: 120.00, desc: "Vegetarian swap" }, { name: "Organic Tofu", cost: 60.00, desc: "Vegan/Dairy-free swap" }] },
      { name: "Butter & Cream", amount: "3 tbsp", cost: 60.00, category: "Dairy/Proteins", subs: [{ name: "Coconut Cream", cost: 40.00, desc: "Dairy-free/Vegan option" }] },
      { name: "Tomato & Cashew Puree", amount: "1 cup", cost: 60.00, category: "Pantry", subs: [] },
      { name: "Garlic Naan Bread", amount: "2 pieces", cost: 60.00, category: "Pantry", subs: [{ name: "Tandoori Roti", cost: 20.00, desc: "Lighter/Cheaper swap" }] }
    ],
    steps: [
      "Marinate chicken in yogurt and spices, then sear in a hot pan until golden brown and cooked.",
      "For the makhani gravy, cook tomato cashew paste in butter, adding spice blends and honey.",
      "Pour gravy over chicken cubes and simmer for 5 minutes.",
      "Finish with fresh cream and kasuri methi. Serve with toasted garlic naan."
    ]
  },
  {
    id: "dn-coconutfish-kerala",
    title: "Kerala Malabar Coconut Fish Curry & Rice",
    type: "dinner",
    prepTime: 15,
    cookTime: 25,
    tags: { diet: ["non-veg", "none", "gluten-free", "dairy-free"], energy: ["medium", "high"], schedule: ["balanced", "relaxed"] },
    ingredients: [
      { name: "Fresh Fish Fillets (Seer/Rei)", amount: "200g", cost: 260.00, category: "Dairy/Proteins", subs: [{ name: "Portobello Mushrooms", cost: 80.00, desc: "Vegetarian/Vegan swap" }, { name: "Basa Fillets", cost: 140.00, desc: "Cheaper whitefish swap" }] },
      { name: "Grated Coconut & Shallots", amount: "1 cup", cost: 60.00, category: "Produce", subs: [] },
      { name: "Kodampuli (Malabar Tamarind)", amount: "2 pieces", cost: 20.00, category: "Pantry", subs: [] },
      { name: "Steamed Rice", amount: "1 cup cooked", cost: 40.00, category: "Pantry", subs: [{ name: "Brown Rice", cost: 50.00, desc: "Nutritious option" }] }
    ],
    steps: [
      "Grind fresh grated coconut, dry red chillies, shallots, and turmeric into a smooth paste.",
      "Soak Malabar tamarind (kodampuli) in 1/2 cup warm water.",
      "In a clay pot, cook the coconut paste, tamarind water, and green chillies. Bring to a gentle boil.",
      "Add fish pieces and curry leaves, cook on low heat for 10-12 minutes until fish is cooked. Serve with steamed rice."
    ]
  },
  {
    id: "dn-roganjosh-royal",
    title: "Kashmiri Mutton Rogan Josh & Basmati Rice",
    type: "dinner",
    prepTime: 20,
    cookTime: 40,
    tags: { diet: ["non-veg", "none", "gluten-free", "dairy-free"], energy: ["high"], schedule: ["relaxed"] },
    ingredients: [
      { name: "Tender Mutton Cubes", amount: "250g", cost: 320.00, category: "Dairy/Proteins", subs: [{ name: "Chicken Breast", cost: 150.00, desc: "Cheaper meat option" }, { name: "Jackfruit/Kathal Cubes", cost: 80.00, desc: "Vegetarian swap" }] },
      { name: "Kashmiri Rogan Spice blend", amount: "2 tbsp", cost: 40.00, category: "Pantry", subs: [] },
      { name: "Curd/Yogurt base", amount: "1/2 cup", cost: 20.00, category: "Dairy/Proteins", subs: [{ name: "Cashew Milk Yogurt", cost: 50.00, desc: "Dairy-free option" }] },
      { name: "Mustard Oil & Aromatics", amount: "3 tbsp", cost: 30.00, category: "Pantry", subs: [] },
      { name: "Basmati Rice", amount: "1 cup", cost: 50.00, category: "Pantry", subs: [{ name: "Cauliflower Rice", cost: 110.00, desc: "Keto swap" }] }
    ],
    steps: [
      "Sear mutton chunks in hot mustard oil with cloves, cardamoms, and bay leaves.",
      "Stir in Kashmiri red chilli paste and cook until oil separates.",
      "Whisk yogurt with dry ginger and fennel powder, fold it into the mutton, and simmer with water.",
      "Cover and slow-cook for 35-40 minutes (or pressure cook) until mutton melts in your mouth.",
      "Serve hot with steamed Basmati Rice."
    ]
  }
];

// Fallbacks
const FALLBACKS = {
  breakfast: {
    id: "fb-breakfast",
    title: "Simple Masala Bread Toast",
    type: "breakfast",
    prepTime: 5,
    cookTime: 5,
    ingredients: [
      { name: "Bread slices", amount: "2 pieces", cost: 15.00, category: "Pantry", subs: [] },
      { name: "Butter & Spices", amount: "1 tbsp", cost: 15.00, category: "Dairy/Proteins", subs: [] }
    ],
    steps: ["Toast bread slices.", "Apply butter, sprinkle chat masala and red chilli powder. Serve."]
  },
  lunch: {
    id: "fb-lunch",
    title: "Simple Curd Rice",
    type: "lunch",
    prepTime: 5,
    cookTime: 5,
    ingredients: [
      { name: "Cooked Rice", amount: "1 cup", cost: 20.00, category: "Pantry", subs: [] },
      { name: "Curd (Yogurt)", amount: "1/2 cup", cost: 15.00, category: "Dairy/Proteins", subs: [] },
      { name: "Mustard & Ginger", amount: "1 tsp", cost: 10.00, category: "Pantry", subs: [] }
    ],
    steps: ["Mix cooked rice with curd and salt.", "Temper with mustard seeds and ginger. Serve chilled."]
  },
  dinner: {
    id: "fb-dinner",
    title: "One-Pot Khichdi",
    type: "dinner",
    prepTime: 5,
    cookTime: 15,
    ingredients: [
      { name: "Rice & Moong Dal", amount: "1/2 cup", cost: 25.00, category: "Pantry", subs: [] },
      { name: "Ghee & Cumin", amount: "1 tbsp", cost: 25.00, category: "Dairy/Proteins", subs: [] }
    ],
    steps: ["Wash rice and lentils.", "Pressure cook with water, turmeric, salt, cumin, and ghee until soft."]
  }
};

// ==========================================
// 2. Meal Selector Logic (AI Simulation)
// ==========================================
function generateMealPlan(schedule, energy, diet) {
  const result = { breakfast: null, lunch: null, dinner: null };
  
  const types = ["breakfast", "lunch", "dinner"];
  types.forEach(type => {
    // 1. Filter candidates by type and diet restriction
    let candidates = RECIPE_POOL.filter(r => r.type === type);
    
    if (diet !== "none") {
      candidates = candidates.filter(r => r.tags.diet.includes(diet));
    }
    
    // 2. Score candidates based on schedule and energy compatibility
    let bestRecipe = null;
    let bestScore = -999;
    
    candidates.forEach(recipe => {
      let score = 0;
      
      // Schedule matching
      const totalTime = recipe.prepTime + recipe.cookTime;
      if (schedule === "busy") {
        if (totalTime <= 20) score += 10;
        else if (totalTime <= 28) score += 5;
        else score -= 15;
      } else if (schedule === "relaxed") {
        if (totalTime >= 28) score += 10;
        else score += 2;
      } else { // balanced
        if (totalTime >= 15 && totalTime <= 35) score += 10;
        else score += 5;
      }
      
      // Energy matching
      if (energy === "low") {
        if (recipe.prepTime <= 10) score += 10;
        else score -= 10;
      } else if (energy === "high") {
        if (recipe.prepTime >= 15) score += 8;
        else score += 2;
      } else { // medium
        if (recipe.prepTime >= 8 && recipe.prepTime <= 15) score += 10;
        else score += 4;
      }
      
      if (score > bestScore) {
        bestScore = score;
        bestRecipe = recipe;
      }
    });
    
    // Fallback if no recipe match
    if (!bestRecipe) {
      bestRecipe = RECIPE_POOL.find(r => r.type === type) || FALLBACKS[type];
    }
    
    // Deep clone the selected recipe to allow inline mutations/substitutions
    result[type] = JSON.parse(JSON.stringify(bestRecipe));
  });

  return result;
}

// ==========================================
// 3. UI Controller & Event Bindings
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const wizardForm = document.getElementById("wizard-form");
  const stateEmpty = document.getElementById("state-empty");
  const stateLoading = document.getElementById("state-loading");
  const stateResults = document.getElementById("state-results");
  
  const loadingMainText = document.getElementById("loading-main-text");
  const loadingSubText = document.getElementById("loading-sub-text");
  
  const tabMeals = document.getElementById("tab-meals");
  const tabGrocery = document.getElementById("tab-grocery");
  const tabSchedule = document.getElementById("tab-schedule");
  const tabButtons = document.querySelectorAll(".plan-tab");
  
  // Submit Form - Meal Generation
  wizardForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Parse form values
    const schedule = document.querySelector('input[name="schedule"]:checked').value;
    const energy = document.querySelector('input[name="energy"]:checked').value;
    const diet = document.getElementById("diet-select").value;
    const budgetLimit = parseFloat(document.getElementById("budget-input").value);
    
    currentPlan.targetBudget = budgetLimit;
    currentPlan.activeSubstitutions = {}; // reset subs
    
    // Trigger Loading State with simulation steps
    stateEmpty.style.display = "none";
    stateResults.style.display = "none";
    stateLoading.style.display = "flex";
    
    const steps = [
      { main: "ChefAI is scanning Indian spice databases...", sub: "Assembling regional recipes..." },
      { main: "Optimizing ingredients in INR ₹...", sub: "Filtering dietary rules..." },
      { main: "Structuring step-by-step cooking timeline...", sub: "Polishing time constraints..." }
    ];
    
    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        loadingMainText.textContent = steps[stepIndex].main;
        loadingSubText.textContent = steps[stepIndex].sub;
        stepIndex++;
      } else {
        clearInterval(interval);
        
        // Generate plan
        currentPlan.meals = generateMealPlan(schedule, energy, diet);
        
        // Render Output
        renderAll();
        
        // Switch state
        stateLoading.style.display = "none";
        stateResults.style.display = "block";
      }
    }, 600);
  });
  
  // Tab Navigation Handling
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const targetId = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));
      document.getElementById(targetId).classList.add("active");
    });
  });

  // Modal Close Button
  document.getElementById("btn-close-modal").addEventListener("click", closeModal);
  document.getElementById("sub-modal").addEventListener("click", (e) => {
    if (e.target.id === "sub-modal") closeModal();
  });
});

// ==========================================
// 4. Rendering Functions
// ==========================================

function renderAll() {
  renderMeals();
  renderGroceryAndBudget();
  renderSchedule();
  hideRecipeDetail(); // Hide detail box on regeneration
}

// Render Meals
function renderMeals() {
  const container = document.getElementById("meal-cards-container");
  container.innerHTML = "";
  
  const types = ["breakfast", "lunch", "dinner"];
  types.forEach(type => {
    const meal = currentPlan.meals[type];
    if (!meal) return;
    
    // Count ingredients
    const ingredsText = meal.ingredients.map(i => {
      const activeSub = currentPlan.activeSubstitutions[meal.id + "-" + i.name];
      return activeSub ? activeSub.name : i.name;
    }).slice(0, 3).join(", ") + (meal.ingredients.length > 3 ? "..." : "");
    
    const cardHtml = `
      <div class="meal-card">
        <div class="meal-header">
          <span class="meal-tag ${type}">${type}</span>
          <div class="meal-time-info">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            <span>${meal.prepTime + meal.cookTime}m</span>
          </div>
        </div>
        <h4 class="meal-title">${meal.title}</h4>
        <p class="meal-ingredients-preview"><strong>Includes:</strong> ${ingredsText}</p>
        <button class="btn-recipe-details" onclick="showRecipeDetail('${type}')">View Full Recipe</button>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", cardHtml);
  });
}

// Show Full Recipe Detail Box
window.showRecipeDetail = function(type) {
  const meal = currentPlan.meals[type];
  const detailBox = document.getElementById("recipe-detail-box");
  
  let ingredientsListHtml = "";
  meal.ingredients.forEach(i => {
    const subKey = meal.id + "-" + i.name;
    const activeSub = currentPlan.activeSubstitutions[subKey];
    
    const displayName = activeSub ? activeSub.name : i.name;
    const displayCost = activeSub ? activeSub.cost : i.cost;
    const subBadge = activeSub ? `<span class="subbed-badge">Swapped</span> ` : "";
    
    ingredientsListHtml += `
      <li>
        <div>${subBadge}<strong>${i.amount}</strong> ${displayName}</div>
        <div style="font-size: 0.8rem; color: var(--text-muted);">₹${displayCost.toFixed(2)}</div>
      </li>
    `;
  });
  
  let stepsHtml = "";
  meal.steps.forEach(step => {
    stepsHtml += `<li>${step}</li>`;
  });
  
  detailBox.innerHTML = `
    <div class="recipe-detail-header">
      <div class="recipe-detail-title">
        <span class="meal-tag ${type}" style="margin-bottom: 8px; display: inline-block;">${type}</span>
        <h4>${meal.title}</h4>
        <div class="recipe-detail-meta">
          <span>⏱️ Prep: ${meal.prepTime}m</span>
          <span>🍳 Cook: ${meal.cookTime}m</span>
          <span>💵 Est. Cost: ₹${calculateMealCost(meal).toFixed(2)}</span>
        </div>
      </div>
      <button class="btn-close-detail" onclick="hideRecipeDetail()">&times;</button>
    </div>
    <div class="recipe-grid">
      <div>
        <h5 class="recipe-section-title">Ingredients</h5>
        <ul class="recipe-ingredients-list">
          ${ingredientsListHtml}
        </ul>
      </div>
      <div>
        <h5 class="recipe-section-title">Preparation Steps</h5>
        <ol class="recipe-steps-list">
          ${stepsHtml}
        </ol>
      </div>
    </div>
  `;
  detailBox.style.display = "block";
  detailBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

window.hideRecipeDetail = function() {
  document.getElementById("recipe-detail-box").style.display = "none";
};

// Calculate cost of a single meal
function calculateMealCost(meal) {
  let cost = 0;
  meal.ingredients.forEach(i => {
    const subKey = meal.id + "-" + i.name;
    const activeSub = currentPlan.activeSubstitutions[subKey];
    cost += activeSub ? activeSub.cost : i.cost;
  });
  return cost;
}

// Render Grocery Checklist and Budget Indicator
function renderGroceryAndBudget() {
  const container = document.getElementById("grocery-items-container");
  container.innerHTML = "";
  
  let totalCost = 0;
  
  const types = ["breakfast", "lunch", "dinner"];
  types.forEach(type => {
    const meal = currentPlan.meals[type];
    if (!meal) return;
    
    meal.ingredients.forEach(i => {
      const subKey = meal.id + "-" + i.name;
      const activeSub = currentPlan.activeSubstitutions[subKey];
      
      const displayName = activeSub ? activeSub.name : i.name;
      const displayCost = activeSub ? activeSub.cost : i.cost;
      
      totalCost += displayCost;
      
      const isBought = i.bought ? "bought" : "";
      
      const subButtonHtml = i.subs && i.subs.length > 0 
        ? `<button class="btn-substitute" onclick="openSubModal('${meal.id}', '${i.name}')">${activeSub ? 'Swap Back' : 'Swap'}</button>` 
        : "";
        
      const subbedBadgeHtml = activeSub ? `<span class="subbed-badge" style="margin-left: 6px;">Swapped</span>` : "";
      
      const itemHtml = `
        <div class="grocery-item ${isBought}" data-meal-id="${meal.id}" data-ingred-name="${i.name}">
          <div class="grocery-item-details">
            <div class="grocery-checkbox" onclick="toggleGroceryItem(this)"></div>
            <span class="grocery-item-name">${i.amount} ${displayName} ${subbedBadgeHtml}</span>
          </div>
          <div class="grocery-item-cost-wrapper">
            <span class="grocery-item-cost">₹${displayCost.toFixed(2)}</span>
            ${subButtonHtml}
          </div>
        </div>
      `;
      container.insertAdjacentHTML("beforeend", itemHtml);
    });
  });
  
  // Render budget indicator values
  const target = currentPlan.targetBudget;
  document.getElementById("budget-val-limit").textContent = `₹${target.toFixed(2)}`;
  document.getElementById("budget-val-total").textContent = `₹${totalCost.toFixed(2)}`;
  
  const fill = document.getElementById("budget-progress-fill");
  const badge = document.getElementById("budget-status-badge");
  const recommendationsText = document.getElementById("budget-ai-recs");
  
  // Progress Bar styling
  const pct = Math.min((totalCost / target) * 100, 100);
  fill.style.width = `${pct}%`;
  
  // Class resets
  fill.className = "budget-progress-bar-fill";
  badge.className = "budget-status-badge";
  
  if (totalCost <= target * 0.85) {
    fill.classList.add("ok");
    badge.classList.add("ok");
    badge.textContent = "Under Budget";
    
    const diff = target - totalCost;
    recommendationsText.textContent = `Excellent budgeting! You are ₹${diff.toFixed(2)} under your daily target. You can upgrade to organic spices, add sweets/snacks, or roll over savings.`;
  } else if (totalCost <= target) {
    fill.classList.add("warning");
    badge.classList.add("warning");
    badge.textContent = "On Target";
    
    recommendationsText.textContent = `You're right on target! Very efficient meal plan. Fits within your daily limit of ₹${target.toFixed(2)} perfectly.`;
  } else {
    fill.classList.add("danger");
    badge.classList.add("danger");
    badge.textContent = "Over Budget";
    
    const overage = totalCost - target;
    // Find a swap suggestion
    let suggestionMade = false;
    const types = ["breakfast", "lunch", "dinner"];
    for (let type of types) {
      const meal = currentPlan.meals[type];
      if (!meal) continue;
      for (let i of meal.ingredients) {
        const subKey = meal.id + "-" + i.name;
        const activeSub = currentPlan.activeSubstitutions[subKey];
        if (!activeSub && i.subs && i.subs.length > 0) {
          const cheaperSub = i.subs.find(s => s.cost < i.cost);
          if (cheaperSub) {
            const savings = i.cost - cheaperSub.cost;
            recommendationsText.textContent = `Over budget by ₹${overage.toFixed(2)}! Try clicking 'Swap' on "${i.name}" to select "${cheaperSub.name}". This will save you ₹${savings.toFixed(2)} and fit the budget.`;
            suggestionMade = true;
            break;
          }
        }
      }
      if (suggestionMade) break;
    }
    
    if (!suggestionMade) {
      recommendationsText.textContent = `Over budget by ₹${overage.toFixed(2)}! Tap 'Swap' on premium items (like Fish or Paneer) to choose plant-based alternatives and reduce costs.`;
    }
  }
}

// Toggle grocery item checkbox
window.toggleGroceryItem = function(checkboxEl) {
  const itemEl = checkboxEl.closest(".grocery-item");
  const mealId = itemEl.getAttribute("data-meal-id");
  const ingredName = itemEl.getAttribute("data-ingred-name");
  
  const mealType = mealId.startsWith("bf") ? "breakfast" : mealId.startsWith("lh") ? "lunch" : "dinner";
  const meal = currentPlan.meals[mealType];
  const ingredient = meal.ingredients.find(i => i.name === ingredName);
  
  if (ingredient) {
    ingredient.bought = !ingredient.bought;
    if (ingredient.bought) {
      itemEl.classList.add("bought");
    } else {
      itemEl.classList.remove("bought");
    }
  }
};

// ==========================================
// 5. Cooking To-Do Timeline Generator
// ==========================================
function renderSchedule() {
  const container = document.getElementById("schedule-timeline-container");
  container.innerHTML = "";
  
  const timelineSteps = [];
  
  // Morning breakfast prep
  const bf = currentPlan.meals.breakfast;
  if (bf) {
    timelineSteps.push({
      time: "08:15 AM",
      task: `Assemble Breakfast: ${bf.title}`,
      desc: `Get morning spices and fuel ready. Ingredients: ${bf.ingredients.map(i => {
        const activeSub = currentPlan.activeSubstitutions[bf.id + "-" + i.name];
        return activeSub ? activeSub.name : i.name;
      }).slice(0, 3).join(", ")}. Quick ${bf.prepTime + bf.cookTime}m guide.`,
      done: false
    });
  }
  
  // Mid-day snack/lunch prep
  const lh = currentPlan.meals.lunch;
  if (lh) {
    timelineSteps.push({
      time: "12:30 PM",
      task: `Mid-day Lunch Cook: ${lh.title}`,
      desc: `Put together your mid-day fuel. Prep time: ${lh.prepTime}m. Take a moment to enjoy regional flavours!`,
      done: false
    });
  }
  
  // Afternoon prep hint
  timelineSteps.push({
    time: "04:30 PM",
    task: "Spice Box (Masala Dabba) prep",
    desc: "Pre-measure spices (chilli powder, turmeric, garam masala) and chop onions or ginger-garlic early for a relaxed dinner.",
    done: false
  });
  
  // Night dinner prep
  const dn = currentPlan.meals.dinner;
  if (dn) {
    timelineSteps.push({
      time: "07:30 PM",
      task: `Master Dinner: ${dn.title}`,
      desc: `Simmer curry and assemble dinner. Cook time: ${dn.cookTime}m. Ingredients: ${dn.ingredients.map(i => {
        const activeSub = currentPlan.activeSubstitutions[dn.id + "-" + i.name];
        return activeSub ? activeSub.name : i.name;
      }).slice(0, 3).join(", ")}. Serve hot!`,
      done: false
    });
  }
  
  // Final wrap up
  timelineSteps.push({
    time: "09:00 PM",
    task: "Kitchen Clean & Leftover storage",
    desc: "Wipe down tawa and counter. Store leftover curries in airtight containers.",
    done: false
  });
  
  timelineSteps.forEach((step, index) => {
    const itemHtml = `
      <div class="timeline-item" onclick="toggleScheduleStep(this, ${index})">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <span class="timeline-time">${step.time}</span>
          <h4 class="timeline-task">${step.task}</h4>
          <p class="timeline-desc">${step.desc}</p>
        </div>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", itemHtml);
  });
  
  updateScheduleProgress();
}

window.toggleScheduleStep = function(stepEl, index) {
  stepEl.classList.toggle("done");
  updateScheduleProgress();
};

function updateScheduleProgress() {
  const items = document.querySelectorAll(".timeline-item");
  const doneItems = document.querySelectorAll(".timeline-item.done");
  
  const total = items.length;
  const done = doneItems.length;
  
  document.getElementById("schedule-progress-badge").textContent = `${done} / ${total} Done`;
}

// ==========================================
// 6. Substitution Modal Logic
// ==========================================
let currentModalContext = { mealId: null, ingredName: null };

window.openSubModal = function(mealId, ingredName) {
  currentModalContext = { mealId, ingredName };
  
  const mealType = mealId.startsWith("bf") ? "breakfast" : mealId.startsWith("lh") ? "lunch" : "dinner";
  const meal = currentPlan.meals[mealType];
  const ingredient = meal.ingredients.find(i => i.name === ingredName);
  
  if (!ingredient || !ingredient.subs) return;
  
  const modal = document.getElementById("sub-modal");
  document.getElementById("modal-item-title").textContent = `Swap ${ingredient.name}`;
  document.getElementById("modal-ingredient-target").textContent = ingredient.name;
  
  const optionsContainer = document.getElementById("modal-options-container");
  optionsContainer.innerHTML = "";
  
  const subKey = mealId + "-" + ingredName;
  const activeSub = currentPlan.activeSubstitutions[subKey];
  
  // Add original choice
  const origBtnClass = !activeSub ? "border-color: var(--accent-techno-cyan);" : "";
  const origBtn = `
    <button class="sub-option-btn" style="${origBtnClass}" onclick="applySubstitution(null)">
      <div class="sub-option-btn-left">
        <span class="sub-option-name">${ingredient.name} (Original)</span>
        <span class="sub-option-desc">Standard choice for this recipe.</span>
      </div>
      <span class="sub-option-cost-diff equal">₹${ingredient.cost.toFixed(2)}</span>
    </button>
  `;
  optionsContainer.insertAdjacentHTML("beforeend", origBtn);
  
  // Add sub choices
  ingredient.subs.forEach(s => {
    const isSelected = activeSub && activeSub.name === s.name;
    const btnStyle = isSelected ? "border-color: var(--accent-techno-cyan);" : "";
    
    const costDiff = s.cost - ingredient.cost;
    let costText = "";
    let diffClass = "";
    if (costDiff < 0) {
      costText = `-₹${Math.abs(costDiff).toFixed(2)}`;
      diffClass = "cheaper";
    } else if (costDiff > 0) {
      costText = `+₹${costDiff.toFixed(2)}`;
      diffClass = "pricier";
    } else {
      costText = "No diff";
      diffClass = "equal";
    }
    
    const subBtn = `
      <button class="sub-option-btn" style="${btnStyle}" onclick="applySubstitution({ name: '${s.name}', cost: ${s.cost} })">
        <div class="sub-option-btn-left">
          <span class="sub-option-name">${s.name}</span>
          <span class="sub-option-desc">${s.desc}</span>
        </div>
        <div style="text-align: right;">
          <span class="sub-option-cost-diff ${diffClass}">${costText}</span>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">Total: ₹${s.cost.toFixed(2)}</div>
        </div>
      </button>
    `;
    optionsContainer.insertAdjacentHTML("beforeend", subBtn);
  });
  
  modal.classList.add("active");
};

window.applySubstitution = function(subObj) {
  const { mealId, ingredName } = currentModalContext;
  const subKey = mealId + "-" + ingredName;
  
  if (subObj === null) {
    delete currentPlan.activeSubstitutions[subKey];
  } else {
    currentPlan.activeSubstitutions[subKey] = subObj;
  }
  
  closeModal();
  renderAll();
  
  // If the recipe detail is open, update it
  const detailBox = document.getElementById("recipe-detail-box");
  if (detailBox.style.display === "block") {
    const mealType = mealId.startsWith("bf") ? "breakfast" : mealId.startsWith("lh") ? "lunch" : "dinner";
    showRecipeDetail(mealType);
  }
};

function closeModal() {
  document.getElementById("sub-modal").classList.remove("active");
}
