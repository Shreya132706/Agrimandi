/* ══════════════════════════════════════════
   DATA
══════════════════════════════════════════ */
const CATEGORIES = [
  {name:'Vegetables',emoji:'🥦',key:'Vegetables',count:1240},
  {name:'Fruits',emoji:'🍎',key:'Fruits',count:980},
  {name:'Grains',emoji:'🌾',key:'Grains',count:340},
  {name:'Pulses',emoji:'🫘',key:'Pulses',count:210},
  {name:'Dry Fruits',emoji:'🥜',key:'Dry Fruits',count:95},
  {name:'Spices',emoji:'🌶️',key:'Spices',count:275},
];

/* ── All Maharashtra mandis ── */
const MH_MANDIS = ['Nashik','Pune','Nagpur','Aurangabad','Kolhapur','Solapur','Sangli','Satara','Jalgaon','Ahmednagar','Latur','Nanded','Ratnagiri','Amravati','Akola'];
const OTHER_MANDIS = ['Azadpur','Amritsar','Indore','Bengaluru','Hubli','Surat','Hisar','Gulbarga','Mangaluru','Agra'];
const ALL_MANDIS = [...MH_MANDIS,...OTHER_MANDIS];

const PRODUCTS_DB = [
  /* ── VEGETABLES ── */
  {id:1,name:'Fresh Tomatoes',emoji:'🍅',cat:'Vegetables',price:28,qty:500,minOrder:20,grade:'A-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Ramesh Patil',farmerId:'u1',rating:4.7,reviews:42,organic:false,desc:'Freshly harvested hybrid tomatoes. Bright red, firm texture. Suitable for retail and bulk orders.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:2,name:'Red Onions',emoji:'🧅',cat:'Vegetables',price:34,qty:1000,minOrder:50,grade:'Export Quality',state:'Maharashtra',loc:'Nashik',farmer:'Govind Rao',farmerId:'u2',rating:4.5,reviews:78,organic:false,desc:'Large premium red onions. Sharp flavour, long shelf life. Nashik mandi certified.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:3,name:'Potatoes',emoji:'🥔',cat:'Vegetables',price:20,qty:800,minOrder:25,grade:'A-Grade',state:'Maharashtra',loc:'Pune',farmer:'Sukhbir Singh',farmerId:'u3',rating:4.8,reviews:54,organic:true,desc:'Farm-fresh potatoes, certified organic. No chemicals used.',delivery:'Pickup only',dateAdded:'2026-02-21'},
  {id:4,name:'Spinach (Palak)',emoji:'🌿',cat:'Vegetables',price:12,qty:80,minOrder:5,grade:'B-Grade',state:'Maharashtra',loc:'Nagpur',farmer:'Sunita Devi',farmerId:'u4',rating:4.3,reviews:21,organic:false,desc:'Tender fresh spinach. Harvested daily from Nagpur farms.',delivery:'Negotiable',dateAdded:'2026-02-24'},
  {id:5,name:'Green Chilli',emoji:'🌶️',cat:'Vegetables',price:48,qty:200,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Kolhapur',farmer:'Ravi Kumar',farmerId:'u5',rating:4.6,reviews:33,organic:false,desc:'Medium-hot green chillies, freshly picked from Kolhapur farms.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:19,name:'Cauliflower',emoji:'🥦',cat:'Vegetables',price:22,qty:300,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Pune',farmer:'Santosh Jadhav',farmerId:'u19',rating:4.4,reviews:29,organic:false,desc:'Fresh white cauliflower, tight curd. Pune local variety.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:20,name:'Cabbage',emoji:'🥬',cat:'Vegetables',price:15,qty:450,minOrder:15,grade:'B-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Lalita Bai',farmerId:'u20',rating:4.2,reviews:18,organic:false,desc:'Round cabbage, firm and fresh. Good for salads and cooking.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:21,name:'Carrot',emoji:'🥕',cat:'Vegetables',price:30,qty:200,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Ahmednagar',farmer:'Kiran Wagh',farmerId:'u21',rating:4.5,reviews:35,organic:false,desc:'Fresh orange carrots, sweet and crunchy. Ahmednagar farm direct.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:22,name:'Garlic',emoji:'🧄',cat:'Vegetables',price:120,qty:150,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Solapur',farmer:'Dnyaneshwar Patil',farmerId:'u22',rating:4.7,reviews:61,organic:false,desc:'Bold white garlic, strong aroma. Solapur is famous for quality garlic.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:23,name:'Brinjal (Baingan)',emoji:'🍆',cat:'Vegetables',price:25,qty:180,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Aurangabad',farmer:'Pratap More',farmerId:'u23',rating:4.3,reviews:22,organic:false,desc:'Purple brinjal, suitable for bhartha and curries.',delivery:'Negotiable',dateAdded:'2026-02-24'},
  {id:24,name:'Bitter Gourd (Karela)',emoji:'🥒',cat:'Vegetables',price:38,qty:100,minOrder:5,grade:'B-Grade',state:'Maharashtra',loc:'Kolhapur',farmer:'Savita Patil',farmerId:'u24',rating:4.1,reviews:15,organic:true,desc:'Organic bitter gourd. High in nutrition, good for diabetics.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:25,name:'Bottle Gourd (Lauki)',emoji:'🥬',cat:'Vegetables',price:18,qty:250,minOrder:10,grade:'B-Grade',state:'Maharashtra',loc:'Sangli',farmer:'Mahesh Jadhav',farmerId:'u25',rating:4.0,reviews:12,organic:false,desc:'Fresh bottle gourd, good for dals and curries.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:26,name:'Ridge Gourd (Turai)',emoji:'🥒',cat:'Vegetables',price:20,qty:120,minOrder:5,grade:'B-Grade',state:'Maharashtra',loc:'Satara',farmer:'Nirmala Shinde',farmerId:'u26',rating:4.2,reviews:14,organic:false,desc:'Tender ridge gourd. Best for sabzi and dal.',delivery:'Negotiable',dateAdded:'2026-02-21'},
  {id:27,name:'Lady Finger (Bhindi)',emoji:'🌿',cat:'Vegetables',price:35,qty:150,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Jalgaon',farmer:'Anil Patil',farmerId:'u27',rating:4.4,reviews:27,organic:false,desc:'Tender okra pods, not stringy. Best quality from Jalgaon.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:28,name:'Drumstick (Shevga)',emoji:'🌱',cat:'Vegetables',price:55,qty:80,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Ratnagiri',farmer:'Suhas Naik',farmerId:'u28',rating:4.6,reviews:32,organic:true,desc:'Fresh drumsticks, rich in iron and calcium. Great for sambar.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:29,name:'Beetroot',emoji:'🫚',cat:'Vegetables',price:28,qty:200,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Pune',farmer:'Vandana Gaikwad',farmerId:'u29',rating:4.3,reviews:19,organic:false,desc:'Deep red beetroot, sweet and earthy. Good for salads and juice.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:30,name:'Sweet Corn',emoji:'🌽',cat:'Vegetables',price:22,qty:300,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Hemant Borse',farmerId:'u30',rating:4.5,reviews:40,organic:false,desc:'Sweet corn, fresh off the cob. Great for boiling, roasting.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:31,name:'Capsicum (Shimla Mirch)',emoji:'🫑',cat:'Vegetables',price:45,qty:120,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Priya Kulkarni',farmerId:'u31',rating:4.6,reviews:36,organic:false,desc:'Green capsicum, crispy and fresh. Great for pizza, stir fry.',delivery:'I can deliver',dateAdded:'2026-02-24'},
  {id:32,name:'Cucumber (Kakdi)',emoji:'🥒',cat:'Vegetables',price:18,qty:200,minOrder:10,grade:'B-Grade',state:'Maharashtra',loc:'Kolhapur',farmer:'Shivram Desai',farmerId:'u32',rating:4.1,reviews:16,organic:false,desc:'Fresh cucumber, cool and crunchy. Good for salads and raita.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:33,name:'Pumpkin (Kaddu)',emoji:'🎃',cat:'Vegetables',price:16,qty:400,minOrder:20,grade:'B-Grade',state:'Maharashtra',loc:'Nagpur',farmer:'Ramabai Thakur',farmerId:'u33',rating:4.0,reviews:11,organic:false,desc:'Orange pumpkin, sweet and starchy. Good for sabzi and halwa.',delivery:'Pickup only',dateAdded:'2026-02-20'},
  {id:34,name:'Raw Banana',emoji:'🍌',cat:'Vegetables',price:30,qty:250,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Ratnagiri',farmer:'Ganesh Naik',farmerId:'u34',rating:4.3,reviews:20,organic:false,desc:'Unripe banana, great for chips, curries and kofta.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:35,name:'Colocasia (Arbi)',emoji:'🌾',cat:'Vegetables',price:32,qty:150,minOrder:5,grade:'B-Grade',state:'Maharashtra',loc:'Kolhapur',farmer:'Akka Patil',farmerId:'u35',rating:4.2,reviews:17,organic:false,desc:'Fresh arbi, great for fry and curry recipes.',delivery:'Negotiable',dateAdded:'2026-02-21'},
  {id:36,name:'Green Peas (Matar)',emoji:'🟢',cat:'Vegetables',price:60,qty:100,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Sushma Pawar',farmerId:'u36',rating:4.7,reviews:48,organic:false,desc:'Fresh shelled green peas, sweet and tender.',delivery:'I can deliver',dateAdded:'2026-02-24'},
  {id:37,name:'Spring Onion',emoji:'🌱',cat:'Vegetables',price:20,qty:80,minOrder:5,grade:'B-Grade',state:'Maharashtra',loc:'Pune',farmer:'Anita More',farmerId:'u37',rating:4.2,reviews:14,organic:true,desc:'Organic spring onions, mild flavour. Great for Indo-Chinese dishes.',delivery:'Negotiable',dateAdded:'2026-02-23'},
  {id:38,name:'Radish (Mooli)',emoji:'🌿',cat:'Vegetables',price:14,qty:180,minOrder:5,grade:'B-Grade',state:'Maharashtra',loc:'Sangli',farmer:'Raju Salunkhe',farmerId:'u38',rating:4.0,reviews:10,organic:false,desc:'White radish, crisp and pungent. Good for parathas and salads.',delivery:'I can deliver',dateAdded:'2026-02-22'},

  /* ── FRUITS ── */
  {id:6,name:'Alphonso Mango',emoji:'🥭',cat:'Fruits',price:120,qty:200,minOrder:5,grade:'Export Quality',state:'Maharashtra',loc:'Ratnagiri',farmer:'Suresh Desai',farmerId:'u6',rating:4.9,reviews:120,organic:true,desc:'GI-tagged Alphonso (Hapus). The king of mangoes. Ratnagiri certified.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:7,name:'Banana (G9)',emoji:'🍌',cat:'Fruits',price:32,qty:600,minOrder:20,grade:'A-Grade',state:'Maharashtra',loc:'Jalgaon',farmer:'Murugan K',farmerId:'u7',rating:4.4,reviews:65,organic:false,desc:'G9 variety from Jalgaon, the banana capital of Maharashtra. Uniform yellow, sweet.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:8,name:'Green Grapes',emoji:'🍇',cat:'Fruits',price:60,qty:150,minOrder:5,grade:'Export Quality',state:'Maharashtra',loc:'Nashik',farmer:'Vijay Kulkarni',farmerId:'u8',rating:4.7,reviews:44,organic:false,desc:'Thompson seedless grapes from Nashik. Export quality, crisp and sweet.',delivery:'Negotiable',dateAdded:'2026-02-21'},
  {id:9,name:'Pomegranate',emoji:'🍓',cat:'Fruits',price:90,qty:250,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Solapur',farmer:'Prashant More',farmerId:'u9',rating:4.6,reviews:37,organic:false,desc:'Bhagwa variety from Solapur. Deep red arils, very sweet and juicy.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:39,name:'Strawberry',emoji:'🍓',cat:'Fruits',price:180,qty:50,minOrder:1,grade:'A-Grade',state:'Maharashtra',loc:'Satara',farmer:'Pooja Jadhav',farmerId:'u39',rating:4.8,reviews:88,organic:true,desc:'Mahabaleshwar strawberries. Bright red, sweet-tart. Very popular.',delivery:'I can deliver',dateAdded:'2026-02-24'},
  {id:40,name:'Papaya',emoji:'🍈',cat:'Fruits',price:25,qty:300,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Aurangabad',farmer:'Sunil Patil',farmerId:'u40',rating:4.3,reviews:28,organic:false,desc:'Red Lady papaya, sweet and ripe. Rich in papain enzyme.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:41,name:'Sapota (Chikoo)',emoji:'🟤',cat:'Fruits',price:45,qty:180,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Ratnagiri',farmer:'Ravindra Sawant',farmerId:'u41',rating:4.5,reviews:33,organic:false,desc:'Sweet and grainy chikoo from coastal Maharashtra. Very popular.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:42,name:'Guava',emoji:'🍏',cat:'Fruits',price:38,qty:400,minOrder:10,grade:'B-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Anand Shinde',farmerId:'u42',rating:4.2,reviews:26,organic:false,desc:'Crispy white guava from Nashik region. Mild sweet flavour.',delivery:'Pickup only',dateAdded:'2026-02-22'},
  {id:43,name:'Watermelon',emoji:'🍉',cat:'Fruits',price:12,qty:800,minOrder:20,grade:'A-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Balaji Rao',farmerId:'u43',rating:4.1,reviews:19,organic:false,desc:'Large red watermelon, very juicy and sweet. Summer special.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:44,name:'Pineapple',emoji:'🍍',cat:'Fruits',price:55,qty:200,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Ratnagiri',farmer:'Chetan Gawade',farmerId:'u44',rating:4.4,reviews:31,organic:false,desc:'Queen variety pineapple from Konkan. Sweet, fibrous and juicy.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:45,name:'Coconut',emoji:'🥥',cat:'Fruits',price:20,qty:500,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Ratnagiri',farmer:'Narayan Bhatt',farmerId:'u45',rating:4.6,reviews:52,organic:false,desc:'Fresh tender coconut from Konkan coast. Rich in water and kernel.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:46,name:'Lemon',emoji:'🍋',cat:'Fruits',price:80,qty:200,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Aurangabad',farmer:'Meera Patil',farmerId:'u46',rating:4.5,reviews:38,organic:false,desc:'Juicy Kagzi lemon. High juice content. Widely used in cooking.',delivery:'I can deliver',dateAdded:'2026-02-24'},
  {id:47,name:'Orange (Nagpur)',emoji:'🍊',cat:'Fruits',price:65,qty:300,minOrder:10,grade:'Export Quality',state:'Maharashtra',loc:'Nagpur',farmer:'Rajendra Deshmukh',farmerId:'u47',rating:4.9,reviews:142,organic:false,desc:'GI-tagged Nagpur Santra. Sweet and seedless. India famous.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:48,name:'Custard Apple (Sitaphal)',emoji:'💚',cat:'Fruits',price:85,qty:120,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Aurangabad',farmer:'Sudhakar Wagh',farmerId:'u48',rating:4.7,reviews:44,organic:true,desc:'Creamy sitaphal from Aurangabad. Seasonal and very popular.',delivery:'Negotiable',dateAdded:'2026-02-23'},
  {id:49,name:'Fig (Anjeer)',emoji:'🟣',cat:'Fruits',price:200,qty:80,minOrder:2,grade:'A-Grade',state:'Maharashtra',loc:'Pune',farmer:'Ramesh Kulkarni',farmerId:'u49',rating:4.8,reviews:67,organic:false,desc:'Fresh Pune anjeer. Sweet and soft. Used in desserts and snacks.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:50,name:'Jamun',emoji:'🫐',cat:'Fruits',price:120,qty:60,minOrder:2,grade:'A-Grade',state:'Maharashtra',loc:'Konkan',farmer:'Shanta Pai',farmerId:'u50',rating:4.6,reviews:29,organic:true,desc:'Black jamun, seasonal. Great for juice and health benefits.',delivery:'I can deliver',dateAdded:'2026-02-21'},

  /* ── GRAINS ── */
  {id:11,name:'Wheat (Gahu)',emoji:'🌾',cat:'Grains',price:21,qty:5000,minOrder:100,grade:'A-Grade',state:'Maharashtra',loc:'Aurangabad',farmer:'Balram Yadav',farmerId:'u11',rating:4.5,reviews:89,organic:true,desc:'Lokwan wheat from Marathwada. Best for chapati flour.',delivery:'I can deliver',dateAdded:'2026-02-19'},
  {id:12,name:'Maize (Makka)',emoji:'🌽',cat:'Grains',price:19,qty:3000,minOrder:100,grade:'B-Grade',state:'Maharashtra',loc:'Ahmednagar',farmer:'Prakash Reddy',farmerId:'u12',rating:4.1,reviews:45,organic:false,desc:'Yellow maize, suitable for flour and poultry feed.',delivery:'Negotiable',dateAdded:'2026-02-20'},
  {id:13,name:'Basmati Rice',emoji:'🍚',cat:'Grains',price:72,qty:2000,minOrder:25,grade:'A-Grade',state:'Maharashtra',loc:'Nagpur',farmer:'Ajit Sharma',farmerId:'u13',rating:4.9,reviews:103,organic:true,desc:'Long grain aged basmati. Fluffy and aromatic. Premium quality.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:51,name:'Jowar (Sorghum)',emoji:'🌾',cat:'Grains',price:22,qty:2000,minOrder:50,grade:'A-Grade',state:'Maharashtra',loc:'Solapur',farmer:'Vitthal Kamble',farmerId:'u51',rating:4.4,reviews:52,organic:false,desc:'White jowar from Solapur. Best for bhakri. Gluten-free grain.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:52,name:'Bajra (Pearl Millet)',emoji:'🌾',cat:'Grains',price:18,qty:2500,minOrder:50,grade:'B-Grade',state:'Maharashtra',loc:'Ahmednagar',farmer:'Vishnu Pawar',farmerId:'u52',rating:4.2,reviews:38,organic:false,desc:'Bajra for bhakri and porridge. Nutritious and filling.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:53,name:'Ragi (Nachni)',emoji:'🌾',cat:'Grains',price:35,qty:800,minOrder:25,grade:'A-Grade',state:'Maharashtra',loc:'Satara',farmer:'Bhimrao Jadhav',farmerId:'u53',rating:4.6,reviews:44,organic:true,desc:'Organic finger millet. Rich in calcium. Great for ladoos and roti.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:54,name:'Soybean',emoji:'🫛',cat:'Grains',price:48,qty:3000,minOrder:100,grade:'A-Grade',state:'Maharashtra',loc:'Latur',farmer:'Dattatray Patil',farmerId:'u54',rating:4.3,reviews:41,organic:false,desc:'Yellow soybean from Latur. High protein, used for oil and feed.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:55,name:'Sunflower Seeds',emoji:'🌻',cat:'Grains',price:55,qty:500,minOrder:25,grade:'A-Grade',state:'Maharashtra',loc:'Latur',farmer:'Ganpat Shinde',farmerId:'u55',rating:4.4,reviews:28,organic:false,desc:'Sunflower seeds for oil extraction and snacking.',delivery:'Negotiable',dateAdded:'2026-02-22'},

  /* ── PULSES ── */
  {id:14,name:'Moong Dal',emoji:'🫘',cat:'Pulses',price:88,qty:500,minOrder:25,grade:'A-Grade',state:'Maharashtra',loc:'Nagpur',farmer:'Rajesh Patel',farmerId:'u14',rating:4.6,reviews:56,organic:true,desc:'Green moong, unpolished, farm-direct. Rich in protein.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:15,name:'Chana (Chickpea)',emoji:'🫘',cat:'Pulses',price:65,qty:800,minOrder:50,grade:'B-Grade',state:'Maharashtra',loc:'Latur',farmer:'Dharam Singh',farmerId:'u15',rating:4.3,reviews:34,organic:false,desc:'Desi chana from Marathwada. Good for dal and roasting.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:56,name:'Tur Dal (Arhar)',emoji:'🫘',cat:'Pulses',price:95,qty:600,minOrder:25,grade:'A-Grade',state:'Maharashtra',loc:'Latur',farmer:'Sambhaji Patil',farmerId:'u56',rating:4.5,reviews:62,organic:false,desc:'Red pigeon pea from Latur, the pulse bowl of Maharashtra.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:57,name:'Urad Dal',emoji:'🫘',cat:'Pulses',price:110,qty:400,minOrder:25,grade:'A-Grade',state:'Maharashtra',loc:'Nagpur',farmer:'Keshav Rao',farmerId:'u57',rating:4.4,reviews:39,organic:false,desc:'Black gram dal. Essential for idli, dosa and dal makhani.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:58,name:'Masoor Dal (Red Lentil)',emoji:'🫘',cat:'Pulses',price:78,qty:500,minOrder:25,grade:'B-Grade',state:'Maharashtra',loc:'Aurangabad',farmer:'Rekha Patil',farmerId:'u58',rating:4.2,reviews:26,organic:false,desc:'Red masoor lentil. Quick to cook, high in protein.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:59,name:'Rajma (Kidney Beans)',emoji:'🫘',cat:'Pulses',price:90,qty:300,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Priya Salve',farmerId:'u59',rating:4.5,reviews:45,organic:true,desc:'Dark red rajma, great for rajma chawal. Plump and fresh.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:60,name:'Vatana (Green Peas Dried)',emoji:'🟢',cat:'Pulses',price:70,qty:250,minOrder:10,grade:'A-Grade',state:'Maharashtra',loc:'Kolhapur',farmer:'Anita Desai',farmerId:'u60',rating:4.3,reviews:22,organic:false,desc:'Dried green vatana. Used for usal, curries and salads.',delivery:'Negotiable',dateAdded:'2026-02-20'},
  {id:61,name:'Matki (Moth Beans)',emoji:'🫘',cat:'Pulses',price:72,qty:350,minOrder:10,grade:'B-Grade',state:'Maharashtra',loc:'Solapur',farmer:'Sopan Kamble',farmerId:'u61',rating:4.1,reviews:18,organic:false,desc:'Matki for usal. Popular in Maharashtra street food.',delivery:'I can deliver',dateAdded:'2026-02-21'},

  /* ── DRY FRUITS ── */
  {id:16,name:'Cashew Nuts (Kaju)',emoji:'🥜',cat:'Dry Fruits',price:850,qty:100,minOrder:1,grade:'A-Grade',state:'Maharashtra',loc:'Ratnagiri',farmer:'Suresh Nair',farmerId:'u16',rating:4.8,reviews:92,organic:false,desc:'W320 grade cashews from Konkan coast. Crispy, fresh, vacuum packed.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:62,name:'Almonds (Badam)',emoji:'🌰',cat:'Dry Fruits',price:720,qty:80,minOrder:1,grade:'A-Grade',state:'Maharashtra',loc:'Pune',farmer:'Farida Shaikh',farmerId:'u62',rating:4.7,reviews:74,organic:false,desc:'California grade almonds. Crispy and fresh. Rich in Vitamin E.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:63,name:'Walnuts (Akhrot)',emoji:'🌰',cat:'Dry Fruits',price:900,qty:50,minOrder:1,grade:'A-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Ramesh Gupta',farmerId:'u63',rating:4.6,reviews:55,organic:false,desc:'In-shell walnuts. Rich in omega-3. Great for brain health.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:64,name:'Raisins (Kishmish)',emoji:'🍇',cat:'Dry Fruits',price:280,qty:150,minOrder:1,grade:'A-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Dipak Kulkarni',farmerId:'u64',rating:4.8,reviews:88,organic:false,desc:'Golden raisins from Nashik vineyards. Plump, sweet and juicy.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:65,name:'Dates (Khajur)',emoji:'🟤',cat:'Dry Fruits',price:320,qty:120,minOrder:1,grade:'A-Grade',state:'Maharashtra',loc:'Nagpur',farmer:'Salma Bano',farmerId:'u65',rating:4.5,reviews:42,organic:false,desc:'Soft Medjool-style dates. Naturally sweet, energy-rich.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:66,name:'Peanuts (Shenga)',emoji:'🥜',cat:'Dry Fruits',price:95,qty:500,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Akola',farmer:'Suresh Kale',farmerId:'u66',rating:4.4,reviews:58,organic:false,desc:'Bold raw peanuts from Vidarbha. Great for chutney, chikki.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:67,name:'Pistachios',emoji:'🌱',cat:'Dry Fruits',price:1200,qty:30,minOrder:1,grade:'Export Quality',state:'Maharashtra',loc:'Pune',farmer:'Ali Khan',farmerId:'u67',rating:4.7,reviews:36,organic:false,desc:'Roasted pistachio. Imported grade. Great for desserts.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:68,name:'Dried Figs (Anjeer)',emoji:'🟫',cat:'Dry Fruits',price:450,qty:60,minOrder:1,grade:'A-Grade',state:'Maharashtra',loc:'Pune',farmer:'Sanjay Bhosle',farmerId:'u68',rating:4.6,reviews:31,organic:true,desc:'Naturally dried anjeer from Pune. Sweet and chewy. Iron-rich.',delivery:'Negotiable',dateAdded:'2026-02-20'},

  /* ── SPICES ── */
  {id:17,name:'Turmeric (Haldi)',emoji:'🟡',cat:'Spices',price:95,qty:300,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Sangli',farmer:'Sunil Borse',farmerId:'u17',rating:4.7,reviews:67,organic:true,desc:'Sangli turmeric — 3-4% curcumin content. Best quality in India.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:18,name:'Black Pepper (Kali Mirch)',emoji:'⚫',cat:'Spices',price:480,qty:150,minOrder:1,grade:'Export Quality',state:'Maharashtra',loc:'Ratnagiri',farmer:'Thomas George',farmerId:'u18',rating:4.9,reviews:108,organic:true,desc:'Malabar black pepper, bold grade. Intense aroma. Konkan grown.',delivery:'Negotiable',dateAdded:'2026-02-19'},
  {id:69,name:'Red Chilli (Lal Mirch)',emoji:'🌶️',cat:'Spices',price:130,qty:200,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Kolhapur',farmer:'Gopinath Jadhav',farmerId:'u69',rating:4.6,reviews:72,organic:false,desc:'Kolhapuri red chilli. Very hot. Used in famous Kolhapuri masala.',delivery:'I can deliver',dateAdded:'2026-02-22'},
  {id:70,name:'Coriander Seeds (Dhania)',emoji:'🌿',cat:'Spices',price:75,qty:300,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Latur',farmer:'Jayram Patil',farmerId:'u70',rating:4.4,reviews:41,organic:false,desc:'Bold coriander seeds from Marathwada. Aromatic and fresh.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:71,name:'Cumin Seeds (Jeera)',emoji:'🌱',cat:'Spices',price:160,qty:200,minOrder:5,grade:'A-Grade',state:'Maharashtra',loc:'Pune',farmer:'Manisha Ghorpade',farmerId:'u71',rating:4.5,reviews:48,organic:true,desc:'Organic cumin seeds. Earthy aroma. Used in every Indian dish.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:72,name:'Mustard Seeds (Rai)',emoji:'⚫',cat:'Spices',price:60,qty:400,minOrder:5,grade:'B-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Sudha Patil',farmerId:'u72',rating:4.2,reviews:28,organic:false,desc:'Small black mustard seeds. Essential for tadka and pickles.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:73,name:'Fenugreek (Methi Seeds)',emoji:'🟡',cat:'Spices',price:65,qty:250,minOrder:5,grade:'B-Grade',state:'Maharashtra',loc:'Aurangabad',farmer:'Durga Bai',farmerId:'u73',rating:4.3,reviews:22,organic:false,desc:'Methi seeds for tadka, curries and health drinks.',delivery:'Negotiable',dateAdded:'2026-02-22'},
  {id:74,name:'Cardamom (Elaichi)',emoji:'💚',cat:'Spices',price:1800,qty:20,minOrder:0.5,grade:'Export Quality',state:'Maharashtra',loc:'Ratnagiri',farmer:'Shiva Pillai',farmerId:'u74',rating:4.8,reviews:63,organic:true,desc:'Green cardamom, bold size. Intense fragrance. Used in chai and sweets.',delivery:'I can deliver',dateAdded:'2026-02-21'},
  {id:75,name:'Cloves (Lavang)',emoji:'🟤',cat:'Spices',price:950,qty:30,minOrder:0.5,grade:'A-Grade',state:'Maharashtra',loc:'Ratnagiri',farmer:'Joseph Gomes',farmerId:'u75',rating:4.7,reviews:54,organic:false,desc:'Whole cloves, strong aroma. Used in biryani, chai and medicine.',delivery:'I can deliver',dateAdded:'2026-02-20'},
  {id:76,name:'Cinnamon (Dalchini)',emoji:'🟤',cat:'Spices',price:350,qty:80,minOrder:1,grade:'A-Grade',state:'Maharashtra',loc:'Pune',farmer:'Antony Fernandes',farmerId:'u76',rating:4.5,reviews:38,organic:false,desc:'Ceylon cinnamon sticks. Mild, sweet aroma. Great for curries and desserts.',delivery:'I can deliver',dateAdded:'2026-02-23'},
  {id:77,name:'Asafoetida (Hing)',emoji:'🟡',cat:'Spices',price:1400,qty:15,minOrder:0.1,grade:'A-Grade',state:'Maharashtra',loc:'Nagpur',farmer:'Kishore Joshi',farmerId:'u77',rating:4.6,reviews:46,organic:false,desc:'Pure compound hing. Pungent and digestive. Essential in dal tadka.',delivery:'Negotiable',dateAdded:'2026-02-22'},
  {id:78,name:'Dry Mango Powder (Amchur)',emoji:'🟡',cat:'Spices',price:120,qty:100,minOrder:2,grade:'A-Grade',state:'Maharashtra',loc:'Nashik',farmer:'Meena Patil',farmerId:'u78',rating:4.4,reviews:31,organic:false,desc:'Tangy amchur powder from raw mangoes. Great for chaat and curries.',delivery:'I can deliver',dateAdded:'2026-02-21'},
];

/* ── BHAV DATA: Every commodity × every major mandi ── */
const BHAV_DATA = [
  /* TOMATO in all mandis */
  {name:'Tomato',cat:'Vegetable',mandi:'Nashik',min:1800,max:3200,modal:2600,chg:+180},
  {name:'Tomato',cat:'Vegetable',mandi:'Pune',min:1900,max:3400,modal:2700,chg:+200},
  {name:'Tomato',cat:'Vegetable',mandi:'Nagpur',min:1700,max:3100,modal:2400,chg:+150},
  {name:'Tomato',cat:'Vegetable',mandi:'Aurangabad',min:1600,max:3000,modal:2300,chg:+120},
  {name:'Tomato',cat:'Vegetable',mandi:'Kolhapur',min:2000,max:3500,modal:2800,chg:+220},
  {name:'Tomato',cat:'Vegetable',mandi:'Sangli',min:1700,max:3200,modal:2500,chg:+160},
  {name:'Tomato',cat:'Vegetable',mandi:'Solapur',min:1850,max:3300,modal:2650,chg:+190},
  {name:'Tomato',cat:'Vegetable',mandi:'Azadpur',min:2000,max:3600,modal:2900,chg:+250},
  {name:'Tomato',cat:'Vegetable',mandi:'Bengaluru',min:1600,max:3000,modal:2400,chg:+130},
  {name:'Tomato',cat:'Vegetable',mandi:'Indore',min:1500,max:2800,modal:2200,chg:+100},
  /* ONION */
  {name:'Onion',cat:'Vegetable',mandi:'Nashik',min:2200,max:4000,modal:3200,chg:+320},
  {name:'Onion',cat:'Vegetable',mandi:'Pune',min:2300,max:4200,modal:3300,chg:+340},
  {name:'Onion',cat:'Vegetable',mandi:'Nagpur',min:2100,max:3800,modal:3000,chg:+280},
  {name:'Onion',cat:'Vegetable',mandi:'Aurangabad',min:2000,max:3700,modal:2900,chg:+260},
  {name:'Onion',cat:'Vegetable',mandi:'Solapur',min:2150,max:3900,modal:3100,chg:+300},
  {name:'Onion',cat:'Vegetable',mandi:'Sangli',min:2050,max:3800,modal:3000,chg:+290},
  {name:'Onion',cat:'Vegetable',mandi:'Kolhapur',min:2400,max:4300,modal:3400,chg:+360},
  {name:'Onion',cat:'Vegetable',mandi:'Ahmednagar',min:2000,max:3700,modal:2950,chg:+270},
  {name:'Onion',cat:'Vegetable',mandi:'Azadpur',min:2500,max:4500,modal:3600,chg:+400},
  {name:'Onion',cat:'Vegetable',mandi:'Indore',min:2000,max:3600,modal:2900,chg:+260},
  /* POTATO */
  {name:'Potato',cat:'Vegetable',mandi:'Pune',min:1400,max:2400,modal:1900,chg:-80},
  {name:'Potato',cat:'Vegetable',mandi:'Nashik',min:1300,max:2300,modal:1800,chg:-90},
  {name:'Potato',cat:'Vegetable',mandi:'Nagpur',min:1350,max:2350,modal:1850,chg:-70},
  {name:'Potato',cat:'Vegetable',mandi:'Aurangabad',min:1250,max:2200,modal:1750,chg:-100},
  {name:'Potato',cat:'Vegetable',mandi:'Kolhapur',min:1500,max:2500,modal:2000,chg:-60},
  {name:'Potato',cat:'Vegetable',mandi:'Solapur',min:1300,max:2300,modal:1800,chg:-85},
  {name:'Potato',cat:'Vegetable',mandi:'Azadpur',min:1200,max:2200,modal:1700,chg:-110},
  {name:'Potato',cat:'Vegetable',mandi:'Amritsar',min:1100,max:2000,modal:1600,chg:-120},
  {name:'Potato',cat:'Vegetable',mandi:'Indore',min:1300,max:2300,modal:1800,chg:-80},
  {name:'Potato',cat:'Vegetable',mandi:'Bengaluru',min:1450,max:2450,modal:1950,chg:-65},
  /* CAULIFLOWER */
  {name:'Cauliflower',cat:'Vegetable',mandi:'Pune',min:1200,max:2800,modal:2200,chg:+120},
  {name:'Cauliflower',cat:'Vegetable',mandi:'Nashik',min:1100,max:2600,modal:2100,chg:+100},
  {name:'Cauliflower',cat:'Vegetable',mandi:'Nagpur',min:1000,max:2500,modal:2000,chg:+90},
  {name:'Cauliflower',cat:'Vegetable',mandi:'Kolhapur',min:1300,max:2900,modal:2300,chg:+140},
  {name:'Cauliflower',cat:'Vegetable',mandi:'Azadpur',min:1400,max:3000,modal:2400,chg:+160},
  {name:'Cauliflower',cat:'Vegetable',mandi:'Bengaluru',min:1000,max:2400,modal:1900,chg:+80},
  /* CABBAGE */
  {name:'Cabbage',cat:'Vegetable',mandi:'Pune',min:800,max:1600,modal:1200,chg:0},
  {name:'Cabbage',cat:'Vegetable',mandi:'Nashik',min:700,max:1500,modal:1100,chg:-50},
  {name:'Cabbage',cat:'Vegetable',mandi:'Nagpur',min:750,max:1550,modal:1150,chg:+30},
  {name:'Cabbage',cat:'Vegetable',mandi:'Kolhapur',min:900,max:1700,modal:1300,chg:+50},
  {name:'Cabbage',cat:'Vegetable',mandi:'Azadpur',min:1000,max:1800,modal:1400,chg:+80},
  {name:'Cabbage',cat:'Vegetable',mandi:'Bengaluru',min:700,max:1400,modal:1050,chg:-30},
  /* CARROT */
  {name:'Carrot',cat:'Vegetable',mandi:'Pune',min:1800,max:3200,modal:2600,chg:-160},
  {name:'Carrot',cat:'Vegetable',mandi:'Nashik',min:1700,max:3000,modal:2400,chg:-180},
  {name:'Carrot',cat:'Vegetable',mandi:'Nagpur',min:1600,max:2900,modal:2300,chg:-200},
  {name:'Carrot',cat:'Vegetable',mandi:'Ahmednagar',min:1900,max:3300,modal:2700,chg:-140},
  {name:'Carrot',cat:'Vegetable',mandi:'Azadpur',min:2000,max:3500,modal:2800,chg:-120},
  {name:'Carrot',cat:'Vegetable',mandi:'Bengaluru',min:1700,max:3100,modal:2500,chg:-150},
  /* GREEN CHILLI */
  {name:'Green Chilli',cat:'Vegetable',mandi:'Kolhapur',min:3000,max:5600,modal:4400,chg:+400},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Pune',min:2800,max:5400,modal:4200,chg:+360},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Nashik',min:2600,max:5200,modal:4000,chg:+320},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Nagpur',min:2900,max:5500,modal:4300,chg:+380},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Aurangabad',min:2500,max:5000,modal:3800,chg:+300},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Hubli',min:2700,max:5300,modal:4100,chg:+340},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Azadpur',min:3200,max:6000,modal:4700,chg:+450},
  /* GARLIC */
  {name:'Garlic',cat:'Vegetable',mandi:'Solapur',min:6000,max:10000,modal:8000,chg:+600},
  {name:'Garlic',cat:'Vegetable',mandi:'Nashik',min:5800,max:9800,modal:7800,chg:+560},
  {name:'Garlic',cat:'Vegetable',mandi:'Pune',min:6200,max:10200,modal:8200,chg:+640},
  {name:'Garlic',cat:'Vegetable',mandi:'Nagpur',min:5600,max:9600,modal:7600,chg:+520},
  {name:'Garlic',cat:'Vegetable',mandi:'Kolhapur',min:6400,max:10500,modal:8400,chg:+680},
  {name:'Garlic',cat:'Vegetable',mandi:'Indore',min:5500,max:9500,modal:7500,chg:+500},
  {name:'Garlic',cat:'Vegetable',mandi:'Azadpur',min:6500,max:11000,modal:8700,chg:+720},
  /* BRINJAL */
  {name:'Brinjal',cat:'Vegetable',mandi:'Pune',min:800,max:2000,modal:1400,chg:+80},
  {name:'Brinjal',cat:'Vegetable',mandi:'Aurangabad',min:700,max:1800,modal:1300,chg:+60},
  {name:'Brinjal',cat:'Vegetable',mandi:'Nagpur',min:900,max:2100,modal:1500,chg:+100},
  {name:'Brinjal',cat:'Vegetable',mandi:'Nashik',min:750,max:1900,modal:1350,chg:+70},
  {name:'Brinjal',cat:'Vegetable',mandi:'Kolhapur',min:1000,max:2200,modal:1600,chg:+120},
  {name:'Brinjal',cat:'Vegetable',mandi:'Bengaluru',min:800,max:2000,modal:1400,chg:+80},
  /* LADY FINGER */
  {name:'Lady Finger',cat:'Vegetable',mandi:'Jalgaon',min:1500,max:3000,modal:2200,chg:+200},
  {name:'Lady Finger',cat:'Vegetable',mandi:'Pune',min:1600,max:3200,modal:2400,chg:+220},
  {name:'Lady Finger',cat:'Vegetable',mandi:'Nashik',min:1400,max:2900,modal:2100,chg:+180},
  {name:'Lady Finger',cat:'Vegetable',mandi:'Nagpur',min:1500,max:3100,modal:2300,chg:+200},
  {name:'Lady Finger',cat:'Vegetable',mandi:'Kolhapur',min:1700,max:3300,modal:2500,chg:+240},
  {name:'Lady Finger',cat:'Vegetable',mandi:'Azadpur',min:1800,max:3500,modal:2700,chg:+260},
  /* CAPSICUM */
  {name:'Capsicum',cat:'Vegetable',mandi:'Nashik',min:2000,max:4000,modal:3000,chg:+300},
  {name:'Capsicum',cat:'Vegetable',mandi:'Pune',min:2200,max:4200,modal:3200,chg:+330},
  {name:'Capsicum',cat:'Vegetable',mandi:'Nagpur',min:1900,max:3800,modal:2900,chg:+270},
  {name:'Capsicum',cat:'Vegetable',mandi:'Kolhapur',min:2300,max:4400,modal:3300,chg:+360},
  {name:'Capsicum',cat:'Vegetable',mandi:'Bengaluru',min:2000,max:4000,modal:3000,chg:+290},
  {name:'Capsicum',cat:'Vegetable',mandi:'Azadpur',min:2400,max:4600,modal:3500,chg:+380},
  /* CUCUMBER */
  {name:'Cucumber',cat:'Vegetable',mandi:'Pune',min:600,max:1400,modal:1000,chg:+50},
  {name:'Cucumber',cat:'Vegetable',mandi:'Nashik',min:500,max:1300,modal:900,chg:+30},
  {name:'Cucumber',cat:'Vegetable',mandi:'Nagpur',min:550,max:1350,modal:950,chg:+40},
  {name:'Cucumber',cat:'Vegetable',mandi:'Kolhapur',min:700,max:1500,modal:1100,chg:+70},
  {name:'Cucumber',cat:'Vegetable',mandi:'Bengaluru',min:600,max:1400,modal:1000,chg:+50},
  /* GREEN PEAS */
  {name:'Green Peas',cat:'Vegetable',mandi:'Nashik',min:2500,max:5000,modal:3800,chg:+400},
  {name:'Green Peas',cat:'Vegetable',mandi:'Pune',min:2700,max:5200,modal:4000,chg:+430},
  {name:'Green Peas',cat:'Vegetable',mandi:'Nagpur',min:2400,max:4800,modal:3600,chg:+380},
  {name:'Green Peas',cat:'Vegetable',mandi:'Kolhapur',min:2800,max:5400,modal:4100,chg:+450},
  {name:'Green Peas',cat:'Vegetable',mandi:'Azadpur',min:3000,max:5600,modal:4300,chg:+480},
  /* SWEET CORN */
  {name:'Sweet Corn',cat:'Vegetable',mandi:'Nashik',min:1200,max:2400,modal:1800,chg:+120},
  {name:'Sweet Corn',cat:'Vegetable',mandi:'Pune',min:1300,max:2500,modal:1900,chg:+140},
  {name:'Sweet Corn',cat:'Vegetable',mandi:'Nagpur',min:1100,max:2300,modal:1700,chg:+100},
  {name:'Sweet Corn',cat:'Vegetable',mandi:'Kolhapur',min:1400,max:2600,modal:2000,chg:+160},
  {name:'Sweet Corn',cat:'Vegetable',mandi:'Azadpur',min:1500,max:2800,modal:2100,chg:+180},
  /* MANGO */
  {name:'Mango',cat:'Fruit',mandi:'Ratnagiri',min:8000,max:14000,modal:11000,chg:+1200},
  {name:'Mango',cat:'Fruit',mandi:'Pune',min:7000,max:13000,modal:10000,chg:+1000},
  {name:'Mango',cat:'Fruit',mandi:'Nashik',min:6500,max:12000,modal:9500,chg:+900},
  {name:'Mango',cat:'Fruit',mandi:'Nagpur',min:6000,max:11500,modal:9000,chg:+850},
  {name:'Mango',cat:'Fruit',mandi:'Aurangabad',min:5800,max:11000,modal:8500,chg:+800},
  {name:'Mango',cat:'Fruit',mandi:'Kolhapur',min:7500,max:13500,modal:10500,chg:+1100},
  {name:'Mango',cat:'Fruit',mandi:'Azadpur',min:8500,max:15000,modal:12000,chg:+1400},
  {name:'Mango',cat:'Fruit',mandi:'Bengaluru',min:6000,max:12000,modal:9500,chg:+950},
  /* BANANA */
  {name:'Banana',cat:'Fruit',mandi:'Jalgaon',min:1600,max:3200,modal:2400,chg:+200},
  {name:'Banana',cat:'Fruit',mandi:'Pune',min:1700,max:3400,modal:2500,chg:+220},
  {name:'Banana',cat:'Fruit',mandi:'Nashik',min:1500,max:3000,modal:2300,chg:+180},
  {name:'Banana',cat:'Fruit',mandi:'Nagpur',min:1600,max:3200,modal:2400,chg:+200},
  {name:'Banana',cat:'Fruit',mandi:'Kolhapur',min:1800,max:3500,modal:2700,chg:+250},
  {name:'Banana',cat:'Fruit',mandi:'Aurangabad',min:1500,max:3100,modal:2300,chg:+190},
  {name:'Banana',cat:'Fruit',mandi:'Solapur',min:1600,max:3200,modal:2400,chg:+210},
  {name:'Banana',cat:'Fruit',mandi:'Azadpur',min:1900,max:3700,modal:2800,chg:+280},
  /* GRAPES */
  {name:'Grapes',cat:'Fruit',mandi:'Nashik',min:4000,max:7000,modal:5500,chg:+300},
  {name:'Grapes',cat:'Fruit',mandi:'Pune',min:4200,max:7200,modal:5700,chg:+340},
  {name:'Grapes',cat:'Fruit',mandi:'Sangli',min:3800,max:6800,modal:5300,chg:+270},
  {name:'Grapes',cat:'Fruit',mandi:'Solapur',min:3900,max:6900,modal:5400,chg:+280},
  {name:'Grapes',cat:'Fruit',mandi:'Azadpur',min:4500,max:7800,modal:6200,chg:+400},
  {name:'Grapes',cat:'Fruit',mandi:'Bengaluru',min:4000,max:7000,modal:5500,chg:+310},
  /* POMEGRANATE */
  {name:'Pomegranate',cat:'Fruit',mandi:'Solapur',min:5000,max:9000,modal:7000,chg:+600},
  {name:'Pomegranate',cat:'Fruit',mandi:'Pune',min:5200,max:9200,modal:7200,chg:+640},
  {name:'Pomegranate',cat:'Fruit',mandi:'Nashik',min:4800,max:8800,modal:6800,chg:+560},
  {name:'Pomegranate',cat:'Fruit',mandi:'Nagpur',min:4600,max:8600,modal:6600,chg:+520},
  {name:'Pomegranate',cat:'Fruit',mandi:'Ahmednagar',min:4900,max:8900,modal:6900,chg:+580},
  {name:'Pomegranate',cat:'Fruit',mandi:'Azadpur',min:5500,max:9800,modal:7700,chg:+720},
  {name:'Pomegranate',cat:'Fruit',mandi:'Bengaluru',min:5000,max:9000,modal:7000,chg:+600},
  /* ORANGE (NAGPUR) */
  {name:'Orange (Nagpur)',cat:'Fruit',mandi:'Nagpur',min:3000,max:6000,modal:4500,chg:+350},
  {name:'Orange (Nagpur)',cat:'Fruit',mandi:'Amravati',min:2800,max:5800,modal:4300,chg:+320},
  {name:'Orange (Nagpur)',cat:'Fruit',mandi:'Pune',min:3200,max:6200,modal:4700,chg:+380},
  {name:'Orange (Nagpur)',cat:'Fruit',mandi:'Nashik',min:3100,max:6100,modal:4600,chg:+360},
  {name:'Orange (Nagpur)',cat:'Fruit',mandi:'Azadpur',min:3500,max:6800,modal:5100,chg:+420},
  {name:'Orange (Nagpur)',cat:'Fruit',mandi:'Bengaluru',min:3000,max:6000,modal:4500,chg:+340},
  /* WATERMELON */
  {name:'Watermelon',cat:'Fruit',mandi:'Nashik',min:600,max:1400,modal:1000,chg:-120},
  {name:'Watermelon',cat:'Fruit',mandi:'Pune',min:700,max:1500,modal:1100,chg:-100},
  {name:'Watermelon',cat:'Fruit',mandi:'Nagpur',min:550,max:1350,modal:950,chg:-140},
  {name:'Watermelon',cat:'Fruit',mandi:'Aurangabad',min:600,max:1400,modal:1000,chg:-120},
  {name:'Watermelon',cat:'Fruit',mandi:'Bengaluru',min:650,max:1450,modal:1050,chg:-110},
  {name:'Watermelon',cat:'Fruit',mandi:'Solapur',min:580,max:1380,modal:980,chg:-130},
  /* PAPAYA */
  {name:'Papaya',cat:'Fruit',mandi:'Aurangabad',min:1000,max:2500,modal:1800,chg:+150},
  {name:'Papaya',cat:'Fruit',mandi:'Pune',min:1100,max:2600,modal:1900,chg:+170},
  {name:'Papaya',cat:'Fruit',mandi:'Nashik',min:900,max:2400,modal:1700,chg:+130},
  {name:'Papaya',cat:'Fruit',mandi:'Nagpur',min:1000,max:2500,modal:1800,chg:+150},
  {name:'Papaya',cat:'Fruit',mandi:'Kolhapur',min:1200,max:2700,modal:2000,chg:+190},
  {name:'Papaya',cat:'Fruit',mandi:'Bengaluru',min:1000,max:2500,modal:1800,chg:+150},
  /* LEMON */
  {name:'Lemon',cat:'Fruit',mandi:'Aurangabad',min:2000,max:5000,modal:3500,chg:+300},
  {name:'Lemon',cat:'Fruit',mandi:'Pune',min:2200,max:5200,modal:3700,chg:+340},
  {name:'Lemon',cat:'Fruit',mandi:'Nashik',min:1900,max:4800,modal:3300,chg:+270},
  {name:'Lemon',cat:'Fruit',mandi:'Nagpur',min:2100,max:5100,modal:3600,chg:+310},
  {name:'Lemon',cat:'Fruit',mandi:'Kolhapur',min:2300,max:5400,modal:3900,chg:+360},
  {name:'Lemon',cat:'Fruit',mandi:'Azadpur',min:2500,max:5800,modal:4200,chg:+400},
  /* WHEAT */
  {name:'Wheat',cat:'Grain',mandi:'Aurangabad',min:1800,max:2400,modal:2100,chg:0},
  {name:'Wheat',cat:'Grain',mandi:'Nashik',min:1750,max:2350,modal:2050,chg:-20},
  {name:'Wheat',cat:'Grain',mandi:'Pune',min:1850,max:2450,modal:2150,chg:+20},
  {name:'Wheat',cat:'Grain',mandi:'Nagpur',min:1800,max:2400,modal:2100,chg:0},
  {name:'Wheat',cat:'Grain',mandi:'Latur',min:1780,max:2380,modal:2080,chg:-10},
  {name:'Wheat',cat:'Grain',mandi:'Solapur',min:1820,max:2420,modal:2120,chg:+10},
  {name:'Wheat',cat:'Grain',mandi:'Amritsar',min:1900,max:2500,modal:2200,chg:+40},
  {name:'Wheat',cat:'Grain',mandi:'Indore',min:1750,max:2350,modal:2050,chg:-20},
  {name:'Wheat',cat:'Grain',mandi:'Azadpur',min:1900,max:2550,modal:2200,chg:+30},
  /* BASMATI RICE */
  {name:'Basmati Rice',cat:'Grain',mandi:'Nagpur',min:5500,max:8000,modal:6800,chg:+200},
  {name:'Basmati Rice',cat:'Grain',mandi:'Pune',min:5700,max:8200,modal:7000,chg:+240},
  {name:'Basmati Rice',cat:'Grain',mandi:'Nashik',min:5400,max:7900,modal:6700,chg:+180},
  {name:'Basmati Rice',cat:'Grain',mandi:'Aurangabad',min:5300,max:7800,modal:6600,chg:+160},
  {name:'Basmati Rice',cat:'Grain',mandi:'Amritsar',min:5600,max:8100,modal:6900,chg:+210},
  {name:'Basmati Rice',cat:'Grain',mandi:'Azadpur',min:6000,max:8600,modal:7300,chg:+280},
  {name:'Basmati Rice',cat:'Grain',mandi:'Indore',min:5500,max:8000,modal:6800,chg:+200},
  /* JOWAR */
  {name:'Jowar',cat:'Grain',mandi:'Solapur',min:2000,max:3000,modal:2500,chg:+80},
  {name:'Jowar',cat:'Grain',mandi:'Latur',min:1900,max:2900,modal:2400,chg:+60},
  {name:'Jowar',cat:'Grain',mandi:'Aurangabad',min:1950,max:2950,modal:2450,chg:+70},
  {name:'Jowar',cat:'Grain',mandi:'Nashik',min:2000,max:3000,modal:2500,chg:+80},
  {name:'Jowar',cat:'Grain',mandi:'Pune',min:2100,max:3100,modal:2600,chg:+100},
  {name:'Jowar',cat:'Grain',mandi:'Nagpur',min:1900,max:2900,modal:2400,chg:+60},
  /* MAIZE */
  {name:'Maize',cat:'Grain',mandi:'Ahmednagar',min:1400,max:2000,modal:1700,chg:-100},
  {name:'Maize',cat:'Grain',mandi:'Nashik',min:1350,max:1950,modal:1650,chg:-120},
  {name:'Maize',cat:'Grain',mandi:'Pune',min:1450,max:2050,modal:1750,chg:-80},
  {name:'Maize',cat:'Grain',mandi:'Aurangabad',min:1400,max:2000,modal:1700,chg:-100},
  {name:'Maize',cat:'Grain',mandi:'Nagpur',min:1380,max:1980,modal:1680,chg:-110},
  {name:'Maize',cat:'Grain',mandi:'Kolhapur',min:1500,max:2100,modal:1800,chg:-70},
  {name:'Maize',cat:'Grain',mandi:'Gulbarga',min:1400,max:2000,modal:1700,chg:-100},
  {name:'Maize',cat:'Grain',mandi:'Indore',min:1380,max:1980,modal:1680,chg:-110},
  /* SOYBEAN */
  {name:'Soybean',cat:'Grain',mandi:'Latur',min:3800,max:5000,modal:4400,chg:+200},
  {name:'Soybean',cat:'Grain',mandi:'Aurangabad',min:3700,max:4900,modal:4300,chg:+180},
  {name:'Soybean',cat:'Grain',mandi:'Nagpur',min:3750,max:4950,modal:4350,chg:+190},
  {name:'Soybean',cat:'Grain',mandi:'Nashik',min:3800,max:5000,modal:4400,chg:+200},
  {name:'Soybean',cat:'Grain',mandi:'Nanded',min:3700,max:4900,modal:4300,chg:+180},
  {name:'Soybean',cat:'Grain',mandi:'Indore',min:3800,max:5000,modal:4400,chg:+200},
  /* RAGI */
  {name:'Ragi',cat:'Grain',mandi:'Satara',min:2500,max:3800,modal:3200,chg:+120},
  {name:'Ragi',cat:'Grain',mandi:'Pune',min:2600,max:3900,modal:3300,chg:+140},
  {name:'Ragi',cat:'Grain',mandi:'Kolhapur',min:2500,max:3800,modal:3200,chg:+120},
  {name:'Ragi',cat:'Grain',mandi:'Bengaluru',min:2700,max:4000,modal:3400,chg:+160},
  {name:'Ragi',cat:'Grain',mandi:'Hubli',min:2500,max:3800,modal:3200,chg:+120},
  /* TUR DAL */
  {name:'Tur Dal',cat:'Pulse',mandi:'Latur',min:7000,max:10000,modal:8500,chg:+400},
  {name:'Tur Dal',cat:'Pulse',mandi:'Nashik',min:7100,max:10100,modal:8600,chg:+420},
  {name:'Tur Dal',cat:'Pulse',mandi:'Pune',min:7200,max:10200,modal:8700,chg:+440},
  {name:'Tur Dal',cat:'Pulse',mandi:'Nagpur',min:7000,max:10000,modal:8500,chg:+400},
  {name:'Tur Dal',cat:'Pulse',mandi:'Aurangabad',min:6800,max:9800,modal:8300,chg:+360},
  {name:'Tur Dal',cat:'Pulse',mandi:'Nanded',min:6900,max:9900,modal:8400,chg:+380},
  {name:'Tur Dal',cat:'Pulse',mandi:'Akola',min:7000,max:10000,modal:8500,chg:+400},
  {name:'Tur Dal',cat:'Pulse',mandi:'Azadpur',min:7500,max:10800,modal:9200,chg:+500},
  /* MOONG DAL */
  {name:'Moong Dal',cat:'Pulse',mandi:'Nagpur',min:7000,max:9500,modal:8200,chg:+200},
  {name:'Moong Dal',cat:'Pulse',mandi:'Pune',min:7200,max:9700,modal:8400,chg:+240},
  {name:'Moong Dal',cat:'Pulse',mandi:'Nashik',min:6900,max:9400,modal:8100,chg:+180},
  {name:'Moong Dal',cat:'Pulse',mandi:'Aurangabad',min:6800,max:9300,modal:8000,chg:+160},
  {name:'Moong Dal',cat:'Pulse',mandi:'Latur',min:7000,max:9500,modal:8200,chg:+200},
  {name:'Moong Dal',cat:'Pulse',mandi:'Surat',min:7100,max:9600,modal:8300,chg:+220},
  {name:'Moong Dal',cat:'Pulse',mandi:'Azadpur',min:7500,max:10000,modal:8700,chg:+300},
  /* CHANA */
  {name:'Chana',cat:'Pulse',mandi:'Latur',min:5500,max:7500,modal:6500,chg:+400},
  {name:'Chana',cat:'Pulse',mandi:'Aurangabad',min:5400,max:7400,modal:6400,chg:+380},
  {name:'Chana',cat:'Pulse',mandi:'Nashik',min:5500,max:7500,modal:6500,chg:+400},
  {name:'Chana',cat:'Pulse',mandi:'Nagpur',min:5450,max:7450,modal:6450,chg:+390},
  {name:'Chana',cat:'Pulse',mandi:'Nanded',min:5400,max:7400,modal:6400,chg:+380},
  {name:'Chana',cat:'Pulse',mandi:'Solapur',min:5500,max:7500,modal:6500,chg:+400},
  {name:'Chana',cat:'Pulse',mandi:'Hisar',min:5500,max:7500,modal:6500,chg:+400},
  {name:'Chana',cat:'Pulse',mandi:'Indore',min:5400,max:7400,modal:6400,chg:+380},
  {name:'Chana',cat:'Pulse',mandi:'Azadpur',min:5800,max:7900,modal:6900,chg:+460},
  /* URAD DAL */
  {name:'Urad Dal',cat:'Pulse',mandi:'Nagpur',min:7500,max:9800,modal:8700,chg:+150},
  {name:'Urad Dal',cat:'Pulse',mandi:'Pune',min:7600,max:9900,modal:8800,chg:+170},
  {name:'Urad Dal',cat:'Pulse',mandi:'Nashik',min:7400,max:9700,modal:8600,chg:+130},
  {name:'Urad Dal',cat:'Pulse',mandi:'Aurangabad',min:7300,max:9600,modal:8500,chg:+110},
  {name:'Urad Dal',cat:'Pulse',mandi:'Latur',min:7400,max:9700,modal:8600,chg:+130},
  {name:'Urad Dal',cat:'Pulse',mandi:'Azadpur',min:7900,max:10300,modal:9100,chg:+220},
  /* MASOOR */
  {name:'Masoor Dal',cat:'Pulse',mandi:'Pune',min:6500,max:8500,modal:7500,chg:+200},
  {name:'Masoor Dal',cat:'Pulse',mandi:'Nashik',min:6400,max:8400,modal:7400,chg:+180},
  {name:'Masoor Dal',cat:'Pulse',mandi:'Nagpur',min:6300,max:8300,modal:7300,chg:+160},
  {name:'Masoor Dal',cat:'Pulse',mandi:'Aurangabad',min:6200,max:8200,modal:7200,chg:+140},
  {name:'Masoor Dal',cat:'Pulse',mandi:'Indore',min:6300,max:8300,modal:7300,chg:+160},
  {name:'Masoor Dal',cat:'Pulse',mandi:'Azadpur',min:6700,max:8800,modal:7800,chg:+250},
  /* TURMERIC */
  {name:'Turmeric',cat:'Spice',mandi:'Sangli',min:7000,max:11000,modal:9000,chg:+800},
  {name:'Turmeric',cat:'Spice',mandi:'Pune',min:7200,max:11200,modal:9200,chg:+840},
  {name:'Turmeric',cat:'Spice',mandi:'Nashik',min:6800,max:10800,modal:8800,chg:+760},
  {name:'Turmeric',cat:'Spice',mandi:'Nagpur',min:6900,max:10900,modal:8900,chg:+780},
  {name:'Turmeric',cat:'Spice',mandi:'Aurangabad',min:6700,max:10700,modal:8700,chg:+740},
  {name:'Turmeric',cat:'Spice',mandi:'Kolhapur',min:7400,max:11400,modal:9400,chg:+880},
  {name:'Turmeric',cat:'Spice',mandi:'Nanded',min:6800,max:10800,modal:8800,chg:+760},
  {name:'Turmeric',cat:'Spice',mandi:'Azadpur',min:7800,max:12000,modal:10000,chg:+960},
  {name:'Turmeric',cat:'Spice',mandi:'Indore',min:7000,max:11000,modal:9000,chg:+800},
  /* BLACK PEPPER */
  {name:'Black Pepper',cat:'Spice',mandi:'Ratnagiri',min:40000,max:52000,modal:46000,chg:+1200},
  {name:'Black Pepper',cat:'Spice',mandi:'Pune',min:41000,max:53000,modal:47000,chg:+1300},
  {name:'Black Pepper',cat:'Spice',mandi:'Nashik',min:39000,max:51000,modal:45000,chg:+1100},
  {name:'Black Pepper',cat:'Spice',mandi:'Nagpur',min:40000,max:52000,modal:46000,chg:+1200},
  {name:'Black Pepper',cat:'Spice',mandi:'Azadpur',min:43000,max:56000,modal:50000,chg:+1600},
  {name:'Black Pepper',cat:'Spice',mandi:'Mangaluru',min:40000,max:52000,modal:46000,chg:+1200},
  {name:'Black Pepper',cat:'Spice',mandi:'Bengaluru',min:41000,max:53000,modal:47000,chg:+1300},
  /* RED CHILLI */
  {name:'Red Chilli',cat:'Spice',mandi:'Kolhapur',min:8000,max:14000,modal:11000,chg:+800},
  {name:'Red Chilli',cat:'Spice',mandi:'Sangli',min:7800,max:13800,modal:10800,chg:+760},
  {name:'Red Chilli',cat:'Spice',mandi:'Pune',min:8200,max:14200,modal:11200,chg:+840},
  {name:'Red Chilli',cat:'Spice',mandi:'Nashik',min:7600,max:13600,modal:10600,chg:+720},
  {name:'Red Chilli',cat:'Spice',mandi:'Nagpur',min:7900,max:13900,modal:10900,chg:+780},
  {name:'Red Chilli',cat:'Spice',mandi:'Aurangabad',min:7700,max:13700,modal:10700,chg:+740},
  {name:'Red Chilli',cat:'Spice',mandi:'Azadpur',min:9000,max:16000,modal:12500,chg:+1000},
  {name:'Red Chilli',cat:'Spice',mandi:'Hubli',min:8000,max:14000,modal:11000,chg:+800},
  /* CORIANDER SEEDS */
  {name:'Coriander',cat:'Spice',mandi:'Latur',min:5000,max:7500,modal:6500,chg:+300},
  {name:'Coriander',cat:'Spice',mandi:'Nashik',min:5100,max:7600,modal:6600,chg:+320},
  {name:'Coriander',cat:'Spice',mandi:'Pune',min:5200,max:7700,modal:6700,chg:+340},
  {name:'Coriander',cat:'Spice',mandi:'Aurangabad',min:4900,max:7400,modal:6400,chg:+280},
  {name:'Coriander',cat:'Spice',mandi:'Nagpur',min:5000,max:7500,modal:6500,chg:+300},
  {name:'Coriander',cat:'Spice',mandi:'Indore',min:5000,max:7500,modal:6500,chg:+300},
  {name:'Coriander',cat:'Spice',mandi:'Azadpur',min:5400,max:8000,modal:7000,chg:+380},
  /* CUMIN (JEERA) */
  {name:'Cumin (Jeera)',cat:'Spice',mandi:'Pune',min:12000,max:18000,modal:15000,chg:+600},
  {name:'Cumin (Jeera)',cat:'Spice',mandi:'Nashik',min:11800,max:17800,modal:14800,chg:+560},
  {name:'Cumin (Jeera)',cat:'Spice',mandi:'Nagpur',min:11500,max:17500,modal:14500,chg:+520},
  {name:'Cumin (Jeera)',cat:'Spice',mandi:'Aurangabad',min:11200,max:17200,modal:14200,chg:+480},
  {name:'Cumin (Jeera)',cat:'Spice',mandi:'Indore',min:12000,max:18000,modal:15000,chg:+600},
  {name:'Cumin (Jeera)',cat:'Spice',mandi:'Azadpur',min:13000,max:19500,modal:16500,chg:+800},
  /* CASHEW */
  {name:'Cashew',cat:'Dry Fruit',mandi:'Ratnagiri',min:60000,max:90000,modal:75000,chg:+2000},
  {name:'Cashew',cat:'Dry Fruit',mandi:'Pune',min:62000,max:92000,modal:77000,chg:+2200},
  {name:'Cashew',cat:'Dry Fruit',mandi:'Nashik',min:60000,max:90000,modal:75000,chg:+2000},
  {name:'Cashew',cat:'Dry Fruit',mandi:'Nagpur',min:61000,max:91000,modal:76000,chg:+2100},
  {name:'Cashew',cat:'Dry Fruit',mandi:'Kolhapur',min:63000,max:93000,modal:78000,chg:+2300},
  {name:'Cashew',cat:'Dry Fruit',mandi:'Azadpur',min:65000,max:96000,modal:81000,chg:+2600},
  {name:'Cashew',cat:'Dry Fruit',mandi:'Mangaluru',min:60000,max:90000,modal:75000,chg:+2000},
  {name:'Cashew',cat:'Dry Fruit',mandi:'Bengaluru',min:62000,max:92000,modal:77000,chg:+2200},
  /* PEANUTS */
  {name:'Peanuts',cat:'Dry Fruit',mandi:'Akola',min:5000,max:7500,modal:6200,chg:+300},
  {name:'Peanuts',cat:'Dry Fruit',mandi:'Nashik',min:5100,max:7600,modal:6300,chg:+320},
  {name:'Peanuts',cat:'Dry Fruit',mandi:'Pune',min:5200,max:7800,modal:6500,chg:+350},
  {name:'Peanuts',cat:'Dry Fruit',mandi:'Nagpur',min:5000,max:7500,modal:6200,chg:+300},
  {name:'Peanuts',cat:'Dry Fruit',mandi:'Aurangabad',min:4900,max:7400,modal:6100,chg:+280},
  {name:'Peanuts',cat:'Dry Fruit',mandi:'Solapur',min:5000,max:7500,modal:6200,chg:+300},
  {name:'Peanuts',cat:'Dry Fruit',mandi:'Azadpur',min:5500,max:8200,modal:6800,chg:+420},
  /* RAISINS */
  {name:'Raisins',cat:'Dry Fruit',mandi:'Nashik',min:15000,max:30000,modal:22000,chg:+800},
  {name:'Raisins',cat:'Dry Fruit',mandi:'Pune',min:16000,max:31000,modal:23000,chg:+900},
  {name:'Raisins',cat:'Dry Fruit',mandi:'Sangli',min:14000,max:29000,modal:21000,chg:+700},
  {name:'Raisins',cat:'Dry Fruit',mandi:'Nagpur',min:15000,max:30000,modal:22000,chg:+800},
  {name:'Raisins',cat:'Dry Fruit',mandi:'Aurangabad',min:14500,max:29500,modal:21500,chg:+750},
  {name:'Raisins',cat:'Dry Fruit',mandi:'Azadpur',min:17000,max:33000,modal:25000,chg:+1100},
];

/* ══════════════════════════════════════════
   STATE
══════════════════════════════════════════ */
const API_ORIGIN = 'http://127.0.0.1:5000';
const API_BASE = API_ORIGIN + '/api';
let authToken = localStorage.getItem('am_token') || '';

async function apiFetch(path, {method='GET', body, headers={}} = {}){
  const opts = {method, headers: {'Content-Type':'application/json', ...headers}};
  if(authToken) opts.headers['Authorization'] = 'Bearer ' + authToken;
  if(body !== undefined) opts.body = JSON.stringify(body);
  const res = await fetch(API_BASE + path, opts);
  const txt = await res.text();
  let data = null;
  try{ data = txt ? JSON.parse(txt) : null; }catch{ data = txt; }
  if(!res.ok){
    const msg = (data && data.error) ? data.error : ('http_'+res.status);
    throw new Error(msg);
  }
  return data;
}

async function backendPull(){
  if(!authToken) return;
  try{
    const user = await apiFetch('/me');
    const sync = await apiFetch('/sync');
    const st = sync?.state || {};
    currentUser = user;
    cart = Array.isArray(st.cart) ? st.cart : [];
    wishlist = Array.isArray(st.wishlist) ? st.wishlist : [];
    orders = Array.isArray(st.orders) ? st.orders : [];
    notifications = Array.isArray(st.notifications) ? st.notifications : [];
    myProducts = Array.isArray(st.myProducts) ? st.myProducts : [];
    sellerOrders = Array.isArray(st.sellerOrders) ? st.sellerOrders : [];
    localStorage.setItem('am_user', JSON.stringify(currentUser));
    save(false);
  }catch(e){
    authToken = '';
    localStorage.removeItem('am_token');
    localStorage.removeItem('am_user');
    currentUser = null;
  }
}

let _syncTimer = null;
function scheduleSync(){
  if(!authToken) return;
  clearTimeout(_syncTimer);
  _syncTimer = setTimeout(async ()=>{
    try{
      await apiFetch('/sync', {method:'PUT', body:{state:{cart,wishlist,orders,notifications,myProducts,sellerOrders}}});
    }catch(e){
      console.warn('Sync failed:', e?.message || e);
    }
  }, 600);
}

let currentUser = JSON.parse(localStorage.getItem('am_user')||'null');
let cart = JSON.parse(localStorage.getItem('am_cart')||'[]');
let wishlist = JSON.parse(localStorage.getItem('am_wishlist')||'[]');
let orders = JSON.parse(localStorage.getItem('am_orders')||'[]');
let notifications = JSON.parse(localStorage.getItem('am_notifs')||'[]');
let myProducts = JSON.parse(localStorage.getItem('am_myprods')||'[]');
let sellerOrders = JSON.parse(localStorage.getItem('am_seller_orders')||'[]');
let activeCat = '';
let selectedRole = 'farmer';
let currentPage = 'home';

function save(shouldSync=true){
  localStorage.setItem('am_cart',JSON.stringify(cart));
  localStorage.setItem('am_wishlist',JSON.stringify(wishlist));
  localStorage.setItem('am_orders',JSON.stringify(orders));
  localStorage.setItem('am_notifs',JSON.stringify(notifications));
  localStorage.setItem('am_myprods',JSON.stringify(myProducts));
  localStorage.setItem('am_seller_orders',JSON.stringify(sellerOrders));
  if(shouldSync) scheduleSync();
}

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */
window.onload = async () => {
  await backendPull();
  buildTicker();
  initLivePrices();
  buildSidebar();
  buildHomeCatCards();
  buildHomeProdGrid();
  buildBhavPreview();
  renderBhav();
  updateAuthUI();
  updateCartDot();
};

/* ── TICKER ── */
function buildTicker(){
  const src = livePrices.length ? livePrices : BHAV_DATA.map(r=>({name:r.name,currentModal:r.modal,chg:r.chg}));
  const items = src.slice(0,18).map(r=>`${r.name}: ₹${(r.currentModal||r.modal).toLocaleString()}/q`);
  const txt = items.join('   •   ')+'   •   '+items.join('   •   ');
  document.getElementById('tickerTrack').innerHTML=`<span>${txt}</span>`;
}

/* ── LIVE PRICES BAR ── */
let livePrices = [];
function initLivePrices(){
  livePrices = BHAV_DATA.map(r=>({
    name: r.name,
    cat: r.cat,
    baseModal: r.modal,
    currentModal: r.modal,
    baseMin: r.min,
    currentMin: r.min,
    baseMax: r.max,
    currentMax: r.max,
    chg: r.chg,
    lastUpdated: new Date()
  }));
  renderPricesBar();
  setInterval(fluctuatePrices, 30000);
}

function fluctuatePrices(){
  livePrices = livePrices.map(p=>{
    const pct = (Math.random()-0.48)*0.025;
    const newModal = Math.round(p.currentModal * (1+pct));
    const diff = newModal - p.currentModal;
    return {...p, currentModal: newModal, currentMin: Math.round(p.currentMin*(1+pct*0.8)), currentMax: Math.round(p.currentMax*(1+pct*0.8)), chg: Math.round(diff), lastUpdated: new Date()};
  });
  PRODUCTS_DB.forEach(prod=>{
    const pct = (Math.random()-0.49)*0.01;
    prod.price = Math.max(1, Math.round(prod.price*(1+pct)));
  });
  renderPricesBar();
  if(currentPage==='bhav') renderBhav();
  if(currentPage==='home') buildBhavPreview();
  if(currentPage==='products') renderProdGrid();
}

function renderPricesBar(){
  const scroll = document.getElementById('pbScroll');
  const updated = document.getElementById('pbUpdated');
  if(!scroll) return;
  const items = livePrices.slice(0,20);
  const html = items.map(p=>`
    <div class="pb-item" onclick="goPage('bhav')">
      <span class="pi-name">${p.name}</span>
      <span class="pi-price">₹${p.currentModal.toLocaleString()}/q</span>
      <span class="pi-chg ${p.chg>0?'up':p.chg<0?'dn':'eq'}">${p.chg>0?'▲+'+p.chg:p.chg<0?'▼'+p.chg:'—'}</span>
    </div>`).join('');
  scroll.innerHTML = html+html;
  const now = new Date();
  if(updated) updated.textContent = 'Updated '+now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
}

/* ── SIDEBAR ── */
function buildSidebar(){
  const sb = document.getElementById('sidebar');
  const unreadNotifs = notifications.filter(n=>!n.read).length;
  const incomingOrders = sellerOrders.filter(o=>o.status==='pending').length;

  if(!currentUser){
    sb.innerHTML = `
      <div class="sb-user" onclick="openModal()">
        <div class="sb-avatar">?</div>
        <div><div class="sb-user-name">Guest User</div><div class="sb-user-role">Tap to Login / Register</div></div>
      </div>
      <div class="sb-login-cta"><p>Login to access orders, wishlist, and seller dashboard.</p>
        <button class="nav-btn nav-btn-green" style="width:100%;padding:10px;border-radius:8px;" onclick="openModal()">Login / Register Free</button>
      </div>
      <div class="sb-section">BROWSE</div>
      ${sidebarBrowseLinks()}
    `;
  } else {
    const initials = currentUser.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
    sb.innerHTML = `
      <div class="sb-user" onclick="goPage('profile')">
        <div class="sb-avatar">${initials}</div>
        <div><div class="sb-user-name">${currentUser.name}</div><div class="sb-user-role">${currentUser.role==='farmer'?'👨‍🌾 Farmer':'🏪 Buyer'} · ${currentUser.state}</div></div>
      </div>
      <div class="sb-section">ACCOUNT</div>
      <div class="sb-item" onclick="goPage('profile')"><span class="sb-icon">👤</span> My Profile</div>
      <div class="sb-item" onclick="goPage('orders')"><span class="sb-icon">📦</span> My Orders ${orders.length?`<span class="sb-badge green">${orders.length}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('cart')"><span class="sb-icon">🛒</span> My Cart ${cart.length?`<span class="sb-badge">${cart.reduce((a,c)=>a+c.qty,0)}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('wishlist')"><span class="sb-icon">❤️</span> Wishlist ${wishlist.length?`<span class="sb-badge green">${wishlist.length}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('notifications')"><span class="sb-icon">🔔</span> Notifications ${unreadNotifs?`<span class="sb-badge">${unreadNotifs}</span>`:''}</div>
      <div class="sb-divider"></div>
      ${currentUser.role==='farmer'?`
      <div class="sb-section">SELLER TOOLS</div>
      <div class="sb-item" onclick="goPage('add-product')"><span class="sb-icon">➕</span> Add Product</div>
      <div class="sb-item" onclick="goPage('my-products')"><span class="sb-icon">🌾</span> My Products ${myProducts.length?`<span class="sb-badge green">${myProducts.length}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('seller-orders')"><span class="sb-icon">📬</span> Incoming Orders ${incomingOrders?`<span class="sb-badge">${incomingOrders}</span>`:''}</div>
      <div class="sb-divider"></div>
      `:''}
      <div class="sb-section">BROWSE</div>
      ${sidebarBrowseLinks()}
      <div class="sb-divider"></div>
      <div class="sb-item" onclick="doLogout()" style="color:var(--red);"><span class="sb-icon">🚪</span> Logout</div>
    `;
  }
}

function sidebarBrowseLinks(){
  const allCount = PRODUCTS_DB.length + myProducts.length;
  return `
    <div class="sb-item" onclick="goPage('home')"><span class="sb-icon">🏠</span> Home</div>
    <div class="sb-item" onclick="filterByCat('',null)"><span class="sb-icon">🏪</span> All Products <span class="sb-badge green">${allCount}</span></div>
    <div class="sb-item" onclick="goPage('bhav')"><span class="sb-icon">📊</span> Mandi Bhav</div>
    <div class="sb-divider"></div>
    <div class="sb-section">SHOP BY CATEGORY</div>
    ${CATEGORIES.map(c=>{
      const cnt = [...PRODUCTS_DB,...myProducts].filter(p=>p.cat===c.key).length;
      return `<div class="sb-cat-item" onclick="filterByCat('${c.key}',null)"><span>${c.emoji}</span>${c.name}<span class="sb-cat-count">${cnt}</span></div>`;
    }).join('')}
    <div class="sb-divider"></div>
    <div class="sb-item" onclick="goPage('add-product')"><span class="sb-icon">➕</span> Sell on AgriMandi</div>
    <div class="sb-item" onclick="showNotif('📱 App coming soon on Play Store!')"><span class="sb-icon">📱</span> Download App</div>
  `;
}

/* ── HOME CATEGORY CARDS ── */
function buildHomeCatCards(){
  document.getElementById('homeCatCards').innerHTML = CATEGORIES.map(c=>`
    <div class="cat-card" onclick="filterByCat('${c.key}',this)">
      <span class="cc-emoji">${c.emoji}</span>
      <div class="cc-name">${c.name}</div>
      <div class="cc-count">${c.count} listings</div>
    </div>`).join('');
}

/* ── HOME PRODUCT GRID ── */
function buildHomeProdGrid(){
  const recent = [...PRODUCTS_DB].sort((a,b)=>new Date(b.dateAdded)-new Date(a.dateAdded)).slice(0,8);
  document.getElementById('homeProdGrid').innerHTML = recent.map(p=>prodCard(p)).join('');
}

/* ── BHAV PREVIEW ── */
function buildBhavPreview(){
  const src = livePrices.length ? BHAV_DATA.map((r,i)=>{
    const lp = livePrices[i]||r;
    return {...r, min:lp.currentMin||r.min, max:lp.currentMax||r.max, modal:lp.currentModal||r.modal, chg:lp.chg||r.chg};
  }) : BHAV_DATA;
  const preview = src.slice(0,10);
  const now = new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  document.getElementById('homeBhavPreview').innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
      <span style="font-size:.76rem;color:var(--sub);">Prices auto-refresh every 30 seconds</span>
      <span style="font-size:.74rem;font-weight:700;color:var(--g2);">🟢 Last updated: ${now}</span>
    </div>
    <div class="bhav-wrap"><div class="bhav-table-scroll"><table class="bhav-table">
      <thead><tr><th>Commodity</th><th>Mandi</th><th>Min ₹/q</th><th>Max ₹/q</th><th>Modal ₹/q</th><th>Change</th></tr></thead>
      <tbody>${preview.map(r=>`<tr>
        <td><strong>${r.name}</strong></td><td>${r.mandi}</td>
        <td class="price-cell">₹${r.min.toLocaleString()}</td>
        <td class="price-cell">₹${r.max.toLocaleString()}</td>
        <td class="price-cell">₹${r.modal.toLocaleString()}</td>
        <td class="${r.chg>0?'chg-up':r.chg<0?'chg-dn':'chg-eq'}">${r.chg>0?'▲ +'+r.chg:r.chg<0?'▼ '+Math.abs(r.chg):'—'}</td>
      </tr>`).join('')}</tbody>
    </table></div></div>`;
}

/* ── PRODUCT CARD ── */
function prodCard(p){
  const badgeCls = p.organic?'badge-organic':'badge-fresh';
  const badgeTxt = p.organic?'🌱 Organic':'🌿 Fresh';
  const isFav = wishlist.some(w=>w.id===p.id);
  return `
    <div class="prod-card" onclick="openProduct(${p.id})">
      <div class="prod-thumb">
        <span style="font-size:3.5rem;">${p.emoji}</span>
        <div class="pt-badge ${badgeCls}">${badgeTxt}</div>
        <button class="pt-fav" onclick="toggleWish(event,${p.id})">${isFav?'❤️':'🤍'}</button>
      </div>
      <div class="prod-body">
        <div class="prod-name">${p.name}</div>
        <div class="prod-farmer">👨‍🌾 ${p.farmer}</div>
        <div class="prod-loc">📍 ${p.loc}, ${p.state}</div>
        <div class="prod-quality"><span class="q-tag">${p.grade}</span><span class="q-tag">Min ${p.minOrder}kg</span>${p.organic?'<span class="q-tag" style="background:#fef9c3;color:#713f12;">🌱 Organic</span>':''}</div>
        <div class="prod-footer">
          <div>
            <div class="prod-price" id="pp-${p.id}">₹${p.price}<small>/kg</small><span class="live-dot" title="Live price">🔴</span></div>
            <div class="prod-qty-avail">${p.qty}kg avail.</div>
          </div>
          <button class="add-cart-btn" onclick="event.stopPropagation();addToCart(${p.id})">+ Cart</button>
        </div>
      </div>
    </div>`;
}

/* ── FILTER BY CATEGORY ── */
function filterByCat(cat, el){
  activeCat = cat;
  document.querySelectorAll('.cat-pill').forEach(p=>p.classList.remove('active'));
  if(el && el.classList.contains('cat-pill')) el.classList.add('active');
  goPage('products');
  document.getElementById('prodPageTitle').textContent = cat || 'All Products';
  document.getElementById('prodPageSub').textContent = cat ? `Fresh ${cat} from verified farmers` : 'All categories — browse fresh produce';
  document.getElementById('prodSearchInput').value = '';
  renderProdGrid();
}

/* ── RENDER PRODUCT GRID ── */
function renderProdGrid(){
  let data = [...PRODUCTS_DB, ...myProducts];
  const search = document.getElementById('prodSearchInput')?.value.toLowerCase()||'';
  const state = document.getElementById('prodStateFilter')?.value||'';
  const sort = document.getElementById('prodSortFilter')?.value||'';
  if(activeCat) data = data.filter(p=>p.cat===activeCat);
  if(search){
    data = data.filter(p=>{
      return p.name.toLowerCase().includes(search)
        || p.farmer.toLowerCase().includes(search)
        || p.loc.toLowerCase().includes(search)
        || (p.state||'').toLowerCase().includes(search)
        || (p.cat||'').toLowerCase().includes(search)
        || (p.desc||'').toLowerCase().includes(search)
        || (p.grade||'').toLowerCase().includes(search);
    });
  }
  if(state) data = data.filter(p=>(p.state||'').toLowerCase().includes(state.toLowerCase()));
  if(sort==='priceasc') data.sort((a,b)=>a.price-b.price);
  if(sort==='pricedesc') data.sort((a,b)=>b.price-a.price);
  if(sort==='name') data.sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==='newest') data.sort((a,b)=>new Date(b.dateAdded)-new Date(a.dateAdded));
  document.getElementById('prodResultCount').textContent = `${data.length} product${data.length!==1?'s':''} found`;
  const grid = document.getElementById('prodGrid');
  if(!data.length){grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--sub);"><div style="font-size:3rem;">🔍</div><p style="margin-top:12px;">No products found. Try different filters.</p></div>`;return;}
  grid.innerHTML = data.map(p=>prodCard(p)).join('');
}

/* ── OPEN PRODUCT ── */
function openProduct(id){
  const p = [...PRODUCTS_DB,...myProducts].find(x=>x.id===id);
  if(!p) return;
  const related = [...PRODUCTS_DB,...myProducts].filter(x=>x.id!==id&&x.cat===p.cat&&x.name.toLowerCase().includes(p.name.split(' ').slice(-1)[0].toLowerCase()));
  const stars = '★'.repeat(Math.floor(p.rating))+'☆'.repeat(5-Math.floor(p.rating));
  document.getElementById('productDetailContent').innerHTML = `
    <div style="margin-bottom:12px;"><span style="font-size:.82rem;color:var(--sub);cursor:pointer;" onclick="history.back()">← Back</span></div>
    <div class="pd-layout">
      <div class="pd-img-area">${p.emoji}
        ${p.organic?'<div class="pt-badge badge-organic" style="position:absolute;top:16px;left:16px;">🌱 Organic</div>':''}
      </div>
      <div class="pd-info">
        <div class="pd-category">${p.cat}</div>
        <div class="pd-name">${p.name}</div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
          <span style="color:var(--amber);font-size:.85rem;">${stars}</span>
          <span style="font-size:.8rem;color:var(--sub);">${p.rating} (${p.reviews} reviews)</span>
        </div>
        <div class="pd-price-row"><div class="pd-price">₹${p.price}</div><div class="pd-per">per kg</div></div>
        <div class="pd-farmer-box">
          <div class="pd-farmer-av">${p.farmer.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
          <div>
            <div class="pd-farmer-name">${p.farmer}</div>
            <div class="pd-farmer-info">📍 ${p.loc}, ${p.state} &nbsp;|&nbsp; ${p.delivery}</div>
          </div>
          <button class="fl-btn fl-btn-view" style="margin-left:auto;font-size:.75rem;" onclick="showNotif('📞 Farmer contact feature coming soon!')">Contact</button>
        </div>
        <div class="pd-attrs">
          <div class="pd-attr"><div class="pd-attr-label">Grade</div><div class="pd-attr-val">${p.grade}</div></div>
          <div class="pd-attr"><div class="pd-attr-label">Available</div><div class="pd-attr-val">${p.qty} kg</div></div>
          <div class="pd-attr"><div class="pd-attr-label">Min Order</div><div class="pd-attr-val">${p.minOrder} kg</div></div>
          <div class="pd-attr"><div class="pd-attr-label">Delivery</div><div class="pd-attr-val">${p.delivery}</div></div>
          <div class="pd-attr"><div class="pd-attr-label">State</div><div class="pd-attr-val">${p.state}</div></div>
          <div class="pd-attr"><div class="pd-attr-label">Organic</div><div class="pd-attr-val">${p.organic?'✅ Yes':'❌ No'}</div></div>
        </div>
        <div class="pd-qty-row">
          <div class="qty-ctrl">
            <button onclick="changePDQty(-1)">−</button>
            <span id="pdQty">1</span>
            <button onclick="changePDQty(1)">+</button>
          </div>
          <span style="font-size:.82rem;color:var(--sub);">kg &nbsp;·&nbsp; Total: <strong style="color:var(--g1);font-family:'Playfair Display',serif;" id="pdTotal">₹${p.price}</strong></span>
        </div>
        <div class="pd-buy-row">
          <button class="pd-buy-btn pd-btn-cart" onclick="addToCart(${p.id});showNotif('✅ Added to cart!')">🛒 Add to Cart</button>
          <button class="pd-buy-btn pd-btn-buy" onclick="buyNow(${p.id})">⚡ Buy Now</button>
        </div>
        <div class="pd-desc">${p.desc}</div>
      </div>
    </div>
    ${related.length?`
    <div class="section-header" style="margin-top:24px;margin-bottom:14px;">
      <div><div class="section-title">🏪 Other Farmers Selling ${p.name.split(' ').slice(-1)[0]}</div><div class="section-sub">Compare prices and quality from multiple sellers</div></div>
    </div>
    <div>${related.map(r=>`
      <div class="farmer-listing">
        <div class="fl-main">
          <div class="fl-emoji">${r.emoji}</div>
          <div class="fl-info">
            <div class="fl-name">${r.name}</div>
            <div class="fl-farmer">👨‍🌾 ${r.farmer} &nbsp;·&nbsp; 📍 ${r.loc}, ${r.state}</div>
            <div class="fl-tags" style="margin-top:5px;">
              <span class="q-tag">${r.grade}</span>
              <span class="q-tag">${r.organic?'🌱 Organic':'🌿 Fresh'}</span>
              <span class="q-tag">Min ${r.minOrder}kg</span>
            </div>
          </div>
          <div class="fl-price-col">
            <div class="fl-price">₹${r.price}</div>
            <div class="fl-per">per kg</div>
            <div class="fl-stock" style="color:var(--g2);">${r.qty}kg avail.</div>
          </div>
          <div class="fl-action">
            <button class="fl-btn fl-btn-cart" onclick="addToCart(${r.id})">+ Cart</button>
            <button class="fl-btn fl-btn-view" onclick="openProduct(${r.id})">View</button>
          </div>
        </div>
      </div>`).join('')}</div>`:''} `;
  goPage('product-detail');
  window._pdProduct = p;
  window._pdQty = 1;
}

function changePDQty(d){
  const p = window._pdProduct;
  if(!p) return;
  window._pdQty = Math.max(p.minOrder||1, (window._pdQty||1)+d);
  document.getElementById('pdQty').textContent = window._pdQty;
  document.getElementById('pdTotal').textContent = '₹'+(p.price*window._pdQty).toLocaleString();
}

/* ── SEARCH ── */
function navSearchFn(val){
  activeCat = '';
  goPage('products');
  const inp = document.getElementById('prodSearchInput');
  if(inp) inp.value = val;
  if(val){
    document.getElementById('prodPageTitle').textContent = `Search: "${val}"`;
    document.getElementById('prodPageSub').textContent = 'Matching products from farmers & wholesalers across India';
  } else {
    document.getElementById('prodPageTitle').textContent = 'All Products';
    document.getElementById('prodPageSub').textContent = 'Browse fresh produce from verified farmers';
  }
  renderProdGrid();
}
function doSearch(){
  navSearchFn(document.getElementById('navSearch').value.trim());
}

/* ── CART ── */
function addToCart(pid){
  if(!currentUser){openModal();showNotif('⚠️ Please login to add items to cart');return;}
  const p = [...PRODUCTS_DB,...myProducts].find(x=>x.id===pid);
  if(!p) return;
  const ex = cart.find(c=>c.id===pid);
  if(ex) ex.qty = Math.min(ex.qty+1, p.qty);
  else cart.push({id:pid,qty:1});
  save();updateCartDot();buildSidebar();
  showNotif(`✅ ${p.name} added to cart!`);
}

function updateCartDot(){
  const total = cart.reduce((a,c)=>a+c.qty,0);
  document.getElementById('cartDot').textContent = total;
  const mbnBadge = document.getElementById('mbnCartBadge');
  if(mbnBadge){
    mbnBadge.textContent = total;
    mbnBadge.style.display = total > 0 ? 'flex' : 'none';
  }
}

function renderCart(){
  const all = [...PRODUCTS_DB,...myProducts];
  const sub = document.getElementById('cartSubtitle');
  const content = document.getElementById('cartContent');
  const total = cart.reduce((a,c)=>a+c.qty,0);
  if(sub) sub.textContent = `${total} item${total!==1?'s':''}`;
  if(!cart.length){
    content.innerHTML=`<div class="empty-cart"><div class="ec-icon">🛒</div><p>Your cart is empty.</p><button class="nav-btn nav-btn-green" style="margin-top:16px;padding:11px 24px;" onclick="goPage('products')">Start Shopping</button></div>`;
    return;
  }
  const subtotal = cart.reduce((a,c)=>{const p=all.find(x=>x.id===c.id);return a+(p?p.price*c.qty:0);},0);
  content.innerHTML=`
    <div class="cart-layout">
      <div class="cart-items-list">${cart.map((c,i)=>{
        const p=all.find(x=>x.id===c.id);if(!p)return'';
        return `<div class="cart-item">
          <div class="ci-emoji">${p.emoji}</div>
          <div class="ci-info">
            <div class="ci-name">${p.name}</div>
            <div class="ci-sub">👨‍🌾 ${p.farmer} · 📍 ${p.loc} · ₹${p.price}/kg</div>
            <div class="ci-qty-row">
              <button class="cq-btn" onclick="cartQty(${i},-1)">−</button>
              <strong style="font-size:.85rem;">${c.qty} kg</strong>
              <button class="cq-btn" onclick="cartQty(${i},1)">+</button>
            </div>
          </div>
          <div class="ci-price">₹${(p.price*c.qty).toLocaleString()}</div>
          <button class="ci-del" onclick="removeCart(${i})">✕</button>
        </div>`;
      }).join('')}</div>
      <div class="order-summary">
        <div class="os-title">Order Summary</div>
        <div class="os-row"><span>Subtotal (${total} items)</span><strong>₹${subtotal.toLocaleString()}</strong></div>
        <div class="os-row"><span>Delivery</span><strong>₹49</strong></div>
        <div class="os-row"><span>Platform Fee</span><strong style="color:var(--g2);">₹0 (Free!)</strong></div>
        <div class="coupon-row"><input id="couponInput" placeholder="Coupon code"/><button onclick="applyCoupon()">Apply</button></div>
        <div class="os-divider"></div>
        <div class="os-total"><span>Total Payable</span><span>₹${(subtotal+49).toLocaleString()}</span></div>
        <button class="checkout-btn" onclick="openCheckout()">Proceed to Checkout →</button>
        <p style="text-align:center;font-size:.72rem;color:var(--sub);margin-top:10px;">🔒 Secure · Direct from farmer</p>
      </div>
    </div>`;
}

function cartQty(idx,d){
  cart[idx].qty += d;
  if(cart[idx].qty<=0) cart.splice(idx,1);
  save();updateCartDot();buildSidebar();renderCart();
}
function removeCart(idx){
  cart.splice(idx,1);
  save();updateCartDot();buildSidebar();renderCart();
  showNotif('🗑️ Item removed');
}
function applyCoupon(){showNotif('❌ Coupon not valid or expired.');}

/* ── CHECKOUT ── */
function openCheckout(){
  if(!currentUser){openModal();return;}
  if(!cart.length){showNotif('⚠️ Cart is empty');return;}
  document.getElementById('checkoutModal').style.display='flex';
  if(currentUser){
    document.getElementById('co_name').value = currentUser.name||'';
    document.getElementById('co_phone').value = currentUser.phone||'';
  }
}
function closeCheckout(){document.getElementById('checkoutModal').style.display='none';}
function closeCheckoutOutside(e){if(e.target===document.getElementById('checkoutModal'))closeCheckout();}

function confirmOrder(){
  const name=document.getElementById('co_name').value;
  const addr=document.getElementById('co_addr').value;
  const pin=document.getElementById('co_pin').value;
  if(!name||!addr||!pin){showNotif('⚠️ Please fill all required fields');return;}
  const all=[...PRODUCTS_DB,...myProducts];
  const subtotal=cart.reduce((a,c)=>{const p=all.find(x=>x.id===c.id);return a+(p?p.price*c.qty:0);},0);
  const orderId='ORD-'+Date.now();
  const order = {
    id:orderId,
    items:[...cart],
    address:{name,addr,pin,city:document.getElementById('co_city').value,phone:document.getElementById('co_phone').value},
    payment:document.getElementById('co_payment').value,
    total:subtotal+49,subtotal,
    status:'confirmed',
    placedAt:new Date().toISOString(),
    steps:['Order Placed','Confirmed','Packed','Shipped','Delivered'],
    currentStep:1
  };
  orders.unshift(order);
  cart.forEach(ci=>{
    const p=all.find(x=>x.id===ci.id);
    if(p&&p.farmerId){
      sellerOrders.unshift({id:'SO-'+Date.now()+Math.random(),orderId,product:p.name,qty:ci.qty,buyerName:currentUser.name,buyerPhone:currentUser.phone,total:p.price*ci.qty,status:'pending',placedAt:new Date().toISOString()});
      notifications.unshift({id:'N-'+Date.now()+Math.random(),type:'order',icon:'📦',title:'New Order!',msg:`${currentUser.name} ordered ${ci.qty}kg of ${p.name}`,time:new Date().toISOString(),read:false});
    }
  });
  cart=[];
  save();updateCartDot();buildSidebar();closeCheckout();
  showNotif('🎉 Order placed successfully! Order ID: '+orderId);
  goPage('orders');
}

/* ── ORDERS ── */
function renderOrders(){
  const all=[...PRODUCTS_DB,...myProducts];
  const content=document.getElementById('ordersContent');
  if(!orders.length){content.innerHTML=`<div style="text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">📦</div><p style="margin-top:12px;">No orders yet.</p><button class="nav-btn nav-btn-green" style="margin-top:14px;padding:11px 22px;" onclick="goPage('products')">Shop Now</button></div>`;return;}
  content.innerHTML = orders.map(ord=>{
    const statusClass = {confirmed:'status-confirmed',pending:'status-pending',shipped:'status-shipped',delivered:'status-delivered',cancelled:'status-cancelled'}[ord.status]||'status-pending';
    const steps=['Order Placed','Confirmed','Packed','Shipped','Delivered'];
    const curStep = ord.currentStep||1;
    return `
    <div class="order-card">
      <div class="order-header">
        <div class="order-id">Order <strong>${ord.id}</strong> · ${new Date(ord.placedAt).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</div>
        <span class="order-status ${statusClass}">${ord.status.charAt(0).toUpperCase()+ord.status.slice(1)}</span>
      </div>
      <div style="padding:12px 18px 0;"><div class="tracking-steps">
        ${steps.map((s,i)=>`<div class="t-step ${i<curStep?'done':i===curStep?'current':''}">
          <div class="t-step-circle">${i<curStep?'✓':i===curStep?'●':i+1}</div>
          <div class="t-step-label">${s}</div>
        </div>`).join('')}
      </div></div>
      <div class="order-items">${ord.items.map(ci=>{
        const p=all.find(x=>x.id===ci.id);if(!p)return'';
        return `<div class="oi-row"><div class="oi-emoji">${p.emoji}</div><div><div class="oi-name">${p.name}</div><div class="oi-sub">${ci.qty}kg · ${p.farmer}</div></div><div class="oi-price">₹${(p.price*ci.qty).toLocaleString()}</div></div>`;
      }).join('')}</div>
      <div class="order-footer">
        <div>Delivery to <strong>${ord.address?.city||'—'}</strong> · Total: <strong style="color:var(--g1);">₹${ord.total.toLocaleString()}</strong></div>
        ${ord.status!=='delivered'&&ord.status!=='cancelled'?`<button class="track-btn" onclick="openTracking('${ord.id}')">Track Order</button>`:''}
      </div>
    </div>`;
  }).join('');
}

/* ── TRACK ORDER (Upgraded) ── */
let _trackingOrderId = null;
let _trackingTimer = null;

function ensureTrackingModal(){
  if(document.getElementById('trackingModal')) return;
  const wrap = document.createElement('div');
  wrap.id = 'trackingModal';
  wrap.className = 'modal-overlay';
  wrap.style.display = 'none';
  wrap.onclick = (e)=>{ if(e.target===wrap) closeTracking(); };
  wrap.innerHTML = `
    <div class="modal-box" style="width:560px;" onclick="event.stopPropagation()">
      <button class="modal-close" onclick="closeTracking()">✕</button>
      <div id="trackingContent"></div>
    </div>
  `;
  document.body.appendChild(wrap);
}

function trackingMeta(ord){
  const step = ord.currentStep ?? 0;
  const city = ord.address?.city || '—';
  const map = [
    {eta:'—', loc:'Order received'},
    {eta:'2–4 hrs', loc:'Confirmed · Preparing pickup'},
    {eta:'6–12 hrs', loc:'Packed · Ready for dispatch'},
    {eta:'1–2 days', loc:`In transit to ${city}`},
    {eta:'Today', loc:`Out for delivery · ${city}`},
  ];
  return map[Math.min(Math.max(step,0),4)] || map[0];
}

function openTracking(orderId){
  ensureTrackingModal();
  _trackingOrderId = orderId;
  const modal = document.getElementById('trackingModal');
  modal.style.display = 'flex';
  renderTracking();
  clearInterval(_trackingTimer);
  _trackingTimer = setInterval(renderTracking, 2500);
}

function closeTracking(){
  const modal = document.getElementById('trackingModal');
  if(modal) modal.style.display = 'none';
  _trackingOrderId = null;
  clearInterval(_trackingTimer);
  _trackingTimer = null;
}

function renderTracking(){
  if(!_trackingOrderId) return;
  const ord = orders.find(o=>o.id===_trackingOrderId);
  const el = document.getElementById('trackingContent');
  if(!el) return;
  if(!ord){
    el.innerHTML = `<div class="modal-title">Order not found</div><div class="modal-sub">This order may have been cleared from local data.</div>`;
    return;
  }
  const steps = ord.steps?.length ? ord.steps : ['Order Placed','Confirmed','Packed','Shipped','Delivered'];
  const cur = ord.currentStep ?? 0;
  const statusClass = {confirmed:'status-confirmed',pending:'status-pending',shipped:'status-shipped',delivered:'status-delivered',cancelled:'status-cancelled'}[ord.status]||'status-pending';
  const meta = trackingMeta(ord);
  el.innerHTML = `
    <div class="modal-title" style="text-align:left;font-size:1.1rem;margin-bottom:4px;">📍 Track Order</div>
    <div class="modal-sub" style="text-align:left;margin-bottom:12px;">
      Order <strong>${ord.id}</strong>
      &nbsp;·&nbsp; <span class="order-status ${statusClass}" style="display:inline-block;">${(ord.status||'pending').charAt(0).toUpperCase()+(ord.status||'pending').slice(1)}</span>
    </div>

    <div style="background:var(--sand);border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:14px;">
      <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div><div style="font-size:.7rem;color:var(--sub);text-transform:uppercase;letter-spacing:.4px;">Current location</div><div style="font-weight:700;">${meta.loc}</div></div>
        <div><div style="font-size:.7rem;color:var(--sub);text-transform:uppercase;letter-spacing:.4px;">ETA</div><div style="font-weight:700;color:var(--g1);">${meta.eta}</div></div>
        <button class="fl-btn fl-btn-view" style="padding:8px 12px;border-radius:10px;" onclick="renderTracking()">Refresh</button>
      </div>
    </div>

    <div class="tracking-steps" style="margin:14px 0 6px;">
      ${steps.map((s,i)=>`<div class="t-step ${i<cur?'done':i===cur?'current':''}">
        <div class="t-step-circle">${i<cur?'✓':i===cur?'●':i+1}</div>
        <div class="t-step-label">${s}</div>
      </div>`).join('')}
    </div>
    <div style="font-size:.78rem;color:var(--sub);margin-bottom:14px;">Last updated: ${new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}</div>

    <div style="display:grid;gap:10px;">
      <div class="pd-attr"><div class="pd-attr-label">Delivery</div><div class="pd-attr-val">${ord.address?.city||'—'} · PIN ${ord.address?.pin||'—'}</div></div>
      <div class="pd-attr"><div class="pd-attr-label">Payment</div><div class="pd-attr-val">${ord.payment||'—'}</div></div>
      <div class="pd-attr"><div class="pd-attr-label">Total</div><div class="pd-attr-val">₹${(ord.total||0).toLocaleString()}</div></div>
    </div>
  `;
}

/* ── SELLER ORDERS ── */
function renderSellerOrders(){
  const content = document.getElementById('sellerOrdersContent');
  if(!sellerOrders.length){content.innerHTML=`<div style="text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">📬</div><p style="margin-top:12px;">No incoming orders yet. Add products to start selling!</p></div>`;return;}
  content.innerHTML = sellerOrders.map((o,i)=>{
    const statusClass={pending:'status-pending',confirmed:'status-confirmed',shipped:'status-shipped',delivered:'status-delivered'}[o.status]||'status-pending';
    return `<div class="order-card">
      <div class="order-header">
        <div class="order-id">Order <strong>${o.orderId||o.id}</strong> · ${new Date(o.placedAt).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</div>
        <span class="order-status ${statusClass}">${o.status.charAt(0).toUpperCase()+o.status.slice(1)}</span>
      </div>
      <div class="order-items">
        <div class="oi-row">
          <div style="font-size:1.4rem;">🛒</div>
          <div><div class="oi-name">${o.product} · ${o.qty}kg</div><div class="oi-sub">Buyer: ${o.buyerName} · ${o.buyerPhone||'—'}</div></div>
          <div class="oi-price">₹${o.total.toLocaleString()}</div>
        </div>
      </div>
      <div class="order-footer" style="gap:8px;">
        ${o.status==='pending'?`<button class="track-btn" onclick="updateSellerOrder(${i},'confirmed')">✅ Confirm</button><button class="track-btn" style="background:var(--red);" onclick="updateSellerOrder(${i},'cancelled')">✕ Decline</button>`:''}
        ${o.status==='confirmed'?`<button class="track-btn" onclick="updateSellerOrder(${i},'shipped')">🚚 Mark Shipped</button>`:''}
        ${o.status==='shipped'?`<button class="track-btn" onclick="updateSellerOrder(${i},'delivered')">✅ Mark Delivered</button>`:''}
        <span style="margin-left:auto;font-size:.78rem;color:var(--sub);">${new Date(o.placedAt).toLocaleDateString()}</span>
      </div>
    </div>`;
  }).join('');
}

function updateSellerOrder(idx,status){
  const so = sellerOrders[idx];
  so.status=status;

  // Keep buyer order tracking in sync (same browser demo)
  const ord = orders.find(o=>o.id===so.orderId);
  if(ord){
    const stepMap = {confirmed:1, shipped:3, delivered:4, cancelled:0};
    const nextStep = stepMap[status];
    if(nextStep !== undefined) ord.currentStep = nextStep;
    ord.status = status === 'confirmed' ? 'confirmed' : status;
    if(status === 'shipped') ord.status = 'shipped';
    if(status === 'delivered') ord.status = 'delivered';
    if(status === 'cancelled') ord.status = 'cancelled';
  }

  notifications.unshift({
    id:'N-'+Date.now(),
    type:'status',
    icon:'📬',
    title:'Order '+status.charAt(0).toUpperCase()+status.slice(1),
    msg:`Order ${so.orderId||''} for ${so.product} has been ${status}.`,
    time:new Date().toISOString(),
    read:false
  });

  save();
  buildSidebar();
  renderSellerOrders();
  if(currentPage==='orders') renderOrders();
  if(_trackingOrderId && ord && _trackingOrderId===ord.id) renderTracking();
  showNotif(`✅ Order ${status}`);
}

/* ── MY PRODUCTS ── */
function renderMyProducts(){
  const grid=document.getElementById('myProductsGrid');
  if(!myProducts.length){grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">🌾</div><p style="margin-top:12px;">You haven't listed any products yet.</p><button class="nav-btn nav-btn-green" style="margin-top:14px;padding:11px 22px;" onclick="goPage('add-product')">+ Add First Product</button></div>`;return;}
  grid.innerHTML = myProducts.map(p=>prodCard(p)).join('');
}

/* ── SUBMIT PRODUCT ── */
function submitProduct(){
  if(!currentUser){openModal();return;}
  const name=document.getElementById('ap_name').value.trim();
  const price=parseFloat(document.getElementById('ap_price').value);
  const qty=parseInt(document.getElementById('ap_qty').value);
  if(!name||!price||!qty){showNotif('⚠️ Please fill required fields');return;}
  const emojis={'Vegetables':'🥦','Fruits':'🍎','Grains':'🌾','Pulses':'🫘','Dry Fruits':'🥜','Spices':'🌶️','Rice':'🍚','Organic':'🌱','Other':'📦'};
  const cat=document.getElementById('ap_cat').value;
  const newProd={
    id:Date.now(),name,emoji:emojis[cat]||'📦',cat,price,qty,
    minOrder:parseInt(document.getElementById('ap_minorder').value)||10,
    grade:document.getElementById('ap_grade').value,
    state:document.getElementById('ap_state').value,
    loc:document.getElementById('ap_district').value,
    farmer:currentUser.name,farmerId:currentUser.id,
    organic:document.getElementById('ap_organic').value!=='no',
    desc:document.getElementById('ap_desc').value,
    delivery:document.getElementById('ap_delivery').value,
    rating:0,reviews:0,
    dateAdded:new Date().toISOString().split('T')[0]
  };
  myProducts.unshift(newProd);
  notifications.unshift({id:'N-'+Date.now(),type:'product',icon:'✅',title:'Product Listed!',msg:`${name} is now live on AgriMandi.`,time:new Date().toISOString(),read:false});
  save();buildSidebar();
  showNotif(`🎉 "${name}" listed successfully!`);
  ['ap_name','ap_price','ap_qty','ap_minorder','ap_district','ap_desc'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  goPage('my-products');
}

/* ── WISHLIST ── */
function toggleWish(e,pid){
  e.stopPropagation();
  if(!currentUser){openModal();return;}
  const p=[...PRODUCTS_DB,...myProducts].find(x=>x.id===pid);
  if(!p) return;
  const idx=wishlist.findIndex(w=>w.id===pid);
  if(idx>-1){wishlist.splice(idx,1);showNotif('💔 Removed from wishlist');}
  else{wishlist.push({id:pid});showNotif('❤️ Added to wishlist!');}
  save();buildSidebar();
  if(currentPage==='products') renderProdGrid();
  if(currentPage==='home') buildHomeProdGrid();
  renderWishlist();
}

function renderWishlist(){
  const all=[...PRODUCTS_DB,...myProducts];
  const grid=document.getElementById('wishlistGrid');
  const items=wishlist.map(w=>all.find(x=>x.id===w.id)).filter(Boolean);
  if(!items.length){grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">❤️</div><p style="margin-top:12px;">No saved products yet. Heart a product to save it!</p></div>`;return;}
  grid.innerHTML=items.map(p=>prodCard(p)).join('');
}

/* ── NOTIFICATIONS ── */
function renderNotifications(){
  const list=document.getElementById('notifList');
  const sub=document.getElementById('notifSubtitle');
  const unread=notifications.filter(n=>!n.read).length;
  if(sub) sub.textContent=`${unread} unread`;
  if(!notifications.length){list.innerHTML=`<div style="text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">🔔</div><p style="margin-top:12px;">No notifications yet.</p></div>`;return;}
  list.innerHTML=notifications.map((n,i)=>`
    <div class="notif-card${n.read?'':' unread'}">
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-body">
        <div class="notif-title">${n.title}</div>
        <div class="notif-msg">${n.msg}</div>
        <div class="notif-time">${timeAgo(n.time)}</div>
      </div>
      ${!n.read?`<button class="notif-mark" onclick="markRead(${i})">Mark read</button>`:''}
    </div>`).join('');
}

function markRead(i){notifications[i].read=true;save();buildSidebar();renderNotifications();}
function markAllRead(){notifications.forEach(n=>n.read=true);save();buildSidebar();renderNotifications();}
function timeAgo(iso){const diff=(Date.now()-new Date(iso))/1000;if(diff<60)return'Just now';if(diff<3600)return Math.floor(diff/60)+'m ago';if(diff<86400)return Math.floor(diff/3600)+'h ago';return Math.floor(diff/86400)+'d ago';}

/* ── PROFILE ── */
function renderProfile(){
  if(!currentUser){document.getElementById('profileContent').innerHTML=`<div style="text-align:center;padding:60px;"><div style="font-size:3rem;">👤</div><p style="margin-top:12px;color:var(--sub);">Please login to view your profile.</p><button class="nav-btn nav-btn-green" style="margin-top:14px;padding:11px 22px;" onclick="openModal()">Login</button></div>`;return;}
  const initials=currentUser.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
  document.getElementById('profileContent').innerHTML=`
    <div class="profile-header">
      <div class="ph-avatar">${initials}</div>
      <div>
        <div class="ph-name">${currentUser.name}</div>
        <div class="ph-role">${currentUser.role==='farmer'?'👨‍🌾 Farmer':'🏪 Buyer'} · ${currentUser.state} · Joined ${new Date(currentUser.joinedAt||Date.now()).toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</div>
      </div>
      <button class="ph-edit-btn" onclick="showNotif('✏️ Profile edit coming soon!')">Edit Profile</button>
    </div>
    <div class="profile-grid">
      <div class="profile-stat"><div class="ps-val">${orders.length}</div><div class="ps-lbl">Orders Placed</div></div>
      <div class="profile-stat"><div class="ps-val">${wishlist.length}</div><div class="ps-lbl">Wishlist Items</div></div>
      ${currentUser.role==='farmer'?`
      <div class="profile-stat"><div class="ps-val">${myProducts.length}</div><div class="ps-lbl">Products Listed</div></div>
      <div class="profile-stat"><div class="ps-val">${sellerOrders.length}</div><div class="ps-lbl">Orders Received</div></div>
      `:`
      <div class="profile-stat"><div class="ps-val">₹${orders.reduce((a,o)=>a+o.total,0).toLocaleString()}</div><div class="ps-lbl">Total Spent</div></div>
      <div class="profile-stat"><div class="ps-val">${notifications.filter(n=>!n.read).length}</div><div class="ps-lbl">Unread Notifications</div></div>
      `}
    </div>
    <div class="form-card" style="margin-top:18px;max-width:500px;">
      <h2>Account Details</h2>
      <p>Your registered information</p>
      <div style="display:grid;gap:10px;">
        <div class="pd-attr"><div class="pd-attr-label">Name</div><div class="pd-attr-val">${currentUser.name}</div></div>
        <div class="pd-attr"><div class="pd-attr-label">Phone</div><div class="pd-attr-val">${currentUser.phone}</div></div>
        <div class="pd-attr"><div class="pd-attr-label">Role</div><div class="pd-attr-val">${currentUser.role.charAt(0).toUpperCase()+currentUser.role.slice(1)}</div></div>
        <div class="pd-attr"><div class="pd-attr-label">State</div><div class="pd-attr-val">${currentUser.state}</div></div>
      </div>
      <button class="form-submit" style="margin-top:14px;" onclick="doLogout()">🚪 Logout</button>
    </div>`;
}

/* ── MANDI BHAV ── */
function renderBhav(){
  const search=(document.getElementById('bhavSearch')?.value||'').toLowerCase();
  const cat=document.getElementById('bhavCatFilter')?.value||'';
  const mandi=document.getElementById('bhavMandiFilter')?.value||'';
  const src = livePrices.length ? BHAV_DATA.map((r,i)=>{
    const lp = livePrices[i]||r;
    return {...r, min:lp.currentMin||r.min, max:lp.currentMax||r.max, modal:lp.currentModal||r.modal, chg:lp.chg||r.chg};
  }) : BHAV_DATA;
  let data=[...src];
  if(search) data=data.filter(r=>r.name.toLowerCase().includes(search)||r.mandi.toLowerCase().includes(search)||r.cat.toLowerCase().includes(search));
  if(cat) data=data.filter(r=>r.cat===cat);
  if(mandi) data=data.filter(r=>r.mandi===mandi);
  const bhavUpd = document.getElementById('bhavLastUpdated');
  if(bhavUpd) bhavUpd.textContent = new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  // Desktop table rows
  document.getElementById('bhavBody').innerHTML=data.map(r=>`
    <tr>
      <td><strong>${r.name}</strong></td>
      <td>${r.cat}</td>
      <td>${r.mandi}</td>
      <td class="price-cell">₹${r.min.toLocaleString()}</td>
      <td class="price-cell">₹${r.max.toLocaleString()}</td>
      <td class="price-cell" style="font-size:.92rem;">₹${r.modal.toLocaleString()}</td>
      <td class="${r.chg>0?'chg-up':r.chg<0?'chg-dn':'chg-eq'}">${r.chg>0?'▲ +'+r.chg:r.chg<0?'▼ '+Math.abs(r.chg):'—'}</td>
    </tr>`).join('');

  // Mobile cards
  const cardsEl = document.getElementById('bhavCards');
  if(cardsEl){
    cardsEl.innerHTML = data.map(r=>{
      const chgCls = r.chg>0?'up':r.chg<0?'dn':'eq';
      const chgTxt = r.chg>0?'▲ +'+r.chg:r.chg<0?'▼ '+Math.abs(r.chg):'— No change';
      return `
      <div class="bhav-card">
        <div class="bhav-card-top">
          <div>
            <div class="bhav-card-name">${r.name}</div>
            <div class="bhav-card-meta">📍 ${r.mandi} &nbsp;·&nbsp; ${r.cat}</div>
          </div>
          <span class="bhav-card-chg ${chgCls}">${chgTxt}</span>
        </div>
        <div class="bhav-card-prices">
          <div class="bhav-price-box">
            <div class="bhav-price-label">Min</div>
            <div class="bhav-price-val">₹${r.min.toLocaleString()}</div>
          </div>
          <div class="bhav-price-box">
            <div class="bhav-price-label">Modal</div>
            <div class="bhav-price-val" style="color:var(--g1);font-size:.9rem;">₹${r.modal.toLocaleString()}</div>
          </div>
          <div class="bhav-price-box">
            <div class="bhav-price-label">Max</div>
            <div class="bhav-price-val">₹${r.max.toLocaleString()}</div>
          </div>
        </div>
      </div>`;
    }).join('');
  }
}

/* ── AUTH ── */
function openModal(){document.getElementById('authModal').style.display='flex';}
function closeModal(){document.getElementById('authModal').style.display='none';}
function closeModalOutside(e){if(e.target===document.getElementById('authModal'))closeModal();}

function switchTab(tab, btn){
  document.querySelectorAll('.modal-tab').forEach(t=>t.classList.remove('active'));
  if(btn) btn.classList.add('active');
  else document.querySelectorAll('.modal-tab').forEach((t,i)=>{if((tab==='login'&&i===0)||(tab==='register'&&i===1))t.classList.add('active');});
  document.getElementById('loginForm').style.display=tab==='login'?'block':'none';
  document.getElementById('registerForm').style.display=tab==='register'?'block':'none';
}

function selectRole(role){
  selectedRole=role;
  document.querySelectorAll('.role-option').forEach(r=>r.classList.remove('active'));
  document.getElementById('role-'+role).classList.add('active');
}

function doLogin(){
  const phone=document.getElementById('loginPhone').value.trim();
  const pass=document.getElementById('loginPass').value;
  if(!phone||!pass){showNotif('⚠️ Please fill all fields');return;}
  apiFetch('/auth/login',{method:'POST',body:{phone,password:pass}})
    .then(async (res)=>{
      authToken = res.token;
      localStorage.setItem('am_token', authToken);
      currentUser = res.user;
      localStorage.setItem('am_user', JSON.stringify(currentUser));
      await backendPull();
      closeModal();updateAuthUI();buildSidebar();updateCartDot();
      showNotif(`👋 Welcome back, ${currentUser.name}!`);
      goPage('home');
    })
    .catch((e)=>{
      const msg = e?.message==='invalid_credentials' ? '❌ Invalid credentials. Try registering.' : '⚠️ Login failed. Start backend server on 127.0.0.1:5000';
      showNotif(msg);
    });
}

function doRegister(){
  const name=document.getElementById('regName').value.trim();
  const phone=document.getElementById('regPhone').value.trim();
  const state=document.getElementById('regState').value;
  const pass=document.getElementById('regPass').value;
  if(!name||!phone||!pass){showNotif('⚠️ Please fill all fields');return;}
  if(pass.length<6){showNotif('⚠️ Password must be at least 6 characters');return;}
  apiFetch('/auth/register',{method:'POST',body:{name,phone,state,role:selectedRole,password:pass}})
    .then(async (res)=>{
      authToken = res.token;
      localStorage.setItem('am_token', authToken);
      currentUser = {...res.user, joinedAt: new Date().toISOString()};
      localStorage.setItem('am_user', JSON.stringify(currentUser));
      notifications.unshift({id:'N-'+Date.now(),type:'welcome',icon:'🎉',title:'Welcome to AgriMandi!',msg:`Hi ${name}! Your account is ready. ${selectedRole==='farmer'?'Start listing your produce!':'Start shopping fresh produce!'}`,time:new Date().toISOString(),read:false});
      save(); // will sync shortly
      await backendPull();
      closeModal();updateAuthUI();buildSidebar();updateCartDot();
      showNotif(`🎉 Welcome to AgriMandi, ${name}!`);
      goPage('home');
    })
    .catch((e)=>{
      const msg = e?.message==='phone_already_registered' ? '⚠️ Phone already registered. Please login.' : '⚠️ Registration failed. Start backend server on 127.0.0.1:5000';
      showNotif(msg);
    });
}

function doLogout(){
  currentUser=null;
  authToken = '';
  localStorage.removeItem('am_token');
  localStorage.removeItem('am_user');
  cart=[];wishlist=[];orders=[];notifications=[];myProducts=[];sellerOrders=[];
  save(false);updateAuthUI();buildSidebar();updateCartDot();
  showNotif('👋 Logged out successfully');
  goPage('home');
}

function updateAuthUI(){
  const btn=document.getElementById('authBtn');
  const sellBtn=document.getElementById('sellBtn');
  if(currentUser){
    btn.textContent=`👤 ${currentUser.name.split(' ')[0]}`;
    btn.className='nav-btn nav-btn-green';
    btn.onclick=()=>goPage('profile');
    sellBtn.style.display=currentUser.role==='farmer'?'block':'none';
  } else {
    btn.textContent='Login / Register';
    btn.className='nav-btn nav-btn-orange';
    btn.onclick=openModal;
    sellBtn.style.display='none';
  }
}

function buyNow(pid){
  addToCart(pid);
  openCheckout();
}

/* ── NAVIGATION ── */
function goPage(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const el=document.getElementById('page-'+page);
  if(el) el.classList.add('active');
  currentPage=page;
  if(page==='cart') renderCart();
  if(page==='orders') renderOrders();
  if(page==='seller-orders') renderSellerOrders();
  if(page==='my-products') renderMyProducts();
  if(page==='notifications') renderNotifications();
  if(page==='wishlist') renderWishlist();
  if(page==='profile') renderProfile();
  if(page==='products') renderProdGrid();
  if(page==='bhav') renderBhav();
  window.scrollTo(0,64);
}

/* ── MOBILE DRAWER ── */
function toggleDrawer(){
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const btn = document.getElementById('hamburgerBtn');
  const isOpen = drawer.classList.contains('open');
  if(isOpen){
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    btn.classList.remove('open');
  } else {
    buildDrawerContent();
    drawer.classList.add('open');
    overlay.classList.add('open');
    btn.classList.add('open');
  }
}
function closeDrawer(){
  document.getElementById('mobileDrawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('hamburgerBtn').classList.remove('open');
}
function buildDrawerContent(){
  const dc = document.getElementById('drawerContent');
  if(!dc) return;
  const unreadNotifs = notifications.filter(n=>!n.read).length;
  const incomingOrders = sellerOrders.filter(o=>o.status==='pending').length;
  if(!currentUser){
    dc.innerHTML = `
      <div style="padding:16px;border-bottom:1px solid var(--border);">
        <p style="font-size:.82rem;color:var(--sub);margin-bottom:10px;">Login to access orders, wishlist & seller tools.</p>
        <button class="nav-btn nav-btn-green" style="width:100%;padding:11px;border-radius:8px;" onclick="openModal();closeDrawer()">Login / Register Free</button>
      </div>
      ${drawerBrowseLinks()}`;
  } else {
    const initials = currentUser.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
    dc.innerHTML = `
      <div class="sb-user" onclick="goPage('profile');closeDrawer()">
        <div class="sb-avatar">${initials}</div>
        <div><div class="sb-user-name">${currentUser.name}</div><div class="sb-user-role">${currentUser.role==='farmer'?'👨‍🌾 Farmer':'🏪 Buyer'} · ${currentUser.state}</div></div>
      </div>
      <div class="sb-section">ACCOUNT</div>
      <div class="sb-item" onclick="goPage('profile');closeDrawer()"><span class="sb-icon">👤</span> My Profile</div>
      <div class="sb-item" onclick="goPage('orders');closeDrawer()"><span class="sb-icon">📦</span> My Orders ${orders.length?`<span class="sb-badge green">${orders.length}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('cart');closeDrawer()"><span class="sb-icon">🛒</span> My Cart ${cart.length?`<span class="sb-badge">${cart.reduce((a,c)=>a+c.qty,0)}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('wishlist');closeDrawer()"><span class="sb-icon">❤️</span> Wishlist ${wishlist.length?`<span class="sb-badge green">${wishlist.length}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('notifications');closeDrawer()"><span class="sb-icon">🔔</span> Notifications ${unreadNotifs?`<span class="sb-badge">${unreadNotifs}</span>`:''}</div>
      <div class="sb-divider"></div>
      ${currentUser.role==='farmer'?`
      <div class="sb-section">SELLER TOOLS</div>
      <div class="sb-item" onclick="goPage('add-product');closeDrawer()"><span class="sb-icon">➕</span> Add Product</div>
      <div class="sb-item" onclick="goPage('my-products');closeDrawer()"><span class="sb-icon">🌾</span> My Products ${myProducts.length?`<span class="sb-badge green">${myProducts.length}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('seller-orders');closeDrawer()"><span class="sb-icon">📬</span> Incoming Orders ${incomingOrders?`<span class="sb-badge">${incomingOrders}</span>`:''}</div>
      <div class="sb-divider"></div>
      `:''}
      ${drawerBrowseLinks()}
      <div class="sb-divider"></div>
      <div class="sb-item" onclick="doLogout();closeDrawer()" style="color:var(--red);"><span class="sb-icon">🚪</span> Logout</div>
      <div style="height:20px;"></div>`;
  }
}
function drawerBrowseLinks(){
  const allCount = PRODUCTS_DB.length + myProducts.length;
  return `
    <div class="sb-section">BROWSE</div>
    <div class="sb-item" onclick="goPage('home');closeDrawer()"><span class="sb-icon">🏠</span> Home</div>
    <div class="sb-item" onclick="filterByCat('',null);closeDrawer()"><span class="sb-icon">🏪</span> All Products <span class="sb-badge green">${allCount}</span></div>
    <div class="sb-item" onclick="goPage('bhav');closeDrawer()"><span class="sb-icon">📊</span> Mandi Bhav</div>
    <div class="sb-divider"></div>
    <div class="sb-section">CATEGORIES</div>
    ${CATEGORIES.map(c=>{
      const cnt = [...PRODUCTS_DB,...myProducts].filter(p=>p.cat===c.key).length;
      return `<div class="sb-cat-item" onclick="filterByCat('${c.key}',null);closeDrawer()"><span>${c.emoji}</span>${c.name}<span class="sb-cat-count">${cnt}</span></div>`;
    }).join('')}
    <div class="sb-divider"></div>
    <div class="sb-item" onclick="goPage('add-product');closeDrawer()"><span class="sb-icon">➕</span> Sell on AgriMandi</div>`;
}


function showNotif(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;
  t.style.display='flex';
  clearTimeout(t._t);
  t._t=setTimeout(()=>t.style.display='none',3200);
}
// ── BACKEND OVERRIDE — keep at bottom of script.js ──
async function doRegister() {
  const name     = document.getElementById('regName').value.trim();
  const phone    = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPass').value.trim();
  const roleEl   = document.querySelector('.role-option.active');
  const role     = roleEl ? roleEl.id.replace('role-', '') : 'buyer';

  if (!name || !phone || !password) { alert('Please fill all fields'); return; }
  if (password.length < 6) { alert('Password must be at least 6 characters'); return; }
  if (!/^[6-9]\d{9}$/.test(phone)) { alert('Enter valid 10-digit mobile number starting with 6,7,8 or 9'); return; }

  const email = `${phone}@agrimandi.in`;

  try {
    const res  = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password, role })
    });
    const data = await res.json();
    console.log('Register response:', data);
    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      alert(`Welcome to AgriMandi, ${data.user.name}! 🌾`);
      closeModal();
      updateAuthUI();
      if (data.user.role === 'farmer') goPage('add-product');
      else goPage('products');
    } else {
      alert(data.message || 'Registration failed');
    }
  } catch (err) {
    alert('Cannot connect to server. Is backend running?');
  }
}

async function doLogin() {
  const email    = document.getElementById('loginPhone').value.trim();
  const password = document.getElementById('loginPass').value.trim();

  if (!email || !password) { alert('Please enter email and password'); return; }

  try {
    const res  = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    console.log('Login response:', data);
    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      alert(`Welcome back, ${data.user.name}!`);
      closeModal();
      updateAuthUI();
      if (data.user.role === 'farmer') goPage('my-products');
      else goPage('products');
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (err) {
    alert('Cannot connect to server. Is backend running?');
  }
}
// ── PROFILE PAGE ─────────────────────────────────────
function updateAuthUI() {
  const user    = getUser();
  const authBtn = document.getElementById('authBtn');
  if (!authBtn) return;

  if (user) {
    authBtn.textContent = `👤 ${user.name.split(' ')[0]}`;
    authBtn.onclick = () => { loadProfile(); goPage('profile'); };
  } else {
    authBtn.textContent = 'Login / Register';
    authBtn.onclick = openModal;
  }
}

function loadProfile() {
  const user    = getUser();
  const content = document.getElementById('profileContent');
  if (!content) return;

  if (!user) {
    content.innerHTML = `
      <div style="text-align:center;padding:60px 20px;">
        <div style="font-size:3rem;margin-bottom:12px;">👤</div>
        <h3>Please login to view profile</h3>
        <button onclick="openModal()"
          style="margin-top:16px;background:var(--g2);color:#fff;border:none;
          padding:12px 28px;border-radius:10px;cursor:pointer;font-weight:700;">
          Login / Register
        </button>
      </div>`;
    return;
  }

  const roleEmoji = user.role === 'farmer' ? '👨‍🌾' : user.role === 'admin' ? '⚙️' : '🛍️';
  const roleLabel = user.role === 'farmer' ? 'Farmer' : user.role === 'admin' ? 'Admin' : 'Buyer';

  content.innerHTML = `
    <div style="max-width:600px;margin:0 auto;">

      <!-- Profile Card -->
      <div style="background:#fff;border-radius:16px;padding:28px;
                  box-shadow:0 2px 12px rgba(0,0,0,.07);margin-bottom:16px;
                  text-align:center;">
        <div style="width:80px;height:80px;border-radius:50%;
                    background:linear-gradient(135deg,var(--g2),#4ade80);
                    display:flex;align-items:center;justify-content:center;
                    font-size:2rem;margin:0 auto 12px;">
          ${roleEmoji}
        </div>
        <h2 style="margin:0 0 4px;font-size:1.3rem;">${user.name}</h2>
        <span style="background:#e8f5e9;color:#2d7a3a;padding:4px 14px;
                     border-radius:20px;font-size:.8rem;font-weight:700;">
          ${roleLabel}
        </span>
        ${user.isVerified ? `<div style="margin-top:8px;font-size:.8rem;color:#22c55e;">✅ Verified Account</div>` : ''}
      </div>

      <!-- Contact Info -->
      <div style="background:#fff;border-radius:16px;padding:24px;
                  box-shadow:0 2px 12px rgba(0,0,0,.07);margin-bottom:16px;">
        <div style="font-weight:700;font-size:1rem;margin-bottom:16px;">📋 Account Details</div>

        <div style="display:grid;gap:12px;">
          <div style="display:flex;justify-content:space-between;
                      padding:10px 0;border-bottom:1px solid #f5f5f5;">
            <span style="color:#888;font-size:.88rem;">Full Name</span>
            <span style="font-weight:600;font-size:.88rem;">${user.name}</span>
          </div>
          <div style="display:flex;justify-content:space-between;
                      padding:10px 0;border-bottom:1px solid #f5f5f5;">
            <span style="color:#888;font-size:.88rem;">Phone</span>
            <span style="font-weight:600;font-size:.88rem;">${user.phone || '—'}</span>
          </div>
          <div style="display:flex;justify-content:space-between;
                      padding:10px 0;border-bottom:1px solid #f5f5f5;">
            <span style="color:#888;font-size:.88rem;">Email</span>
            <span style="font-weight:600;font-size:.88rem;">${user.email || '—'}</span>
          </div>
          <div style="display:flex;justify-content:space-between;
                      padding:10px 0;border-bottom:1px solid #f5f5f5;">
            <span style="color:#888;font-size:.88rem;">Role</span>
            <span style="font-weight:600;font-size:.88rem;text-transform:capitalize;">${user.role}</span>
          </div>
          ${user.address?.city ? `
          <div style="display:flex;justify-content:space-between;
                      padding:10px 0;border-bottom:1px solid #f5f5f5;">
            <span style="color:#888;font-size:.88rem;">Location</span>
            <span style="font-weight:600;font-size:.88rem;">
              ${user.address.city}${user.address.state ? ', ' + user.address.state : ''}
            </span>
          </div>` : ''}
          ${user.businessName ? `
          <div style="display:flex;justify-content:space-between;padding:10px 0;">
            <span style="color:#888;font-size:.88rem;">Business</span>
            <span style="font-weight:600;font-size:.88rem;">${user.businessName}</span>
          </div>` : ''}
        </div>
      </div>

      <!-- Farmer Details -->
      ${user.role === 'farmer' && user.farmDetails ? `
      <div style="background:#fff;border-radius:16px;padding:24px;
                  box-shadow:0 2px 12px rgba(0,0,0,.07);margin-bottom:16px;">
        <div style="font-weight:700;font-size:1rem;margin-bottom:16px;">🌾 Farm Details</div>
        <div style="display:grid;gap:12px;">
          ${user.farmDetails.farmName ? `
          <div style="display:flex;justify-content:space-between;
                      padding:10px 0;border-bottom:1px solid #f5f5f5;">
            <span style="color:#888;font-size:.88rem;">Farm Name</span>
            <span style="font-weight:600;font-size:.88rem;">${user.farmDetails.farmName}</span>
          </div>` : ''}
          ${user.farmDetails.farmLocation ? `
          <div style="display:flex;justify-content:space-between;
                      padding:10px 0;border-bottom:1px solid #f5f5f5;">
            <span style="color:#888;font-size:.88rem;">Location</span>
            <span style="font-weight:600;font-size:.88rem;">${user.farmDetails.farmLocation}</span>
          </div>` : ''}
          ${user.farmDetails.farmSize ? `
          <div style="display:flex;justify-content:space-between;padding:10px 0;">
            <span style="color:#888;font-size:.88rem;">Farm Size</span>
            <span style="font-weight:600;font-size:.88rem;">${user.farmDetails.farmSize} acres</span>
          </div>` : ''}
        </div>
      </div>` : ''}

      <!-- Quick Actions -->
      <div style="background:#fff;border-radius:16px;padding:24px;
                  box-shadow:0 2px 12px rgba(0,0,0,.07);margin-bottom:16px;">
        <div style="font-weight:700;font-size:1rem;margin-bottom:16px;">⚡ Quick Actions</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          ${user.role === 'buyer' ? `
          <button onclick="goPage('orders')"
            style="padding:12px;border-radius:10px;border:1px solid #e0e0e0;
                   background:#f8fdf8;cursor:pointer;font-size:.85rem;font-weight:600;">
            📦 My Orders
          </button>` : ''}
          ${user.role === 'farmer' ? `
          <button onclick="goPage('my-products')"
            style="padding:12px;border-radius:10px;border:1px solid #e0e0e0;
                   background:#f8fdf8;cursor:pointer;font-size:.85rem;font-weight:600;">
            🌾 My Products
          </button>
          <button onclick="goPage('seller-orders')"
            style="padding:12px;border-radius:10px;border:1px solid #e0e0e0;
                   background:#f8fdf8;cursor:pointer;font-size:.85rem;font-weight:600;">
            📬 Incoming Orders
          </button>` : ''}
          <button onclick="goPage('wishlist')"
            style="padding:12px;border-radius:10px;border:1px solid #e0e0e0;
                   background:#f8fdf8;cursor:pointer;font-size:.85rem;font-weight:600;">
            ❤️ Wishlist
          </button>
          <button onclick="goPage('cart')"
            style="padding:12px;border-radius:10px;border:1px solid #e0e0e0;
                   background:#f8fdf8;cursor:pointer;font-size:.85rem;font-weight:600;">
            🛒 My Cart
          </button>
        </div>
      </div>

      <!-- Logout -->
      <button onclick="handleLogout()"
        style="width:100%;padding:14px;border-radius:12px;border:2px solid #ef4444;
               background:#fff;color:#ef4444;cursor:pointer;font-weight:700;
               font-size:.95rem;margin-bottom:30px;">
        🚪 Logout
      </button>

    </div>`;
}

function handleLogout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    updateAuthUI();
    goPage('home');
    alert('Logged out successfully!');
  }
}