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

/* ══════════════════════════════════════════
   BHAV DATA
══════════════════════════════════════════ */
const BHAV_DATA = [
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
  {name:'Onion',cat:'Vegetable',mandi:'Nashik',min:2200,max:4000,modal:3200,chg:+320},
  {name:'Onion',cat:'Vegetable',mandi:'Pune',min:2300,max:4200,modal:3300,chg:+340},
  {name:'Onion',cat:'Vegetable',mandi:'Nagpur',min:2100,max:3800,modal:3000,chg:+280},
  {name:'Onion',cat:'Vegetable',mandi:'Aurangabad',min:2000,max:3700,modal:2900,chg:+260},
  {name:'Onion',cat:'Vegetable',mandi:'Solapur',min:2150,max:3900,modal:3100,chg:+300},
  {name:'Onion',cat:'Vegetable',mandi:'Kolhapur',min:2400,max:4300,modal:3400,chg:+360},
  {name:'Onion',cat:'Vegetable',mandi:'Azadpur',min:2500,max:4500,modal:3600,chg:+400},
  {name:'Onion',cat:'Vegetable',mandi:'Indore',min:2000,max:3600,modal:2900,chg:+260},
  {name:'Potato',cat:'Vegetable',mandi:'Pune',min:1400,max:2400,modal:1900,chg:-80},
  {name:'Potato',cat:'Vegetable',mandi:'Nashik',min:1300,max:2300,modal:1800,chg:-90},
  {name:'Potato',cat:'Vegetable',mandi:'Nagpur',min:1350,max:2350,modal:1850,chg:-70},
  {name:'Potato',cat:'Vegetable',mandi:'Kolhapur',min:1500,max:2500,modal:2000,chg:-60},
  {name:'Potato',cat:'Vegetable',mandi:'Azadpur',min:1200,max:2200,modal:1700,chg:-110},
  {name:'Potato',cat:'Vegetable',mandi:'Amritsar',min:1100,max:2000,modal:1600,chg:-120},
  {name:'Cauliflower',cat:'Vegetable',mandi:'Pune',min:1200,max:2800,modal:2200,chg:+120},
  {name:'Cauliflower',cat:'Vegetable',mandi:'Nashik',min:1100,max:2600,modal:2100,chg:+100},
  {name:'Cauliflower',cat:'Vegetable',mandi:'Nagpur',min:1000,max:2500,modal:2000,chg:+90},
  {name:'Cauliflower',cat:'Vegetable',mandi:'Azadpur',min:1400,max:3000,modal:2400,chg:+160},
  {name:'Cabbage',cat:'Vegetable',mandi:'Pune',min:800,max:1600,modal:1200,chg:0},
  {name:'Cabbage',cat:'Vegetable',mandi:'Nashik',min:700,max:1500,modal:1100,chg:-50},
  {name:'Carrot',cat:'Vegetable',mandi:'Pune',min:1800,max:3200,modal:2600,chg:-160},
  {name:'Carrot',cat:'Vegetable',mandi:'Nashik',min:1700,max:3000,modal:2400,chg:-180},
  {name:'Carrot',cat:'Vegetable',mandi:'Ahmednagar',min:1900,max:3300,modal:2700,chg:-140},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Kolhapur',min:3000,max:5600,modal:4400,chg:+400},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Pune',min:2800,max:5400,modal:4200,chg:+360},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Nashik',min:2600,max:5200,modal:4000,chg:+320},
  {name:'Green Chilli',cat:'Vegetable',mandi:'Azadpur',min:3200,max:6000,modal:4700,chg:+450},
  {name:'Garlic',cat:'Vegetable',mandi:'Solapur',min:6000,max:10000,modal:8000,chg:+600},
  {name:'Garlic',cat:'Vegetable',mandi:'Nashik',min:5800,max:9800,modal:7800,chg:+560},
  {name:'Garlic',cat:'Vegetable',mandi:'Pune',min:6200,max:10200,modal:8200,chg:+640},
  {name:'Garlic',cat:'Vegetable',mandi:'Azadpur',min:6500,max:11000,modal:8700,chg:+720},
  {name:'Brinjal',cat:'Vegetable',mandi:'Pune',min:800,max:2000,modal:1400,chg:+80},
  {name:'Brinjal',cat:'Vegetable',mandi:'Aurangabad',min:700,max:1800,modal:1300,chg:+60},
  {name:'Lady Finger',cat:'Vegetable',mandi:'Jalgaon',min:1500,max:3000,modal:2200,chg:+200},
  {name:'Lady Finger',cat:'Vegetable',mandi:'Pune',min:1600,max:3200,modal:2400,chg:+220},
  {name:'Capsicum',cat:'Vegetable',mandi:'Nashik',min:2000,max:4000,modal:3000,chg:+300},
  {name:'Capsicum',cat:'Vegetable',mandi:'Pune',min:2200,max:4200,modal:3200,chg:+330},
  {name:'Cucumber',cat:'Vegetable',mandi:'Pune',min:600,max:1400,modal:1000,chg:+50},
  {name:'Green Peas',cat:'Vegetable',mandi:'Nashik',min:2500,max:5000,modal:3800,chg:+400},
  {name:'Sweet Corn',cat:'Vegetable',mandi:'Nashik',min:1200,max:2400,modal:1800,chg:+120},
  {name:'Mango',cat:'Fruit',mandi:'Ratnagiri',min:8000,max:14000,modal:11000,chg:+1200},
  {name:'Mango',cat:'Fruit',mandi:'Pune',min:7000,max:13000,modal:10000,chg:+1000},
  {name:'Mango',cat:'Fruit',mandi:'Nashik',min:6500,max:12000,modal:9500,chg:+900},
  {name:'Banana',cat:'Fruit',mandi:'Jalgaon',min:1600,max:3200,modal:2400,chg:+200},
  {name:'Banana',cat:'Fruit',mandi:'Pune',min:1700,max:3400,modal:2500,chg:+220},
  {name:'Grapes',cat:'Fruit',mandi:'Nashik',min:4000,max:7000,modal:5500,chg:+300},
  {name:'Grapes',cat:'Fruit',mandi:'Pune',min:4200,max:7200,modal:5700,chg:+340},
  {name:'Pomegranate',cat:'Fruit',mandi:'Solapur',min:5000,max:9000,modal:7000,chg:+600},
  {name:'Pomegranate',cat:'Fruit',mandi:'Pune',min:5200,max:9200,modal:7200,chg:+640},
  {name:'Orange (Nagpur)',cat:'Fruit',mandi:'Nagpur',min:3000,max:6000,modal:4500,chg:+350},
  {name:'Watermelon',cat:'Fruit',mandi:'Nashik',min:600,max:1400,modal:1000,chg:-120},
  {name:'Papaya',cat:'Fruit',mandi:'Aurangabad',min:1000,max:2500,modal:1800,chg:+150},
  {name:'Lemon',cat:'Fruit',mandi:'Aurangabad',min:2000,max:5000,modal:3500,chg:+300},
  {name:'Wheat',cat:'Grain',mandi:'Aurangabad',min:1800,max:2400,modal:2100,chg:0},
  {name:'Wheat',cat:'Grain',mandi:'Nashik',min:1750,max:2350,modal:2050,chg:-20},
  {name:'Wheat',cat:'Grain',mandi:'Pune',min:1850,max:2450,modal:2150,chg:+20},
  {name:'Basmati Rice',cat:'Grain',mandi:'Nagpur',min:5500,max:8000,modal:6800,chg:+200},
  {name:'Basmati Rice',cat:'Grain',mandi:'Pune',min:5700,max:8200,modal:7000,chg:+240},
  {name:'Jowar',cat:'Grain',mandi:'Solapur',min:2000,max:3000,modal:2500,chg:+80},
  {name:'Maize',cat:'Grain',mandi:'Ahmednagar',min:1400,max:2000,modal:1700,chg:-100},
  {name:'Soybean',cat:'Grain',mandi:'Latur',min:3800,max:5000,modal:4400,chg:+200},
  {name:'Ragi',cat:'Grain',mandi:'Satara',min:2500,max:3800,modal:3200,chg:+120},
  {name:'Tur Dal',cat:'Pulse',mandi:'Latur',min:7000,max:10000,modal:8500,chg:+400},
  {name:'Tur Dal',cat:'Pulse',mandi:'Pune',min:7200,max:10200,modal:8700,chg:+440},
  {name:'Moong Dal',cat:'Pulse',mandi:'Nagpur',min:7000,max:9500,modal:8200,chg:+200},
  {name:'Moong Dal',cat:'Pulse',mandi:'Pune',min:7200,max:9700,modal:8400,chg:+240},
  {name:'Chana',cat:'Pulse',mandi:'Latur',min:5500,max:7500,modal:6500,chg:+400},
  {name:'Chana',cat:'Pulse',mandi:'Nagpur',min:5450,max:7450,modal:6450,chg:+390},
  {name:'Urad Dal',cat:'Pulse',mandi:'Nagpur',min:7500,max:9800,modal:8700,chg:+150},
  {name:'Masoor Dal',cat:'Pulse',mandi:'Pune',min:6500,max:8500,modal:7500,chg:+200},
  {name:'Turmeric',cat:'Spice',mandi:'Sangli',min:7000,max:11000,modal:9000,chg:+800},
  {name:'Turmeric',cat:'Spice',mandi:'Pune',min:7200,max:11200,modal:9200,chg:+840},
  {name:'Black Pepper',cat:'Spice',mandi:'Ratnagiri',min:40000,max:52000,modal:46000,chg:+1200},
  {name:'Red Chilli',cat:'Spice',mandi:'Kolhapur',min:8000,max:14000,modal:11000,chg:+800},
  {name:'Coriander',cat:'Spice',mandi:'Latur',min:5000,max:7500,modal:6500,chg:+300},
  {name:'Cumin (Jeera)',cat:'Spice',mandi:'Pune',min:12000,max:18000,modal:15000,chg:+600},
  {name:'Cashew',cat:'Dry Fruit',mandi:'Ratnagiri',min:60000,max:90000,modal:75000,chg:+2000},
  {name:'Cashew',cat:'Dry Fruit',mandi:'Pune',min:62000,max:92000,modal:77000,chg:+2200},
  {name:'Peanuts',cat:'Dry Fruit',mandi:'Akola',min:5000,max:7500,modal:6200,chg:+300},
  {name:'Raisins',cat:'Dry Fruit',mandi:'Nashik',min:15000,max:30000,modal:22000,chg:+800},
];

/* ══════════════════════════════════════════
   STATE & API
══════════════════════════════════════════ */
const API_ORIGIN = 'http://127.0.0.1:5000';
const API_BASE   = API_ORIGIN + '/api';
let authToken    = localStorage.getItem('am_token') || '';

async function apiFetch(path, {method='GET', body, headers={}} = {}) {
  const opts = { method, headers: { 'Content-Type': 'application/json', ...headers } };
  if (authToken) opts.headers['Authorization'] = 'Bearer ' + authToken;
  if (body !== undefined) opts.body = JSON.stringify(body);
  const res = await fetch(API_BASE + path, opts);
  const txt = await res.text();
  let data = null;
  try { data = txt ? JSON.parse(txt) : null; } catch { data = txt; }
  if (!res.ok) { throw new Error((data && data.error) ? data.error : 'http_' + res.status); }
  return data;
}

async function backendPull() {
  const storedUser = localStorage.getItem('am_user');
  if (storedUser && authToken) {
    try { currentUser = JSON.parse(storedUser); } catch(e) {}
  }
}
let _syncTimer = null;
function scheduleSync() {
  // Backend /sync route not available — disabled
}

let currentUser   = JSON.parse(localStorage.getItem('am_user')  || 'null');
let cart          = JSON.parse(localStorage.getItem('am_cart')   || '[]');
let wishlist      = JSON.parse(localStorage.getItem('am_wishlist')|| '[]');
let orders        = JSON.parse(localStorage.getItem('am_orders') || '[]');
let notifications = JSON.parse(localStorage.getItem('am_notifs') || '[]');
let myProducts    = JSON.parse(localStorage.getItem('am_myprods')|| '[]');
let sellerOrders  = JSON.parse(localStorage.getItem('am_seller_orders') || '[]');
let activeCat     = '';
let selectedRole  = 'farmer';
let currentPage   = 'home';

/* ── Payment flow state ── */
let _pendingOrderData  = null;
let _otpResendTimer    = null;

