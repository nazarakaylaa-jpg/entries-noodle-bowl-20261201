// Smoky Miso-Butter Bowl — one pack, one seriously upgraded bowl.
//
// Candidate A (chosen): miso + butter + smoked paprika for savoury depth,
// rice vinegar for acid, chilli crisp for heat, jammy 6.5-minute egg,
// crisp-fried garlic and sesame on top. A runner-up candidate
// (Tamarind-Lime Prawn Bowl) was drafted and rejected: prawn timing is
// riskier for a beginner and it reads closer to a tom-yum copy.
//
// The program writes exactly one recipe (995 characters, UTF-8) to
// /output/entry.txt. No network, no randomness, no arguments: two runs
// produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `SMOKY MISO-BUTTER BOWL — one pack chicken instant noodles, seasoning kept.
BROTH: 500ml water, 1 tbsp white miso, 15g butter, 1 tsp smoked paprika, 1 tsp rice vinegar, 1 tsp chilli crisp.
PORK: 80g sliced pork belly. VEG: 1 bok choy; 3 tbsp sweetcorn. EGG: 1 egg, 6.5-min boil, halved. TOPPING: 1 spring onion; 1 tsp sesame; 1 garlic clove, fried.
1. Boil egg 6.5 min, cool, halve. 2. Fry pork 2 min a side on medium-high. 3. Boil 500ml water on high, stir in seasoning, miso, paprika, vinegar; simmer 1 min on medium. 4. Noodles in, 2.5 min; bok choy and sweetcorn for the last 30 sec. 5. Off the heat, swirl in butter and chilli crisp; serve, top with pork, egg, onion, sesame, garlic.
VARIATIONS: (1) Veggie: 100g mushrooms fried in butter instead of pork. (2) Breakfast: 1 tbsp gochujang instead of miso, top with a fried egg and kimchi.
TIPS: (1) Cook noodles in plain water, drain, then add broth — never soggy. (2) Gentle simmer once noodles are in. (3) Eat within 5 min, toppings on top.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
