import { Allergen, AllergenMatch } from '../types'

export const ALLERGEN_KEYWORDS = {
  peanut: ['peanut', 'peanuts', 'groundnut', 'arachis', 'peanut oil', 'peanut butter'],
  tree_nut: [
    'almond', 'almonds', 'walnut', 'walnuts', 'cashew', 'cashews', 
    'pistachio', 'pistachios', 'pecan', 'pecans', 'hazelnut', 'hazelnuts',
    'brazil nut', 'brazil nuts', 'macadamia', 'pine nut', 'pine nuts',
    'tree nut', 'tree nuts', 'mixed nuts'
  ],
  dairy: [
    'milk', 'cheese', 'butter', 'cream', 'yogurt', 'yoghurt', 
    'whey', 'casein', 'lactose', 'mozzarella', 'parmesan', 'cheddar',
    'heavy cream', 'sour cream', 'ice cream', 'buttermilk', 'feta'
  ],
  egg: [
    'egg', 'eggs', 'mayonnaise', 'mayo', 'meringue', 'albumin',
    'egg white', 'egg yolk', 'scrambled', 'fried egg', 'poached egg'
  ],
  gluten: [
    'wheat', 'barley', 'rye', 'flour', 'bread', 'pasta', 'gluten',
    'wheat flour', 'breadcrumb', 'breadcrumbs', 'crouton', 'croutons',
    'noodle', 'noodles', 'spaghetti', 'linguine', 'penne', 'beer', 'battered'
  ],
  shellfish: [
    'shrimp', 'crab', 'lobster', 'clam', 'clams', 'oyster', 'oysters',
    'scallop', 'scallops', 'crawfish', 'crayfish', 'mussels', 'prawns'
  ],
  sesame: ['sesame', 'tahini', 'hummus', 'sesame oil', 'sesame seed', 'sesame seeds'],
  soy: ['soy', 'soya', 'tofu', 'edamame', 'miso', 'tempeh', 'soy sauce', 'soybean', 'teriyaki']
}

