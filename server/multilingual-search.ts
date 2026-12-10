import type { StoreProduct } from '../lib/types';

// Buyer conversational fillers stripped cleanly from natural WhatsApp product queries
const WHATSAPP_CHAT_FILLERS = new Set([
  'bhaiya', 'bhai', 'sir', 'ji', 'madam', 'maam', 'please', 'pls', 'plz', 'hello', 'hi', 'hey',
  'namaste', 'pranam', 'parnam', 'mujhe', 'hame', 'humko', 'hamko', 'humra', 'milega', 'milta',
  'milte', 'milti', 'mil', 'jayega', 'batao', 'btao', 'bataiye', 'btaiye', 'dikhao', 'dikhaiye',
  'bhejo', 'chahiye', 'chaahi', 'lena', 'lenge', 'kharidna', 'kharide', 'khariden', 'khareede',
  'order', 'book', 'confirm', 'karna', 'krna', 'de', 'do', 'dijiye', 'rate', 'daam', 'dam',
  'price', 'cost', 'mrp', 'kya', 'kitna', 'kitne', 'ka', 'ki', 'ke', 'ko', 'me', 'mein', 'se',
  'par', 'pe', 'hai', 'hain', 'ho', 'wala', 'wali', 'wale', 'available', 'stock', 'online',
  'buy', 'shop', 'cheap', 'best', 'good', 'top', 'in', 'bihar', 'for', 'the', 'and', 'of', 'with',
  'bhao', 'bhav', 'kinna', 'kine', 'sasta', 'accha', 'achha', 'sabse', 'la', 'le',
  'भैया', 'भाई', 'जी', 'सर', 'मैडम', 'मुझे', 'हमें', 'हमको', 'मिलेगा', 'मिलता', 'बताओ', 'बताइए',
  'दिखाओ', 'दिखाइए', 'भेजो', 'चाहिए', 'चाहीं', 'लेना', 'खरीदें', 'खरीदना', 'किने', 'ऑर्डर',
  'करना', 'दाम', 'भाव', 'रेट', 'कितना', 'कितने', 'क्या', 'का', 'की', 'के', 'को', 'में', 'और',
  'से', 'पर', 'है', 'हैं', 'सस्ता', 'अच्छा', 'वाला', 'वाली',
]);