function save(shouldSync = true) {
  localStorage.setItem('am_cart',         JSON.stringify(cart));
  localStorage.setItem('am_wishlist',     JSON.stringify(wishlist));
  localStorage.setItem('am_orders',       JSON.stringify(orders));
  localStorage.setItem('am_notifs',       JSON.stringify(notifications));
  localStorage.setItem('am_myprods',      JSON.stringify(myProducts));
  localStorage.setItem('am_seller_orders',JSON.stringify(sellerOrders));
  if (shouldSync) scheduleSync();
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

/* ══════════════════════════════════════════
   TICKER
══════════════════════════════════════════ */
function buildTicker() {
  const src   = livePrices.length ? livePrices : BHAV_DATA.map(r => ({ name: r.name, currentModal: r.modal, chg: r.chg }));
  const items = src.slice(0,18).map(r => `${r.name}: ₹${(r.currentModal||r.modal).toLocaleString()}/q`);
  const txt   = items.join('   •   ') + '   •   ' + items.join('   •   ');
  document.getElementById('tickerTrack').innerHTML = `<span>${txt}</span>`;
}

/* ══════════════════════════════════════════
   LIVE PRICES BAR
══════════════════════════════════════════ */
let livePrices = [];

function initLivePrices() {
  livePrices = BHAV_DATA.map(r => ({
    name: r.name, cat: r.cat,
    baseModal: r.modal, currentModal: r.modal,
    baseMin: r.min,     currentMin: r.min,
    baseMax: r.max,     currentMax: r.max,
    chg: r.chg, lastUpdated: new Date()
  }));
  renderPricesBar();
  setInterval(fluctuatePrices, 30000);
}

function fluctuatePrices() {
  livePrices = livePrices.map(p => {
    const pct      = (Math.random() - 0.48) * 0.025;
    const newModal = Math.round(p.currentModal * (1 + pct));
    const diff     = newModal - p.currentModal;
    return { ...p, currentModal: newModal, currentMin: Math.round(p.currentMin*(1+pct*0.8)), currentMax: Math.round(p.currentMax*(1+pct*0.8)), chg: Math.round(diff), lastUpdated: new Date() };
  });
  PRODUCTS_DB.forEach(prod => {
    const pct = (Math.random() - 0.49) * 0.01;
    prod.price = Math.max(1, Math.round(prod.price * (1 + pct)));
  });
  renderPricesBar();
  if (currentPage === 'bhav')     renderBhav();
  if (currentPage === 'home')     buildBhavPreview();
  if (currentPage === 'products') renderProdGrid();
}

function renderPricesBar() {
  const scroll  = document.getElementById('pbScroll');
  const updated = document.getElementById('pbUpdated');
  if (!scroll) return;
  const html = livePrices.slice(0,20).map(p => `
    <div class="pb-item" onclick="goPage('bhav')">
      <span class="pi-name">${p.name}</span>
      <span class="pi-price">₹${p.currentModal.toLocaleString()}/q</span>
      <span class="pi-chg ${p.chg>0?'up':p.chg<0?'dn':'eq'}">${p.chg>0?'▲+'+p.chg:p.chg<0?'▼'+p.chg:'—'}</span>
    </div>`).join('');
  scroll.innerHTML = html + html;
  const now = new Date();
  if (updated) updated.textContent = 'Updated ' + now.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
}

/* ══════════════════════════════════════════
   SIDEBAR
══════════════════════════════════════════ */
function buildSidebar() {
  const sb             = document.getElementById('sidebar');
  const unreadNotifs   = notifications.filter(n => !n.read).length;
  const incomingOrders = sellerOrders.filter(o => o.status === 'pending').length;

  if (!currentUser) {
    sb.innerHTML = `
      <div class="sb-user" onclick="openModal()">
        <div class="sb-avatar">?</div>
        <div><div class="sb-user-name">Guest User</div><div class="sb-user-role">Tap to Login / Register</div></div>
      </div>
      <div class="sb-login-cta">
        <p>Login to access orders, wishlist, and seller dashboard.</p>
        <button class="nav-btn nav-btn-green" style="width:100%;padding:10px;border-radius:8px;" onclick="openModal()">Login / Register Free</button>
      </div>
      <div class="sb-section">BROWSE</div>
      ${sidebarBrowseLinks()}`;
  } else {
    const initials = currentUser.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
    sb.innerHTML = `
      <div class="sb-user" onclick="goPage('profile')">
        <div class="sb-avatar">${initials}</div>
        <div><div class="sb-user-name">${currentUser.name}</div>
        <div class="sb-user-role">${currentUser.role==='farmer'?'👨‍🌾 Farmer':'🏪 Buyer'} · ${currentUser.state}</div></div>
      </div>
      <div class="sb-section">ACCOUNT</div>
      <div class="sb-item" onclick="goPage('profile')"><span class="sb-icon">👤</span> My Profile</div>
      <div class="sb-item" onclick="goPage('orders')"><span class="sb-icon">📦</span> My Orders ${orders.length?`<span class="sb-badge green">${orders.length}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('cart')"><span class="sb-icon">🛒</span> My Cart ${cart.length?`<span class="sb-badge">${cart.reduce((a,c)=>a+c.qty,0)}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('wishlist')"><span class="sb-icon">❤️</span> Wishlist ${wishlist.length?`<span class="sb-badge green">${wishlist.length}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('notifications')"><span class="sb-icon">🔔</span> Notifications ${unreadNotifs?`<span class="sb-badge">${unreadNotifs}</span>`:''}</div>
      <div class="sb-item" onclick="goPage('messages')"><span class="sb-icon">💬</span> Messages</div>
      <div class="sb-item" onclick="goPage('dashboard')"><span class="sb-icon">📈</span> Dashboard</div>
      <div class="sb-item" onclick="goPage('settings')"><span class="sb-icon">⚙️</span> Settings</div>
      <div class="sb-divider"></div>
      ${currentUser.role==='farmer'?`
        <div class="sb-section">SELLER TOOLS</div>
        <div class="sb-item" onclick="goPage('add-product')"><span class="sb-icon">➕</span> Add Product</div>
        <div class="sb-item" onclick="goPage('my-products')"><span class="sb-icon">🌾</span> My Products ${myProducts.length?`<span class="sb-badge green">${myProducts.length}</span>`:''}</div>
        <div class="sb-item" onclick="goPage('seller-orders')"><span class="sb-icon">📬</span> Incoming Orders ${incomingOrders?`<span class="sb-badge">${incomingOrders}</span>`:''}</div>
        <div class="sb-divider"></div>`:''}
      <div class="sb-section">BROWSE</div>
      ${sidebarBrowseLinks()}
      <div class="sb-divider"></div>
      <div class="sb-item" onclick="doLogout()" style="color:var(--red);"><span class="sb-icon">🚪</span> Logout</div>`;
  }
}

function sidebarBrowseLinks() {
  const allCount = PRODUCTS_DB.length + myProducts.length;
  return `
    <div class="sb-item" onclick="goPage('home')"><span class="sb-icon">🏠</span> Home</div>
    <div class="sb-item" onclick="filterByCat('',null)"><span class="sb-icon">🏪</span> All Products <span class="sb-badge green">${allCount}</span></div>
    <div class="sb-item" onclick="goPage('bhav')"><span class="sb-icon">📊</span> Mandi Bhav</div>
    <div class="sb-divider"></div>
    <div class="sb-section">SHOP BY CATEGORY</div>
    ${CATEGORIES.map(c => {
      const cnt = [...PRODUCTS_DB,...myProducts].filter(p => p.cat === c.key).length;
      return `<div class="sb-cat-item" onclick="filterByCat('${c.key}',null)"><span>${c.emoji}</span>${c.name}<span class="sb-cat-count">${cnt}</span></div>`;
    }).join('')}
    <div class="sb-divider"></div>
    <div class="sb-item" onclick="goPage('add-product')"><span class="sb-icon">➕</span> Sell on AgriMandi</div>
    <div class="sb-item" onclick="showNotif('📱 App coming soon on Play Store!')"><span class="sb-icon">📱</span> Download App</div>`;
}

/* ══════════════════════════════════════════
   HOME PAGE
══════════════════════════════════════════ */
function buildHomeCatCards() {
  document.getElementById('homeCatCards').innerHTML = CATEGORIES.map(c => `
    <div class="cat-card" onclick="filterByCat('${c.key}',this)">
      <span class="cc-emoji">${c.emoji}</span>
      <div class="cc-name">${c.name}</div>
      <div class="cc-count">${c.count} listings</div>
    </div>`).join('');
}

function buildHomeProdGrid() {
  const recent = [...PRODUCTS_DB].sort((a,b) => new Date(b.dateAdded) - new Date(a.dateAdded)).slice(0,8);
  document.getElementById('homeProdGrid').innerHTML = recent.map(p => prodCard(p)).join('');
}

function buildBhavPreview() {
  const src     = livePrices.length ? BHAV_DATA.map((r,i) => { const lp = livePrices[i]||r; return {...r, min:lp.currentMin||r.min, max:lp.currentMax||r.max, modal:lp.currentModal||r.modal, chg:lp.chg||r.chg}; }) : BHAV_DATA;
  const preview = src.slice(0,10);
  const now     = new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
  document.getElementById('homeBhavPreview').innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
      <span style="font-size:.76rem;color:var(--sub);">Prices auto-refresh every 30 seconds</span>
      <span style="font-size:.74rem;font-weight:700;color:var(--g2);">🟢 Last updated: ${now}</span>
    </div>
    <div class="bhav-wrap"><div class="bhav-table-scroll"><table class="bhav-table">
      <thead><tr><th>Commodity</th><th>Mandi</th><th>Min ₹/q</th><th>Max ₹/q</th><th>Modal ₹/q</th><th>Change</th></tr></thead>
      <tbody>${preview.map(r => `<tr>
        <td><strong>${r.name}</strong></td><td>${r.mandi}</td>
        <td class="price-cell">₹${r.min.toLocaleString()}</td>
        <td class="price-cell">₹${r.max.toLocaleString()}</td>
        <td class="price-cell">₹${r.modal.toLocaleString()}</td>
        <td class="${r.chg>0?'chg-up':r.chg<0?'chg-dn':'chg-eq'}">${r.chg>0?'▲ +'+r.chg:r.chg<0?'▼ '+Math.abs(r.chg):'—'}</td>
      </tr>`).join('')}</tbody>
    </table></div></div>`;
}

/* ══════════════════════════════════════════
   PRODUCT CARD
══════════════════════════════════════════ */
function prodCard(p) {
  const isFav = wishlist.some(w => w.id === p.id);
  return `
    <div class="prod-card" onclick="openProduct(${p.id})"
      style="background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.07);cursor:pointer;display:flex;flex-direction:column;">
      <div style="position:relative;width:100%;height:160px;overflow:hidden;flex-shrink:0;">
        <img src="${getProductImage(p.name, p.cat)}" alt="${p.name}"
          style="width:100%;height:100%;object-fit:cover;display:block;"
          onerror="this.src='https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400';" />
        <div style="position:absolute;bottom:8px;left:8px;background:${p.organic?'#fef9c3':'#f0fdf4'};color:${p.organic?'#713f12':'#166634'};padding:3px 10px;border-radius:20px;font-size:.72rem;font-weight:600;">
          ${p.organic ? '🌱 Organic' : '🌿 Fresh'}
        </div>
        <button onclick="event.stopPropagation();toggleWish(event,${p.id})"
          style="position:absolute;top:8px;right:8px;background:rgba(255,255,255,.85);border:none;border-radius:50%;width:32px;height:32px;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,.15);">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="prod-body" style="padding:14px;flex:1;display:flex;flex-direction:column;gap:4px;">
        <div class="prod-name" style="font-weight:700;font-size:.95rem;">${p.name}</div>
        <div class="prod-farmer" style="font-size:.8rem;color:#555;">👨‍🌾 ${p.farmer}</div>
        <div class="prod-loc" style="font-size:.78rem;color:#888;">📍 ${p.loc}, ${p.state}</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;">
          <span class="q-tag">${p.grade}</span>
          <span class="q-tag">Min ${p.minOrder}kg</span>
          ${p.organic ? '<span class="q-tag" style="background:#fef9c3;color:#713f12;">🌱 Organic</span>' : ''}
        </div>
        <div class="prod-footer" style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:10px;">
          <div>
            <div class="prod-price" style="font-size:1.1rem;font-weight:800;color:var(--g1);">₹${p.price}<small style="font-size:.72rem;color:#888;font-weight:400;">/kg</small></div>
            <div style="font-size:.75rem;color:#aaa;">${p.qty}kg avail.</div>
          </div>
          <button onclick="event.stopPropagation();addToCart(${p.id})"
            style="background:var(--g2);color:#fff;border:none;padding:8px 16px;border-radius:20px;cursor:pointer;font-weight:600;font-size:.85rem;">
            + Cart
          </button>
        </div>
      </div>
    </div>`;
}

/* ══════════════════════════════════════════
   PRODUCTS PAGE
══════════════════════════════════════════ */
function filterByCat(cat, el) {
  activeCat = cat;
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  if (el && el.classList.contains('cat-pill')) el.classList.add('active');
  goPage('products');
  document.getElementById('prodPageTitle').textContent = cat || 'All Products';
  document.getElementById('prodPageSub').textContent   = cat ? `Fresh ${cat} from verified farmers` : 'All categories — browse fresh produce';
  document.getElementById('prodSearchInput').value     = '';
  renderProdGrid();
}

function renderProdGrid() {
  let data   = [...PRODUCTS_DB, ...myProducts];
  const search = document.getElementById('prodSearchInput')?.value.toLowerCase() || '';
  const state  = document.getElementById('prodStateFilter')?.value || '';
  const sort   = document.getElementById('prodSortFilter')?.value  || '';
  if (activeCat) data = data.filter(p => p.cat === activeCat);
  if (search)    data = data.filter(p =>
    p.name.toLowerCase().includes(search) || p.farmer.toLowerCase().includes(search) ||
    p.loc.toLowerCase().includes(search)  || (p.state||'').toLowerCase().includes(search) ||
    (p.cat||'').toLowerCase().includes(search) || (p.desc||'').toLowerCase().includes(search) ||
    (p.grade||'').toLowerCase().includes(search));
  if (state) data = data.filter(p => (p.state||'').toLowerCase().includes(state.toLowerCase()));
  if (sort === 'priceasc')  data.sort((a,b) => a.price - b.price);
  if (sort === 'pricedesc') data.sort((a,b) => b.price - a.price);
  if (sort === 'name')      data.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === 'newest')    data.sort((a,b) => new Date(b.dateAdded) - new Date(a.dateAdded));
  document.getElementById('prodResultCount').textContent = `${data.length} product${data.length!==1?'s':''} found`;
  const grid = document.getElementById('prodGrid');
  if (!data.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--sub);"><div style="font-size:3rem;">🔍</div><p style="margin-top:12px;">No products found. Try different filters.</p></div>`;
    return;
  }
  grid.innerHTML = data.map(p => prodCard(p)).join('');
}

/* ══════════════════════════════════════════
   PRODUCT DETAIL PAGE
══════════════════════════════════════════ */
function openProduct(id) {
  const p = [...PRODUCTS_DB,...myProducts].find(x => x.id === id);
  if (!p) return;
  const related = [...PRODUCTS_DB,...myProducts].filter(x => x.id !== id && x.cat === p.cat && x.name.toLowerCase().includes(p.name.split(' ').slice(-1)[0].toLowerCase()));
  const stars   = '★'.repeat(Math.floor(p.rating)) + '☆'.repeat(5 - Math.floor(p.rating));
  document.getElementById('productDetailContent').innerHTML = `
    <div style="margin-bottom:12px;"><span style="font-size:.82rem;color:var(--sub);cursor:pointer;" onclick="history.back()">← Back</span></div>
    <div class="pd-layout">
      <div class="pd-img-area" style="overflow:hidden;border-radius:16px;height:250px;display:flex;align-items:center;justify-content:center;background:#f0fdf4;">
        <img src="${getProductImage(p.name, p.cat)}" alt="${p.name}"
          style="width:100%;height:100%;object-fit:cover;"
          onerror="this.style.display='none';this.nextElementSibling.style.display='block';" />
        <span style="font-size:5rem;display:none;">${p.emoji}</span>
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
          <button class="fl-btn fl-btn-view" style="margin-left:auto;font-size:.75rem;" onclick="openMessaging('${p.farmerId}','${p.farmer}')">💬 Contact</button>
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
    ${related.length ? `
    <div class="section-header" style="margin-top:24px;margin-bottom:14px;">
      <div><div class="section-title">🏪 Other Farmers Selling ${p.name.split(' ').slice(-1)[0]}</div>
      <div class="section-sub">Compare prices and quality from multiple sellers</div></div>
    </div>
    <div>${related.map(r => `
      <div class="farmer-listing"><div class="fl-main">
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
      </div></div>`).join('')}</div>` : ''}`;
  goPage('product-detail');
  window._pdProduct = p;
  window._pdQty     = 1;
}

function changePDQty(d) {
  const p = window._pdProduct;
  if (!p) return;
  window._pdQty = Math.max(p.minOrder || 1, (window._pdQty || 1) + d);
  document.getElementById('pdQty').textContent  = window._pdQty;
  document.getElementById('pdTotal').textContent = '₹' + (p.price * window._pdQty).toLocaleString();
}

/* ══════════════════════════════════════════
   SEARCH
══════════════════════════════════════════ */
function navSearchFn(val) {
  activeCat = '';
  goPage('products');
  const inp = document.getElementById('prodSearchInput');
  if (inp) inp.value = val;
  document.getElementById('prodPageTitle').textContent = val ? `Search: "${val}"` : 'All Products';
  document.getElementById('prodPageSub').textContent   = val ? 'Matching products from farmers & wholesalers across India' : 'Browse fresh produce from verified farmers';
  renderProdGrid();
}
function doSearch() { navSearchFn(document.getElementById('navSearch').value.trim()); }

/* ══════════════════════════════════════════
   CART
══════════════════════════════════════════ */
function addToCart(pid) {
  if (!currentUser) { openModal(); showNotif('⚠️ Please login to add items to cart'); return; }
  const p  = [...PRODUCTS_DB,...myProducts].find(x => x.id === pid);
  if (!p) return;
  const ex = cart.find(c => c.id === pid);
  if (ex) ex.qty = Math.min(ex.qty + 1, p.qty);
  else cart.push({ id: pid, qty: 1 });
  save(); updateCartDot(); buildSidebar();
  showNotif(`✅ ${p.name} added to cart!`);
}

function updateCartDot() {
  const total    = cart.reduce((a,c) => a + c.qty, 0);
  const dot      = document.getElementById('cartDot');
  const mbnBadge = document.getElementById('mbnCartBadge');
  if (dot) dot.textContent = total;
  if (mbnBadge) { mbnBadge.textContent = total; mbnBadge.style.display = total > 0 ? 'flex' : 'none'; }
}

function renderCart() {
  const all     = [...PRODUCTS_DB,...myProducts];
  const sub     = document.getElementById('cartSubtitle');
  const content = document.getElementById('cartContent');
  const total   = cart.reduce((a,c) => a + c.qty, 0);
  if (sub) sub.textContent = `${total} item${total!==1?'s':''}`;
  if (!cart.length) {
    content.innerHTML = `<div class="empty-cart"><div class="ec-icon">🛒</div><p>Your cart is empty.</p><button class="nav-btn nav-btn-green" style="margin-top:16px;padding:11px 24px;" onclick="goPage('products')">Start Shopping</button></div>`;
    return;
  }
  const subtotal = cart.reduce((a,c) => { const p = all.find(x => x.id === c.id); return a + (p ? p.price * c.qty : 0); }, 0);
  content.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items-list">
        ${cart.map((c,i) => {
          const p = all.find(x => x.id === c.id); if (!p) return '';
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
        }).join('')}
      </div>
      <div class="order-summary">
        <div class="os-title">Order Summary</div>
        <div class="os-row"><span>Subtotal (${total} items)</span><strong>₹${subtotal.toLocaleString()}</strong></div>
        <div class="os-row"><span>Delivery</span><strong>₹49</strong></div>
        <div class="os-row"><span>Platform Fee</span><strong style="color:var(--g2);">₹0 (Free!)</strong></div>
        <div class="coupon-row">
          <input id="couponInput" placeholder="Coupon code"/>
          <button onclick="applyCoupon()">Apply</button>
        </div>
        <div class="os-divider"></div>
        <div class="os-total"><span>Total Payable</span><span>₹${(subtotal+49).toLocaleString()}</span></div>
        <button class="checkout-btn" onclick="openCheckout()">Proceed to Checkout →</button>
        <p style="text-align:center;font-size:.72rem;color:var(--sub);margin-top:10px;">🔒 Secure · Direct from farmer</p>
      </div>
    </div>`;
}

function cartQty(idx, d) {
  cart[idx].qty += d;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  save(); updateCartDot(); buildSidebar(); renderCart();
}
function removeCart(idx) {
  cart.splice(idx, 1);
  save(); updateCartDot(); buildSidebar(); renderCart();
  showNotif('🗑️ Item removed');
}
function applyCoupon() { showNotif('❌ Coupon not valid or expired.'); }
/* ══════════════════════════════════════════
   MESSAGING FEATURE
══════════════════════════════════════════ */
/* ══════════════════════════════════════════
   MESSAGING FEATURE — Full Implementation
   Replace your existing renderAllMessages()
   and openMessaging() with this complete version
══════════════════════════════════════════ */

let _messages = JSON.parse(localStorage.getItem('am_messages') || '{}');
let _contacts = JSON.parse(localStorage.getItem('am_contacts') || '[]');

/* ── Open a chat with a specific person ── */
function openMessaging(userId, userName, userPhone) {
  if (!currentUser) { openModal(); showNotif('⚠️ Please login to message'); return; }

  // Save contact if new
  if (userId && userName) {
    const exists = _contacts.find(c => c.id === userId);
    if (!exists) {
      _contacts.push({ id: userId, name: userName, phone: userPhone || '—', type: 'farmer' });
      localStorage.setItem('am_contacts', JSON.stringify(_contacts));
    }
  }

  if (!document.getElementById('msgModal')) {
    const wrap = document.createElement('div');
    wrap.id = 'msgModal';
    wrap.className = 'modal-overlay';
    wrap.style.display = 'none';
    wrap.onclick = (e) => { if (e.target === wrap) closeMsgModal(); };
    wrap.innerHTML = `
      <div class="modal-box" style="width:520px;max-height:90vh;display:flex;flex-direction:column;padding:0;overflow:hidden;" onclick="event.stopPropagation()">
        <!-- Header -->
        <div id="msgHeader" style="padding:16px 20px;border-bottom:1px solid var(--border);background:#f8fdf8;flex-shrink:0;"></div>
        <!-- Chat tabs -->
        <div id="msgTabs" style="display:flex;gap:0;border-bottom:1px solid var(--border);flex-shrink:0;"></div>
        <!-- Messages list -->
        <div id="msgList" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding:16px;min-height:250px;max-height:380px;background:#fafafa;"></div>
        <!-- Product negotiation bar (shown when in negotiation mode) -->
        <div id="msgNegBar" style="display:none;background:#fff3cd;padding:10px 16px;font-size:.8rem;border-top:1px solid #ffd;flex-shrink:0;">
          <strong>💰 Price Negotiation Active</strong> · <span id="msgNegProduct"></span>
          <span style="float:right;cursor:pointer;color:var(--g2);" onclick="closeNegotiation()">✕ End</span>
        </div>
        <!-- Input area -->
        <div style="padding:12px 16px;border-top:1px solid var(--border);background:#fff;flex-shrink:0;">
          <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
            <button onclick="triggerImgUpload()" title="Send Image"
              style="background:#f0f0f0;border:none;border-radius:8px;width:36px;height:36px;cursor:pointer;font-size:1rem;flex-shrink:0;">🖼️</button>
            <button onclick="startVoiceMsg()" title="Voice Message" id="voiceBtn"
              style="background:#f0f0f0;border:none;border-radius:8px;width:36px;height:36px;cursor:pointer;font-size:1rem;flex-shrink:0;">🎤</button>
            <button onclick="openNegotiationPanel()" title="Price Negotiation"
              style="background:#f0f0f0;border:none;border-radius:8px;width:36px;height:36px;cursor:pointer;font-size:1rem;flex-shrink:0;">💰</button>
            <input type="file" id="imgFileInput" accept="image/*" style="display:none;" onchange="sendImageMsg(this)"/>
          </div>
          <div style="display:flex;gap:8px;">
            <input id="msgInput" placeholder="Type a message..." class="co-input" style="flex:1;"
              onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendMessage();}"/>
            <button onclick="sendMessage()"
              style="background:var(--g2);color:#fff;border:none;padding:11px 18px;border-radius:10px;font-weight:700;cursor:pointer;white-space:nowrap;flex-shrink:0;">
              Send ➤
            </button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(wrap);
  }

  window._currentChatId   = userId;
  window._currentChatName = userName;
  window._isRecording     = false;

  document.getElementById('msgHeader').innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;">
      <div style="width:44px;height:44px;border-radius:50%;background:var(--g2);color:#fff;display:flex;align-items:center;justify-content:center;font-size:1rem;font-weight:700;flex-shrink:0;">
        ${(userName||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}
      </div>
      <div style="flex:1;">
        <div style="font-weight:700;font-size:.95rem;">${userName || 'Unknown'}</div>
        <div style="font-size:.75rem;color:var(--sub);">🟢 Online · Farmer on AgriMandi</div>
      </div>
      <button onclick="closeMsgModal()" style="background:none;border:none;font-size:1.3rem;cursor:pointer;color:#999;">✕</button>
    </div>`;

  document.getElementById('msgTabs').innerHTML = `
    <button onclick="setMsgTab('chat')" id="tab-chat"
      style="flex:1;padding:10px;border:none;background:var(--g2);color:#fff;cursor:pointer;font-size:.82rem;font-weight:600;">
      💬 Chat
    </button>
    <button onclick="setMsgTab('negotiate')" id="tab-negotiate"
      style="flex:1;padding:10px;border:none;background:#f0f0f0;color:#555;cursor:pointer;font-size:.82rem;font-weight:600;">
      💰 Negotiate Price
    </button>
    <button onclick="setMsgTab('products')" id="tab-products"
      style="flex:1;padding:10px;border:none;background:#f0f0f0;color:#555;cursor:pointer;font-size:.82rem;font-weight:600;">
      🛒 Their Products
    </button>`;

  setMsgTab('chat');
  renderMessages(userId);
  document.getElementById('msgModal').style.display = 'flex';
  setTimeout(() => document.getElementById('msgInput')?.focus(), 100);
}

function setMsgTab(tab) {
  ['chat','negotiate','products'].forEach(t => {
    const btn = document.getElementById('tab-' + t);
    if (btn) { btn.style.background = t === tab ? 'var(--g2)' : '#f0f0f0'; btn.style.color = t === tab ? '#fff' : '#555'; }
  });
  const chatId = window._currentChatId;
  if (tab === 'chat') {
    renderMessages(chatId);
  } else if (tab === 'negotiate') {
    renderNegotiationTab(chatId);
  } else if (tab === 'products') {
    renderFarmerProductsTab(chatId);
  }
}

function renderNegotiationTab(chatId) {
  const list = document.getElementById('msgList');
  const history = (_messages[chatId] || []).filter(m => m.type === 'negotiation');
  list.innerHTML = `
    <div style="padding:8px 0;">
      <div style="font-weight:700;font-size:.9rem;margin-bottom:12px;">💰 Price Negotiation</div>
      <div style="background:#f0fdf4;border-radius:12px;padding:14px;margin-bottom:12px;">
        <div style="font-size:.82rem;color:#555;margin-bottom:8px;">Make an offer on a product:</div>
        <input id="negProduct" class="co-input" placeholder="Product name (e.g. Fresh Tomatoes)" style="margin-bottom:8px;"/>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
          <input id="negQty" class="co-input" placeholder="Quantity (kg)"/>
          <input id="negPrice" class="co-input" placeholder="Your offer price ₹/kg"/>
        </div>
        <textarea id="negNote" class="co-input" placeholder="Add a note (optional)..." rows="2" style="resize:none;margin-bottom:8px;"></textarea>
        <button onclick="sendNegotiation()" style="width:100%;background:var(--g2);color:#fff;border:none;padding:10px;border-radius:10px;font-weight:700;cursor:pointer;">
          Send Price Offer 💰
        </button>
      </div>
      ${history.length ? `<div style="font-weight:600;font-size:.82rem;margin-bottom:8px;color:var(--sub);">Negotiation History</div>
      ${history.map(m => `
        <div style="background:${m.from==='me'?'#dcfce7':'#fff'};border:1px solid #e0e0e0;border-radius:10px;padding:10px;margin-bottom:8px;font-size:.82rem;">
          <div style="font-weight:700;">${m.from==='me'?'Your Offer':'Their Response'} · ${m.time}</div>
          <div style="margin-top:4px;">${m.text}</div>
        </div>`).join('')}` : '<div style="color:var(--sub);font-size:.82rem;text-align:center;padding:20px;">No negotiations yet.</div>'}
    </div>`;
}

function renderFarmerProductsTab(chatId) {
  const list = document.getElementById('msgList');
  const farmerProds = [...PRODUCTS_DB, ...myProducts].filter(p => p.farmerId === chatId).slice(0, 10);
  list.innerHTML = `
    <div style="font-weight:700;font-size:.9rem;margin-bottom:12px;">🛒 Products from this Farmer</div>
    ${farmerProds.length ? farmerProds.map(p => `
      <div style="background:#fff;border:1px solid #e0e0e0;border-radius:10px;padding:12px;margin-bottom:8px;display:flex;gap:12px;align-items:center;">
        <div style="font-size:2rem;">${p.emoji}</div>
        <div style="flex:1;">
          <div style="font-weight:600;font-size:.88rem;">${p.name}</div>
          <div style="font-size:.76rem;color:var(--sub);">₹${p.price}/kg · ${p.qty}kg available</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;">
          <button onclick="addToCart(${p.id});showNotif('✅ Added!')" style="background:var(--g2);color:#fff;border:none;padding:5px 10px;border-radius:8px;cursor:pointer;font-size:.75rem;font-weight:600;">Add Cart</button>
          <button onclick="sendProductInquiry('${p.name}',${p.price})" style="background:#f0f0f0;border:none;padding:5px 10px;border-radius:8px;cursor:pointer;font-size:.75rem;">Inquire</button>
        </div>
      </div>`).join('') : '<div style="color:var(--sub);text-align:center;padding:30px;">No products found for this farmer.</div>'}`;
}

function sendNegotiation() {
  const product = document.getElementById('negProduct')?.value.trim();
  const qty     = document.getElementById('negQty')?.value.trim();
  const price   = document.getElementById('negPrice')?.value.trim();
  const note    = document.getElementById('negNote')?.value.trim();
  if (!product || !qty || !price) { showNotif('⚠️ Please fill product, quantity and price'); return; }
  const text = `💰 Price Offer: ${product} · ${qty}kg @ ₹${price}/kg${note ? ` · "${note}"` : ''}`;
  const chatId = window._currentChatId;
  if (!_messages[chatId]) _messages[chatId] = [];
  const now = new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
  _messages[chatId].push({ from:'me', text, time:now, type:'negotiation' });
  localStorage.setItem('am_messages', JSON.stringify(_messages));
  showNotif('💰 Price offer sent!');
  // Auto-response
  setTimeout(() => {
    const responses = [
      `Thank you for your offer on ${product}. Let me check the current rates.`,
      `For ${qty}kg of ${product}, I can offer ₹${Math.round(Number(price)*1.1)}/kg. Can we meet in the middle?`,
      `Your offer of ₹${price}/kg is noted. Minimum quantity for this price is ${qty}kg. Deal?`,
      `I appreciate the inquiry. Best I can do for ${product} is ₹${Math.round(Number(price)*1.05)}/kg for ${qty}kg.`,
    ];
    const reply = responses[Math.floor(Math.random() * responses.length)];
    _messages[chatId].push({ from:'farmer', text:reply, time:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}), type:'negotiation' });
    localStorage.setItem('am_messages', JSON.stringify(_messages));
    notifications.unshift({ id:'N-'+Date.now(), type:'message', icon:'💰', title:`Price response from ${window._currentChatName}`, msg:reply, time:new Date().toISOString(), read:false });
    save(); buildSidebar();
    if (document.getElementById('msgModal')?.style.display !== 'none') renderNegotiationTab(chatId);
  }, 2000);
  ['negProduct','negQty','negPrice','negNote'].forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
}

function sendProductInquiry(productName, price) {
  setMsgTab('chat');
  const input = document.getElementById('msgInput');
  if (input) input.value = `Hi, I am interested in ${productName} (₹${price}/kg). Is it available?`;
  input?.focus();
}

function triggerImgUpload() {
  document.getElementById('imgFileInput')?.click();
}

function sendImageMsg(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const chatId = window._currentChatId;
    if (!_messages[chatId]) _messages[chatId] = [];
    const now = new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
    _messages[chatId].push({ from:'me', text:'', image: e.target.result, time:now, type:'image' });
    localStorage.setItem('am_messages', JSON.stringify(_messages));
    renderMessages(chatId);
    showNotif('🖼️ Image sent!');
  };
  reader.readAsDataURL(file);
  input.value = '';
}

let _voiceChunks = [], _mediaRecorder = null;

function startVoiceMsg() {
  if (window._isRecording) {
    stopVoiceMsg(); return;
  }
  if (!navigator.mediaDevices) { showNotif('⚠️ Microphone not supported in this browser'); return; }
  navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
    _mediaRecorder = new MediaRecorder(stream);
    _voiceChunks = [];
    _mediaRecorder.ondataavailable = e => _voiceChunks.push(e.data);
    _mediaRecorder.onstop = () => {
      const blob = new Blob(_voiceChunks, { type: 'audio/webm' });
      const url  = URL.createObjectURL(blob);
      const chatId = window._currentChatId;
      if (!_messages[chatId]) _messages[chatId] = [];
      const now = new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
      _messages[chatId].push({ from:'me', text:'', audio: url, time:now, type:'audio' });
      localStorage.setItem('am_messages', JSON.stringify(_messages));
      renderMessages(chatId);
      showNotif('🎤 Voice message sent!');
      stream.getTracks().forEach(t => t.stop());
    };
    _mediaRecorder.start();
    window._isRecording = true;
    const btn = document.getElementById('voiceBtn');
    if (btn) { btn.textContent = '⏹️'; btn.style.background = '#fee2e2'; btn.title = 'Stop recording'; }
    showNotif('🔴 Recording... click ⏹️ to send');
  }).catch(() => showNotif('⚠️ Microphone access denied'));
}

function stopVoiceMsg() {
  if (_mediaRecorder && _mediaRecorder.state !== 'inactive') _mediaRecorder.stop();
  window._isRecording = false;
  const btn = document.getElementById('voiceBtn');
  if (btn) { btn.textContent = '🎤'; btn.style.background = '#f0f0f0'; btn.title = 'Voice Message'; }
}

function renderMessages(chatId) {
  const list = document.getElementById('msgList');
  if (!list) return;
  const msgs = _messages[chatId] || [];
  if (!msgs.length) {
    list.innerHTML = `<div style="text-align:center;color:var(--sub);font-size:.82rem;padding:30px;">No messages yet. Say hello! 👋</div>`;
    return;
  }
  list.innerHTML = msgs.filter(m => m.type !== 'negotiation').map(m => {
    const isMe = m.from === 'me';
    let content = '';
    if (m.type === 'image' && m.image) {
      content = `<img src="${m.image}" style="max-width:200px;max-height:160px;border-radius:8px;display:block;cursor:pointer;" onclick="window.open('${m.image}')"/>`;
    } else if (m.type === 'audio' && m.audio) {
      content = `<audio controls src="${m.audio}" style="max-width:200px;height:36px;"></audio>`;
    } else {
      content = `<div style="word-break:break-word;">${m.text}</div>`;
    }
    return `
      <div style="display:flex;justify-content:${isMe?'flex-end':'flex-start'};margin-bottom:2px;">
        <div style="max-width:78%;padding:9px 13px;
          border-radius:${isMe?'18px 18px 4px 18px':'18px 18px 18px 4px'};
          background:${isMe?'var(--g2)':'#fff'};
          color:${isMe?'#fff':'var(--text)'};
          font-size:.85rem;line-height:1.4;
          box-shadow:0 1px 4px rgba(0,0,0,.08);">
          ${content}
          <div style="font-size:.65rem;opacity:.7;margin-top:4px;text-align:right;">${m.time}</div>
        </div>
      </div>`;
  }).join('');
  list.scrollTop = list.scrollHeight;
}

function sendMessage() {
  const input  = document.getElementById('msgInput');
  const text   = input?.value.trim();
  if (!text) return;
  const chatId = window._currentChatId;
  if (!_messages[chatId]) _messages[chatId] = [];
  const now = new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
  _messages[chatId].push({ from:'me', text, time:now });
  localStorage.setItem('am_messages', JSON.stringify(_messages));
  input.value = '';
  renderMessages(chatId);
  setTimeout(() => {
    const replies = [
      'Hello! Yes, this product is available. 🌾',
      'Thank you for your interest! Minimum order is mentioned in the listing.',
      'We can arrange delivery. Please share your location.',
      'Quality is fresh and A-grade certified.',
      'Payment accepted via UPI or cash on delivery.',
      'Stock is available. When do you need it?',
      'Please call or message for bulk order pricing.',
      'We harvest twice a week. Fresh stock every Monday and Thursday.',
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    _messages[chatId].push({ from:'farmer', text:reply, time:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}) });
    localStorage.setItem('am_messages', JSON.stringify(_messages));
    renderMessages(chatId);
    notifications.unshift({ id:'N-'+Date.now(), type:'message', icon:'💬', title:`Message from ${window._currentChatName}`, msg:reply, time:new Date().toISOString(), read:false });
    save(); buildSidebar();
  }, 1500);
}

function closeMsgModal() {
  const m = document.getElementById('msgModal');
  if (m) m.style.display = 'none';
}

/* ── Messages Page (All Conversations + New Chat) ── */
function renderAllMessages() {
  const content = document.getElementById('messagesContent');
  if (!content) return;
  if (!currentUser) {
    content.innerHTML = `<div style="text-align:center;padding:60px;color:var(--sub);">
      <div style="font-size:3rem;">💬</div>
      <p style="margin-top:12px;">Please login to view messages.</p>
      <button class="nav-btn nav-btn-green" style="margin-top:14px;padding:11px 22px;" onclick="openModal()">Login</button>
    </div>`;
    return;
  }

  const chatIds  = Object.keys(_messages);
  const allConts = [..._contacts];

  content.innerHTML = `
    <div style="display:grid;grid-template-columns:320px 1fr;gap:0;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.08);min-height:500px;">

      <!-- Left: Contacts + Conversations -->
      <div style="border-right:1px solid var(--border);display:flex;flex-direction:column;">

        <!-- New Message button -->
        <div style="padding:16px;border-bottom:1px solid var(--border);">
          <button onclick="openNewMessageDialog()" style="width:100%;background:var(--g2);color:#fff;border:none;padding:11px;border-radius:10px;font-weight:700;cursor:pointer;font-size:.88rem;">
            ✏️ New Message
          </button>
          <input id="msgSearchInput" class="co-input" placeholder="🔍 Search conversations..." style="margin-top:10px;width:100%;box-sizing:border-box;"
            oninput="filterConversations(this.value)"/>
        </div>

        <!-- Conversation list -->
        <div id="convList" style="flex:1;overflow-y:auto;">
          ${chatIds.length === 0 ? `
            <div style="text-align:center;padding:40px 20px;color:var(--sub);">
              <div style="font-size:2.5rem;">💬</div>
              <p style="margin-top:10px;font-size:.85rem;">No conversations yet.<br/>Click "New Message" to start chatting.</p>
            </div>` :
            chatIds.map(chatId => {
              const msgs = _messages[chatId];
              const last = msgs[msgs.length - 1];
              const contact = allConts.find(c => c.id === chatId);
              const name = contact?.name || chatId;
              const unread = msgs.filter(m => m.from !== 'me' && !m.read).length;
              return `
                <div id="conv-${chatId}" onclick="openChatInPanel('${chatId}','${name}')"
                  style="padding:14px 16px;cursor:pointer;display:flex;align-items:center;gap:12px;border-bottom:1px solid #f5f5f5;transition:background .15s;"
                  onmouseover="this.style.background='#f8fdf8'" onmouseout="this.style.background='#fff'">
                  <div style="width:44px;height:44px;border-radius:50%;background:var(--g2);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.9rem;flex-shrink:0;">
                    ${name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <div style="font-weight:${unread?'700':'600'};font-size:.88rem;">${name}</div>
                      <div style="font-size:.7rem;color:var(--sub);flex-shrink:0;">${last?.time||''}</div>
                    </div>
                    <div style="font-size:.78rem;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">
                      ${last?.type==='image'?'🖼️ Image':last?.type==='audio'?'🎤 Voice message':last?.text||''}
                    </div>
                  </div>
                  ${unread?`<span style="background:var(--g2);color:#fff;border-radius:50%;width:20px;height:20px;font-size:.7rem;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${unread}</span>`:''}
                </div>`;
            }).join('')}
        </div>
      </div>

      <!-- Right: Chat panel -->
      <div id="msgPanelArea" style="display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fafafa;">
        <div style="text-align:center;color:var(--sub);">
          <div style="font-size:3rem;">💬</div>
          <p style="margin-top:10px;font-size:.88rem;">Select a conversation or start a new one</p>
          <button onclick="openNewMessageDialog()" style="margin-top:14px;background:var(--g2);color:#fff;border:none;padding:10px 20px;border-radius:10px;cursor:pointer;font-weight:600;">
            ✏️ New Message
          </button>
        </div>
      </div>
    </div>`;
}

function filterConversations(val) {
  const chatIds = Object.keys(_messages);
  chatIds.forEach(chatId => {
    const el      = document.getElementById('conv-' + chatId);
    const contact = _contacts.find(c => c.id === chatId);
    const name    = (contact?.name || chatId).toLowerCase();
    if (el) el.style.display = name.includes(val.toLowerCase()) ? 'flex' : 'none';
  });
}

function openChatInPanel(chatId, chatName) {
  const panel = document.getElementById('msgPanelArea');
  if (!panel) return;
  window._currentChatId   = chatId;
  window._currentChatName = chatName;
  const msgs = _messages[chatId] || [];

  panel.style.alignItems   = 'stretch';
  panel.style.justifyContent = 'flex-start';
  panel.innerHTML = `
    <div style="display:flex;flex-direction:column;height:100%;">
      <!-- Panel header -->
      <div style="padding:14px 16px;border-bottom:1px solid var(--border);background:#fff;display:flex;align-items:center;gap:12px;flex-shrink:0;">
        <div style="width:40px;height:40px;border-radius:50%;background:var(--g2);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.88rem;">
          ${chatName.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}
        </div>
        <div>
          <div style="font-weight:700;">${chatName}</div>
          <div style="font-size:.74rem;color:var(--sub);">🟢 Active now</div>
        </div>
        <div style="margin-left:auto;display:flex;gap:8px;">
          <button onclick="setInlineTab('chat')" id="itab-chat" style="padding:6px 12px;border-radius:8px;border:none;background:var(--g2);color:#fff;cursor:pointer;font-size:.78rem;font-weight:600;">💬</button>
          <button onclick="setInlineTab('negotiate')" id="itab-negotiate" style="padding:6px 12px;border-radius:8px;border:none;background:#f0f0f0;color:#555;cursor:pointer;font-size:.78rem;font-weight:600;">💰</button>
          <button onclick="setInlineTab('products')" id="itab-products" style="padding:6px 12px;border-radius:8px;border:none;background:#f0f0f0;color:#555;cursor:pointer;font-size:.78rem;font-weight:600;">🛒</button>
        </div>
      </div>
      <!-- Messages -->
      <div id="inlineMsgList" style="flex:1;overflow-y:auto;padding:14px;background:#fafafa;display:flex;flex-direction:column;gap:6px;">
        ${msgs.filter(m=>m.type!=='negotiation').map(m => {
          const isMe = m.from === 'me';
          let content = m.type==='image'&&m.image ? `<img src="${m.image}" style="max-width:180px;border-radius:8px;display:block;"/>` :
                        m.type==='audio'&&m.audio ? `<audio controls src="${m.audio}" style="max-width:200px;height:36px;"></audio>` :
                        `<div>${m.text}</div>`;
          return `<div style="display:flex;justify-content:${isMe?'flex-end':'flex-start'};">
            <div style="max-width:75%;padding:8px 12px;border-radius:${isMe?'18px 18px 4px 18px':'18px 18px 18px 4px'};background:${isMe?'var(--g2)':'#fff'};color:${isMe?'#fff':'var(--text)'};font-size:.84rem;box-shadow:0 1px 4px rgba(0,0,0,.06);">
              ${content}
              <div style="font-size:.64rem;opacity:.7;margin-top:3px;text-align:right;">${m.time}</div>
            </div>
          </div>`;
        }).join('') || '<div style="text-align:center;color:var(--sub);padding:20px;font-size:.82rem;">Say hello! 👋</div>'}
      </div>
      <!-- Input -->
      <div style="padding:12px;border-top:1px solid var(--border);background:#fff;flex-shrink:0;">
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <button onclick="document.getElementById('imgFileInput2').click()" style="background:#f0f0f0;border:none;border-radius:8px;width:34px;height:34px;cursor:pointer;">🖼️</button>
          <input type="file" id="imgFileInput2" accept="image/*" style="display:none;" onchange="sendInlineImage(this,'${chatId}')"/>
          <button onclick="sendInlineVoice('${chatId}')" style="background:#f0f0f0;border:none;border-radius:8px;width:34px;height:34px;cursor:pointer;">🎤</button>
          <button onclick="setInlineTab('negotiate')" style="background:#f0f0f0;border:none;border-radius:8px;width:34px;height:34px;cursor:pointer;">💰</button>
        </div>
        <div style="display:flex;gap:8px;">
          <input id="inlineMsgInput" class="co-input" placeholder="Type a message..." style="flex:1;"
            onkeydown="if(event.key==='Enter'){event.preventDefault();sendInlineMessage('${chatId}','${chatName}');}"/>
          <button onclick="sendInlineMessage('${chatId}','${chatName}')"
            style="background:var(--g2);color:#fff;border:none;padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer;">➤</button>
        </div>
      </div>
    </div>`;
  const ml = document.getElementById('inlineMsgList');
  if (ml) ml.scrollTop = ml.scrollHeight;
  setTimeout(() => document.getElementById('inlineMsgInput')?.focus(), 100);
}

function setInlineTab(tab) {
  ['chat','negotiate','products'].forEach(t => {
    const btn = document.getElementById('itab-'+t);
    if (btn) { btn.style.background = t===tab?'var(--g2)':'#f0f0f0'; btn.style.color = t===tab?'#fff':'#555'; }
  });
  const chatId = window._currentChatId;
  const ml = document.getElementById('inlineMsgList');
  if (!ml) return;
  if (tab === 'negotiate') {
    ml.innerHTML = `<div style="padding:8px 0;">
      <div style="font-weight:700;font-size:.9rem;margin-bottom:10px;">💰 Price Negotiation</div>
      <input id="negProduct2" class="co-input" placeholder="Product name" style="margin-bottom:8px;"/>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
        <input id="negQty2" class="co-input" placeholder="Qty (kg)"/>
        <input id="negPrice2" class="co-input" placeholder="Offer ₹/kg"/>
      </div>
      <textarea id="negNote2" class="co-input" placeholder="Note..." rows="2" style="resize:none;margin-bottom:8px;"></textarea>
      <button onclick="sendInlineNegotiation('${chatId}')" style="width:100%;background:var(--g2);color:#fff;border:none;padding:10px;border-radius:10px;font-weight:700;cursor:pointer;">Send Offer 💰</button>
    </div>`;
  } else if (tab === 'products') {
    const farmerProds = [...PRODUCTS_DB, ...myProducts].filter(p => p.farmerId === chatId).slice(0,8);
    ml.innerHTML = farmerProds.length ? farmerProds.map(p => `
      <div style="background:#fff;border:1px solid #e0e0e0;border-radius:10px;padding:10px;margin-bottom:8px;display:flex;gap:10px;align-items:center;">
        <div style="font-size:1.8rem;">${p.emoji}</div>
        <div style="flex:1;"><div style="font-weight:600;font-size:.85rem;">${p.name}</div><div style="font-size:.75rem;color:var(--sub);">₹${p.price}/kg</div></div>
        <button onclick="addToCart(${p.id});showNotif('✅ Added!')" style="background:var(--g2);color:#fff;border:none;padding:5px 10px;border-radius:8px;cursor:pointer;font-size:.75rem;">Add</button>
      </div>`).join('') : '<div style="color:var(--sub);text-align:center;padding:20px;font-size:.82rem;">No products found.</div>';
  } else {
    openChatInPanel(chatId, window._currentChatName);
  }
}

function sendInlineMessage(chatId, chatName) {
  const input = document.getElementById('inlineMsgInput');
  const text  = input?.value.trim();
  if (!text) return;
  if (!_messages[chatId]) _messages[chatId] = [];
  const now = new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
  _messages[chatId].push({ from:'me', text, time:now });
  localStorage.setItem('am_messages', JSON.stringify(_messages));
  if (input) input.value = '';
  openChatInPanel(chatId, chatName);
  setTimeout(() => {
    const replies = ['Hello! Yes, available. 🌾','Minimum order is in the listing.','We can arrange delivery!','Fresh and A-grade quality.','Payment via UPI or COD.'];
    const reply = replies[Math.floor(Math.random()*replies.length)];
    _messages[chatId].push({ from:'farmer', text:reply, time:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}) });
    localStorage.setItem('am_messages', JSON.stringify(_messages));
    notifications.unshift({ id:'N-'+Date.now(), type:'message', icon:'💬', title:`Message from ${chatName}`, msg:reply, time:new Date().toISOString(), read:false });
    save(); buildSidebar();
    openChatInPanel(chatId, chatName);
  }, 1500);
}

function sendInlineImage(input, chatId) {
  const file = input.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    if (!_messages[chatId]) _messages[chatId] = [];
    const now = new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
    _messages[chatId].push({ from:'me', text:'', image:e.target.result, time:now, type:'image' });
    localStorage.setItem('am_messages', JSON.stringify(_messages));
    openChatInPanel(chatId, window._currentChatName);
    showNotif('🖼️ Image sent!');
  };
  reader.readAsDataURL(file);
  input.value = '';
}

