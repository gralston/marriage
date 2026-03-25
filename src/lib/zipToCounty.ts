/**
 * Lightweight zip code to county mapping.
 * Maps zip code prefixes (first 3 digits) to county names for all US states + DC.
 * For zip codes that span county lines, we pick the most populous county for that prefix.
 */

const AL_ZIP: Record<string, string> = {
  "350": "Jefferson", "351": "Jefferson", "352": "Jefferson", "353": "Jefferson",
  "354": "Tuscaloosa", "355": "Tuscaloosa", "356": "Morgan", "357": "Madison",
  "358": "Madison", "359": "Marshall", "360": "Montgomery", "361": "Montgomery",
  "362": "Lee", "363": "Barbour", "364": "Houston", "365": "Mobile",
  "366": "Mobile", "367": "Calhoun", "368": "Etowah", "369": "Cullman",
};

const AK_ZIP: Record<string, string> = {
  "995": "Anchorage", "996": "Anchorage", "997": "Fairbanks North Star",
  "998": "Juneau", "999": "Matanuska-Susitna",
};

const AZ_ZIP: Record<string, string> = {
  "850": "Maricopa", "851": "Maricopa", "852": "Maricopa", "853": "Maricopa",
  "854": "Maricopa", "855": "Maricopa", "856": "Pima", "857": "Pima",
  "858": "Cochise", "859": "Yuma", "860": "Maricopa", "861": "Maricopa",
  "862": "Navajo", "863": "Yavapai", "864": "Mohave", "865": "Coconino",
};

const AR_ZIP: Record<string, string> = {
  "716": "Hempstead", "717": "Miller", "718": "Garland",
  "719": "Sebastian", "720": "Pulaski", "721": "Pulaski", "722": "Pulaski",
  "723": "Jefferson", "724": "Washington", "725": "Benton",
  "726": "Craighead", "727": "Craighead", "728": "Mississippi",
  "729": "Crawford",
};

const CA_ZIP: Record<string, string> = {
  "900": "Los Angeles", "901": "Los Angeles", "902": "Los Angeles",
  "903": "Los Angeles", "904": "Los Angeles", "905": "Los Angeles",
  "906": "Los Angeles", "907": "Los Angeles", "908": "Los Angeles",
  "910": "Los Angeles", "911": "Los Angeles", "912": "Los Angeles",
  "913": "Los Angeles", "914": "Los Angeles", "915": "Los Angeles",
  "916": "Los Angeles", "917": "Los Angeles", "918": "Los Angeles",
  "919": "San Diego", "920": "San Diego", "921": "San Diego",
  "922": "Imperial", "923": "San Bernardino", "924": "San Bernardino",
  "925": "Riverside", "926": "Orange", "927": "Orange", "928": "Orange",
  "930": "Santa Barbara", "931": "Santa Barbara",
  "932": "Kern", "933": "Kern",
  "934": "San Luis Obispo",
  "935": "Tulare", "936": "Fresno", "937": "Fresno", "938": "Fresno",
  "939": "Monterey", "940": "San Francisco",
  "941": "San Mateo",
  "942": "Sacramento", "943": "Sacramento",
  "944": "San Francisco", "945": "Alameda", "946": "Alameda",
  "947": "Contra Costa", "948": "Marin", "949": "Marin",
  "950": "Santa Clara", "951": "Santa Clara",
  "952": "San Joaquin", "953": "Stanislaus",
  "954": "Sonoma", "955": "Humboldt",
  "956": "Sacramento", "957": "Yolo", "958": "Sacramento",
  "959": "Placer", "960": "Shasta", "961": "Butte",
};

const CO_ZIP: Record<string, string> = {
  "800": "Denver", "801": "Denver", "802": "Denver",
  "803": "El Paso", "804": "El Paso", "805": "Pueblo",
  "806": "Weld", "807": "Larimer", "808": "Adams",
  "809": "Fremont", "810": "La Plata", "811": "Mesa",
  "812": "Montezuma", "813": "Otero", "814": "Montrose",
  "815": "Eagle", "816": "Arapahoe",
};