// Rich 11-language synonym groups (Hindi, Hinglish, Bhojpuri, Maithili, English, Bengali, Tamil, Telugu, Marathi, Gujarati, Urdu)
export const MULTILINGUAL_SYNONYM_GROUPS: string[][] = [
  ['makhana', 'makhaana', 'makhan', 'makhna', 'fox nut', 'foxnut', 'fox nuts', 'gorgon nut', 'lotus seed', 'lotus seeds', 'mithila makhana', 'lava', 'kamal beej', 'मखाना', 'मखान', 'मिथिला मखाना', 'कमल बीज', 'लावा', 'মাখানা'],
  ['sattu', 'satua', 'satuaa', 'satu', 'chana sattu', 'roasted gram flour', 'roasted chana', 'besan', 'gram flour', 'bhuna chana', 'desi sattu', 'सत्तू', 'सतुआ', 'चना सत्तू', 'बेसन', 'भुना चना', 'ছাতু'],
  ['oil', 'tel', 'tail', 'mustard oil', 'sarso', 'sarson', 'kachi ghani', 'sarso tel', 'cooking oil', 'edible oil', 'karua tel', 'kadwa tel', 'refined oil', 'soyabean oil', 'तेल', 'सरसों तेल', 'सरसों', 'कच्ची घानी', 'करुआ तेल', 'সরিষার তেল', 'তেল'],
  ['ghee', 'ghi', 'desi ghee', 'cow ghee', 'bilona ghee', 'tup', 'toop', 'घी', 'देसी घी', 'गाय का घी', 'घ्यू', 'ঘি'],
  ['rice', 'chawal', 'chaawal', 'bhat', 'katarni', 'basmati', 'usna', 'arwa', 'tandul', 'chokha', 'poha', 'chura', 'chuda', 'चावल', 'कतरनी', 'कतरनी चावल', 'भात', 'अरवा', 'उसना', 'चूड़ा', 'पोहा', 'চাল'],
  ['dal', 'daal', 'pulses', 'lentils', 'arhar', 'toor', 'moong', 'masoor', 'rahari', 'chana dal', 'urad', 'rajma', 'दाल', 'रहरी', 'अरहर', 'मूंग', 'मसूर', 'चना दाल', 'ডাল'],
  ['honey', 'shahad', 'madhu', 'madh', 'lichee honey', 'litchi honey', 'raw honey', 'sahad', 'शहद', 'मधु', 'लीची शहद', 'মধু'],
  ['atta', 'aata', 'flour', 'wheat flour', 'gehu', 'gehun', 'chokar', 'maida', 'suji', 'rava', 'daliya', 'आटा', 'गेहूं', 'गहुम', 'मैदा', 'सूजी', 'दलिया', 'আটা'],
  ['masala', 'spices', 'haldi', 'turmeric', 'mirch', 'mirchai', 'chilli', 'dhaniya', 'coriander', 'namak', 'noon', 'jeera', 'cumin', 'elaichi', 'cardamom', 'laung', 'clove', 'kali mirch', 'black pepper', 'garam masala', 'tejpatta', 'मसाला', 'हल्दी', 'हरदी', 'मिर्च', 'मिरचाई', 'धनिया', 'नमक', 'नून', 'जीरा', 'इलायची', 'लौंग', 'गरम मसाला'],
  ['tea', 'chai', 'chaipatti', 'chai patti', 'coffee', 'biscuit', 'namkeen', 'snack', 'snacks', 'achar', 'aachar', 'pickle', 'papad', 'tilkut', 'lai', 'khaja', 'thekua', 'murabba', 'gur', 'gud', 'jaggery', 'mithai', 'sweet', 'sweets', 'sugar', 'chini', 'dry fruit', 'dry fruits', 'dryfruit', 'kaju', 'cashew', 'badam', 'almond', 'kishmish', 'raisin', 'pista', 'akhrot', 'walnut', 'चाय', 'चायपत्ती', 'अचार', 'पापड़', 'तिलकुट', 'ठेकुआ', 'खाजा', 'गुड़', 'चीनी', 'काजू', 'बादाम', 'किशमिश', 'मेवा', 'ड्राई फ्रूट', 'मिठाई', 'नमकीन'],
  ['saree', 'sari', 'sadi', 'saadi', 'lugwa', 'silk saree', 'bhagalpuri', 'tussar', 'cotton saree', 'blouse', 'kurti', 'kurtis', 'suit', 'salwar', 'lehenga', 'dupatta', 'chunni', 'stole', 'womens', 'women', 'ladies', 'साड़ी', 'साडी', 'सिल्क साड़ी', 'भागलपुरी साड़ी', 'लुगवा', 'कुर्ती', 'सूट', 'सलवार', 'दुपट्टा', 'लहंगा', 'महिला', 'শাড়ি'],
  ['kurta', 'kurtas', 'pajama', 'pyjama', 'khadi', 'shirt', 'shirts', 'tshirt', 't-shirt', 'tee', 'jeans', 'pant', 'pants', 'trouser', 'lower', 'trackpant', 'jacket', 'sweater', 'hoodie', 'shawl', 'muffler', 'winter', 'gamcha', 'gamchha', 'dhoti', 'towel', 'lungi', 'mens', 'men', 'kapda', 'kapde', 'cloth', 'clothes', 'कुर्ता', 'पजामा', 'खादी', 'शर्ट', 'टी-शर्ट', 'जींस', 'पैंट', 'जैकेट', 'स्वेटर', 'शॉल', 'गमछा', 'गम्छा', 'धोती', 'लुंगी', 'तौलिया', 'कपड़े'],
  ['kids', 'kid', 'child', 'children', 'baby', 'baba suit', 'frock', 'bacha', 'bachon', 'boy', 'girl', 'baccha', 'बच्चों के कपड़े', 'बाबा सूट', 'फ्रॉक', 'बच्चा'],
  ['shoe', 'shoes', 'juta', 'joota', 'joote', 'chappal', 'sandal', 'slipper', 'footwear', 'boot', 'sneaker', 'जूता', 'जूते', 'चप्पल', 'सैंडल', 'जुता'],
  ['cooker', 'pressure cooker', 'kukar', 'batan', 'bartan', 'kitchen', 'utensil', 'kadhai', 'karahi', 'tawa', 'dinner set', 'steel', 'bottle', 'thermos', 'tiffin', 'lunch box', 'container', 'mixer', 'frying pan', 'fry pan', 'saucepan', 'patila', 'कुकर', 'प्रेशर कुकर', 'बर्तन', 'कढ़ाई', 'तवा', 'डिनर सेट', 'बोतल', 'टिफिन'],
  ['puja', 'pooja', 'pujan', 'thali', 'diya', 'deepak', 'lamp', 'agarbatti', 'incense', 'dhoop', 'camphor', 'kapoor', 'gangajal', 'brass', 'pital', 'chhath', 'sindoor', 'kalash', 'पूजा', 'पूजन', 'थाली', 'दीया', 'दिया', 'अगरबत्ती', 'कपूर', 'गंगाजल', 'पीतल', 'छठ'],
  ['pan patta', 'paan patta', 'paan', 'betel leaf', 'magahi paan', 'पान', 'पान पत्ता', 'मगही पान'],
  ['electric', 'electrical', 'fan', 'pankha', 'ceiling fan', 'cooler', 'bulb', 'led', 'light', 'torch', 'wire', 'iron', 'press', 'heater', 'inverter', 'battery', 'बिजली', 'पंखा', 'सीलिंग फैन', 'बल्ब', 'लाइट', 'टॉर्च', 'तार', 'प्रेस', 'हीटर', 'इनवर्टर', 'बैटरी'],
  ['mobile', 'phone', 'smartphone', 'iphone', 'samsung', 'galaxy', 'nothing', 'redmi', 'realme', 'vivo', 'oppo', '5g', 'charger', 'adapter', 'cable', 'usb', 'earphone', 'headphone', 'neckband', 'earbuds', 'tws', 'bluetooth', 'speaker', 'powerbank', 'smartwatch', 'watch', 'ghadi', 'stand', 'मोबाइल', 'फ़ोन', 'स्मार्टफोन', 'चार्जर', 'केबल', 'ईयरफोन', 'हेडफोन', 'नेकबैंड', 'स्पीकर', 'पावरबैंक', 'घड़ी', 'स्टैंड'],
  ['beauty', 'hair', 'hair oil', 'shampoo', 'soap', 'sabun', 'face wash', 'cream', 'lotion', 'kajal', 'mehndi', 'perfume', 'attar', 'ayurvedic', 'herbal', 'chyawanprash', 'chawanprash', 'shilajit', 'shilajeet', 'ashwagandha', 'tulsi', 'amla', 'balm', 'immunity', 'stamina', 'शैम्पू', 'साबुन', 'क्रीम', 'मेहंदी', 'आयुर्वेदिक', 'हर्बल', 'तुलसी', 'आंवला', 'शिलाजीत', 'च्यवनप्राश'],
  ['bedsheet', 'chadar', 'pillow', 'takiya', 'curtain', 'parda', 'blanket', 'kambal', 'bucket', 'balti', 'broom', 'jhadu', 'mop', 'pocha', 'wardrobe', 'almirah', 'almari', 'चादर', 'बेडशीट', 'तकिया', 'पर्दा', 'कंबल', 'बाल्टी', 'झाड़ू', 'पोछा', 'अलमारी'],
  ['sariya', 'tmt', 'tmt bar', 'steel bar', 'iron rod', 'tiscon', 'सरिया', 'लोहा'],
  ['cement', 'sement', 'simant', 'ciment', 'ultratech', 'सीमेंट'],
  ['putty', 'wall putty', 'birla', 'paint', 'primer', 'पुट्टी', 'सफेद पुट्टी', 'पेंट'],
  ['balu', 'sand', 'brick', 'bricks', 'eent', 'int', 'बालू', 'ईंट'],
  ['pipe', 'pvc', 'plumbing', 'tap', 'nal', 'shower', 'washbasin', 'basin', 'sanitary', 'motor', 'pump', 'पाइप', 'नल', 'शावर', 'वाशबेसिन', 'मोटर', 'पंप', 'पानी मोटर'],
  ['agriculture', 'farming', 'kheti', 'kisan', 'beej', 'seed', 'seeds', 'khad', 'fertilizer', 'sprayer', 'tool', 'tools', 'toolkit', 'hasiya', 'sickle', 'khurpi', 'kudal', 'phawra', 'fawda', 'shovel', 'cutter', 'wrench', 'hammer', 'drill', 'drill machine', 'खेती', 'किसान', 'बीज', 'खाद', 'स्प्रेयर', 'हंसिया', 'हसिया', 'खुरपी', 'कुदाल', 'फावड़ा', 'औजार', 'ड्रिल', 'हथौड़ा'],
  ['madhubani', 'painting', 'art', 'decor', 'wall art', 'mithila painting', 'showpiece', 'gift', 'frame', 'मधुबनी', 'पेंटिंग', 'सजावट', 'तोहफा', 'फ्रेम'],
  ['bag', 'bags', 'backpack', 'safari', 'knit', 'jhola', 'thaila', 'school bag', 'travel bag', 'college bag', 'shoulder bag', 'purse', 'wallet', 'handbag', 'batua', 'बैग', 'बैकपैक', 'झोला', 'थैला', 'पर्स', 'बटुआ'],
];