export const HIDDEN_ALLERGEN_PATTERNS = {
  dairy: [
    { keywords: ['french', 'onion', 'soup'], reason: 'French onion soup is topped with cheese', requireAll: true },
    { keywords: ['mediterranean', 'salad'], reason: 'Mediterranean salads often contain feta cheese', requireAll: true },
    { keywords: ['greek', 'salad'], reason: 'Greek salads contain feta cheese', requireAll: true },
    { keywords: ['tiramisu'], reason: 'Contains mascarpone cheese and cream', requireAll: false },
    { keywords: ['alfredo'], reason: 'Cream and cheese-based sauce', requireAll: false },
    { keywords: ['carbonara'], reason: 'Contains cream and cheese', requireAll: false },
    { keywords: ['pizza'], reason: 'Contains cheese', requireAll: false },
    { keywords: ['quiche'], reason: 'Contains milk, cream, and cheese', requireAll: false },
    { keywords: ['butter', 'chicken'], reason: 'Contains butter and cream', requireAll: true },
    { keywords: ['tikka', 'masala'], reason: 'Contains cream and yogurt', requireAll: true },
    { keywords: ['risotto'], reason: 'Contains butter and parmesan', requireAll: false },
    { keywords: ['mac', 'cheese'], reason: 'Cheese-based dish', requireAll: true },
    { keywords: ['clam', 'chowder'], reason: 'Cream-based soup', requireAll: true },
    { keywords: ['cream', 'soup'], reason: 'Contains dairy', requireAll: true },
  ],
  
  gluten: [
    { keywords: ['beer', 'battered'], reason: 'Batter contains wheat flour', requireAll: true },
    { keywords: ['battered'], reason: 'Batter typically contains wheat flour', requireAll: false },
    { keywords: ['teriyaki'], reason: 'Teriyaki sauce contains soy sauce (wheat)', requireAll: false },
    { keywords: ['korean', 'bbq'], reason: 'Marinades often contain soy sauce (wheat)', requireAll: true },
    { keywords: ['soy', 'sauce'], reason: 'Traditional soy sauce contains wheat', requireAll: true },
    { keywords: ['tempura'], reason: 'Batter contains wheat flour', requireAll: false },
    { keywords: ['fried', 'chicken'], reason: 'Breading contains wheat', requireAll: true },
    { keywords: ['fish', 'chips'], reason: 'Batter and coating contain wheat', requireAll: true },
    { keywords: ['beer'], reason: 'Contains wheat, barley, or rye', requireAll: false },
    { keywords: ['gravy'], reason: 'Often thickened with wheat flour', requireAll: false },
    { keywords: ['seitan'], reason: 'Made from wheat gluten', requireAll: false },
  ],

  soy: [
    { keywords: ['teriyaki'], reason: 'Contains soy sauce', requireAll: false },
    { keywords: ['korean', 'bbq'], reason: 'Marinades typically contain soy sauce', requireAll: true },
    { keywords: ['korean'], reason: 'Korean dishes commonly use soy sauce', requireAll: false },
    { keywords: ['asian', 'stir'], reason: 'Asian stir fries use soy sauce', requireAll: true },
    { keywords: ['fried', 'rice'], reason: 'Often seasoned with soy sauce', requireAll: true },
    { keywords: ['miso', 'soup'], reason: 'Contains fermented soy', requireAll: true },
    { keywords: ['ramen'], reason: 'Broth often contains soy', requireAll: false },
    { keywords: ['tofu'], reason: 'Made from soybeans', requireAll: false },
    { keywords: ['tempeh'], reason: 'Fermented soybean product', requireAll: false },
    { keywords: ['edamame'], reason: 'Young soybeans', requireAll: false },
  ],

  peanut: [
    { keywords: ['thai', 'curry'], reason: 'Some Thai curries contain peanut paste', requireAll: true },
    { keywords: ['pad', 'thai'], reason: 'Traditional pad thai contains crushed peanuts', requireAll: true },
    { keywords: ['mole'], reason: 'Mole sauce traditionally contains peanuts', requireAll: false },
    { keywords: ['satay'], reason: 'Peanut-based sauce', requireAll: false },
    { keywords: ['kung', 'pao'], reason: 'Often contains peanuts', requireAll: true },
    { keywords: ['african', 'stew'], reason: 'May contain groundnuts (peanuts)', requireAll: true },
    { keywords: ['groundnut'], reason: 'Another name for peanuts', requireAll: false },
  ],

  tree_nut: [
    { keywords: ['pesto'], reason: 'Traditional pesto contains pine nuts', requireAll: false },
    { keywords: ['tiramisu'], reason: 'May contain almond extract', requireAll: false },
    { keywords: ['baklava'], reason: 'Contains walnuts or pistachios', requireAll: false },
    { keywords: ['waldorf', 'salad'], reason: 'Contains walnuts', requireAll: true },
    { keywords: ['romesco'], reason: 'Contains almonds or hazelnuts', requireAll: false },
    { keywords: ['marzipan'], reason: 'Made from ground almonds', requireAll: false },
    { keywords: ['nutella'], reason: 'Contains hazelnuts', requireAll: false },
    { keywords: ['amaretto'], reason: 'Almond-based liqueur', requireAll: false },
  ],

  egg: [
    { keywords: ['tiramisu'], reason: 'Traditional recipe contains eggs', requireAll: false },
    { keywords: ['carbonara'], reason: 'Made with eggs', requireAll: false },
    { keywords: ['battered'], reason: 'Batter often contains eggs', requireAll: false },
    { keywords: ['tempura'], reason: 'Batter contains eggs', requireAll: false },
    { keywords: ['mayonnaise'], reason: 'Made with egg yolks', requireAll: false },
    { keywords: ['mayo'], reason: 'Made with egg yolks', requireAll: false },
    { keywords: ['aioli'], reason: 'Made with egg yolks', requireAll: false },
    { keywords: ['caesar'], reason: 'Dressing contains eggs', requireAll: false },
    { keywords: ['fried', 'rice'], reason: 'Often scrambled with eggs', requireAll: true },
    { keywords: ['hollandaise'], reason: 'Egg yolk-based sauce', requireAll: false },
  ],

  shellfish: [
    { keywords: ['thai', 'curry'], reason: 'May contain shrimp paste', requireAll: true },
    { keywords: ['kimchi'], reason: 'Traditional kimchi contains shrimp paste', requireAll: false },
    { keywords: ['korean'], reason: 'Korean dishes may contain fermented shrimp', requireAll: false },
    { keywords: ['tom', 'yum'], reason: 'Contains shrimp paste', requireAll: true },
    { keywords: ['caesar'], reason: 'May contain anchovies', requireAll: false },
    { keywords: ['worcestershire'], reason: 'Contains anchovies', requireAll: false },
    { keywords: ['fish', 'sauce'], reason: 'May contain shellfish extracts', requireAll: true },
    { keywords: ['oyster', 'sauce'], reason: 'Contains oyster extracts', requireAll: true },
  ],

  sesame: [
    { keywords: ['korean'], reason: 'Korean dishes often use sesame oil', requireAll: false },
    { keywords: ['asian'], reason: 'Asian dishes commonly use sesame oil', requireAll: false },
    { keywords: ['middle', 'eastern'], reason: 'May contain tahini (sesame paste)', requireAll: true },
    { keywords: ['bagel'], reason: 'Often topped with sesame seeds', requireAll: false },
    { keywords: ['hummus'], reason: 'Traditional hummus contains tahini', requireAll: false },
    { keywords: ['tahini'], reason: 'Made from sesame seeds', requireAll: false },
    { keywords: ['everything'], reason: 'Everything seasoning contains sesame', requireAll: false },
  ]
}