const CT_ZIP: Record<string, string> = {
  "060": "Hartford", "061": "Hartford", "062": "Hartford",
  "063": "New Haven", "064": "New Haven", "065": "New Haven",
  "066": "Fairfield", "067": "Middlesex", "068": "Fairfield",
  "069": "New London",
};

const DE_ZIP: Record<string, string> = {
  "197": "New Castle", "198": "New Castle", "199": "Kent",
};

const DC_ZIP: Record<string, string> = {
  "200": "District of Columbia", "201": "District of Columbia",
  "202": "District of Columbia", "203": "District of Columbia",
  "204": "District of Columbia", "205": "District of Columbia",
};

const FL_ZIP: Record<string, string> = {
  "320": "Duval", "321": "Orange", "322": "Duval",
  "323": "Brevard", "324": "Alachua", "325": "Marion",
  "326": "Alachua", "327": "Orange", "328": "Orange",
  "329": "Osceola", "330": "Miami-Dade", "331": "Miami-Dade",
  "332": "Miami-Dade", "333": "Miami-Dade", "334": "Broward",
  "335": "Hillsborough", "336": "Hillsborough", "337": "Polk",
  "338": "Manatee", "339": "Charlotte", "340": "St. Lucie",
  "341": "Lee", "342": "Collier", "344": "Lee",
  "346": "Pinellas", "347": "Pinellas",
  "349": "Palm Beach",
};

const GA_ZIP: Record<string, string> = {
  "300": "Fulton", "301": "Fulton", "302": "Fulton",
  "303": "DeKalb", "304": "Gwinnett", "305": "Cobb",
  "306": "Bibb", "307": "Bibb", "308": "Richmond",
  "309": "Chatham", "310": "Chatham", "311": "Muscogee",
  "312": "Dougherty", "313": "Thomas", "314": "Glynn",
  "315": "Houston", "316": "Lowndes", "317": "Clarke",
  "318": "Floyd", "319": "Whitfield",
  "398": "Fulton", "399": "Fulton",
};

const HI_ZIP: Record<string, string> = {
  "967": "Honolulu", "968": "Honolulu",
};

const ID_ZIP: Record<string, string> = {
  "832": "Twin Falls", "833": "Ada", "834": "Canyon",
  "835": "Nez Perce", "836": "Bannock", "837": "Bonneville",
  "838": "Kootenai",
};

const IL_ZIP: Record<string, string> = {
  "600": "Cook", "601": "Cook", "602": "Cook", "603": "Cook",
  "604": "Cook", "605": "Cook", "606": "Cook", "607": "DuPage",
  "608": "DuPage", "609": "Kankakee", "610": "Rock Island",
  "611": "Peoria", "612": "Peoria", "613": "LaSalle",
  "614": "Champaign", "615": "Champaign", "616": "Sangamon",
  "617": "Sangamon", "618": "Adams", "619": "Macon",
  "620": "St. Clair", "621": "St. Clair", "622": "Madison",
  "623": "Jackson", "624": "Williamson", "625": "McLean",
  "626": "Kane", "627": "Lake", "628": "DeKalb", "629": "Winnebago",
};

const IN_ZIP: Record<string, string> = {
  "460": "Marion", "461": "Marion", "462": "Marion",
  "463": "Hamilton", "464": "Tippecanoe", "465": "Vigo",
  "466": "Howard", "467": "Delaware", "468": "Grant",
  "469": "Wayne", "470": "Allen", "471": "St. Joseph",
  "472": "Elkhart", "473": "Allen", "474": "Monroe",
  "475": "Vanderburgh", "476": "Bartholomew", "477": "Clark",
  "478": "Floyd", "479": "Knox",
};

const IA_ZIP: Record<string, string> = {
  "500": "Polk", "501": "Polk", "502": "Story",
  "503": "Polk", "504": "Black Hawk", "505": "Webster",
  "506": "Black Hawk", "507": "Cerro Gordo", "508": "Pottawattamie",
  "509": "Pottawattamie", "510": "Woodbury", "511": "Woodbury",
  "512": "Plymouth", "513": "Cass", "514": "Buena Vista",
  "515": "Wapello", "516": "Mahaska", "520": "Dubuque",
  "521": "Dubuque", "522": "Linn", "523": "Linn",
  "524": "Scott", "525": "Scott", "526": "Johnson",
  "527": "Des Moines", "528": "Clinton",
};