export function cleanWhatsAppProductQuery(rawMessage: string): string {
  const tokens = (rawMessage || '')
    .toLowerCase()
    .split(/[\s,|+/?!।\-_&]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !WHATSAPP_CHAT_FILLERS.has(t));
  return tokens.length > 0 ? tokens.join(' ') : (rawMessage || '').trim();
}

export function transliterateDevanagariToLatin(input: string): string {
  const map: Record<string, string> = {
    अ: 'a', आ: 'aa', इ: 'i', ई: 'ee', उ: 'u', ऊ: 'oo', ऋ: 'ri',
    ए: 'e', ऐ: 'ai', ओ: 'o', औ: 'au', अं: 'an',
    क: 'k', ख: 'kh', ग: 'g', घ: 'gh', ङ: 'n',
    च: 'ch', छ: 'chh', ज: 'j', झ: 'jh', ञ: 'n',
    ट: 't', ठ: 'th', ड: 'd', ढ: 'dh', ण: 'n', ड़: 'r', ढ़: 'rh',
    त: 't', थ: 'th', द: 'd', ध: 'dh', न: 'n',
    प: 'p', फ: 'ph', ब: 'b', भ: 'bh', म: 'm',
    य: 'y', र: 'r', ल: 'l', व: 'v', श: 'sh', ष: 'sh', स: 's', ह: 'h',
    'ा': 'a', 'ि': 'i', 'ी': 'i', 'ु': 'u', 'ू': 'u', 'ृ': 'ri',
    'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ं': 'n', 'ँ': 'n', 'ः': 'h', '्': '', '़': '',
  };
  let out = '';
  for (const ch of input) {
    out += map[ch] !== undefined ? map[ch] : ch;
  }
  return out
    .replace(/aa+/g, 'a')
    .replace(/ee+/g, 'i')
    .replace(/oo+/g, 'u')
    .replace(/\s+/g, ' ')
    .trim();
}

