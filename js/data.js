const recipes = [
  {
    "id": "doubles",
    "title": "Trinidad doubles",
    "category": "Street food",
    "description": "Soft bara filled with curried chickpeas, cucumber and pepper sauce.",
    "image": "images/doubles.svg",
    "alt": "Illustration of Trinidad doubles",
    "minutes": 55,
    "cost": "$7",
    "servings": "4 servings",
    "ingredients": [
      "2 cups all-purpose flour",
      "1 tsp instant yeast",
      "1/2 tsp turmeric",
      "3/4 cup warm water, plus more as needed",
      "2 cups cooked chickpeas",
      "2 tsp curry powder",
      "Garlic, cumin, salt and cooking oil",
      "Cucumber and pepper sauce to serve"
    ],
    "steps": [
      "Mix flour, yeast, turmeric, salt and warm water into a soft dough. Cover and rest for 25 minutes.",
      "Cook garlic and curry powder in a little oil. Add chickpeas and water, then simmer until soft and lightly thickened.",
      "Divide the dough into eight balls, flatten into thin rounds and fry in hot oil until puffed and cooked through.",
      "Place curried channa between two bara and top with cucumber and pepper sauce."
    ]
  },
  {
    "id": "bake-saltfish",
    "title": "Bake and saltfish",
    "category": "Breakfast",
    "description": "Golden fried bake served with seasoned saltfish, tomato and sweet pepper.",
    "image": "images/bake-saltfish.svg",
    "alt": "Illustration of Bake and saltfish",
    "minutes": 45,
    "cost": "$10",
    "servings": "4 servings",
    "ingredients": [
      "2 cups all-purpose flour",
      "2 tsp baking powder",
      "1/2 tsp salt",
      "3/4 cup water, approximately",
      "200 g boneless salted cod",
      "1 tomato, 1 onion and 1 sweet pepper",
      "Garlic, black pepper and cooking oil"
    ],
    "steps": [
      "Rinse and soak the saltfish, changing the water to remove excess salt. Boil until tender, drain and flake, checking for bones.",
      "Mix flour, baking powder, salt and water into a soft dough. Rest for 10 minutes.",
      "Divide and flatten the dough into four rounds. Fry until golden and cooked through.",
      "Saute chopped onion, tomato, pepper and garlic, stir in the saltfish and cook until hot. Fill or serve alongside the bake."
    ]
  },
  {
    "id": "curry-channa-aloo",
    "title": "Curry channa and aloo",
    "category": "Lunch",
    "description": "Chickpeas and potatoes simmered in a fragrant Trinidad-style curry.",
    "image": "images/curry-channa-aloo.svg",
    "alt": "Illustration of Curry channa and aloo",
    "minutes": 35,
    "cost": "$6",
    "servings": "3 servings",
    "ingredients": [
      "2 cups cooked chickpeas",
      "2 medium potatoes",
      "1 small onion",
      "2 cloves garlic",
      "2 tbsp Trinidad-style curry powder",
      "1/2 tsp ground cumin",
      "1 tbsp oil, water and salt"
    ],
    "steps": [
      "Dice the potatoes and chop onion and garlic.",
      "Cook onion and garlic in oil, then stir in curry powder and a splash of water to form a paste.",
      "Add potatoes, chickpeas and enough water to cover most of the mixture. Simmer until potatoes are tender.",
      "Season to taste and serve with rice or roti."
    ]
  },
  {
    "id": "chicken-pelau",
    "title": "Chicken pelau",
    "category": "Dinner",
    "description": "A one-pot rice dish with caramelized chicken, pigeon peas and coconut milk.",
    "image": "images/chicken-pelau.svg",
    "alt": "Illustration of Chicken pelau",
    "minutes": 55,
    "cost": "$15",
    "servings": "4 servings",
    "ingredients": [
      "500 g boneless chicken thighs",
      "2 cups long-grain rice",
      "1 cup cooked pigeon peas",
      "1 cup coconut milk",
      "2 tbsp brown sugar",
      "1 tbsp oil",
      "1 carrot, onion and garlic",
      "Green seasoning, water, salt and pepper"
    ],
    "steps": [
      "Season the chicken with green seasoning, salt and pepper. Rinse the rice.",
      "Heat oil and brown sugar in a heavy pot until the sugar melts and turns deep amber. Carefully add chicken and stir to coat.",
      "Add rice, pigeon peas, chopped vegetables, coconut milk and enough water for the rice. Bring to a simmer.",
      "Cover and cook until rice is tender and chicken reaches 74 degrees C. Rest briefly before serving."
    ]
  },
  {
    "id": "callaloo",
    "title": "Trinidad callaloo",
    "category": "Side dish",
    "description": "A creamy green side made with leafy greens, okra and coconut milk.",
    "image": "images/callaloo.svg",
    "alt": "Illustration of Trinidad callaloo",
    "minutes": 35,
    "cost": "$8",
    "servings": "4 servings",
    "ingredients": [
      "300 g dasheen leaves or spinach as a substitute",
      "150 g okra",
      "1 cup coconut milk",
      "1 small onion",
      "2 cloves garlic",
      "1/2 cup diced pumpkin",
      "Thyme, water and salt"
    ],
    "steps": [
      "Wash and chop the greens and okra. If using dasheen leaves, handle carefully and cook thoroughly.",
      "Place greens, okra, pumpkin, onion, garlic and thyme in a pot with coconut milk and a little water.",
      "Simmer until the vegetables are completely tender. Allow extra cooking time if using dasheen leaves.",
      "Blend or mash carefully until creamy, season to taste and serve warm."
    ]
  },
  {
    "id": "macaroni-pie",
    "title": "Macaroni pie",
    "category": "Side dish",
    "description": "A golden baked macaroni casserole with cheddar and Caribbean seasoning.",
    "image": "images/macaroni-pie.svg",
    "alt": "Illustration of Macaroni pie",
    "minutes": 50,
    "cost": "$10",
    "servings": "6 servings",
    "ingredients": [
      "300 g macaroni",
      "2 cups grated cheddar",
      "1 cup evaporated milk",
      "2 eggs",
      "1 tsp mustard",
      "1 small onion, grated",
      "Black pepper and salt"
    ],
    "steps": [
      "Cook macaroni until just tender, drain and preheat oven to 180 degrees C.",
      "Whisk eggs, evaporated milk, mustard, onion and seasoning.",
      "Combine macaroni with most of the cheese and milk mixture. Pour into a greased baking dish and top with remaining cheese.",
      "Bake for 30 to 35 minutes until golden and set. Rest before slicing."
    ]
  },
  {
    "id": "pholourie",
    "title": "Pholourie",
    "category": "Street food",
    "description": "Bite-sized fried split pea fritters with a tangy tamarind dip.",
    "image": "images/pholourie.svg",
    "alt": "Illustration of Pholourie",
    "minutes": 45,
    "cost": "$5",
    "servings": "4 servings",
    "ingredients": [
      "1 cup all-purpose flour",
      "1/2 cup split pea flour",
      "1 tsp instant yeast",
      "1/2 tsp turmeric",
      "1 clove garlic, minced",
      "1 cup warm water, approximately",
      "Salt, cooking oil and tamarind sauce"
    ],
    "steps": [
      "Combine flour, split pea flour, yeast, turmeric, garlic and salt.",
      "Add warm water to make a thick batter. Cover and rest for 25 minutes.",
      "Drop small spoonfuls of batter into hot oil and fry until golden and cooked through.",
      "Drain on a rack and serve with tamarind sauce."
    ]
  },
  {
    "id": "coconut-drops",
    "title": "Coconut drops",
    "category": "Dessert",
    "description": "Sweet, lightly spiced coconut biscuits with crisp golden edges.",
    "image": "images/coconut-drops.svg",
    "alt": "Illustration of Coconut drops",
    "minutes": 35,
    "cost": "$6",
    "servings": "8 drops",
    "ingredients": [
      "1 cup grated coconut",
      "1 cup all-purpose flour",
      "1/3 cup brown sugar",
      "1 tsp baking powder",
      "2 tbsp softened butter",
      "1/4 cup milk, approximately",
      "Cinnamon, nutmeg and vanilla"
    ],
    "steps": [
      "Preheat oven to 180 degrees C and line a baking tray.",
      "Mix flour, coconut, sugar, baking powder and spices.",
      "Rub in butter, add vanilla and enough milk to form a thick dough. Drop spoonfuls onto the tray.",
      "Bake for 18 to 22 minutes until golden and allow to cool before serving."
    ]
  }
];