const KS_ZIP: Record<string, string> = {
  "660": "Johnson", "661": "Johnson", "662": "Wyandotte",
  "664": "Shawnee", "665": "Shawnee", "666": "Shawnee",
  "667": "Douglas", "668": "Lyon", "669": "Crawford",
  "670": "Sedgwick", "671": "Sedgwick", "672": "Sedgwick",
  "673": "Saline", "674": "Butler", "675": "Riley",
  "676": "Ellis", "677": "Reno", "678": "Ford",
  "679": "Finney",
};

const KY_ZIP: Record<string, string> = {
  "400": "Jefferson", "401": "Jefferson", "402": "Jefferson",
  "403": "Fayette", "404": "Fayette", "405": "Fayette",
  "406": "Daviess", "407": "Warren", "408": "Hardin",
  "409": "Pulaski", "410": "Kenton", "411": "Kenton",
  "412": "Campbell", "413": "Pike", "414": "Floyd",
  "415": "Laurel", "416": "Boyd", "417": "Madison",
  "418": "Rowan", "420": "Christian", "421": "McCracken",
  "422": "Henderson", "423": "Barren", "424": "Perry",
  "425": "Bell", "426": "Whitley", "427": "Jackson",
};

const LA_ZIP: Record<string, string> = {
  "700": "Orleans", "701": "Orleans", "702": "East Baton Rouge",
  "703": "East Baton Rouge", "704": "Caddo", "705": "Lafayette",
  "706": "Calcasieu", "707": "Rapides", "708": "Ouachita",
  "709": "Ouachita", "710": "Caddo", "711": "Jefferson",
  "712": "Tangipahoa", "713": "St. Tammany", "714": "Terrebonne",
};

const ME_ZIP: Record<string, string> = {
  "039": "York", "040": "Cumberland", "041": "Cumberland",
  "042": "Androscoggin", "043": "Kennebec", "044": "Kennebec",
  "045": "Penobscot", "046": "Penobscot", "047": "Aroostook",
  "048": "Hancock", "049": "Washington",
};

const MD_ZIP: Record<string, string> = {
  "206": "Prince George's", "207": "Prince George's",
  "208": "Montgomery", "209": "Montgomery", "210": "Baltimore City",
  "211": "Baltimore City", "212": "Baltimore City",
  "213": "Baltimore", "214": "Anne Arundel", "215": "Anne Arundel",
  "216": "Baltimore", "217": "Frederick", "218": "Washington",
  "219": "Wicomico",
};

const MA_ZIP: Record<string, string> = {
  "010": "Hampden", "011": "Hampden", "012": "Hampshire",
  "013": "Worcester", "014": "Worcester", "015": "Worcester",
  "016": "Worcester", "017": "Middlesex", "018": "Middlesex",
  "019": "Essex", "020": "Suffolk", "021": "Suffolk",
  "022": "Norfolk", "023": "Plymouth", "024": "Middlesex",
  "025": "Barnstable", "026": "Barnstable", "027": "Bristol",
};

const MI_ZIP: Record<string, string> = {
  "480": "Oakland", "481": "Wayne", "482": "Wayne",
  "483": "Wayne", "484": "Genesee", "485": "Genesee",
  "486": "Saginaw", "487": "Bay", "488": "Ingham",
  "489": "Ingham", "490": "Kalamazoo", "491": "Kalamazoo",
  "492": "Calhoun", "493": "Kent", "494": "Kent",
  "495": "Kent", "496": "Ottawa", "497": "Muskegon",
  "498": "Berrien", "499": "Grand Traverse",
};