export function phoneticNormalizeLatin(input: string): string {
  return (input || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/ph/g, 'f')
    .replace(/sh/g, 's')
    .replace(/ck/g, 'k')
    .replace(/q/g, 'k')
    .replace(/c([eiy])/g, 's$1')
    .replace(/c/g, 'k')
    .replace(/w/g, 'v')
    .replace(/z/g, 'j')
    .replace(/(aa|ee|oo|ii|uu)/g, (m) => (m[0] === 'e' ? 'i' : m[0] === 'o' ? 'u' : m[0]))
    .replace(/([a-z])\1+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeTokenMorphology(token: string): string[] {
  const t = token.toLowerCase().trim();
  if (!t) return [];
  const forms = new Set<string>([t]);
  if (t.length > 3 && t.endsWith('ies')) {
    forms.add(t.slice(0, -3) + 'y');
  } else if (t.length > 3 && t.endsWith('es')) {
    forms.add(t.slice(0, -2));
    forms.add(t.slice(0, -1));
  } else if (t.length > 2 && t.endsWith('s') && !t.endsWith('ss')) {
    forms.add(t.slice(0, -1));
  } else if (/^[a-z]+$/.test(t) && t.length >= 3) {
    forms.add(t + 's');
  }
  if (/^[a-z0-9]+$/.test(t)) {
    const phon = phoneticNormalizeLatin(t);
    if (phon.length >= 2) forms.add(phon);
    forms.add(t.replace(/ee/g, 'i').replace(/oo/g, 'u').replace(/aa/g, 'a').replace(/ph/g, 'f'));
  }
  return Array.from(forms);
}

function editDistance(a: string, b: string): number {
  const la = a.length;
  const lb = b.length;
  if (la === 0) return lb;
  if (lb === 0) return la;
  if (Math.abs(la - lb) > 2) return 3;
  const prev = new Array<number>(lb + 1);
  const curr = new Array<number>(lb + 1);
  for (let j = 0; j <= lb; j++) prev[j] = j;
  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    let rowMin = i;
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > 2 && i < la - 1) return 3;
    for (let j = 0; j <= lb; j++) prev[j] = curr[j];
  }
  return prev[lb];
}