function sendInlineVoice(chatId) { showNotif('🎤 Voice recording: use the popup chat for voice messages'); }

function sendInlineNegotiation(chatId) {
  const p = document.getElementById('negProduct2')?.value.trim();
  const q = document.getElementById('negQty2')?.value.trim();
  const pr= document.getElementById('negPrice2')?.value.trim();
  if (!p||!q||!pr) { showNotif('⚠️ Fill all fields'); return; }
  if (!_messages[chatId]) _messages[chatId] = [];
  const now = new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  _messages[chatId].push({ from:'me', text:`💰 Offer: ${p} · ${q}kg @ ₹${pr}/kg`, time:now, type:'negotiation' });
  localStorage.setItem('am_messages', JSON.stringify(_messages));
  showNotif('💰 Offer sent!');
  setTimeout(() => {
    const reply = `Thank you for your offer on ${p}. I can do ₹${Math.round(Number(pr)*1.08)}/kg. Deal?`;
    _messages[chatId].push({ from:'farmer', text:reply, time:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}), type:'negotiation' });
    localStorage.setItem('am_messages', JSON.stringify(_messages));
    openChatInPanel(chatId, window._currentChatName);
  }, 2000);
  setInlineTab('chat');
}

function openNewMessageDialog() {
  const existing = document.getElementById('newMsgDialog');
  if (existing) existing.remove();
  const dialog = document.createElement('div');
  dialog.id = 'newMsgDialog';
  dialog.className = 'modal-overlay';
  dialog.style.display = 'flex';
  dialog.onclick = (e) => { if(e.target===dialog) dialog.remove(); };
  dialog.innerHTML = `
    <div class="modal-box" style="width:440px;" onclick="event.stopPropagation()">
      <button class="modal-close" onclick="document.getElementById('newMsgDialog').remove()">✕</button>
      <div class="modal-title">✏️ New Message</div>
      <div class="modal-sub">Start a conversation with a farmer or buyer</div>
      <div style="margin-top:16px;">
        <label style="font-size:.82rem;font-weight:600;color:var(--sub);display:block;margin-bottom:6px;">Recipient Name *</label>
        <input id="newMsgName" class="co-input" placeholder="Enter name"/>
        <label style="font-size:.82rem;font-weight:600;color:var(--sub);display:block;margin:12px 0 6px;">Phone Number</label>
        <input id="newMsgPhone" class="co-input" placeholder="10-digit mobile number"/>
        <label style="font-size:.82rem;font-weight:600;color:var(--sub);display:block;margin:12px 0 6px;">First Message</label>
        <textarea id="newMsgText" class="co-input" placeholder="Hello! I am interested in your products..." rows="3" style="resize:none;"></textarea>

        <div style="margin-top:14px;">
          <div style="font-size:.82rem;font-weight:600;color:var(--sub);margin-bottom:8px;">Or message a farmer from our platform:</div>
          <div style="max-height:180px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
            ${[...new Map([...PRODUCTS_DB,...myProducts].map(p=>[p.farmerId,p])).values()].slice(0,8).map(p => `
              <div onclick="quickStartChat('${p.farmerId}','${p.farmer}')"
                style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:#f8fdf8;border-radius:10px;cursor:pointer;border:1px solid #e0e0e0;"
                onmouseover="this.style.background='#dcfce7'" onmouseout="this.style.background='#f8fdf8'">
                <div style="width:36px;height:36px;border-radius:50%;background:var(--g2);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.8rem;flex-shrink:0;">
                  ${p.farmer.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}
                </div>
                <div>
                  <div style="font-weight:600;font-size:.85rem;">${p.farmer}</div>
                  <div style="font-size:.74rem;color:var(--sub);">📍 ${p.loc} · ${p.cat}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>

        <button onclick="startNewChat()" style="width:100%;margin-top:14px;background:var(--g2);color:#fff;border:none;padding:12px;border-radius:10px;font-weight:700;cursor:pointer;font-size:.9rem;">
          Start Conversation →
        </button>
      </div>
    </div>`;
  document.body.appendChild(dialog);
}

function quickStartChat(farmerId, farmerName) {
  const dialog = document.getElementById('newMsgDialog');
  if (dialog) dialog.remove();
  openMessaging(farmerId, farmerName);
}

function startNewChat() {
  const name  = document.getElementById('newMsgName')?.value.trim();
  const phone = document.getElementById('newMsgPhone')?.value.trim() || 'unknown';
  const text  = document.getElementById('newMsgText')?.value.trim();
  if (!name) { showNotif('⚠️ Please enter a name'); return; }
  const chatId = 'custom-' + phone.replace(/\D/g,'') + '-' + Date.now();
  _contacts.push({ id: chatId, name, phone, type: 'custom' });
  localStorage.setItem('am_contacts', JSON.stringify(_contacts));
  if (!_messages[chatId]) _messages[chatId] = [];
  if (text) {
    const now = new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
    _messages[chatId].push({ from:'me', text, time:now });
    localStorage.setItem('am_messages', JSON.stringify(_messages));
  }
  const dialog = document.getElementById('newMsgDialog');
  if (dialog) dialog.remove();
  renderAllMessages();
  setTimeout(() => openChatInPanel(chatId, name), 100);
  showNotif(`💬 Conversation started with ${name}`);
}


/* ══════════════════════════════════════════
   SETTINGS PAGE — Full Implementation
   Replace your existing renderSettings() or
   add this new function
══════════════════════════════════════════ */
let _settings = JSON.parse(localStorage.getItem('am_settings') || '{}');

function saveSettings() {
  localStorage.setItem('am_settings', JSON.stringify(_settings));
}

function renderSettings() {
  const content = document.getElementById('settingsContent');
  if (!content) return;
  const s = _settings;
  const isFarmer = currentUser?.role === 'farmer';

  content.innerHTML = `
    <div style="max-width:680px;">

      <!-- Settings Nav Tabs -->
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
        ${[
          ['account','👤 Account'],
          ['language','🌍 Language'],
          ['notifications','🔔 Notifications'],
          ['payment','💳 Payment'],
          ['delivery','🚚 Delivery'],
          isFarmer ? ['farmer','🌱 Farmer'] : ['buyer','🛒 Buyer'],
          ['privacy','🔒 Privacy'],
        ].map(([key,label]) => `
          <button onclick="showSettingsTab('${key}')" id="stab-${key}"
            style="padding:8px 16px;border-radius:20px;border:2px solid ${key==='account'?'var(--g2)':'#ddd'};background:${key==='account'?'var(--g2)':'#fff'};color:${key==='account'?'#fff':'#555'};cursor:pointer;font-size:.8rem;font-weight:600;transition:all .2s;">
            ${label}
          </button>`).join('')}
      </div>

      <!-- Tab Content -->
      <div id="settingsTabContent"></div>
    </div>`;

  showSettingsTab('account');
}

function showSettingsTab(tab) {
  // Update tab buttons
  document.querySelectorAll('[id^="stab-"]').forEach(btn => {
    const isActive = btn.id === 'stab-' + tab;
    btn.style.background    = isActive ? 'var(--g2)' : '#fff';
    btn.style.color         = isActive ? '#fff'       : '#555';
    btn.style.borderColor   = isActive ? 'var(--g2)'  : '#ddd';
  });

  const content = document.getElementById('settingsTabContent');
  if (!content) return;
  const s = _settings;
  const u = currentUser || {};

  const card = (title, body) => `
    <div style="background:#fff;border-radius:14px;padding:22px;box-shadow:0 2px 8px rgba(0,0,0,.06);margin-bottom:14px;">
      <h3 style="margin:0 0 16px;color:var(--g1);font-size:1rem;">${title}</h3>
      ${body}
    </div>`;

  const row = (label, sub, control) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid #f0f0f0;">
      <div><div style="font-weight:600;font-size:.88rem;">${label}</div>${sub?`<div style="font-size:.76rem;color:#888;margin-top:2px;">${sub}</div>`:''}</div>
      <div style="flex-shrink:0;margin-left:12px;">${control}</div>
    </div>`;

  const toggle = (key, val, onchange) => `
    <label style="position:relative;display:inline-block;width:42px;height:24px;cursor:pointer;">
      <input type="checkbox" ${val?'checked':''} onchange="${onchange}" style="opacity:0;width:0;height:0;"/>
      <span style="position:absolute;top:0;left:0;right:0;bottom:0;background:${val?'var(--g2)':'#ccc'};border-radius:24px;transition:.2s;"></span>
      <span style="position:absolute;left:${val?'20':'3'}px;top:3px;width:18px;height:18px;background:#fff;border-radius:50%;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.3);"></span>
    </label>`;

  const tabs = {
    account: `
      ${card('👤 Edit Profile', `
        <div style="display:grid;gap:10px;">
          <div style="display:flex;gap:12px;align-items:center;margin-bottom:8px;">
            <div style="width:64px;height:64px;border-radius:50%;background:var(--g2);color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.4rem;font-weight:700;">
              ${(u.name||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}
            </div>
            <button onclick="showNotif('📷 Photo upload coming soon!')" style="background:#f0f0f0;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;font-size:.82rem;font-weight:600;">Change Photo</button>
          </div>
          <input class="co-input" id="set_name" placeholder="Full Name" value="${u.name||''}"/>
          <input class="co-input" id="set_phone" placeholder="Phone Number" value="${u.phone||''}"/>
          <input class="co-input" id="set_email" placeholder="Email Address" value="${u.email||''}"/>
          <button onclick="saveProfileSettings()" style="background:var(--g2);color:#fff;border:none;padding:11px;border-radius:10px;font-weight:700;cursor:pointer;">Save Profile</button>
        </div>`)}
      ${card('🔑 Change Password', `
        <div style="display:grid;gap:10px;">
          <input class="co-input" type="password" id="set_oldpass" placeholder="Current Password"/>
          <input class="co-input" type="password" id="set_newpass" placeholder="New Password"/>
          <input class="co-input" type="password" id="set_confpass" placeholder="Confirm New Password"/>
          <button onclick="changePassword()" style="background:var(--g2);color:#fff;border:none;padding:11px;border-radius:10px;font-weight:700;cursor:pointer;">Update Password</button>
        </div>`)}
      ${card('⚠️ Danger Zone', `
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button onclick="doLogout()" style="flex:1;padding:10px;border-radius:10px;border:1px solid #ddd;background:#f8f8f8;cursor:pointer;font-size:.85rem;font-weight:600;color:#555;">🚪 Logout</button>
          <button onclick="if(confirm('Delete your account? This cannot be undone.'))showNotif('⚠️ Contact support to delete account')" style="flex:1;padding:10px;border-radius:10px;border:1px solid #ef4444;background:#fff;color:#ef4444;cursor:pointer;font-size:.85rem;font-weight:600;">🗑️ Delete Account</button>
        </div>`)}`,

    language: `
      ${card('🌐 Language', `
        <div style="display:grid;gap:12px;">
          ${['English','मराठी (Marathi)','हिंदी (Hindi)','ಕನ್ನಡ (Kannada)','తెలుగు (Telugu)','தமிழ் (Tamil)','ਪੰਜਾਬੀ (Punjabi)','ગુજરાતી (Gujarati)'].map(lang => `
            <label style="display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;border:2px solid ${(s.language||'English')===lang?'var(--g2)':'#e0e0e0'};cursor:pointer;background:${(s.language||'English')===lang?'#f0fdf4':'#fff'};"
              onclick="_settings.language='${lang}';saveSettings();showNotif('🌐 Language set to ${lang}');showSettingsTab('language')">
              <input type="radio" name="lang" ${(s.language||'English')===lang?'checked':''} style="accent-color:var(--g2);"/>
              <span style="font-weight:${(s.language||'English')===lang?'700':'500'};font-size:.9rem;">${lang}</span>
            </label>`).join('')}
        </div>`)}
      ${card('📍 Region & Location', `
        <div style="display:grid;gap:10px;">
          <div style="font-size:.82rem;color:#555;margin-bottom:4px;">Set your region for local crop availability</div>
          <select class="co-input" id="set_region" onchange="_settings.region=this.value;saveSettings();showNotif('📍 Region updated')">
            ${['Maharashtra','Karnataka','Tamil Nadu','Andhra Pradesh','Punjab','Uttar Pradesh','Rajasthan','Gujarat','Madhya Pradesh','West Bengal'].map(r => `<option ${(s.region||'Maharashtra')===r?'selected':''}>${r}</option>`).join('')}
          </select>
          <select class="co-input" id="set_currency">
            <option selected>₹ Indian Rupee (INR)</option>
          </select>
        </div>`)}`,

    notifications: `
      ${card('📦 Order Alerts', `
        ${row('Order Placed','When your order is confirmed',toggle('notif_order',s.notif_order!==false,"_settings.notif_order=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
        ${row('Order Shipped','When your order is dispatched',toggle('notif_shipped',s.notif_shipped!==false,"_settings.notif_shipped=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
        ${row('Order Delivered','When your order arrives',toggle('notif_delivered',s.notif_delivered!==false,"_settings.notif_delivered=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
        ${row('Order Cancelled','When an order is cancelled',toggle('notif_cancel',s.notif_cancel!==false,"_settings.notif_cancel=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
      `)}
      ${card('💰 Price & Market Alerts', `
        ${row('Price Drop Alerts','When watched products drop in price',toggle('notif_price',s.notif_price,"_settings.notif_price=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
        ${row('Mandi Price Updates','Daily mandi bhav updates',toggle('notif_mandi',s.notif_mandi!==false,"_settings.notif_mandi=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
        ${row('New Product Listings','When new products match your interests',toggle('notif_new_prod',s.notif_new_prod,"_settings.notif_new_prod=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
      `)}
      ${card('🌦️ Other Alerts', `
        ${row('Weather Alerts','Severe weather affecting your region',toggle('notif_weather',s.notif_weather,"_settings.notif_weather=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
        ${row('New Messages','When you receive a message',toggle('notif_msg',s.notif_msg!==false,"_settings.notif_msg=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
        ${row('Promotional Offers','Deals and platform offers',toggle('notif_promo',s.notif_promo!==false,"_settings.notif_promo=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
        ${row('SMS Notifications','Receive alerts via SMS',toggle('notif_sms',s.notif_sms,"_settings.notif_sms=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
        ${row('Email Notifications','Receive alerts via Email',toggle('notif_email',s.notif_email,"_settings.notif_email=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('notifications')"))}
      `)}`,

    payment: `
      ${card('💳 Saved Payment Methods', `
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
          ${(s.savedPayments||[{type:'UPI',detail:'Not set up yet'}]).map((pm,i) => `
            <div style="display:flex;align-items:center;gap:12px;padding:12px;background:#f8fdf8;border-radius:10px;border:1px solid #e0e0e0;">
              <span style="font-size:1.4rem;">${pm.type==='UPI'?'📱':pm.type==='Card'?'💳':'🏦'}</span>
              <div style="flex:1;"><div style="font-weight:600;font-size:.88rem;">${pm.type}</div><div style="font-size:.76rem;color:#888;">${pm.detail}</div></div>
              ${pm.isDefault?'<span style="background:#dcfce7;color:#14532d;padding:2px 8px;border-radius:8px;font-size:.72rem;font-weight:700;">Default</span>':''}
            </div>`).join('')}
        </div>
        <button onclick="showNotif('💳 Add payment method coming soon!')" style="width:100%;padding:10px;border-radius:10px;border:2px dashed var(--g2);background:#f8fdf8;cursor:pointer;font-size:.85rem;font-weight:600;color:var(--g2);">+ Add Payment Method</button>
      `)}
      ${card('🧾 Default Payment', `
        <div style="display:grid;gap:8px;">
          ${['UPI (PhonePe/GPay/Paytm)','Net Banking','Debit / Credit Card','Cash on Delivery'].map(m => `
            <label style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:10px;border:2px solid ${(s.defaultPayment||'UPI (PhonePe/GPay/Paytm)')===m?'var(--g2)':'#e0e0e0'};cursor:pointer;background:${(s.defaultPayment||'UPI (PhonePe/GPay/Paytm)')===m?'#f0fdf4':'#fff'};"
              onclick="_settings.defaultPayment='${m}';saveSettings();showNotif('✅ Default payment set');showSettingsTab('payment')">
              <input type="radio" name="defpay" ${(s.defaultPayment||'UPI (PhonePe/GPay/Paytm)')===m?'checked':''} style="accent-color:var(--g2);"/>
              <span style="font-size:.88rem;">${m}</span>
            </label>`).join('')}
        </div>
      `)}`,

    delivery: `
      ${card('📍 Saved Addresses', `
        <div id="savedAddressList" style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
          ${(s.addresses||[]).length === 0 ? '<div style="color:#888;font-size:.85rem;text-align:center;padding:16px;">No saved addresses yet.</div>' :
            (s.addresses||[]).map((addr,i) => `
              <div style="padding:12px;background:#f8fdf8;border-radius:10px;border:1px solid #e0e0e0;position:relative;">
                ${addr.isDefault?'<span style="position:absolute;top:8px;right:8px;background:#dcfce7;color:#14532d;padding:2px 8px;border-radius:8px;font-size:.72rem;font-weight:700;">Default</span>':''}
                <div style="font-weight:600;font-size:.88rem;">${addr.name}</div>
                <div style="font-size:.78rem;color:#555;margin-top:2px;">${addr.addr}, ${addr.city} - ${addr.pin}</div>
                <div style="font-size:.76rem;color:#888;">${addr.phone}</div>
                <div style="display:flex;gap:8px;margin-top:8px;">
                  <button onclick="deleteAddress(${i})" style="padding:4px 10px;border:1px solid #ef4444;color:#ef4444;background:#fff;border-radius:8px;cursor:pointer;font-size:.75rem;">Delete</button>
                  ${!addr.isDefault?`<button onclick="setDefaultAddress(${i})" style="padding:4px 10px;border:1px solid var(--g2);color:var(--g2);background:#fff;border-radius:8px;cursor:pointer;font-size:.75rem;">Set Default</button>`:''}
                </div>
              </div>`).join('')}
        </div>
        <div style="background:#f0fdf4;border-radius:12px;padding:14px;">
          <div style="font-weight:600;font-size:.85rem;margin-bottom:10px;">+ Add New Address</div>
          <div style="display:grid;gap:8px;">
            <input class="co-input" id="addr_name" placeholder="Full Name *"/>
            <input class="co-input" id="addr_phone" placeholder="Phone Number *"/>
            <input class="co-input" id="addr_addr" placeholder="Street Address *"/>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <input class="co-input" id="addr_city" placeholder="City *"/>
              <input class="co-input" id="addr_pin" placeholder="PIN Code *"/>
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:.82rem;cursor:pointer;">
              <input type="checkbox" id="addr_default" style="accent-color:var(--g2);"/> Set as default address
            </label>
            <button onclick="addAddress()" style="background:var(--g2);color:#fff;border:none;padding:10px;border-radius:10px;font-weight:700;cursor:pointer;">Save Address</button>
          </div>
        </div>
      `)}`,

    farmer: `
      ${card('🌾 Farm Details', `
        <div style="display:grid;gap:10px;">
          <input class="co-input" id="farm_name" placeholder="Farm Name" value="${s.farmName||''}"/>
          <input class="co-input" id="farm_loc" placeholder="Farm Location / Village" value="${s.farmLocation||''}"/>
          <input class="co-input" id="farm_size" placeholder="Land size (in acres)" value="${s.farmSize||''}"/>
          <select class="co-input" id="farm_type">
            <option ${s.farmType==='owned'?'selected':''}>Owned Farm</option>
            <option ${s.farmType==='leased'?'selected':''}>Leased Farm</option>
            <option ${s.farmType==='cooperative'?'selected':''}>Cooperative</option>
          </select>
          <button onclick="saveFarmDetails()" style="background:var(--g2);color:#fff;border:none;padding:10px;border-radius:10px;font-weight:700;cursor:pointer;">Save Farm Details</button>
        </div>`)}
      ${card('🌱 Preferred Selling Categories', `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          ${CATEGORIES.map(c => `
            <label style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:10px;border:2px solid ${(s.farmCats||[]).includes(c.key)?'var(--g2)':'#e0e0e0'};cursor:pointer;background:${(s.farmCats||[]).includes(c.key)?'#f0fdf4':'#fff'};"
              onclick="toggleFarmCat('${c.key}')">
              <span style="font-size:1.1rem;">${c.emoji}</span>
              <span style="font-size:.82rem;font-weight:500;">${c.name}</span>
            </label>`).join('')}
        </div>`)}
      ${card('📅 Crop Availability', `
        <div style="display:grid;gap:10px;">
          <div style="font-size:.82rem;color:#555;">When are your crops typically ready for sale?</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div><label style="font-size:.78rem;color:#888;">From Month</label>
              <select class="co-input" id="avail_from">
                ${['January','February','March','April','May','June','July','August','September','October','November','December'].map(m=>`<option ${(s.availFrom||'January')===m?'selected':''}>${m}</option>`).join('')}
              </select>
            </div>
            <div><label style="font-size:.78rem;color:#888;">To Month</label>
              <select class="co-input" id="avail_to">
                ${['January','February','March','April','May','June','July','August','September','October','November','December'].map(m=>`<option ${(s.availTo||'December')===m?'selected':''}>${m}</option>`).join('')}
              </select>
            </div>
          </div>
          ${row('Auto Pricing','Let platform suggest prices based on mandi rates',toggle('auto_price',s.auto_price,"_settings.auto_price=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('farmer')"))}
          ${row('Inventory Alerts','Alert when stock falls below minimum',toggle('inv_alert',s.inv_alert!==false,"_settings.inv_alert=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('farmer')"))}
          <button onclick="saveFarmAvailability()" style="background:var(--g2);color:#fff;border:none;padding:10px;border-radius:10px;font-weight:700;cursor:pointer;">Save Availability</button>
        </div>`)}}`,

    buyer: `
      ${card('🛒 Shopping Preferences', `
        <div style="font-size:.82rem;color:#555;margin-bottom:10px;">Select your preferred categories:</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
          ${CATEGORIES.map(c => `
            <label style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:10px;border:2px solid ${(s.prefCats||[]).includes(c.key)?'var(--g2)':'#e0e0e0'};cursor:pointer;background:${(s.prefCats||[]).includes(c.key)?'#f0fdf4':'#fff'};"
              onclick="togglePrefCat('${c.key}')">
              <span>${c.emoji}</span><span style="font-size:.82rem;">${c.name}</span>
            </label>`).join('')}
        </div>
        ${row('Organic Only','Show only organic products',toggle('organic_only',s.organic_only,"_settings.organic_only=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('buyer')"))}
        ${row('Regular Delivery','Subscribe for weekly vegetable delivery',toggle('regular_delivery',s.regular_delivery,"_settings.regular_delivery=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('buyer')"))}
      `)}`,

    privacy: `
      ${card('👁️ Profile Visibility', `
        ${row('Public Profile','Other users can see your profile',toggle('pub_profile',s.pub_profile!==false,"_settings.pub_profile=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('privacy')"))}
        ${row('Show Phone Number','Display phone on your listing',toggle('show_phone',s.show_phone!==false,"_settings.show_phone=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('privacy')"))}
        ${row('Data Sharing','Share anonymous data to improve platform',toggle('data_share',s.data_share!==false,"_settings.data_share=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('privacy')"))}
      `)}
      ${card('🔐 Security', `
        ${row('Two-Factor Authentication','Require OTP on every login',toggle('tfa',s.tfa,"_settings.tfa=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('privacy')"))}
        ${row('Login Alerts','Notify when account is logged in',toggle('login_alert',s.login_alert!==false,"_settings.login_alert=this.checked;saveSettings();showNotif('✅ Saved');showSettingsTab('privacy')"))}
        <div style="padding:10px 0;">
          <div style="font-weight:600;font-size:.88rem;margin-bottom:8px;">Login Activity</div>
          <div style="background:#f8f8f8;border-radius:10px;padding:12px;font-size:.8rem;color:#555;">
            <div style="display:flex;justify-content:space-between;padding:4px 0;"><span>📱 This device</span><span style="color:var(--g2);font-weight:600;">Active Now</span></div>
            <div style="display:flex;justify-content:space-between;padding:4px 0;border-top:1px solid #eee;margin-top:4px;"><span>🌐 Web Browser</span><span style="color:#888;">2 hours ago</span></div>
          </div>
        </div>
      `)}
      ${card('🎨 Appearance', `
        <div style="display:flex;gap:10px;">
          <button onclick="applyTheme('light');showSettingsTab('privacy')"
            style="flex:1;padding:12px;border-radius:10px;border:2px solid ${(s.theme||'light')==='light'?'var(--g2)':'#ddd'};background:${(s.theme||'light')==='light'?'#f0fdf4':'#fff'};cursor:pointer;font-size:.85rem;font-weight:600;">
            ☀️ Light
          </button>
          <button onclick="applyTheme('dark');showSettingsTab('privacy')"
            style="flex:1;padding:12px;border-radius:10px;border:2px solid ${(s.theme||'light')==='dark'?'var(--g2)':'#ddd'};background:${(s.theme||'light')==='dark'?'#0f172a':'#fff'};cursor:pointer;font-size:.85rem;font-weight:600;color:${(s.theme||'light')==='dark'?'#e5e7eb':'#555'};">
            🌙 Dark
          </button>
        </div>
      `)}`,
  };

  content.innerHTML = tabs[tab] || tabs['account'];
}

/* Settings helper functions */
function saveProfileSettings() {
  const name  = document.getElementById('set_name')?.value.trim();
  const phone = document.getElementById('set_phone')?.value.trim();
  const email = document.getElementById('set_email')?.value.trim();
  if (!name) { showNotif('⚠️ Name cannot be empty'); return; }
  if (currentUser) {
    currentUser.name  = name;
    currentUser.phone = phone;
    currentUser.email = email;
    localStorage.setItem('am_user', JSON.stringify(currentUser));
    updateAuthUI(); buildSidebar();
  }
  showNotif('✅ Profile updated!');
}

function changePassword() {
  const oldp = document.getElementById('set_oldpass')?.value;
  const newp = document.getElementById('set_newpass')?.value;
  const conf = document.getElementById('set_confpass')?.value;
  if (!oldp || !newp) { showNotif('⚠️ Please fill all password fields'); return; }
  if (newp !== conf)  { showNotif('⚠️ Passwords do not match'); return; }
  if (newp.length < 6){ showNotif('⚠️ Password must be at least 6 characters'); return; }
  showNotif('✅ Password updated! (Backend integration needed for production)');
}

function addAddress() {
  const name  = document.getElementById('addr_name')?.value.trim();
  const phone = document.getElementById('addr_phone')?.value.trim();
  const addr  = document.getElementById('addr_addr')?.value.trim();
  const city  = document.getElementById('addr_city')?.value.trim();
  const pin   = document.getElementById('addr_pin')?.value.trim();
  const isDef = document.getElementById('addr_default')?.checked;
  if (!name||!phone||!addr||!city||!pin) { showNotif('⚠️ Please fill all address fields'); return; }
  if (!_settings.addresses) _settings.addresses = [];
  if (isDef) _settings.addresses.forEach(a => a.isDefault = false);
  _settings.addresses.push({ name, phone, addr, city, pin, isDefault: isDef });
  saveSettings();
  showNotif('✅ Address saved!');
  showSettingsTab('delivery');
}

function deleteAddress(i) {
  if (!_settings.addresses) return;
  _settings.addresses.splice(i, 1);
  saveSettings();
  showSettingsTab('delivery');
}

function setDefaultAddress(i) {
  if (!_settings.addresses) return;
  _settings.addresses.forEach((a,idx) => a.isDefault = idx === i);
  saveSettings();
  showSettingsTab('delivery');
}

function toggleFarmCat(key) {
  if (!_settings.farmCats) _settings.farmCats = [];
  const idx = _settings.farmCats.indexOf(key);
  if (idx > -1) _settings.farmCats.splice(idx, 1);
  else _settings.farmCats.push(key);
  saveSettings(); showSettingsTab('farmer');
}

function togglePrefCat(key) {
  if (!_settings.prefCats) _settings.prefCats = [];
  const idx = _settings.prefCats.indexOf(key);
  if (idx > -1) _settings.prefCats.splice(idx, 1);
  else _settings.prefCats.push(key);
  saveSettings(); showSettingsTab('buyer');
}

function saveFarmDetails() {
  _settings.farmName     = document.getElementById('farm_name')?.value.trim();
  _settings.farmLocation = document.getElementById('farm_loc')?.value.trim();
  _settings.farmSize     = document.getElementById('farm_size')?.value.trim();
  _settings.farmType     = document.getElementById('farm_type')?.value;
  saveSettings(); showNotif('✅ Farm details saved!');
}

function saveFarmAvailability() {
  _settings.availFrom = document.getElementById('avail_from')?.value;
  _settings.availTo   = document.getElementById('avail_to')?.value;
  saveSettings(); showNotif('✅ Availability saved!');
}


/* ══════════════════════════════════════════
   CHECKOUT — STEP 1: ADDRESS & PAYMENT METHOD
══════════════════════════════════════════ */
function openCheckout() {
  if (!currentUser) { openModal(); return; }
  if (!cart.length) { showNotif('⚠️ Cart is empty'); return; }

  const all      = [...PRODUCTS_DB,...myProducts];
  const subtotal = cart.reduce((a,c) => { const p = all.find(x => x.id === c.id); return a + (p ? p.price * c.qty : 0); }, 0);
  const total    = subtotal + 49;

  document.getElementById('checkoutModal').style.display = 'flex';

  // Build Step 1 (Address + Payment Method)
  document.getElementById('checkoutModalBody').innerHTML = `
    <!-- ── STEP 1: Delivery & Payment ── -->
    <div id="coStep1">
      <div class="modal-title">🛒 Checkout</div>
      <div class="modal-sub">Fill delivery details and choose a payment method</div>

      <!-- Delivery Details -->
      <div style="background:#f8fdf8;border-radius:12px;padding:14px;margin:14px 0;">
        <div style="font-weight:700;font-size:.9rem;margin-bottom:10px;">📦 Delivery Details</div>
        <div style="display:grid;gap:10px;">
          <input id="co_name"  class="co-input" placeholder="Full Name *" value="${currentUser.name||''}"/>
          <input id="co_phone" class="co-input" placeholder="Phone Number *" value="${currentUser.phone||''}"/>
          <input id="co_addr"  class="co-input" placeholder="Street Address *"/>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <input id="co_city" class="co-input" placeholder="City"/>
            <input id="co_pin"  class="co-input" placeholder="PIN Code *"/>
          </div>
        </div>
      </div>

      <!-- Payment Method -->
      <div style="background:#f8fdf8;border-radius:12px;padding:14px;margin-bottom:14px;">
        <div style="font-weight:700;font-size:.9rem;margin-bottom:12px;">💳 Payment Method</div>
        <div style="display:grid;gap:8px;">

          <label class="pay-option" onclick="selectPayMethod('upi')">
            <input type="radio" name="payMethod" value="upi" checked style="display:none;"/>
            <div class="pay-option-inner" id="pay-upi">
              <span style="font-size:1.4rem;">📱</span>
              <div>
                <div style="font-weight:700;font-size:.88rem;">UPI (PhonePe / GPay / Paytm)</div>
                <div style="font-size:.74rem;color:#666;">Pay via UPI ID or QR code — instant</div>
              </div>
              <span class="pay-check" id="check-upi">✅</span>
            </div>
          </label>

          <label class="pay-option" onclick="selectPayMethod('netbanking')">
            <input type="radio" name="payMethod" value="netbanking" style="display:none;"/>
            <div class="pay-option-inner" id="pay-netbanking">
              <span style="font-size:1.4rem;">🏦</span>
              <div>
                <div style="font-weight:700;font-size:.88rem;">Net Banking</div>
                <div style="font-size:.74rem;color:#666;">All major Indian banks supported</div>
              </div>
              <span class="pay-check" id="check-netbanking" style="display:none;">✅</span>
            </div>
          </label>

          <label class="pay-option" onclick="selectPayMethod('card')">
            <input type="radio" name="payMethod" value="card" style="display:none;"/>
            <div class="pay-option-inner" id="pay-card">
              <span style="font-size:1.4rem;">💳</span>
              <div>
                <div style="font-weight:700;font-size:.88rem;">Debit / Credit Card</div>
                <div style="font-size:.74rem;color:#666;">Visa, Mastercard, RuPay accepted</div>
              </div>
              <span class="pay-check" id="check-card" style="display:none;">✅</span>
            </div>
          </label>

          <label class="pay-option" onclick="selectPayMethod('cod')">
            <input type="radio" name="payMethod" value="cod" style="display:none;"/>
            <div class="pay-option-inner" id="pay-cod">
              <span style="font-size:1.4rem;">💵</span>
              <div>
                <div style="font-weight:700;font-size:.88rem;">Cash on Delivery</div>
                <div style="font-size:.74rem;color:#666;">Pay in cash when order arrives</div>
              </div>
              <span class="pay-check" id="check-cod" style="display:none;">✅</span>
            </div>
          </label>
        </div>
      </div>

      <!-- Order Total -->
      <div style="background:#1a5c2a;border-radius:12px;padding:14px;color:#fff;margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;font-size:.85rem;margin-bottom:6px;">
          <span>Subtotal</span><span>₹${subtotal.toLocaleString()}</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:.85rem;margin-bottom:8px;">
          <span>Delivery</span><span>₹49</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:1.05rem;font-weight:800;border-top:1px solid rgba(255,255,255,.3);padding-top:8px;">
          <span>Total Payable</span><span>₹${total.toLocaleString()}</span>
        </div>
      </div>

      <button class="checkout-btn" onclick="proceedToPayment(${total})">
        Continue to Pay ₹${total.toLocaleString()} →
      </button>
      <p style="text-align:center;font-size:.72rem;color:var(--sub);margin-top:8px;">🔒 100% Secure Payment</p>
    </div>

    <!-- ── STEP 2: OTP Verification (hidden initially) ── -->
    <div id="coStep2" style="display:none;">
      <div style="text-align:center;padding:10px 0 4px;">
        <div style="font-size:2.5rem;">📲</div>
        <div class="modal-title" style="margin-top:8px;">Verify Payment</div>
        <div class="modal-sub" id="coOtpDesc">An OTP has been sent to your mobile number</div>
      </div>

      <!-- QR Code section (shown for UPI) -->
      <div id="coQRSection" style="display:none;text-align:center;margin:16px 0;">
        <div style="background:#f0fdf4;border:2px dashed var(--g2);border-radius:14px;padding:20px;display:inline-block;">
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=upi://pay?pa=agrimandi@ybl&am=${total}&cu=INR&tn=AgriMandi+Order"
            alt="UPI QR Code" style="width:160px;height:160px;border-radius:8px;display:block;"/>
          <div style="font-size:.76rem;color:#555;margin-top:8px;font-weight:600;">Scan with PhonePe · GPay · Paytm</div>
          <div style="font-size:.82rem;color:var(--g1);font-weight:800;margin-top:4px;">₹${total.toLocaleString()}</div>
        </div>
        <div style="font-size:.8rem;color:#666;margin-top:10px;">After scanning, enter the OTP sent to your phone</div>
      </div>

      <!-- OTP Input -->
      <div style="margin:16px 0;">
        <div style="font-size:.84rem;color:#555;margin-bottom:8px;text-align:center;">Enter 6-digit OTP</div>
        <div style="display:flex;gap:8px;justify-content:center;">
          ${[0,1,2,3,4,5].map(i => `<input id="otp${i}" type="text" maxlength="1" inputmode="numeric"
            style="width:44px;height:52px;text-align:center;font-size:1.3rem;font-weight:700;border:2px solid #ddd;border-radius:10px;outline:none;background:#f9f9f9;"
            oninput="otpNext(this,${i})" onkeydown="otpBack(event,${i})" />`).join('')}
        </div>
      </div>

      <div style="text-align:center;margin-bottom:16px;">
        <button id="resendOtpBtn" onclick="resendOTP()"
          style="background:none;border:none;color:var(--g2);font-weight:600;cursor:pointer;font-size:.84rem;">
          Resend OTP
        </button>
        <span id="resendTimer" style="font-size:.8rem;color:#888;margin-left:6px;"></span>
      </div>

      <button class="checkout-btn" onclick="verifyAndPlaceOrder()">
        ✅ Verify & Place Order
      </button>
      <button onclick="backToStep1()"
        style="width:100%;margin-top:10px;padding:11px;background:#fff;border:1px solid #ddd;border-radius:10px;cursor:pointer;font-size:.85rem;color:#555;">
        ← Change Details
      </button>
    </div>

    <!-- ── STEP 3: Success Screen ── -->
    <div id="coStep3" style="display:none;text-align:center;padding:20px 0;">
      <div style="font-size:4rem;margin-bottom:12px;">🎉</div>
      <div class="modal-title">Order Placed!</div>
      <div class="modal-sub" id="coSuccessMsg">Your order has been confirmed successfully.</div>
      <div style="background:#f0fdf4;border-radius:12px;padding:16px;margin:16px 0;text-align:left;">
        <div id="coOrderSummary"></div>
      </div>
      <button class="checkout-btn" onclick="closeCheckout();goPage('orders')">
        📦 Track My Order
      </button>
    </div>`;

  // Default selected payment = UPI
  window._selectedPayMethod = 'upi';
  window._checkoutTotal     = total;
  window._checkoutSubtotal  = subtotal;
}

/* ── Payment Method Selector ── */
function selectPayMethod(method) {
  const methods = ['upi','netbanking','card','cod'];
  methods.forEach(m => {
    const el    = document.getElementById('pay-' + m);
    const check = document.getElementById('check-' + m);
    if (el) el.style.border = m === method ? '2px solid var(--g2)' : '2px solid #e0e0e0';
    if (check) check.style.display = m === method ? 'inline' : 'none';
  });
  window._selectedPayMethod = method;
}

/* ── Proceed to Payment (Step 1 → Step 2) ── */
function proceedToPayment(total) {
  const name  = document.getElementById('co_name').value.trim();
  const phone = document.getElementById('co_phone').value.trim();
  const addr  = document.getElementById('co_addr').value.trim();
  const pin   = document.getElementById('co_pin').value.trim();

  if (!name || !phone || !addr || !pin) {
    showNotif('⚠️ Please fill all required fields');
    return;
  }

  // Save delivery data for order placement later
  _pendingOrderData = {
    name, phone, addr, pin,
    city:    document.getElementById('co_city').value,
    payment: window._selectedPayMethod,
    total,
    subtotal: window._checkoutSubtotal
  };

  // Switch to Step 2
  document.getElementById('coStep1').style.display = 'none';
  document.getElementById('coStep2').style.display = 'block';

  const method = window._selectedPayMethod;

  // Show QR only for UPI
  const qrSection = document.getElementById('coQRSection');
  if (method === 'upi') {
    qrSection.style.display = 'block';
    document.getElementById('coOtpDesc').textContent = 'Scan the QR or pay via UPI ID, then enter OTP';
  } else if (method === 'cod') {
    qrSection.style.display  = 'none';
    document.getElementById('coOtpDesc').textContent = 'Confirm your order with OTP sent to your number';
  } else {
    qrSection.style.display  = 'none';
    document.getElementById('coOtpDesc').textContent = 'An OTP has been sent to verify your payment';
  }

  showNotif('📲 OTP sent to ' + phone.slice(0,6) + 'XXXX');
  startResendTimer();
  document.getElementById('otp0')?.focus();
}

/* ── OTP Input Helpers ── */
function otpNext(el, idx) {
  el.value = el.value.replace(/\D/g, '');
  if (el.value && idx < 5) document.getElementById('otp' + (idx+1))?.focus();
}
function otpBack(e, idx) {
  if (e.key === 'Backspace' && !e.target.value && idx > 0) document.getElementById('otp' + (idx-1))?.focus();
}
function getOTPValue() {
  let otp = '';
  for (let i = 0; i < 6; i++) {
    const el = document.getElementById('otp' + i);
    otp += el ? (el.value || '') : '';
  }
  return otp;
}

/* ── Resend OTP Timer ── */
function startResendTimer() {
  let seconds = 30;
  const btn   = document.getElementById('resendOtpBtn');
  const timer = document.getElementById('resendTimer');
  if (!btn || !timer) return;
  btn.disabled     = true;
  timer.textContent = `(${seconds}s)`;
  clearInterval(_otpResendTimer);
  _otpResendTimer = setInterval(() => {
    seconds--;
    timer.textContent = `(${seconds}s)`;
    if (seconds <= 0) {
      clearInterval(_otpResendTimer);
      btn.disabled      = false;
      timer.textContent = '';
    }
  }, 1000);
}

function resendOTP() {
  showNotif('📲 OTP resent to your number');
  [0,1,2,3,4,5].forEach(i => { const el = document.getElementById('otp'+i); if (el) el.value = ''; });
  document.getElementById('otp0')?.focus();
  startResendTimer();
}

/* ── Go Back to Step 1 ── */
function backToStep1() {
  document.getElementById('coStep1').style.display = 'block';
  document.getElementById('coStep2').style.display = 'none';
}

/* ── Verify OTP & Place Order ── */
function verifyAndPlaceOrder() {
  const otp = getOTPValue();
  if (otp.length < 6 || otp.trim() === '') {
  showNotif('⚠️ Please enter all 6 digits');
  return;
}

  // Demo: Accept any 6-digit OTP. In production, verify with backend.
  clearInterval(_otpResendTimer);

  const data = _pendingOrderData;
  if (!data) { showNotif('⚠️ Session expired. Please retry.'); closeCheckout(); return; }

  const all       = [...PRODUCTS_DB,...myProducts];
  const orderId   = 'ORD-' + Date.now();
  const payLabel  = { upi:'UPI Payment', netbanking:'Net Banking', card:'Card Payment', cod:'Cash on Delivery' }[data.payment] || data.payment;

  const order = {
    id: orderId,
    items: [...cart],
    address: { name: data.name, addr: data.addr, pin: data.pin, city: data.city, phone: data.phone },
    payment: payLabel,
    total: data.total,
    subtotal: data.subtotal,
    status: data.payment === 'cod' ? 'confirmed' : 'confirmed',
    placedAt: new Date().toISOString(),
    steps: ['Order Placed','Confirmed','Packed','Shipped','Delivered'],
    currentStep: 1
  };

  orders.unshift(order);

  cart.forEach(ci => {
    const p = all.find(x => x.id === ci.id);
    if (p && p.farmerId) {
      sellerOrders.unshift({
        id: 'SO-' + Date.now() + Math.random(), orderId,
        product: p.name, qty: ci.qty,
        buyerName: currentUser.name, buyerPhone: currentUser.phone,
        total: p.price * ci.qty, status: 'pending',
        placedAt: new Date().toISOString()
      });
    }
  });

  notifications.unshift({
    id: 'N-' + Date.now(), type: 'payment', icon: '💰',
    title: 'Payment Successful!',
    msg: `₹${data.total.toLocaleString()} paid via ${payLabel} · Order ${orderId}`,
    time: new Date().toISOString(), read: false
  });

  // Show Step 3 — Success
  document.getElementById('coStep2').style.display = 'none';
  document.getElementById('coStep3').style.display = 'block';
  document.getElementById('coSuccessMsg').textContent  = `Order ${orderId} confirmed · ${payLabel}`;
  document.getElementById('coOrderSummary').innerHTML  = `
    <div style="font-size:.84rem;">
      ${cart.map(ci => {
        const p = all.find(x => x.id === ci.id); if (!p) return '';
        return `<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #e8f5e9;">
          <span>${p.emoji} ${p.name} × ${ci.qty}kg</span>
          <strong>₹${(p.price*ci.qty).toLocaleString()}</strong>
        </div>`;
      }).join('')}
      <div style="display:flex;justify-content:space-between;padding:8px 0 2px;font-weight:800;color:var(--g1);">
        <span>Total Paid</span><span>₹${data.total.toLocaleString()}</span>
      </div>
    </div>`;

  cart = [];
  _pendingOrderData = null;
  save(); updateCartDot(); buildSidebar();
}

function closeCheckout()       { document.getElementById('checkoutModal').style.display = 'none'; }
function closeCheckoutOutside(e){ if (e.target === document.getElementById('checkoutModal')) closeCheckout(); }

/* ══════════════════════════════════════════
   ORDERS
══════════════════════════════════════════ */
function renderOrders() {
  const all     = [...PRODUCTS_DB,...myProducts];
  const content = document.getElementById('ordersContent');
  if (!orders.length) {
    content.innerHTML = `<div style="text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">📦</div><p style="margin-top:12px;">No orders yet.</p><button class="nav-btn nav-btn-green" style="margin-top:14px;padding:11px 22px;" onclick="goPage('products')">Shop Now</button></div>`;
    return;
  }
  content.innerHTML = orders.map(ord => {
    const statusClass = { confirmed:'status-confirmed',pending:'status-pending',shipped:'status-shipped',delivered:'status-delivered',cancelled:'status-cancelled' }[ord.status] || 'status-pending';
    const steps   = ['Order Placed','Confirmed','Packed','Shipped','Delivered'];
    const curStep = (ord.currentStep !== undefined && ord.currentStep !== null)
  ? ord.currentStep
  : 1;
    return `
      <div class="order-card">
        <div class="order-header">
          <div class="order-id">Order <strong>${ord.id}</strong> · ${new Date(ord.placedAt).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</div>
          <span class="order-status ${statusClass}">${ord.status.charAt(0).toUpperCase()+ord.status.slice(1)}</span>
        </div>
        <div style="padding:12px 18px 0;"><div class="tracking-steps">
          ${steps.map((s,i) => `<div class="t-step ${ord.status==='delivered'?'done':i<curStep?'done':i===curStep?'current':''}">
            <div class="t-step-circle">${i<curStep?'✓':i===curStep?'●':i+1}</div>
            <div class="t-step-label">${s}</div>
          </div>`).join('')}
        </div></div>
        <div class="order-items">${ord.items.map(ci => {
          const p = all.find(x => x.id === ci.id); if (!p) return '';
          return `<div class="oi-row"><div class="oi-emoji">${p.emoji}</div><div><div class="oi-name">${p.name}</div><div class="oi-sub">${ci.qty}kg · ${p.farmer}</div></div><div class="oi-price">₹${(p.price*ci.qty).toLocaleString()}</div></div>`;
        }).join('')}</div>
        <div class="order-footer">
          <div>Delivery to <strong>${ord.address?.city||'—'}</strong> · <span style="color:#666;font-size:.8rem;">via ${ord.payment||'—'}</span> · Total: <strong style="color:var(--g1);">₹${ord.total.toLocaleString()}</strong></div>
          ${ord.status!=='delivered'&&ord.status!=='cancelled'?`<button class="track-btn" onclick="openTracking('${ord.id}')">Track Order</button>`:''}
        </div>
      </div>`;
  }).join('');
}

/* ══════════════════════════════════════════
   ORDER TRACKING MODAL
══════════════════════════════════════════ */
let _trackingOrderId = null;
let _trackingTimer   = null;

function ensureTrackingModal() {
  if (document.getElementById('trackingModal')) return;
  const wrap     = document.createElement('div');
  wrap.id        = 'trackingModal';
  wrap.className = 'modal-overlay';
  wrap.style.display = 'none';
  wrap.onclick   = (e) => { if (e.target === wrap) closeTracking(); };
  wrap.innerHTML = `<div class="modal-box" style="width:560px;" onclick="event.stopPropagation()">
    <button class="modal-close" onclick="closeTracking()">✕</button>
    <div id="trackingContent"></div>
  </div>`;
  document.body.appendChild(wrap);
}

function trackingMeta(ord) {
  const step = ord.currentStep ?? 0;
  const city = ord.address?.city || '—';
  const map  = [
    {eta:'—',          loc:'Order received'},
    {eta:'2–4 hrs',    loc:'Confirmed · Preparing pickup'},
    {eta:'6–12 hrs',   loc:'Packed · Ready for dispatch'},
    {eta:'1–2 days',   loc:`In transit to ${city}`},
    {eta:'Today',      loc:`Out for delivery · ${city}`},
  ];
  return map[Math.min(Math.max(step,0),4)] || map[0];
}

function openTracking(orderId) {
  ensureTrackingModal();
  _trackingOrderId = orderId;
  document.getElementById('trackingModal').style.display = 'flex';
  renderTracking();
  clearInterval(_trackingTimer);
  _trackingTimer = setInterval(renderTracking, 2500);
}

function closeTracking() {
  const modal = document.getElementById('trackingModal');
  if (modal) modal.style.display = 'none';
  _trackingOrderId = null;
  clearInterval(_trackingTimer);
  _trackingTimer   = null;
}

function renderTracking() {
  if (!_trackingOrderId) return;
  const ord = orders.find(o => o.id === _trackingOrderId);
  const el  = document.getElementById('trackingContent');
  if (!el)  return;
  if (!ord) { el.innerHTML = `<div class="modal-title">Order not found</div>`; return; }
  const steps       = ord.steps?.length ? ord.steps : ['Order Placed','Confirmed','Packed','Shipped','Delivered'];
  const cur         = ord.currentStep ?? 1;
  const statusClass = { confirmed:'status-confirmed',pending:'status-pending',shipped:'status-shipped',delivered:'status-delivered',cancelled:'status-cancelled' }[ord.status] || 'status-pending';
  const meta        = trackingMeta(ord);
  el.innerHTML = `
    <div class="modal-title" style="text-align:left;font-size:1.1rem;margin-bottom:4px;">📍 Track Order</div>
    <div class="modal-sub" style="text-align:left;margin-bottom:12px;">
      Order <strong>${ord.id}</strong> &nbsp;·&nbsp;
      <span class="order-status ${statusClass}" style="display:inline-block;">${(ord.status||'pending').charAt(0).toUpperCase()+(ord.status||'pending').slice(1)}</span>
    </div>
    <div style="background:var(--sand);border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:14px;">
      <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div><div style="font-size:.7rem;color:var(--sub);text-transform:uppercase;">Current location</div><div style="font-weight:700;">${meta.loc}</div></div>
        <div><div style="font-size:.7rem;color:var(--sub);text-transform:uppercase;">ETA</div><div style="font-weight:700;color:var(--g1);">${meta.eta}</div></div>
        <button class="fl-btn fl-btn-view" style="padding:8px 12px;border-radius:10px;" onclick="renderTracking()">Refresh</button>
      </div>
    </div>
    <div class="tracking-steps" style="margin:14px 0 6px;">
      ${steps.map((s,i) => `<div class="t-step ${ord.status==='delivered'?'done':i<cur?'done':i===cur?'current':''}">
        <div class="t-step-circle">${i<cur?'✓':i===cur?'●':i+1}</div>
        <div class="t-step-label">${s}</div>
      </div>`).join('')}
    </div>
    <div style="font-size:.78rem;color:var(--sub);margin-bottom:14px;">Last updated: ${new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}</div>
    <div style="display:grid;gap:10px;">
      <div class="pd-attr"><div class="pd-attr-label">Delivery</div><div class="pd-attr-val">${ord.address?.city||'—'} · PIN ${ord.address?.pin||'—'}</div></div>
      <div class="pd-attr"><div class="pd-attr-label">Payment</div><div class="pd-attr-val">${ord.payment||'—'}</div></div>
      <div class="pd-attr"><div class="pd-attr-label">Total</div><div class="pd-attr-val">₹${(ord.total||0).toLocaleString()}</div></div>
    </div>`;
}

/* ══════════════════════════════════════════
   SELLER ORDERS
══════════════════════════════════════════ */
function renderSellerOrders() {
  const content = document.getElementById('sellerOrdersContent');
  if (!sellerOrders.length) {
    content.innerHTML = `<div style="text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">📬</div><p style="margin-top:12px;">No incoming orders yet. Add products to start selling!</p></div>`;
    return;
  }
  content.innerHTML = sellerOrders.map((o,i) => {
    const statusClass = { pending:'status-pending',confirmed:'status-confirmed',shipped:'status-shipped',delivered:'status-delivered' }[o.status] || 'status-pending';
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
        ${o.status==='pending'    ? `<button class="track-btn" onclick="updateSellerOrder(${i},'confirmed')">✅ Confirm</button><button class="track-btn" style="background:var(--red);" onclick="updateSellerOrder(${i},'cancelled')">✕ Decline</button>` : ''}
        ${o.status==='confirmed'  ? `<button class="track-btn" onclick="updateSellerOrder(${i},'shipped')">🚚 Mark Shipped</button>` : ''}
        ${o.status==='shipped'    ? `<button class="track-btn" onclick="updateSellerOrder(${i},'delivered')">✅ Mark Delivered</button>` : ''}
        <span style="margin-left:auto;font-size:.78rem;color:var(--sub);">${new Date(o.placedAt).toLocaleDateString()}</span>
      </div>
    </div>`;
  }).join('');
}

function updateSellerOrder(idx, status) {
  const so = sellerOrders[idx];
  so.status = status;

  // Find and update the matching buyer order
  const ord = orders.find(o => o.id === so.orderId);
  if (ord) {
    const stepMap = {
      confirmed: 1,
      packed:    2,
      shipped:   3,
      delivered: 4,
      cancelled: 0
    };
    const nextStep = stepMap[status];
    if (nextStep !== undefined) ord.currentStep = nextStep;

    // Set the correct status label
    ord.status = status;

    // For delivered — make sure step is exactly 4
    if (status === 'delivered') {
      ord.currentStep = 4;
      ord.status      = 'delivered';
    }
  }
  notifications.unshift({ id:'N-'+Date.now(), type:'status', icon:'📬',
    title: 'Order ' + status.charAt(0).toUpperCase()+status.slice(1),
    msg: `Order ${so.orderId||''} for ${so.product} has been ${status}.`,
    time: new Date().toISOString(), read: false });
  save(); buildSidebar(); renderSellerOrders();
  if (currentPage === 'orders') renderOrders();
  if (_trackingOrderId && ord && _trackingOrderId === ord.id) renderTracking();
  showNotif(`✅ Order ${status}`);
}

/* ══════════════════════════════════════════
   MY PRODUCTS
══════════════════════════════════════════ */
function renderMyProducts() {
  const grid = document.getElementById('myProductsGrid');
  if (!myProducts.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">🌾</div><p style="margin-top:12px;">You haven't listed any products yet.</p><button class="nav-btn nav-btn-green" style="margin-top:14px;padding:11px 22px;" onclick="goPage('add-product')">+ Add First Product</button></div>`;
    return;
  }
  grid.innerHTML = myProducts.map(p => prodCard(p)).join('');
}

function submitProduct() {
  if (!currentUser) { openModal(); return; }
  const name  = document.getElementById('ap_name').value.trim();
  const price = parseFloat(document.getElementById('ap_price').value);
  const qty   = parseInt(document.getElementById('ap_qty').value);
  if (!name || !price || !qty) { showNotif('⚠️ Please fill required fields'); return; }
  const emojis = { 'Vegetables':'🥦','Fruits':'🍎','Grains':'🌾','Pulses':'🫘','Dry Fruits':'🥜','Spices':'🌶️','Other':'📦' };
  const cat    = document.getElementById('ap_cat').value;
  const newProd = {
    id: Date.now(), name, emoji: emojis[cat]||'📦', cat, price, qty,
    minOrder: parseInt(document.getElementById('ap_minorder').value) || 10,
    grade:    document.getElementById('ap_grade').value,
    state:    document.getElementById('ap_state').value,
    loc:      document.getElementById('ap_district').value,
    farmer: currentUser.name, farmerId: currentUser.id,
    organic: document.getElementById('ap_organic').value !== 'no',
    desc:    document.getElementById('ap_desc').value,
    delivery:document.getElementById('ap_delivery').value,
    rating: 0, reviews: 0,
    dateAdded: new Date().toISOString().split('T')[0]
  };
  myProducts.unshift(newProd);
  notifications.unshift({ id:'N-'+Date.now(), type:'product', icon:'✅', title:'Product Listed!', msg:`${name} is now live on AgriMandi.`, time:new Date().toISOString(), read:false });
  save(); buildSidebar();
  showNotif(`🎉 "${name}" listed successfully!`);
  ['ap_name','ap_price','ap_qty','ap_minorder','ap_district','ap_desc'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  goPage('my-products');
}

/* ══════════════════════════════════════════
   WISHLIST
══════════════════════════════════════════ */
function toggleWish(e, pid) {
  e.stopPropagation();
  if (!currentUser) { openModal(); return; }
  const p   = [...PRODUCTS_DB,...myProducts].find(x => x.id === pid);
  if (!p) return;
  const idx = wishlist.findIndex(w => w.id === pid);
  if (idx > -1) { wishlist.splice(idx,1); showNotif('💔 Removed from wishlist'); }
  else           { wishlist.push({ id: pid }); showNotif('❤️ Added to wishlist!'); }
  save(); buildSidebar();
  if (currentPage === 'products') renderProdGrid();
  if (currentPage === 'home')     buildHomeProdGrid();
  renderWishlist();
}

function renderWishlist() {
  const all   = [...PRODUCTS_DB,...myProducts];
  const grid  = document.getElementById('wishlistGrid');
  const items = wishlist.map(w => all.find(x => x.id === w.id)).filter(Boolean);
  if (!items.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">❤️</div><p style="margin-top:12px;">No saved products yet. Heart a product to save it!</p></div>`;
    return;
  }
  grid.innerHTML = items.map(p => prodCard(p)).join('');
}

/* ══════════════════════════════════════════
   NOTIFICATIONS
══════════════════════════════════════════ */
function renderNotifications() {
  const list   = document.getElementById('notifList');
  const sub    = document.getElementById('notifSubtitle');
  const unread = notifications.filter(n => !n.read).length;
  if (sub) sub.textContent = `${unread} unread`;
  if (!notifications.length) {
    list.innerHTML = `<div style="text-align:center;padding:60px;color:var(--sub);"><div style="font-size:3rem;">🔔</div><p style="margin-top:12px;">No notifications yet.</p></div>`;
    return;
  }
  list.innerHTML = notifications.map((n,i) => `
    <div class="notif-card${n.read?'':' unread'}">
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-body">
        <div class="notif-title">${n.title}</div>
        <div class="notif-msg">${n.msg}</div>
        <div class="notif-time">${timeAgo(n.time)}</div>
      </div>
      ${!n.read ? `<button class="notif-mark" onclick="markRead(${i})">Mark read</button>` : ''}
    </div>`).join('');
}

function markRead(i)    { notifications[i].read = true; save(); buildSidebar(); renderNotifications(); }
function markAllRead()  { notifications.forEach(n => n.read = true); save(); buildSidebar(); renderNotifications(); }
function timeAgo(iso)   {
  const diff = (Date.now() - new Date(iso)) / 1000;
  if (diff < 60)    return 'Just now';
  if (diff < 3600)  return Math.floor(diff/60) + 'm ago';
  if (diff < 86400) return Math.floor(diff/3600) + 'h ago';
  return Math.floor(diff/86400) + 'd ago';
}

/* ══════════════════════════════════════════
   PROFILE
══════════════════════════════════════════ */
function renderProfile() {
  if (!currentUser) {
    document.getElementById('profileContent').innerHTML = `<div style="text-align:center;padding:60px;"><div style="font-size:3rem;">👤</div><p style="margin-top:12px;color:var(--sub);">Please login to view your profile.</p><button class="nav-btn nav-btn-green" style="margin-top:14px;padding:11px 22px;" onclick="openModal()">Login</button></div>`;
    return;
  }
  const initials = currentUser.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
  document.getElementById('profileContent').innerHTML = `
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
      ${currentUser.role==='farmer' ? `
        <div class="profile-stat"><div class="ps-val">${myProducts.length}</div><div class="ps-lbl">Products Listed</div></div>
        <div class="profile-stat"><div class="ps-val">${sellerOrders.length}</div><div class="ps-lbl">Orders Received</div></div>
      ` : `
        <div class="profile-stat"><div class="ps-val">₹${orders.reduce((a,o)=>a+o.total,0).toLocaleString()}</div><div class="ps-lbl">Total Spent</div></div>
        <div class="profile-stat"><div class="ps-val">${notifications.filter(n=>!n.read).length}</div><div class="ps-lbl">Unread Notifications</div></div>
      `}
    </div>
    <div class="form-card" style="margin-top:18px;max-width:500px;">
      <h2>Account Details</h2>
      <div style="display:grid;gap:10px;margin-top:12px;">
        <div class="pd-attr"><div class="pd-attr-label">Name</div><div class="pd-attr-val">${currentUser.name}</div></div>
        <div class="pd-attr"><div class="pd-attr-label">Phone</div><div class="pd-attr-val">${currentUser.phone}</div></div>
        <div class="pd-attr"><div class="pd-attr-label">Role</div><div class="pd-attr-val">${currentUser.role.charAt(0).toUpperCase()+currentUser.role.slice(1)}</div></div>
        <div class="pd-attr"><div class="pd-attr-label">State</div><div class="pd-attr-val">${currentUser.state}</div></div>
      </div>
      <button class="form-submit" style="margin-top:14px;" onclick="doLogout()">🚪 Logout</button>
    </div>`;
}

/* ══════════════════════════════════════════
   MANDI BHAV
══════════════════════════════════════════ */
function renderBhav() {
  const search = (document.getElementById('bhavSearch')?.value || '').toLowerCase();
  const cat    = document.getElementById('bhavCatFilter')?.value  || '';
  const mandi  = document.getElementById('bhavMandiFilter')?.value || '';
  const src    = livePrices.length ? BHAV_DATA.map((r,i) => { const lp = livePrices[i]||r; return {...r, min:lp.currentMin||r.min, max:lp.currentMax||r.max, modal:lp.currentModal||r.modal, chg:lp.chg||r.chg}; }) : BHAV_DATA;
  let data     = [...src];
  if (search) data = data.filter(r => r.name.toLowerCase().includes(search) || r.mandi.toLowerCase().includes(search) || r.cat.toLowerCase().includes(search));
  if (cat)    data = data.filter(r => r.cat === cat);
  if (mandi)  data = data.filter(r => r.mandi === mandi);
  const bhavUpd = document.getElementById('bhavLastUpdated');
  if (bhavUpd) bhavUpd.textContent = new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  document.getElementById('bhavBody').innerHTML = data.map(r => `
    <tr>
      <td><strong>${r.name}</strong></td><td>${r.cat}</td><td>${r.mandi}</td>
      <td class="price-cell">₹${r.min.toLocaleString()}</td>
      <td class="price-cell">₹${r.max.toLocaleString()}</td>
      <td class="price-cell" style="font-size:.92rem;">₹${r.modal.toLocaleString()}</td>
      <td class="${r.chg>0?'chg-up':r.chg<0?'chg-dn':'chg-eq'}">${r.chg>0?'▲ +'+r.chg:r.chg<0?'▼ '+Math.abs(r.chg):'—'}</td>
    </tr>`).join('');
  const cardsEl = document.getElementById('bhavCards');
  if (cardsEl) {
    cardsEl.innerHTML = data.map(r => `
      <div class="bhav-card">
        <div class="bhav-card-top">
          <div><div class="bhav-card-name">${r.name}</div><div class="bhav-card-meta">📍 ${r.mandi} · ${r.cat}</div></div>
          <span class="bhav-card-chg ${r.chg>0?'up':r.chg<0?'dn':'eq'}">${r.chg>0?'▲ +'+r.chg:r.chg<0?'▼ '+Math.abs(r.chg):'— No change'}</span>
        </div>
        <div class="bhav-card-prices">
          <div class="bhav-price-box"><div class="bhav-price-label">Min</div><div class="bhav-price-val">₹${r.min.toLocaleString()}</div></div>
          <div class="bhav-price-box"><div class="bhav-price-label">Modal</div><div class="bhav-price-val" style="color:var(--g1);font-size:.9rem;">₹${r.modal.toLocaleString()}</div></div>
          <div class="bhav-price-box"><div class="bhav-price-label">Max</div><div class="bhav-price-val">₹${r.max.toLocaleString()}</div></div>
        </div>
      </div>`).join('');
  }
}

/* ══════════════════════════════════════════
   AUTH
══════════════════════════════════════════ */
function openModal()  { document.getElementById('authModal').style.display = 'flex'; }
function closeModal() { document.getElementById('authModal').style.display = 'none'; }
function closeModalOutside(e) { if (e.target === document.getElementById('authModal')) closeModal(); }

function switchTab(tab, btn) {
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.getElementById('loginForm').style.display    = tab === 'login'    ? 'block' : 'none';
  document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
}

function selectRole(role) {
  selectedRole = role;
  document.querySelectorAll('.role-option').forEach(r => r.classList.remove('active'));
  document.getElementById('role-' + role).classList.add('active');
}

async function doLogin() {
  const phone = document.getElementById('loginPhone').value.trim();
  const pass  = document.getElementById('loginPass').value;
  if (!phone || !pass) { showNotif('⚠️ Please fill all fields'); return; }
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: phone, password: pass })
    });
    const data = await res.json();
    if (data.success || data.token) {
      authToken   = data.token;
      currentUser = data.user;
      localStorage.setItem('am_token', authToken);
      localStorage.setItem('am_user',  JSON.stringify(currentUser));
      await backendPull();
      closeModal(); updateAuthUI(); buildSidebar(); updateCartDot();
      showNotif(`👋 Welcome back, ${currentUser.name}!`);
      goPage('home');
    } else { showNotif('❌ ' + (data.message || 'Invalid credentials')); }
  } catch (e) { showNotif('⚠️ Cannot connect to server. Is backend running?'); }
}

async function doRegister() {
  const name     = document.getElementById('regName').value.trim();
  const phone    = document.getElementById('regPhone').value.trim();
  const state    = document.getElementById('regState').value;
  const pass     = document.getElementById('regPass').value;
  const roleEl   = document.querySelector('.role-option.active');
  const role     = roleEl ? roleEl.id.replace('role-', '') : selectedRole;
  if (!name || !phone || !pass) { showNotif('⚠️ Please fill all fields'); return; }
  if (pass.length < 6)          { showNotif('⚠️ Password must be at least 6 characters'); return; }
  if (!/^[6-9]\d{9}$/.test(phone)) { showNotif('⚠️ Enter valid 10-digit mobile number'); return; }
  try {
    const res  = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email: `${phone}@agrimandi.in`, phone, password: pass, role, state })
    });
    const data = await res.json();
    if (data.success || data.token) {
      authToken   = data.token;
      currentUser = { ...data.user, joinedAt: new Date().toISOString() };
      localStorage.setItem('am_token', authToken);
      localStorage.setItem('am_user',  JSON.stringify(currentUser));
      notifications.unshift({ id:'N-'+Date.now(), type:'welcome', icon:'🎉', title:'Welcome to AgriMandi!',
        msg:`Hi ${name}! ${role==='farmer'?'Start listing your produce!':'Start shopping fresh produce!'}`, time:new Date().toISOString(), read:false });
      save(); await backendPull();
      closeModal(); updateAuthUI(); buildSidebar(); updateCartDot();
      showNotif(`🎉 Welcome to AgriMandi, ${name}!`);
      goPage('home');
    } else { showNotif('⚠️ ' + (data.message || 'Registration failed')); }
  } catch (e) { showNotif('⚠️ Cannot connect to server. Is backend running?'); }
}

function doLogout() {
  currentUser = null; authToken = '';
  localStorage.removeItem('am_token'); localStorage.removeItem('am_user');
  cart = []; wishlist = []; orders = []; notifications = []; myProducts = []; sellerOrders = [];
  save(false); updateAuthUI(); buildSidebar(); updateCartDot();
  showNotif('👋 Logged out successfully'); goPage('home');
}

function updateAuthUI() {
  const btn     = document.getElementById('authBtn');
  const sellBtn = document.getElementById('sellBtn');
  if (!btn) return;
  if (currentUser) {
    btn.textContent = `👤 ${currentUser.name.split(' ')[0]}`;
    btn.className   = 'nav-btn nav-btn-green';
    btn.onclick     = () => goPage('profile');
    if (sellBtn) sellBtn.style.display = currentUser.role === 'farmer' ? 'block' : 'none';
  } else {
    btn.textContent = 'Login / Register';
    btn.className   = 'nav-btn nav-btn-orange';
    btn.onclick     = openModal;
    if (sellBtn) sellBtn.style.display = 'none';
  }
}

function buyNow(pid) {
  if (!currentUser) { openModal(); showNotif('⚠️ Please login to buy'); return; }
  addToCart(pid);
  setTimeout(() => openCheckout(), 300);
}

/* ══════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════ */
function goPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) el.classList.add('active');
  currentPage = page;
  if (page === 'cart')          renderCart();
  if (page === 'orders')        renderOrders();
  if (page === 'seller-orders') renderSellerOrders();
  if (page === 'my-products')   renderMyProducts();
  if (page === 'notifications') renderNotifications();
  if (page === 'wishlist')      renderWishlist();
  if (page === 'profile')       renderProfile();
  if (page === 'products')      renderProdGrid();
  
  if (page === 'bhav')          renderBhav();
  if (page === 'messages')      renderAllMessages();
  if (page === 'dashboard')     renderDashboard();
  if (page === 'settings')      renderSettings();{ /* static page */ }
  window.scrollTo(0, 64);
}

/* ══════════════════════════════════════════
   MOBILE DRAWER
══════════════════════════════════════════ */
function toggleDrawer() {
  const drawer  = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const btn     = document.getElementById('hamburgerBtn');
  const isOpen  = drawer.classList.contains('open');
  if (isOpen) {
    drawer.classList.remove('open'); overlay.classList.remove('open'); btn.classList.remove('open');
  } else {
    buildDrawerContent(); drawer.classList.add('open'); overlay.classList.add('open'); btn.classList.add('open');
  }
}

function closeDrawer() {
  document.getElementById('mobileDrawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('hamburgerBtn').classList.remove('open');
}

function buildDrawerContent() {
  const dc             = document.getElementById('drawerContent');
  if (!dc) return;
  const unreadNotifs   = notifications.filter(n => !n.read).length;
  const incomingOrders = sellerOrders.filter(o => o.status === 'pending').length;
  if (!currentUser) {
    dc.innerHTML = `
      <div style="padding:16px;border-bottom:1px solid var(--border);">
        <p style="font-size:.82rem;color:var(--sub);margin-bottom:10px;">Login to access orders, wishlist & seller tools.</p>
        <button class="nav-btn nav-btn-green" style="width:100%;padding:11px;border-radius:8px;" onclick="openModal();closeDrawer()">Login / Register Free</button>
      </div>
      ${drawerBrowseLinks()}`;
  } else {
    const initials = currentUser.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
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
      <div class="sb-item" onclick="goPage('messages');closeDrawer()"><span class="sb-icon">💬</span> Messages</div>
      <div class="sb-item" onclick="goPage('dashboard');closeDrawer()"><span class="sb-icon">📈</span> Dashboard</div>
      <div class="sb-item" onclick="goPage('settings');closeDrawer()"><span class="sb-icon">⚙️</span> Settings</div>
      <div class="sb-divider"></div>
      ${currentUser.role==='farmer'?`
        <div class="sb-section">SELLER TOOLS</div>
        <div class="sb-item" onclick="goPage('add-product');closeDrawer()"><span class="sb-icon">➕</span> Add Product</div>
        <div class="sb-item" onclick="goPage('my-products');closeDrawer()"><span class="sb-icon">🌾</span> My Products ${myProducts.length?`<span class="sb-badge green">${myProducts.length}</span>`:''}</div>
        <div class="sb-item" onclick="goPage('seller-orders');closeDrawer()"><span class="sb-icon">📬</span> Incoming Orders ${incomingOrders?`<span class="sb-badge">${incomingOrders}</span>`:''}</div>
        <div class="sb-divider"></div>` : ''}
      ${drawerBrowseLinks()}
      <div class="sb-divider"></div>
      <div class="sb-item" onclick="doLogout();closeDrawer()" style="color:var(--red);"><span class="sb-icon">🚪</span> Logout</div>
      <div style="height:20px;"></div>`;
  }
}

function drawerBrowseLinks() {
  const allCount = PRODUCTS_DB.length + myProducts.length;
  return `
    <div class="sb-section">BROWSE</div>
    <div class="sb-item" onclick="goPage('home');closeDrawer()"><span class="sb-icon">🏠</span> Home</div>
    <div class="sb-item" onclick="filterByCat('',null);closeDrawer()"><span class="sb-icon">🏪</span> All Products <span class="sb-badge green">${allCount}</span></div>
    <div class="sb-item" onclick="goPage('bhav');closeDrawer()"><span class="sb-icon">📊</span> Mandi Bhav</div>
    <div class="sb-divider"></div>
    <div class="sb-section">CATEGORIES</div>
    ${CATEGORIES.map(c => {
      const cnt = [...PRODUCTS_DB,...myProducts].filter(p => p.cat === c.key).length;
      return `<div class="sb-cat-item" onclick="filterByCat('${c.key}',null);closeDrawer()"><span>${c.emoji}</span>${c.name}<span class="sb-cat-count">${cnt}</span></div>`;
    }).join('')}
    <div class="sb-divider"></div>
    <div class="sb-item" onclick="goPage('add-product');closeDrawer()"><span class="sb-icon">➕</span> Sell on AgriMandi</div>`;
}

/* ══════════════════════════════════════════
   TOAST NOTIFICATION
══════════════════════════════════════════ */
function showNotif(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'flex';
  clearTimeout(t._t);
  t._t = setTimeout(() => t.style.display = 'none', 3200);
}

/* ══════════════════════════════════════════
   PRODUCT IMAGES
══════════════════════════════════════════ */
function getProductImage(productName, category) {
  const name = productName.toLowerCase();

  // ── VEGETABLES ──
  if (name.includes('tomato'))
    return 'https://tiimg.tistatic.com/fp/1/007/531/organic-fresh-red-colour-tomato-with-high-nutritious-values-taste-225.jpg';
  if (name.includes('onion'))
    return 'https://www.jiomart.com/images/product/original/590003515/onion-1-kg-product-images-o590003515-p590003515-0-202511020955.jpg?im=Resize=(420,420)';
  if (name.includes('potato'))
    return 'https://www.foodrepublic.com/img/gallery/the-healthiest-and-unhealthiest-ways-to-cook-potatoes/intro-1720461077.jpg';
  if (name.includes('spinach') || name.includes('palak'))
    return 'https://goodfoodtoall.com/wp-content/uploads/2025/09/spinach.jpg';
  if (name.includes('green chilli') || name.includes('hari mirch'))
    return 'https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/5a167894463a877a59b4cd0d3722ef34';
  if (name.includes('cauliflow'))
    return 'https://m.media-amazon.com/images/I/91EdPVzD99L._AC_UF1000,1000_QL80_.jpg';
  if (name.includes('cabbage'))
    return 'https://m.media-amazon.com/images/I/61o2psqt4JL._AC_UF1000,1000_QL80_.jpg';
  if (name.includes('carrot'))
    return 'https://www.trustbasket.com/cdn/shop/articles/Carrot.jpg?v=1688378789';
  if (name.includes('garlic'))
    return 'https://connect.healthkart.com/wp-content/uploads/2016/12/Banner-2021-05-05T174631.491.jpg';
  if (name.includes('brinjal') || name.includes('baingan'))
    return 'https://pushtiorganics.com/cdn/shop/files/Brinjal_d2d7db50-62dd-4b99-af45-9f0adf46703d.png?v=1709270808';
  if (name.includes('bitter') || name.includes('karela'))
    return 'https://gardeningcentre.in/cdn/shop/files/bittergourdsmal.jpg?v=1706029185';
  if (name.includes('bottle gourd') || name.includes('lauki'))
    return 'https://static.toiimg.com/thumb/msid-117627857,width-400,resizemode-4/117627857.jpg';
  if (name.includes('ridge gourd') || name.includes('turai'))
    return 'https://www.greendna.in/cdn/shop/products/50-p-ridgegourd-a782-paudha-original-imafa272k4zztb6s_832x.jpeg?v=1715243547';
  if (name.includes('lady finger') || name.includes('bhindi'))
    return 'https://img.cdnx.in/437243/SKU-0008_0-1747138078376.jpeg?width=600&format=webp';
  if (name.includes('drumstick') || name.includes('shevga'))
    return 'https://cdn.justgotochef.com/uploads/1572593510-Drumstick%20Landing.png';
  if (name.includes('beetroot'))
    return 'https://www.shutterstock.com/image-photo/red-beetroot-displayed-on-farmers-600nw-2528099867.jpg';
  if (name.includes('sweet corn') || (name.includes('corn') && !name.includes('coriander')) || name.includes('makka'))
    return 'https://m.media-amazon.com/images/I/51Fysv4pwJL.jpg';
  if (name.includes('capsicum') || name.includes('shimla'))
    return 'https://5.imimg.com/data5/HH/IV/ZG/SELLER-5174442/capsicum-500x500.jpg';
  if (name.includes('cucumber') || name.includes('kakdi'))
    return 'https://www.jiomart.com/images/product/original/590000170/cucumber-regular-1-kg-product-images-o590000170-p590000170-0-202410011659.jpg';
  if (name.includes('pumpkin') || name.includes('kaddu'))
    return 'https://m.media-amazon.com/images/I/51mS2B0dxIL._AC_UF1000,1000_QL80_.jpg';
  if (name.includes('radish') || name.includes('mooli'))
    return 'https://www.jiomart.com/images/product/original/590003552/radish-500-g-product-images-o590003552-p590034101-0-202410141245.jpg';
  if (name.includes('spring onion'))
    return 'https://www.johnnyseeds.com/dw/image/v2/BJGJ_PRD/on/demandware.static/-/Sites-jss-master/default/dwc5074753/images/products/vegetables/04815_01_redspring.jpg?sw=800&sh=800';
  if (name.includes('green peas') || name.includes('matar'))
    return 'https://m.media-amazon.com/images/I/51Gtuj8A+AL._AC_UF1000,1000_QL80_.jpg';
  if (name.includes('raw banana'))
    return 'https://nutritionsource.hsph.harvard.edu/wp-content/uploads/2018/08/bananas-1354785_1920-1024x683.jpg';
  if (name.includes('colocasia') || name.includes('arbi'))
    return 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400';
  if (name.includes('ginger') || name.includes('adrak'))
    return 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400';
  if (name.includes('chilli') || name.includes('mirchi'))
    return 'https://imgk.timesnownews.com/story/chilli.PNG';

  // ── FRUITS ──
  if (name.includes('alphonso') || name.includes('hapus') || name.includes('mango'))
    return 'https://rukminim2.flixcart.com/image/480/640/xif0q/shopsy-plant-sapling/z/l/i/annual-yes-yes-alphonso-langda-chousa-1-bala-plant-creation-original-imahy9ujnyh7begh.jpeg?q=90';
  if (name.includes('banana') || name.includes('kela'))
    return 'https://nutritionsource.hsph.harvard.edu/wp-content/uploads/2018/08/bananas-1354785_1920-1024x683.jpg';
  if (name.includes('grape') || name.includes('angur'))
    return 'https://media.istockphoto.com/id/489520104/photo/green-grape-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=9kg_3pMeBKYnHHjx2JECF61QwzxTikLaQ2w-6A5tOO0=';
  if (name.includes('pomegranate') || name.includes('anar'))
    return 'https://chefsmandala.com/wp-content/uploads/2018/03/Pomegranate.jpg';
  if (name.includes('strawberry'))
    return 'https://clv.h-cdn.co/assets/15/22/2048x2048/square-1432664914-strawberry-facts1.jpg';
  if (name.includes('papaya') || name.includes('papita'))
    return 'https://www.dreamfoodscaribe.com/wp-content/uploads/2024/07/papaya-fruit.webp';
  if (name.includes('sapota') || name.includes('chikoo'))
    return 'https://static.wixstatic.com/media/1536ae_98951bff631244c58fd8971e2857a88e~mv2.jpg/v1/fill/w_480,h_474,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1536ae_98951bff631244c58fd8971e2857a88e~mv2.jpg';
  if (name.includes('guava') || name.includes('amrud'))
    return 'https://media.istockphoto.com/id/1224636159/photo/closeup-of-a-red-guava-cut-in-half-in-the-background-several-guavas-and-green-leaf.jpg?s=612x612&w=0&k=20&c=KJ9YilkRRuFh0bnw64Ol0IZDfoQF7UIxyC6dRVIjaoA=';
  if (name.includes('watermelon') || name.includes('tarbuj'))
    return 'https://blueprint.ng/wp-content/uploads/2025/09/watermelon.jpg.webp';
  if (name.includes('pineapple'))
    return 'https://5aday.co.nz/assets/site/fruit-and-vegetables/_articleHero/Pineapple.jpg';
  if (name.includes('coconut') || name.includes('nariyal'))
    return 'https://media.istockphoto.com/id/2032230628/photo/coconut-isolated-coconuts-with-leaves-on-white-background-coconut-coco-half-and-leaf-full.jpg?s=612x612&w=0&k=20&c=uKfEXbKl5PVBuk3Poh0LI2WAUBm0RWuL-9J8IAhEknA=';
  if (name.includes('lemon') || name.includes('nimbu'))
    return 'https://www.saharanpurnursery.in/cdn/shop/files/seedlesslemon_450x339.jpg?v=1718608963';
  if (name.includes('orange') || name.includes('santra'))
    return 'https://upload.wikimedia.org/wikipedia/commons/4/43/Ambersweet_oranges.jpg';
  if (name.includes('custard apple') || name.includes('sitaphal'))
    return 'https://www.bbassets.com/media/uploads/p/l/10000349_23-fresho-custard-apple.jpg';
  if (name.includes('fig') || name.includes('anjeer'))
    return 'https://cdn.jwplayer.com/v2/media/CFARLhb6/poster.jpg?width=1280';
  if (name.includes('jamun'))
    return 'https://cdn1.healthians.com/blog/wp-content/uploads/2026/03/Jamun-Fruit-benefits-and-its-side-effects-950x500.webp';

  // ── GRAINS ──
  if (name.includes('wheat') || name.includes('gahu') || name.includes('gehun'))
    return 'https://cdn.britannica.com/90/94190-050-C0BA6A58/Cereal-crops-wheat-reproduction.jpg';
  if (name.includes('maize'))
    return 'https://peptechbio.com/wp-content/uploads/2023/09/wouter-supardi-salari-HE_MjmWh9eQ-unsplash-scaled.jpg';
  if (name.includes('basmati') || name.includes('rice') || name.includes('chawal'))
    return 'https://www.hamiast.com/cdn/shop/files/Authentic_Jammu_R.S._Pura_Basmati_Rice_Aromatic_Bliss_-_Hamiast-51786.jpg?v=1740486658';
  if (name.includes('jowar') || name.includes('sorghum'))
    return 'https://nuttyyogi.com/cdn/shop/products/Jowar_DSC4967.jpg?v=1606373491';
  if (name.includes('bajra') || name.includes('millet'))
    return 'https://5.imimg.com/data5/SELLER/Default/2022/1/LM/WG/LM/140653739/indian-pearl-millet-bajra--500x500.jpg';
  if (name.includes('ragi') || name.includes('nachni'))
    return 'https://m.media-amazon.com/images/I/71apa0GSWBL._AC_UF894,1000_QL80_.jpg';
  if (name.includes('soybean') || name.includes('soya'))
    return 'https://rukminim2.flixcart.com/image/480/480/xif0q/plant-seed/t/z/g/250-organic-yellow-soya-bean-whole-250-gm-0-25-kg-rudra-original-imahgdevx863eftk.jpeg?q=90';
  if (name.includes('sunflower'))
    return 'https://www.theenglishgarden.co.uk/_gatsby/file/ef6b9cdbd214434de399c03057e6c4de/37442_shutterstock_1903211632.jpg';

  // ── PULSES ──
  if (name.includes('moong') || name.includes('mung'))
    return 'https://nuttyyogi.com/cdn/shop/products/MOOONG.jpg?v=1606373709';
  if (name.includes('chana') || name.includes('chickpea'))
    return 'https://gonefarmers.com/cdn/shop/products/image_7aa2f492-0b3b-45b6-b048-a89301c7ab80_2048x.jpg?v=1602329770';
  if (name.includes('tur') || name.includes('arhar') || name.includes('toor'))
    return 'https://i0.wp.com/livelifewell.in/wp-content/uploads/2021/03/toordal-wellnest-livelifewell.jpg?fit=1000%2C1000&ssl=1';
  if (name.includes('urad'))
    return 'https://ifestore.com/wp-content/uploads/2024/03/udid-2.jpg';
  if (name.includes('masoor') || name.includes('lentil'))
    return 'https://ifestore.com/wp-content/uploads/2024/03/masur-5.jpg';
  if (name.includes('rajma') || name.includes('kidney'))
    return 'https://kashmiridarakth.com/wp-content/uploads/2024/10/Kashmiri-Red-Rajma.jpg';
  if (name.includes('vatana'))
    return 'https://ezykolhapur.com/wp-content/uploads/2024/02/VGTBL023.jpg';
  if (name.includes('matki') || name.includes('moth'))
    return 'https://shreesethkripaexports.com/wp-content/uploads/2025/07/177.png';

  // ── SPICES ──
  if (name.includes('turmeric') || name.includes('haldi'))
    return 'https://fytika.com/cdn/shop/articles/kachi_haldi_2_a8ecb8a0-8605-43ca-93c2-2571f6a856ff.jpg?v=1756159462';
  if (name.includes('black pepper') || name.includes('kali mirch'))
    return 'https://cdn.shopify.com/s/files/1/0565/4301/9147/files/Byadagi_480x480.jpg?v=1658214417';
  if (name.includes('red chilli') || name.includes('lal mirch'))
    return 'https://imgk.timesnownews.com/story/chilli.PNG';
  if (name.includes('coriander') || name.includes('dhaniya'))
    return 'https://seedsnpots.com/wp-content/uploads/2017/10/coriander.jpg';
  if (name.includes('cumin') || name.includes('jeera'))
    return 'https://media.post.rvohealth.io/wp-content/uploads/sites/3/2020/02/319562_2200-800x1200.jpg';
  if (name.includes('mustard') || name.includes('sarson') || name.includes('rai'))
    return 'https://sharmaglobletrade.com/wp-content/uploads/2024/08/Mustard-Seeds.jpg';
  if (name.includes('fenugreek') || name.includes('methi'))
    return 'https://blog-images-1.pharmeasy.in/blog/production/wp-content/uploads/2021/02/02201115/shutterstock_324427688-9.jpg';
  if (name.includes('cardamom') || name.includes('elaichi'))
    return 'https://vibrantliving.in/cdn/shop/files/CardamomGreen.png?v=1731059940&width=2048';
  if (name.includes('clove') || name.includes('lavang'))
    return 'https://tildaricelive.s3.eu-central-1.amazonaws.com/wp-content/uploads/2022/01/18135455/Cloves%402440x1200px-1024x504.jpg';
  if (name.includes('cinnamon') || name.includes('dalchini'))
    return 'https://nahazone.com/wp-content/uploads/2025/07/DIY-Cinamon-Hydrating-Hair-Spray.jpg';
  if (name.includes('asafoetida') || name.includes('hing'))
    return 'https://thumbs.dreamstime.com/b/aromatic-asafoetida-resin-powder-closeup-exploration-culinary-medicinal-spice-captivating-macro-photography-360888904.jpg';
  if (name.includes('amchur') || name.includes('dry mango') || name.includes('mango powder'))
    return 'https://nuttyyogi.com/cdn/shop/products/MangoPowder.png?v=1680766878';

  // ── DRY FRUITS ──
  if (name.includes('cashew') || name.includes('kaju'))
    return 'https://mahajanstore.com/wp-content/uploads/2022/12/Cashewnuts-Plian-1.jpg';
  if (name.includes('almond') || name.includes('badam'))
    return 'https://images.immediate.co.uk/production/volatile/sites/30/2021/02/almonds-9e25ce7.jpg?resize=1366,1366';
  if (name.includes('walnut') || name.includes('akhrot'))
    return 'https://m.media-amazon.com/images/I/71nqnA7vIML._AC_UF894,1000_QL80_.jpg';
  if (name.includes('raisin') || name.includes('kishmish'))
    return 'https://www.bharatmasala.com/wp-content/uploads/2025/05/Gemini_Generated_Image_l9q4uol9q4uol9q4-1.jpeg';
  if (name.includes('date') || name.includes('khajur'))
    return 'https://assets.clevelandclinic.org/transform/b0ae388f-994a-4dd3-a58b-c64b99b61463/dates-Fruit-Bowl-516816730-770x533-1_jpg';
  if (name.includes('peanut') || name.includes('groundnut') || name.includes('shenga'))
    return 'https://nouveauraw.com/wp-content/uploads/2015/05/fresh-peanuts-on-wooden-table-800x533.jpg';
  if (name.includes('pistachio') || name.includes('pista'))
    return 'https://rukminim2.flixcart.com/image/480/640/kwcfngw0/nut-dry-fruit/4/x/0/900-roasted-salted-pistachios-nuts-namkeen-pista-with-shelll-original-imag9fkyy78wp8xz.jpeg?q=90';
  if (name.includes('dried fig') || (name.includes('anjeer') && name.includes('dried')))
    return 'https://ayoubs.ca/cdn/shop/articles/dried_figs_520x500_520x500_2f44883e-6fe8-4993-b160-f7df8dcd8d3f_500x.png?v=1744047961';

  // ── CATEGORY FALLBACK ──
  const categoryImages = {
    'Vegetables': 'https://assistinghands.com/wp-content/uploads/2020/07/blogpost27.jpg',
    'Fruits':     'https://www.diagnosisdiet.com/assets/images/7/fruit-og-jcnp4h14m2mh5t9.jpg',
    'Grains':     'https://vaya.in/recipes/wp-content/uploads/2019/03/Whole-Grains.jpg',
    'Pulses':     'https://www.wcrf.org/wp-content/uploads/2022/02/675_mixed-legume-varieties-healthy-nutrition-2026-01-11-10-44-50-utc.jpg',
    'Spices':     'https://www.viralspices.com/wp-content/uploads/2018/07/Spices.jpg',
    'Dry Fruits': 'https://shop.tulsidas.com/cdn/shop/collections/nuts-dried-fruits-194404.jpg?v=1685168547',
  };
  return categoryImages[category] || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400';
  /* ══════════════════════════════════════════
   HERO CAROUSEL
══════════════════════════════════════════ */
let _carIdx      = 0;
let _carTotal    = 0;
let _carTimer    = null;
let _carDragging = false;
let _carStartX   = 0;

function initCarousel() {
  const track  = document.getElementById('carouselTrack');
  const dotsEl = document.getElementById('carouselDots');
  if (!track || !dotsEl) return;

  _carTotal = track.children.length;

  // Build dots
  dotsEl.innerHTML = '';
  for (let i = 0; i < _carTotal; i++) {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.onclick   = (e) => { e.stopPropagation(); carouselGo(i); };
    dotsEl.appendChild(dot);
  }

  // Touch / swipe support
  const wrap = document.getElementById('heroCarousel');
  wrap.addEventListener('touchstart', e => { _carDragging = true; _carStartX = e.touches[0].clientX; }, { passive: true });
  wrap.addEventListener('touchend',   e => {
    if (!_carDragging) return;
    const diff = _carStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) carouselMove(diff > 0 ? 1 : -1);
    _carDragging = false;
  });

  // Mouse drag support
  wrap.addEventListener('mousedown', e => { _carDragging = true; _carStartX = e.clientX; });
  wrap.addEventListener('mouseup',   e => {
    if (!_carDragging) return;
    const diff = _carStartX - e.clientX;
    if (Math.abs(diff) > 40) carouselMove(diff > 0 ? 1 : -1);
    _carDragging = false;
  });

  // Keyboard support
  document.addEventListener('keydown', e => {
    if (document.getElementById('page-home')?.classList.contains('active')) {
      if (e.key === 'ArrowLeft')  carouselMove(-1);
      if (e.key === 'ArrowRight') carouselMove(1);
    }
  });

  carouselGo(0);
  startCarouselAuto();
}

function carouselGo(idx) {
  _carIdx = (idx + _carTotal) % _carTotal;
  const track = document.getElementById('carouselTrack');
  if (track) track.style.transform = `translateX(-${_carIdx * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((d, i) => {
    d.classList.toggle('active', i === _carIdx);
  });
  // Restart auto-play
  startCarouselAuto();
}

function carouselMove(dir) {
  carouselGo(_carIdx + dir);
}

function startCarouselAuto() {
  clearInterval(_carTimer);
  _carTimer = setInterval(() => carouselMove(1), 4500);
}

function stopCarouselAuto() {
  clearInterval(_carTimer);
}


}