const MN_ZIP: Record<string, string> = {
  "550": "Hennepin", "551": "Hennepin", "553": "Hennepin",
  "554": "Ramsey", "555": "Ramsey", "556": "Dakota",
  "557": "Olmsted", "558": "Blue Earth", "559": "St. Louis",
  "560": "Stearns", "561": "Otter Tail", "562": "Clay",
  "563": "Crow Wing", "564": "Beltrami", "565": "Itasca",
  "566": "Cass", "567": "Polk",
};

const MS_ZIP: Record<string, string> = {
  "386": "DeSoto", "387": "Lee", "388": "Lowndes",
  "389": "Hinds", "390": "Hinds", "391": "Hinds",
  "392": "Forrest", "393": "Harrison", "394": "Harrison",
  "395": "Jones", "396": "Washington", "397": "Lauderdale",
};

const MO_ZIP: Record<string, string> = {
  "630": "St. Louis", "631": "St. Louis City", "632": "St. Charles",
  "633": "St. Louis", "634": "Jefferson", "635": "Lincoln",
  "636": "St. Louis", "637": "Cape Girardeau", "638": "Greene",
  "639": "Phelps", "640": "Jackson", "641": "Jackson",
  "644": "Jackson", "645": "Buchanan", "646": "Buchanan",
  "647": "Cole", "648": "Cole", "649": "Boone",
  "650": "Boone", "651": "Boone", "652": "Boone",
  "653": "Jasper", "654": "Jasper", "655": "Greene",
  "656": "Greene", "657": "Greene", "658": "Taney",
};

const MT_ZIP: Record<string, string> = {
  "590": "Yellowstone", "591": "Yellowstone", "592": "Custer",
  "593": "Cascade", "594": "Cascade", "595": "Silver Bow",
  "596": "Lewis and Clark", "597": "Missoula", "598": "Flathead",
  "599": "Gallatin",
};

const NE_ZIP: Record<string, string> = {
  "680": "Douglas", "681": "Douglas", "683": "Lancaster",
  "684": "Lancaster", "685": "Lancaster", "686": "Hall",
  "687": "Platte", "688": "Buffalo", "689": "Scotts Bluff",
  "690": "Dawson", "691": "North Platte", "692": "Adams",
  "693": "Lincoln",
};

const NV_ZIP: Record<string, string> = {
  "889": "Clark", "890": "Clark", "891": "Clark",
  "893": "Washoe", "894": "Washoe", "895": "Elko",
  "896": "Lyon", "897": "Carson City", "898": "Douglas",
};

const NH_ZIP: Record<string, string> = {
  "030": "Hillsborough", "031": "Hillsborough", "032": "Merrimack",
  "033": "Merrimack", "034": "Grafton", "035": "Grafton",
  "036": "Coos", "037": "Sullivan", "038": "Rockingham",
};

const NJ_ZIP: Record<string, string> = {
  "070": "Passaic", "071": "Essex", "072": "Essex",
  "073": "Essex", "074": "Bergen", "075": "Bergen",
  "076": "Bergen", "077": "Monmouth", "078": "Morris",
  "079": "Morris", "080": "Camden", "081": "Camden",
  "082": "Atlantic", "083": "Gloucester", "084": "Salem",
  "085": "Mercer", "086": "Mercer", "087": "Middlesex",
  "088": "Middlesex", "089": "Ocean",
};

const NM_ZIP: Record<string, string> = {
  "870": "Bernalillo", "871": "Bernalillo", "872": "Bernalillo",
  "873": "Santa Fe", "874": "Santa Fe", "875": "San Miguel",
  "876": "Dona Ana", "877": "Dona Ana", "878": "Eddy",
  "879": "Chaves", "880": "Otero", "881": "Lea",
  "882": "Curry", "883": "Grant", "884": "San Juan",
};