const STATIC_SYNONYM_GROUPS = MULTILINGUAL_SYNONYM_GROUPS.map((g) => {
  const terms = g.map((x) => x.toLowerCase());
  return {
    terms,
    entries: terms.map((term) => ({
      term,
      phon: /^[a-z0-9\s-]+$/.test(term) ? phoneticNormalizeLatin(term) : '',
    })),
  };
});

function expandTerms(rawQuery: string): {
  cleanQuery: string;
  rawCoreTokens: string[];
  coreTokens: string[];
  expandedTerms: string[];
} {
  const cleanedRaw = cleanWhatsAppProductQuery(rawQuery);
  const cleanQuery = cleanedRaw.toLowerCase().replace(/\s+/g, ' ').trim();
  if (!cleanQuery) {
    return { cleanQuery: '', rawCoreTokens: [], coreTokens: [], expandedTerms: [] };
  }

  const rawTokens = cleanQuery.split(/\s+/).filter(Boolean);
  const coreTokens = rawTokens.filter((t) => !WHATSAPP_CHAT_FILLERS.has(t));
  const activeTokens = coreTokens.length > 0 ? coreTokens : rawTokens;

  const expanded = new Set<string>([cleanQuery]);
  for (const tok of activeTokens) {
    expanded.add(tok);
    for (const m of normalizeTokenMorphology(tok)) expanded.add(m);
    if (/[\u0900-\u097F]/.test(tok)) {
      const translit = transliterateDevanagariToLatin(tok);
      if (translit.length >= 2) expanded.add(translit);
    }
  }

  // Exact + guarded phonetic synonym expansion (never expand 3-char words via edit distance like pan->fan)
  const snapshot = Array.from(expanded);
  for (const group of STATIC_SYNONYM_GROUPS) {
    let matched = false;
    for (const candidate of snapshot) {
      if (candidate.length < 2) continue;
      if (group.terms.includes(candidate)) {
        matched = true;
        break;
      }
      const candPhon = /^[a-z0-9\s-]+$/.test(candidate) ? phoneticNormalizeLatin(candidate) : '';
      if (
        candPhon.length >= 4 &&
        group.entries.some((ge) => ge.phon && ge.phon === candPhon)
      ) {
        matched = true;
        break;
      }
    }
    if (matched) {
      for (const term of group.terms) {
        expanded.add(term);
      }
    }
  }

  return {
    cleanQuery,
    rawCoreTokens: activeTokens,
    coreTokens: activeTokens,
    expandedTerms: Array.from(expanded).filter((t) => t.length >= 2),
  };
}

export function isProductCustomerVisible(product: StoreProduct): boolean {
  if (product.isPublished === false) return false;
  if (
    product.approvalStatus === 'DRAFT' ||
    product.approvalStatus === 'PENDING_REVIEW' ||
    product.approvalStatus === 'REJECTED'
  ) {
    return false;
  }
  return true;
}