const NEGATION_WORDS = [
  'no', 'without', 'free', 'dairy-free', 'gluten-free', 'nut-free', 'egg-free',
  'vegan', 'plant-based', 'allergen-free', 'contains no', 'made without'
]

export function detectAllergens(text: string, userAllergens: Allergen[]): AllergenMatch[] {
  const matches: AllergenMatch[] = []
  
  for (const allergen of userAllergens) {
    const explicitMatches = findExplicitMatches(text, allergen)
    matches.push(...explicitMatches)
    
    const hiddenMatches = findHiddenMatches(text, allergen)
    matches.push(...hiddenMatches)
  }
  
  return matches
}

function findExplicitMatches(text: string, allergen: Allergen): AllergenMatch[] {
  const matches: AllergenMatch[] = []
  const keywords = ALLERGEN_KEYWORDS[allergen]
  const lowerText = text.toLowerCase()
  
  for (const keyword of keywords) {
    const regex = new RegExp(`\\b${keyword}\\b`, 'gi')
    if (regex.test(lowerText)) {
      if (!hasNegation(text, keyword)) {
        matches.push({
          allergen,
          phrase: keyword,
          confidence: 'high',
          context: extractContext(text, keyword)
        })
      }
    }
  }
  
  return matches
}

function findHiddenMatches(text: string, allergen: Allergen): AllergenMatch[] {
  const matches: AllergenMatch[] = []
  const patterns = HIDDEN_ALLERGEN_PATTERNS[allergen] || []
  const lowerText = text.toLowerCase()
  
  for (const pattern of patterns) {
    const matchesPattern = pattern.requireAll 
      ? pattern.keywords.every(keyword => lowerText.includes(keyword.toLowerCase()))
      : pattern.keywords.some(keyword => lowerText.includes(keyword.toLowerCase()))
    
    if (matchesPattern) {
      const matchedKeyword = pattern.keywords.join(' ')
      if (!hasNegation(text, matchedKeyword) && !hasAllergenFreeClaimFor(text, allergen)) {
        matches.push({
          allergen,
          phrase: `${matchedKeyword} (may contain ${allergen})`,
          confidence: 'low',
          context: `${pattern.reason}. ${extractContext(text, matchedKeyword)}`
        })
        break // Only match once per pattern
      }
    }
  }
  
  return matches
}

function hasNegation(text: string, keyword: string): boolean {
  const sentences = text.split(/[.!?]/)
  
  for (const sentence of sentences) {
    const lowerSentence = sentence.toLowerCase()
    if (lowerSentence.includes(keyword.toLowerCase())) {
      return NEGATION_WORDS.some(neg => 
        lowerSentence.includes(`${neg} ${keyword}`) ||
        lowerSentence.includes(`${keyword}-${neg}`) ||
        lowerSentence.includes(`${neg}-${keyword}`) ||
        lowerSentence.includes(neg)
      )
    }
  }
  
  return false
}

function hasAllergenFreeClaimFor(text: string, allergen: Allergen): boolean {
  const lowerText = text.toLowerCase()
  const allergenFreePatterns = [
    `${allergen}-free`,
    `no ${allergen}`,
    `${allergen} free`,
    `without ${allergen}`,
    'vegan',
    'plant-based',
  ]
  
  return allergenFreePatterns.some(pattern => lowerText.includes(pattern))
}

function extractContext(text: string, keyword: string): string {
  const sentences = text.split(/[.!?]/)
  
  for (const sentence of sentences) {
    if (sentence.toLowerCase().includes(keyword.toLowerCase())) {
      return sentence.trim()
    }
  }
  
  return text.trim()
}