const NY_ZIP: Record<string, string> = {
  "100": "New York", "101": "New York", "102": "New York",
  "103": "Richmond", "104": "Bronx", "105": "Westchester",
  "106": "Westchester", "107": "Westchester", "108": "Westchester",
  "109": "Westchester", "110": "Queens", "111": "Queens",
  "112": "Kings", "113": "Kings", "114": "Queens",
  "115": "Queens", "116": "Queens", "117": "Nassau",
  "118": "Nassau", "119": "Suffolk", "120": "Albany",
  "121": "Albany", "122": "Albany", "123": "Schenectady",
  "124": "Dutchess", "125": "Dutchess", "126": "Ulster",
  "127": "Orange", "128": "Rensselaer", "129": "Saratoga",
  "130": "Onondaga", "131": "Onondaga", "132": "Onondaga",
  "133": "Oneida", "134": "Oneida", "135": "Jefferson",
  "136": "Broome", "137": "Broome", "138": "Tompkins",
  "139": "Chemung", "140": "Erie", "141": "Erie",
  "142": "Erie", "143": "Niagara", "144": "Monroe",
  "145": "Monroe", "146": "Monroe", "147": "Chautauqua",
  "148": "Steuben", "149": "Cattaraugus",
};

const NC_ZIP: Record<string, string> = {
  "270": "Guilford", "271": "Guilford", "272": "Forsyth",
  "273": "Forsyth", "274": "Guilford", "275": "Wake",
  "276": "Wake", "277": "Durham", "278": "Cumberland",
  "279": "Robeson", "280": "Mecklenburg", "281": "Mecklenburg",
  "282": "Mecklenburg", "283": "Gaston", "284": "Buncombe",
  "285": "New Hanover", "286": "Catawba", "287": "Iredell",
  "288": "Cabarrus", "289": "Pitt",
};

const ND_ZIP: Record<string, string> = {
  "580": "Cass", "581": "Cass", "582": "Grand Forks",
  "583": "Rolette", "584": "Ward", "585": "Burleigh",
  "586": "Williams", "587": "Stark", "588": "Morton",
};

const OH_ZIP: Record<string, string> = {
  "430": "Lucas", "431": "Lucas", "432": "Franklin",
  "433": "Franklin", "434": "Richland", "435": "Stark",
  "436": "Stark", "437": "Licking", "438": "Lorain",
  "439": "Lorain", "440": "Cuyahoga", "441": "Cuyahoga",
  "442": "Summit", "443": "Summit", "444": "Summit",
  "445": "Hamilton", "446": "Hamilton", "447": "Hamilton",
  "448": "Butler", "449": "Butler", "450": "Montgomery",
  "451": "Montgomery", "452": "Montgomery", "453": "Montgomery",
  "454": "Greene", "455": "Clark", "456": "Mahoning",
  "457": "Trumbull", "458": "Tuscarawas",
};

const OK_ZIP: Record<string, string> = {
  "730": "Oklahoma", "731": "Oklahoma", "732": "Comanche",
  "733": "Garvin", "734": "Cleveland", "735": "Cleveland",
  "736": "Pottawatomie", "737": "Pontotoc", "738": "Muskogee",
  "739": "Carter", "740": "Tulsa", "741": "Tulsa",
  "743": "Creek", "744": "Washington", "745": "Rogers",
  "746": "Kay", "747": "Garfield", "748": "Canadian",
  "749": "Woodward",
};

const OR_ZIP: Record<string, string> = {
  "970": "Multnomah", "971": "Multnomah", "972": "Multnomah",
  "973": "Marion", "974": "Lane", "975": "Jackson",
  "976": "Deschutes", "977": "Umatilla", "978": "Klamath",
  "979": "Malheur",
};

const PA_ZIP: Record<string, string> = {
  "150": "Allegheny", "151": "Allegheny", "152": "Allegheny",
  "153": "Westmoreland", "154": "Butler", "155": "Cambria",
  "156": "Indiana", "157": "Centre", "158": "Erie",
  "159": "Blair", "160": "Lawrence", "161": "Mercer",
  "162": "Crawford", "163": "Erie", "164": "McKean",
  "165": "Clearfield", "166": "Lycoming", "167": "Lycoming",
  "168": "Luzerne", "169": "Luzerne",
  "170": "Dauphin", "171": "Dauphin", "172": "Lancaster",
  "173": "Lancaster", "174": "York", "175": "York",
  "176": "Cumberland", "177": "Cumberland", "178": "Lehigh",
  "179": "Berks", "180": "Northampton", "181": "Lehigh",
  "182": "Lackawanna", "183": "Lehigh", "184": "Lackawanna",
  "185": "Luzerne", "186": "Luzerne", "187": "Monroe",
  "188": "Pike", "189": "Chester", "190": "Delaware",
  "191": "Philadelphia", "192": "Philadelphia",
  "193": "Chester", "194": "Bucks", "195": "Montgomery",
  "196": "Montgomery",
};