const regexBoundaryCache = new Map<string, RegExp>();
function fieldMatchesTerm(text: string, term: string): boolean {
  if (!text || !term) return false;
  if (term.length > 4 && !term.includes(' ')) {
    return text.includes(term);
  }
  if (text.indexOf(term) === -1) return false;
  let rx = regexBoundaryCache.get(term);
  if (!rx) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    rx = new RegExp(
      `(?:^|[^a-z0-9\\u0900-\\u097F])${escaped}(?:$|[^a-z0-9\\u0900-\\u097F])`,
      'i'
    );
    if (regexBoundaryCache.size > 400) regexBoundaryCache.clear();
    regexBoundaryCache.set(term, rx);
  }
  return rx.test(text);
}

export function scoreProductsMultilingual(
  products: StoreProduct[],
  rawQuery: string,
  getRecencyScore: (p: StoreProduct, idx: number, total: number) => number,
  options?: { sortBy?: 'relevance' | 'newest'; limit?: number }
): StoreProduct[] {
  const { cleanQuery, rawCoreTokens, coreTokens, expandedTerms } = expandTerms(rawQuery);
  const limit = options?.limit || 6;
  if (!cleanQuery) {
    return [];
  }

  const queryPhonetic = phoneticNormalizeLatin(cleanQuery);
  const coreTokenSet = new Set(coreTokens);
  const rawTokenPrep = rawCoreTokens
    .filter((rt) => rt.length >= 2)
    .map((rt) => {
      const forms = normalizeTokenMorphology(rt);
      if (/[\u0900-\u097F]/.test(rt)) {
        const lat = transliterateDevanagariToLatin(rt);
        if (lat) forms.push(lat);
      }
      return {
        rawTok: rt,
        forms: forms.filter((f) => f.length >= 2),
        rawPhon: /^[a-z0-9]+$/.test(rt) ? phoneticNormalizeLatin(rt) : '',
      };
    });

  const scored: Array<{ product: StoreProduct; score: number; recency: number }> = [];

  for (let idx = 0; idx < products.length; idx += 1) {
    const p = products[idx];
    if (!isProductCustomerVisible(p)) continue;

    const nameLower = (p.name || '').toLowerCase();
    const hindiLower = (p.hindiName || '').toLowerCase();
    const hindiTranslit = hindiLower ? transliterateDevanagariToLatin(hindiLower) : '';
    const skuLower = (p.sku || '').toLowerCase().trim();
    const brandLower = (p.brand || '').toLowerCase();
    const catLower = `${p.category || ''} ${p.subcategory || ''}`.toLowerCase();
    const seoLower = [
      p.seoTitle || '',
      p.slug || '',
      ...(p.focusKeywords || []),
      ...(p.relatedKeywords || []),
      ...(p.hindiKeywords || []),
      ...(p.englishKeywords || []),
      ...(p.hinglishKeywords || []),
      ...(p.searchSynonyms || []),
      ...(p.productTags || []),
    ]
      .join(' ')
      .toLowerCase();
    const variantLabels = [
      ...(p.colorVariants || []).map((c) => `${c.name} ${c.hindiName || ''}`),
      ...(p.sizeVariants || []).map((s) => `${s.label || ''} ${s.size || ''} ${s.sku || ''}`),
    ]
      .join(' ')
      .toLowerCase();
    const specStr = p.specifications
      ? Object.entries(p.specifications)
          .map(([k, v]) => `${k} ${v}`)
          .join(' ')
          .toLowerCase()
      : '';
    const descLower = `${p.description || ''} ${(p.highlights || []).join(' ')} ${specStr}`.toLowerCase();
    const combinedRaw = `${nameLower} ${hindiLower} ${hindiTranslit} ${catLower} ${brandLower} ${seoLower} ${variantLabels}`;
    const combinedAll = `${combinedRaw} ${descLower}`;
    const phoneticCombined = phoneticNormalizeLatin(
      `${nameLower} ${hindiTranslit} ${catLower} ${brandLower} ${seoLower}`
    );

    let score = 0;
    let hasDirectHit = false;

    if (fieldMatchesTerm(nameLower, cleanQuery) || fieldMatchesTerm(hindiLower, cleanQuery)) {
      score += 145;
      hasDirectHit = true;
    } else if (queryPhonetic.length >= 4 && fieldMatchesTerm(phoneticCombined, queryPhonetic)) {
      score += 98;
      hasDirectHit = true;
    }
    if (skuLower && skuLower === cleanQuery) {
      score += 160;
      hasDirectHit = true;
    }

    for (const term of expandedTerms) {
      if (combinedAll.indexOf(term) === -1) continue;
      const isCore = coreTokenSet.has(term);
      const weight = isCore ? 1.15 : 0.65;

      if (fieldMatchesTerm(nameLower, term) || fieldMatchesTerm(hindiLower, term)) {
        score += 56 * weight;
        if (isCore) hasDirectHit = true;
      } else if (hindiTranslit && fieldMatchesTerm(hindiTranslit, term)) {
        score += 46 * weight;
        if (isCore) hasDirectHit = true;
      } else if (fieldMatchesTerm(seoLower, term)) {
        score += 38 * weight;
      } else if (fieldMatchesTerm(catLower, term)) {
        score += 30 * weight;
      } else if (fieldMatchesTerm(brandLower, term)) {
        score += 24 * weight;
      } else if (fieldMatchesTerm(variantLabels, term)) {
        score += 22 * weight;
      } else if (fieldMatchesTerm(descLower, term)) {
        score += 12 * weight;
      }
    }

    const words = Array.from(
      new Set(
        combinedRaw
          .split(/[^a-z0-9\u0900-\u097F]+/)
          .filter((w) => w.length >= 2)
      )
    );

    let matchedRawTokens = 0;
    for (const { rawTok, forms, rawPhon } of rawTokenPrep) {
      let tokenHit = false;
      for (const fm of forms) {
        if (
          fieldMatchesTerm(nameLower, fm) ||
          fieldMatchesTerm(hindiLower, fm) ||
          fieldMatchesTerm(catLower, fm) ||
          fieldMatchesTerm(seoLower, fm) ||
          fieldMatchesTerm(phoneticCombined, fm)
        ) {
          tokenHit = true;
          hasDirectHit = true;
          break;
        }
        if (fm.length >= 3 && words.some((w) => w.startsWith(fm))) {
          score += 30;
          tokenHit = true;
          hasDirectHit = true;
          break;
        }
      }

      // Guarded typo tolerance (requires >= 4 chars with anchor check to avoid "pan" -> "fan"/"cooker")
      if (!tokenHit && rawTok.length >= 4) {
        const maxDist = rawTok.length >= 6 ? 2 : 1;
        for (const w of words) {
          if (!/^[a-z0-9]+$/.test(w) || w.length < 4) continue;
          if (Math.abs(rawTok.length - w.length) <= maxDist) {
            const anchored =
              rawTok.length === 4
                ? rawTok[0] === w[0]
                : rawTok[0] === w[0] ||
                  rawTok[1] === w[1] ||
                  rawTok[rawTok.length - 1] === w[w.length - 1];
            if (anchored && editDistance(rawTok, w) <= maxDist) {
              score += 24;
              tokenHit = true;
              break;
            }
          }
          if (rawPhon.length >= 4) {
            const wPhon = phoneticNormalizeLatin(w);
            if (
              wPhon.length >= 4 &&
              Math.abs(rawPhon.length - wPhon.length) <= maxDist &&
              (rawPhon.length === 4 ? rawPhon[0] === wPhon[0] : rawPhon[0] === wPhon[0] || rawPhon[1] === wPhon[1]) &&
              editDistance(rawPhon, wPhon) <= maxDist
            ) {
              score += 22;
              tokenHit = true;
              break;
            }
          }
        }
      }

      if (tokenHit) matchedRawTokens += 1;
    }

    if (rawCoreTokens.length >= 2 && matchedRawTokens > 0) {
      score += Math.round((matchedRawTokens / rawCoreTokens.length) * 80);
    }

    if (score <= 0) continue;
    if (p.inStock && hasDirectHit) score += 8;

    scored.push({
      product: p,
      score,
      recency: getRecencyScore(p, idx, products.length),
    });
  }

  scored.sort((a, b) => {
    if (options?.sortBy === 'newest' && b.recency !== a.recency) {
      return b.recency - a.recency;
    }
    return b.score - a.score;
  });

  return scored.slice(0, limit).map((s) => s.product);
}