const RI_ZIP: Record<string, string> = {
  "028": "Providence", "029": "Providence",
};

const SC_ZIP: Record<string, string> = {
  "290": "Richland", "291": "Richland", "292": "Richland",
  "293": "Greenville", "294": "Charleston", "295": "Florence",
  "296": "Greenville", "297": "Spartanburg", "298": "Horry",
  "299": "Beaufort",
};

const SD_ZIP: Record<string, string> = {
  "570": "Minnehaha", "571": "Minnehaha", "572": "Brown",
  "573": "Codington", "574": "Pennington", "575": "Pennington",
  "576": "Brookings", "577": "Davison",
};

const TN_ZIP: Record<string, string> = {
  "370": "Davidson", "371": "Davidson", "372": "Davidson",
  "373": "Hamilton", "374": "Hamilton", "375": "Rutherford",
  "376": "Knox", "377": "Knox", "378": "Sullivan",
  "379": "Knox", "380": "Shelby", "381": "Shelby",
  "382": "Shelby", "383": "Madison", "384": "Montgomery",
  "385": "Washington",
};

const TX_ZIP: Record<string, string> = {
  "750": "Dallas", "751": "Dallas", "752": "Dallas", "753": "Dallas",
  "754": "Dallas", "755": "Denton", "756": "Denton",
  "757": "Collin", "758": "Bell", "759": "McLennan",
  "760": "Tarrant", "761": "Tarrant", "762": "Tarrant",
  "763": "Parker", "764": "Johnson", "765": "Ellis",
  "766": "Smith", "767": "Gregg", "768": "Bowie",
  "769": "Grayson", "770": "Harris", "771": "Harris",
  "772": "Harris", "773": "Harris", "774": "Harris",
  "775": "Fort Bend", "776": "Brazoria", "777": "Galveston",
  "778": "Montgomery", "779": "Brazos",
  "780": "Bexar", "781": "Bexar", "782": "Bexar",
  "783": "Nueces", "784": "Cameron", "785": "Hidalgo",
  "786": "Travis", "787": "Travis",
  "788": "Hays", "789": "Williamson",
  "790": "Lubbock", "791": "Lubbock",
  "792": "Potter", "793": "Midland", "794": "Ector",
  "795": "Taylor", "796": "Tom Green",
  "797": "Wichita", "798": "El Paso", "799": "El Paso",
  "885": "El Paso",
};

const UT_ZIP: Record<string, string> = {
  "840": "Salt Lake", "841": "Salt Lake", "842": "Davis",
  "843": "Weber", "844": "Utah", "845": "Cache",
  "846": "Washington", "847": "Iron",
};

const VT_ZIP: Record<string, string> = {
  "050": "Windsor", "051": "Windsor", "052": "Windham",
  "053": "Windham", "054": "Rutland", "055": "Rutland",
  "056": "Washington", "057": "Orange", "058": "Caledonia",
  "059": "Chittenden",
};

const VA_ZIP: Record<string, string> = {
  "220": "Fairfax", "221": "Fairfax", "222": "Arlington",
  "223": "Alexandria City", "224": "Prince William", "225": "Stafford",
  "226": "Fairfax", "227": "Loudoun", "228": "Prince William",
  "229": "Charlottesville City", "230": "Richmond City",
  "231": "Richmond City", "232": "Richmond City",
  "233": "Henrico", "234": "Chesterfield",
  "235": "Hampton City", "236": "Norfolk City",
  "237": "Virginia Beach City", "238": "Petersburg City",
  "239": "Danville City", "240": "Roanoke City",
  "241": "Roanoke", "242": "Campbell",
  "243": "Montgomery", "244": "Wise", "245": "Augusta",
  "246": "Washington",
};

const WA_ZIP: Record<string, string> = {
  "980": "King", "981": "King", "982": "Pierce",
  "983": "Pierce", "984": "Pierce", "985": "Snohomish",
  "986": "Snohomish", "987": "Thurston", "988": "Spokane",
  "989": "Spokane", "990": "Spokane", "991": "Spokane",
  "992": "Benton", "993": "Yakima", "994": "Clark",
};

const WV_ZIP: Record<string, string> = {
  "247": "Mercer", "248": "Raleigh", "249": "Greenbrier",
  "250": "Kanawha", "251": "Kanawha", "252": "Kanawha",
  "253": "Kanawha", "254": "Cabell", "255": "Cabell",
  "256": "Cabell", "257": "Putnam", "258": "Wayne",
  "259": "Fayette", "260": "Harrison", "261": "Monongalia",
  "262": "Marion", "263": "Wood", "264": "Ohio",
  "265": "Berkeley", "266": "Braxton", "267": "Hampshire",
  "268": "Jefferson",
};

const WI_ZIP: Record<string, string> = {
  "530": "Dane", "531": "Walworth", "532": "Milwaukee",
  "534": "Racine", "535": "Dane", "537": "Dane",
  "538": "Dane", "539": "La Crosse", "540": "Marathon",
  "541": "Brown", "542": "Brown", "543": "Outagamie",
  "544": "Winnebago", "545": "Wood", "546": "Chippewa",
  "547": "Eau Claire", "548": "Douglas", "549": "Rock",
};

const WY_ZIP: Record<string, string> = {
  "820": "Laramie", "821": "Laramie", "822": "Natrona",
  "823": "Sweetwater", "824": "Fremont", "825": "Uinta",
  "826": "Sheridan", "827": "Campbell", "828": "Teton",
  "829": "Park", "830": "Carbon", "831": "Albany",
};

const STATE_ZIP_MAPS: Record<string, Record<string, string>> = {
  AL: AL_ZIP, AK: AK_ZIP, AZ: AZ_ZIP, AR: AR_ZIP, CA: CA_ZIP,
  CO: CO_ZIP, CT: CT_ZIP, DE: DE_ZIP, DC: DC_ZIP, FL: FL_ZIP,
  GA: GA_ZIP, HI: HI_ZIP, ID: ID_ZIP, IL: IL_ZIP, IN: IN_ZIP,
  IA: IA_ZIP, KS: KS_ZIP, KY: KY_ZIP, LA: LA_ZIP, ME: ME_ZIP,
  MD: MD_ZIP, MA: MA_ZIP, MI: MI_ZIP, MN: MN_ZIP, MS: MS_ZIP,
  MO: MO_ZIP, MT: MT_ZIP, NE: NE_ZIP, NV: NV_ZIP, NH: NH_ZIP,
  NJ: NJ_ZIP, NM: NM_ZIP, NY: NY_ZIP, NC: NC_ZIP, ND: ND_ZIP,
  OH: OH_ZIP, OK: OK_ZIP, OR: OR_ZIP, PA: PA_ZIP, RI: RI_ZIP,
  SC: SC_ZIP, SD: SD_ZIP, TN: TN_ZIP, TX: TX_ZIP, UT: UT_ZIP,
  VT: VT_ZIP, VA: VA_ZIP, WA: WA_ZIP, WV: WV_ZIP, WI: WI_ZIP,
  WY: WY_ZIP,
};

/**
 * Look up the county for a given zip code and state.
 * Returns the county name or undefined if not found.
 */
export function getCountyFromZip(
  zipCode: string,
  stateCode: string
): string | undefined {
  const map = STATE_ZIP_MAPS[stateCode];
  if (!map) return undefined;

  const prefix = zipCode.slice(0, 3);
  return map[prefix];
}

/**
 * Check if we have zip-to-county data for a given state.
 */
export function hasZipLookup(stateCode: string): boolean {
  return stateCode in STATE_ZIP_MAPS;
}
