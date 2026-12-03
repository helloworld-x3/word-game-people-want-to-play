// words.js — the market's dictionary: which words the house will buy, and what each letter
// is worth. The dictionary is a hand-picked list of common English words, 3 to 8 letters.
// A word the market does not know cannot be sold; that is the game's one hard rule, and the
// how-to-play panel says so on the title screen.

/** Letters are priced by how much work they do: everyday letters are cheap, rare ones dear. */
export const LETTER_WORTH = {
  E: 2, A: 2, I: 2, O: 2, N: 2, R: 2, T: 2, L: 2, S: 2, U: 2,
  D: 4, G: 4, B: 4, C: 4, M: 4, P: 4, F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 7, J: 7, X: 7, Q: 7, Z: 7,
};

export const MIN_WORD_LEN = 3;
export const MAX_WORD_LEN = 8;

/** What a letter costs on an average day, before the market wobbles it. */
export function letterWorth(letter) {
  return LETTER_WORTH[letter] ?? 4;
}

/** Longer words earn a bonus on top of their letters: length is the honest profit. */
export function lengthBonus(length) {
  if (length <= 3) return 0;
  if (length === 4) return 4;
  if (length === 5) return 8;
  if (length === 6) return 12;
  if (length === 7) return 18;
  return 24;
}


const WORDS_3 = [
  'ACE', 'ACT', 'ADD', 'AGE', 'AGO', 'AID', 'AIM', 'AIR', 'ALE', 'ALL',
  'AND', 'ANT', 'APE', 'ARC', 'ARE', 'ARM', 'ART', 'ASH', 'ASK', 'ATE',
  'AWE', 'AXE', 'BAD', 'BAG', 'BAN', 'BAR', 'BAT', 'BAY', 'BED', 'BEE',
  'BEG', 'BET', 'BID', 'BIG', 'BIN', 'BIT', 'BOW', 'BOX', 'BOY', 'BUN',
  'BUS', 'BUT', 'BUY', 'CAB', 'CAN', 'CAP', 'CAR', 'CAT', 'COD', 'COG',
  'COP', 'COW', 'CRY', 'CUB', 'CUE', 'CUP', 'CUT', 'DAM', 'DAY', 'DEN',
  'DEW', 'DID', 'DIE', 'DIG', 'DIM', 'DIP', 'DOC', 'DOG', 'DOT', 'DRY',
  'DUE', 'DUG', 'EAR', 'EAT', 'EEL', 'EGG', 'ELF', 'ELK', 'ELM', 'END',
  'ERA', 'EVE', 'EYE', 'FAN', 'FAR', 'FAT', 'FED', 'FEE', 'FEW', 'FIG',
  'FIN', 'FIR', 'FIT', 'FIX', 'FLY', 'FOE', 'FOG', 'FOR', 'FOX', 'FRY',
  'FUN', 'FUR', 'GAP', 'GAS', 'GEL', 'GEM', 'GET', 'GIN', 'GOT', 'GUM',
  'GUN', 'GUT', 'GUY', 'GYM', 'HAM', 'HAS', 'HAT', 'HAY', 'HEN', 'HER',
  'HEX', 'HEY', 'HID', 'HIP', 'HIS', 'HIT', 'HOG', 'HOP', 'HOT', 'HOW',
  'HUB', 'HUE', 'HUG', 'HUM', 'HUT', 'ICE', 'ILL', 'INK', 'INN', 'ION',
  'IVY', 'JAM', 'JAR', 'JAW', 'JAY', 'JET', 'JIG', 'JOB', 'JOG', 'JOT',
  'JOY', 'JUG', 'KEG', 'KEY', 'KID', 'KIN', 'KIT', 'LAB', 'LAD', 'LAG',
  'LAP', 'LAW', 'LAY', 'LED', 'LEG', 'LET', 'LID', 'LIE', 'LIP', 'LIT',
  'LOG', 'LOT', 'LOW', 'MAD', 'MAN', 'MAP', 'MAR', 'MAT', 'MAY', 'MEN',
  'MET', 'MIX', 'MOB', 'MOP', 'MOW', 'MUD', 'MUG', 'NAB', 'NAG', 'NAP',
  'NET', 'NEW', 'NIB', 'NIP', 'NOD', 'NOR', 'NOT', 'NOW', 'NUN', 'NUT',
  'OAK', 'OAR', 'OAT', 'ODD', 'ODE', 'OFF', 'OIL', 'OLD', 'ONE', 'ORB',
  'ORE', 'OUR', 'OUT', 'OWL', 'OWN', 'PAD', 'PAL', 'PAN', 'PAR', 'PAT',
  'PAW', 'PAY', 'PEA', 'PEG', 'PEN', 'PEP', 'PER', 'PET', 'PEW', 'PIE',
  'PIG', 'PIN', 'PIP', 'PIT', 'POD', 'POP', 'POT', 'POW', 'PRO', 'PRY',
  'PUB', 'PUN', 'PUP', 'PUT', 'RAG', 'RAM', 'RAN', 'RAP', 'RAT', 'RAW',
  'RAY', 'RED', 'REF', 'RIB', 'RID', 'RIG', 'RIM', 'RIP', 'ROB', 'ROD',
  'ROE', 'ROT', 'ROW', 'RUB', 'RUE', 'RUG', 'RUM', 'RUN', 'RUT', 'RYE',
  'SAC', 'SAD', 'SAG', 'SAP', 'SAT', 'SAW', 'SAY', 'SEA', 'SEE', 'SET',
  'SEW', 'SHE', 'SHY', 'SIN', 'SIP', 'SIR', 'SIS', 'SIT', 'SIX', 'SKI',
  'SKY', 'SLY', 'SOB', 'SOD', 'SON', 'SOP', 'SOW', 'SOY', 'SPA', 'SPY',
  'STY', 'SUB', 'SUE', 'SUM', 'SUN', 'SUP', 'TAB', 'TAD', 'TAG', 'TAN',
  'TAP', 'TAR', 'TAX', 'TEA', 'TED', 'TEE', 'TEN', 'THE', 'THY', 'TIC',
  'TIE', 'TIN', 'TIP', 'TOE', 'TOG', 'TOM', 'TON', 'TOO', 'TOP', 'TOT',
  'TOW', 'TOY', 'TRY', 'TUB', 'TUG', 'TUN', 'TUT', 'TWO', 'URN', 'USE',
  'VAN', 'VAT', 'VET', 'VIA', 'VIE', 'VOW', 'WAD', 'WAG', 'WAN', 'WAR',
  'WAS', 'WAX', 'WAY', 'WEB', 'WED', 'WEE', 'WET', 'WHO', 'WHY', 'WIG',
  'WIN', 'WIT', 'WOE', 'WOK', 'WON', 'WOO', 'WOW', 'WRY', 'YAK', 'YAM',
  'YAP', 'YAW', 'YEN', 'YES', 'YET', 'YIN', 'YOU', 'ZAG', 'ZAP', 'ZEN',
  'ZIG', 'ZIP', 'ZOO',
];

const WORDS_4 = [
  'ABLE', 'ACID', 'ACRE', 'ALSO', 'AREA', 'ARID', 'ARMY', 'ATOM', 'AUNT', 'AUTO',
  'AVER', 'AVID', 'AVOW', 'AWAY', 'AXIS', 'AXLE', 'AXON', 'AYAH', 'AYES', 'BABY',
  'BACK', 'BAKE', 'BALL', 'BAND', 'BANK', 'BARE', 'BARK', 'BARN', 'BASE', 'BASH',
  'BATH', 'BEAD', 'BEAK', 'BEAM', 'BEAN', 'BEAR', 'BEAT', 'BEEN', 'BEER', 'BEET',
  'BELL', 'BELT', 'BEND', 'BENT', 'BEST', 'BIAS', 'BIDE', 'BIKE', 'BILE', 'BILL',
  'BIND', 'BIRD', 'BITE', 'BLEW', 'BLOB', 'BLOG', 'BLOT', 'BLOW', 'BLUE', 'BLUR',
  'BOAR', 'BOAT', 'BODY', 'BOIL', 'BOLD', 'BOLT', 'BOMB', 'BOND', 'BONE', 'BOOK',
  'BOOM', 'BOON', 'BOOT', 'BORE', 'BORN', 'BOSS', 'BOTH', 'BOWL', 'BULK', 'BULL',
  'BUMP', 'BUNK', 'BURN', 'BURY', 'BUSH', 'BUSY', 'BUYS', 'BUZZ', 'BYTE', 'CAFE',
  'CAGE', 'CAKE', 'CALF', 'CALL', 'CALM', 'CAME', 'CAMP', 'CANE', 'CAPE', 'CARD',
  'CARE', 'CARP', 'CART', 'CASE', 'CASH', 'CAST', 'CATS', 'CAVE', 'CELL', 'CENT',
  'CHAP', 'CHAR', 'CHAT', 'CHEF', 'CHEW', 'CHIN', 'CHIP', 'CHOP', 'CHOW', 'CITY',
  'CLAD', 'CLAM', 'CLAN', 'CLAP', 'CLAW', 'CLAY', 'CLIP', 'CLOG', 'CLOT', 'CLUB',
  'CLUE', 'COAL', 'COAT', 'CODE', 'COGS', 'COIL', 'COIN', 'COKE', 'COLA', 'COLD',
  'COLT', 'COMA', 'COMB', 'COME', 'CONE', 'COOK', 'COOL', 'COOP', 'COPE', 'COPY',
  'CORD', 'CORE', 'CORK', 'CORN', 'COST', 'COSY', 'COUP', 'COVE', 'COWS', 'CRAB',
  'CRAG', 'CRAM', 'CREW', 'CRIB', 'CROP', 'CROW', 'CUBE', 'CUFF', 'CULL', 'CULT',
  'CUPS', 'CURB', 'CURD', 'CURE', 'CURL', 'CUTE', 'CYAN', 'DAFT', 'DALE', 'DAME',
  'DAMP', 'DARE', 'DARK', 'DARN', 'DART', 'DASH', 'DATA', 'DATE', 'DAWN', 'DAYS',
  'DAZE', 'DEAD', 'DEAF', 'DEAL', 'DEAN', 'DEAR', 'DEBT', 'DECK', 'DEED', 'DEEM',
  'DEEP', 'DEER', 'DEFT', 'DEFY', 'DELI', 'DELL', 'DEMO', 'DENS', 'DENT', 'DENY',
  'DESK', 'DIAL', 'DICE', 'DIED', 'DIES', 'DIET', 'DIGS', 'DILL', 'DIME', 'DINE',
  'DING', 'DIPS', 'DIRE', 'DIRT', 'DISC', 'DISH', 'DISK', 'DIVA', 'DIVE', 'DOCK',
  'DOES', 'DOGS', 'DOLE', 'DOLL', 'DOME', 'DONE', 'DOOM', 'DOOR', 'DOPE', 'DOSE',
  'DOTE', 'DOTS', 'DOVE', 'DOWN', 'DOZE', 'DRAB', 'DRAG', 'DRAM', 'DRAW', 'DREW',
  'DRIP', 'DROP', 'DRUG', 'DRUM', 'DUAL', 'DUCK', 'DUCT', 'DUDE', 'DUEL', 'DUES',
  'DUET', 'DUKE', 'DULL', 'DULY', 'DUMB', 'DUMP', 'DUNE', 'DUNG', 'DUNK', 'DUSK',
  'DUST', 'DUTY', 'DYED', 'EACH', 'EARL', 'EARN', 'EARS', 'EASE', 'EAST', 'EASY',
  'EATS', 'ECHO', 'EDGE', 'EDGY', 'EDIT', 'EELS', 'EGGS', 'EGOS', 'ELSE', 'EMIT',
  'ENDS', 'EPIC', 'ERAS', 'ETCH', 'EVEN', 'EVER', 'EVIL', 'EXAM', 'EXIT', 'EXPO',
  'EYED', 'EYES', 'FACE', 'FACT', 'FADE', 'FAIL', 'FAIR', 'FAKE', 'FALL', 'FAME',
  'FANG', 'FANS', 'FARE', 'FARM', 'FAST', 'FATE', 'FATS', 'FAWN', 'FAZE', 'FEAR',
  'FEAT', 'FEDS', 'FEED', 'FEEL', 'FEES', 'FEET', 'FELL', 'FELT', 'FEND', 'FENS',
  'FERN', 'FEST', 'FETE', 'FEUD', 'FEWS', 'FIAT', 'FIBS', 'FIFE', 'FIGS', 'FILE',
  'FILL', 'FILM', 'FIND', 'FINE', 'FINK', 'FINS', 'FIRE', 'FIRM', 'FIRS', 'FISH',
  'FIST', 'FITS', 'FIVE', 'FIZZ', 'FLAG', 'FLAP', 'FLAT', 'FLAW', 'FLAX', 'FLAY',
  'FLEA', 'FLED', 'FLEE', 'FLEW', 'FLEX', 'FLIP', 'FLIT', 'FLOE', 'FLOG', 'FLOP',
  'FLOW', 'FLUE', 'FLUX', 'FOAL', 'FOAM', 'FOBS', 'FOCI', 'FOES', 'FOGS', 'FOIL',
  'FOLD', 'FOLK', 'FOND', 'FONT', 'FOOD', 'FOOL', 'FOOT', 'FORD', 'FORE', 'FORK',
  'FORM', 'FORT', 'FOUL', 'FOUR', 'FOWL', 'FOXY', 'FRAG', 'FRAT', 'FRAY', 'FREE',
  'FRET', 'FROG', 'FROM', 'FUEL', 'FULL', 'FUME', 'FUND', 'FUNK', 'FURL', 'FURS',
  'FURY', 'FUSE', 'FUSS', 'FUZZ', 'GAFF', 'GAGE', 'GAIL', 'GAIN', 'GAIT', 'GALA',
  'GALE', 'GALL', 'GAME', 'GANG', 'GAPE', 'GAPS', 'GARB', 'GASH', 'GASP', 'GATE',
  'GAVE', 'GAZE', 'GEAR', 'GECK', 'GEEK', 'GEES', 'GELD', 'GEMS', 'GENE', 'GENS',
  'GENT', 'GERM', 'GETS', 'GIBE', 'GIFT', 'GIGS', 'GILD', 'GILL', 'GILT', 'GINS',
  'GIRD', 'GIRL', 'GIRT', 'GIST', 'GIVE', 'GLAD', 'GLAM', 'GLEN', 'GLIB', 'GLOB',
  'GLOP', 'GLOW', 'GLUE', 'GLUG', 'GLUM', 'GLUT', 'GNAT', 'GNAW', 'GOAD', 'GOAL',
  'GOAT', 'GOBS', 'GODS', 'GOER', 'GOES', 'GOLD', 'GOLF', 'GONE', 'GONG', 'GOOD',
  'GOOF', 'GOON', 'GOOP', 'GORE', 'GORY', 'GOSH', 'GOSS', 'GOTH', 'GOUT', 'GOWN',
  'GRAB', 'GRAD', 'GRAM', 'GRAN', 'GRAY', 'GREW', 'GREY', 'GRID', 'GRIM', 'GRIN',
  'GRIP', 'GRIT', 'GROG', 'GROW', 'GRUB', 'GULF', 'GULL', 'GULP', 'GUMS', 'GUNS',
  'GURU', 'GUSH', 'GUST', 'GUTS', 'GUYS', 'GYMS', 'HACK', 'HADS', 'HAFT', 'HAGS',
  'HAIL', 'HAIR', 'HAKE', 'HALE', 'HALF', 'HALL', 'HALO', 'HALT', 'HAMS', 'HAND',
  'HANG', 'HANK', 'HAPS', 'HARD', 'HARE', 'HARK', 'HARM', 'HARP', 'HART', 'HASH',
  'HASP', 'HATE', 'HATH', 'HATS', 'HAUL', 'HAVE', 'HAWK', 'HAYS', 'HAZE', 'HAZY',
  'HEAD', 'HEAL', 'HEAP', 'HEAR', 'HEAT', 'HECK', 'HEED', 'HEEL', 'HEFT', 'HEIR',
  'HELD', 'HELL', 'HELM', 'HELP', 'HEMP', 'HEMS', 'HENS', 'HERB', 'HERD', 'HERE',
  'HERO', 'HERS', 'HEWN', 'HEWS', 'HICK', 'HIDE', 'HIGH', 'HIKE', 'HILL', 'HILT',
  'HIND', 'HINT', 'HIPS', 'HIRE', 'HISS', 'HIST', 'HITS', 'HIVE', 'HOAR', 'HOAX',
  'HOBS', 'HOCK', 'HODS', 'HOED', 'HOES', 'HOGS', 'HOKE', 'HOLD', 'HOLE', 'HOLT',
  'HOLY', 'HOME', 'HONE', 'HONK', 'HOOD', 'HOOF', 'HOOK', 'HOOP', 'HOOT', 'HOPE',
  'HOPS', 'HORN', 'HOSE', 'HOST', 'HOTE', 'HOTS', 'HOUR', 'HOVE', 'HOWL', 'HUBS',
  'HUCK', 'HUED', 'HUES', 'HUFF', 'HUGE', 'HUGH', 'HUGS', 'HULA', 'HULK', 'HULL',
  'HUMP', 'HUMS', 'HUNG', 'HUNK', 'HUNT', 'HURL', 'HURT', 'HUSH', 'HUSK', 'HUSS',
  'HUTS', 'HYMN', 'HYPE', 'IDEA', 'IDLE', 'IDLY', 'IDOL', 'INTO', 'IRON', 'ITEM',
];

const WORDS_5 = [
  'ABOUT', 'ABOVE', 'ABUSE', 'ACTOR', 'ACUTE', 'ADMIT', 'ADOPT', 'ADORE', 'ADULT', 'AFTER',
  'AGAIN', 'AGENT', 'AGILE', 'AGONY', 'AGREE', 'AHEAD', 'AISLE', 'ALARM', 'ALBUM', 'ALERT',
  'ALGAE', 'ALIAS', 'ALIBI', 'ALIEN', 'ALIGN', 'ALIKE', 'ALIVE', 'ALLEY', 'ALLOT', 'ALLOW',
  'ALLOY', 'ALOFT', 'ALONE', 'ALONG', 'ALOOF', 'ALOUD', 'ALPHA', 'ALTAR', 'ALTER', 'AMAZE',
  'AMBER', 'AMBLE', 'AMEND', 'AMINO', 'AMISS', 'AMONG', 'AMPLE', 'AMPLY', 'AMUSE', 'ANGEL',
  'ANGER', 'ANGLE', 'ANGRY', 'ANKLE', 'ANNEX', 'ANNOY', 'ANVIL', 'APART', 'APPLE', 'APPLY',
  'APRIL', 'APRON', 'ARBOR', 'ARDOR', 'ARENA', 'ARGUE', 'ARISE', 'ARMED', 'ARMOR', 'AROMA',
  'AROSE', 'ARRAY', 'ARROW', 'ARSON', 'ASHEN', 'ASHES', 'ASIAN', 'ASIDE', 'ASKED', 'ASKEW',
  'ASPEN', 'ASSAY', 'ASSET', 'ATLAS', 'ATOLL', 'ATTIC', 'AUDIO', 'AUDIT', 'AUGHT', 'AUNTS',
  'AURAL', 'AUTOS', 'AUXIN', 'AVAIL', 'AVAST', 'AVERT', 'AVIAN', 'AVION', 'AVISO', 'AVOID',
  'AWAIT', 'AWAKE', 'AWARD', 'AWARE', 'AWASH', 'AWFUL', 'AWNED', 'AWOKE', 'AXIAL', 'AXIOM',
  'AXION', 'AXMAN', 'AXMEN', 'AXONE', 'AXONS', 'AZIDE', 'AZIDO', 'AZINE', 'AZOLE', 'AZOTE',
  'AZOTH', 'AZURE', 'BANKS', 'BELLS', 'BLOOD', 'BLOOM', 'BLUFF', 'BLUNT', 'BLURS', 'BLUSH',
  'BOARD', 'BOAST', 'BOLTS', 'BONDS', 'BONUS', 'BOOKS', 'BOOST', 'BOOTH', 'BORED', 'BOSOM',
  'BOUND', 'BOWED', 'BOWEL', 'BOWER', 'BOWLS', 'BRUSH', 'BUYER', 'CABIN', 'CABLE', 'CADET',
  'CANAL', 'CANDY', 'CHAIR', 'CHALK', 'CHEAP', 'CLASS', 'CLIPS', 'COMIC', 'COSTS', 'COUNT',
  'DEBIT', 'DEBTS', 'DESKS', 'DIARY', 'DIMES', 'DRAMA', 'DRUMS', 'EUROS', 'FILMS', 'FLUNG',
  'FLUTE', 'FRANC', 'FUNDS', 'GLOBE', 'GLORY', 'GLOSS', 'GLOVE', 'GLUED', 'GLUES', 'GOOSE',
  'GORGE', 'GRAPE', 'GRAPH', 'GRASP', 'GRASS', 'GRATE', 'GRAVE', 'GRAVY', 'GRAZE', 'GREAT',
  'GREED', 'GREEK', 'GREEN', 'GREET', 'GRIEF', 'GRILL', 'GRIND', 'GRITS', 'GROAN', 'GROOM',
  'GROPE', 'GROSS', 'GROUP', 'GROUT', 'GROVE', 'GROWL', 'GROWN', 'GRUEL', 'GRUFF', 'GRUNT',
  'GUARD', 'GUESS', 'GUEST', 'GUIDE', 'GUILD', 'GUILE', 'GUILT', 'GUISE', 'GUTSY', 'HABIT',
  'HALVE', 'HARSH', 'HASTE', 'HAUNT', 'HAVEN', 'HAVOC', 'HEARD', 'HEART', 'HEAVE', 'HEAVY',
  'HEFTY', 'HELLO', 'HENCE', 'HIDES', 'HILLS', 'HINGE', 'HOARD', 'HOIST', 'HOLDS', 'HOLES',
  'HOLLY', 'HOMES', 'HONED', 'HONES', 'HONEY', 'HONOR', 'HOODS', 'HOOKS', 'HOOPS', 'HOOTS',
  'HOPED', 'HOPES', 'HORDE', 'HORNS', 'HORSE', 'HOSED', 'HOSTS', 'HOTEL', 'HOURS', 'HOUSE',
  'HOVEL', 'HOVER', 'HOWDY', 'HOWLS', 'HUFFS', 'HULKS', 'HULLS', 'HUMAN', 'HUMID', 'HUMOR',
  'HUMPH', 'HUMPS', 'HUNKS', 'HUNTS', 'HURLS', 'HURRY', 'HURTS', 'HUSKS', 'HUSKY', 'HUTCH',
  'HYMNS', 'HYPED', 'HYPES', 'IDEAS', 'IDLED', 'IDLER', 'IDLES', 'IDOLS', 'IRONS', 'ITEMS',
  'LEARN', 'LOANS', 'MANGO', 'MATHS', 'MONEY', 'MOVIE', 'MUSIC', 'NOVEL', 'PAINT', 'PAPER',
  'PENNY', 'PESOS', 'PIANO', 'POEMS', 'POETS', 'POUND', 'PRICE', 'PRICY', 'PUPIL', 'PURSE',
  'READS', 'RULER', 'RUPEE', 'SALES', 'SELLS', 'SHARE', 'SONGS', 'SPELL', 'SPEND', 'SPENT',
  'STAKE', 'STOCK', 'STORY', 'STUDY', 'TAPED', 'TAPES', 'TEACH', 'TRADE', 'VALUE', 'WAGED',
  'WAGES', 'WORDS', 'WORDY', 'WORTH', 'WRITE',
];

const WORDS_6 = [
  'ABROAD', 'ABSENT', 'ABSORB', 'ABSURD', 'ACCENT', 'ACCEPT', 'ACCESS', 'ACROSS', 'ACTION', 'ACTIVE',
  'ACTUAL', 'ADJUST', 'ADMIRE', 'ADVICE', 'ADVISE', 'AERIAL', 'AFFAIR', 'AFFECT', 'AFFORD', 'AFRAID',
  'AGENCY', 'AGENDA', 'ALMOND', 'ALMOST', 'ALPINE', 'ALWAYS', 'AMBUSH', 'AMOUNT', 'ANCHOR', 'ANGELS',
  'ANGLED', 'ANGLER', 'ANGLES', 'ANIMAL', 'ANKLES', 'ANNUAL', 'ANSWER', 'ANTHEM', 'ANTICS', 'ANYONE',
  'APATHY', 'APPEAL', 'APPEAR', 'APPLES', 'APRONS', 'ARCADE', 'ARCANE', 'ARCHED', 'ARCHER', 'ARCHES',
  'ARCTIC', 'ARDENT', 'ARENAS', 'ARGUED', 'ARGUER', 'ARGUES', 'ARMADA', 'ARMING', 'ARMLET', 'ARMORS',
  'ARMORY', 'ARMOUR', 'ARMPIT', 'AROMAS', 'AROUND', 'AROUSE', 'ARREST', 'ARRIVE', 'ARROWS', 'ARTERY',
  'ARTFUL', 'ARTIST', 'ASCEND', 'ASCENT', 'ASHORE', 'ASIDES', 'ASKING', 'ASLEEP', 'ASPENS', 'ASPIRE',
  'ASSAIL', 'ASSETS', 'ASSIGN', 'ASSIST', 'ASSORT', 'ASSUME', 'ASSURE', 'ASTERS', 'ASTHMA', 'ASTRAY',
  'ASYLUM', 'ATOLLS', 'ATOMIC', 'ATTACH', 'ATTACK', 'ATTAIN', 'ATTEND', 'ATTICS', 'ATTIRE', 'AUDIOS',
  'AUDITS', 'AUGUST', 'AURORA', 'AUTHOR', 'AVENGE', 'AVENUE', 'AWHILE', 'AWNING', 'BAGELS', 'BANANA',
  'BANKER', 'BASKET', 'BATTLE', 'BEACON', 'BEAUTY', 'BECOME', 'BEFORE', 'BEHAVE', 'BEHIND', 'BELIEF',
  'BELONG', 'BEYOND', 'BIGGER', 'BINDER', 'BITTER', 'BLOCKS', 'BLONDE', 'BLOOMS', 'BLOUSE', 'BLUFFS',
  'BOARDS', 'BOASTS', 'BOBCAT', 'BODIES', 'BOILED', 'BOILER', 'BOLDER', 'BOLTED', 'BOMBER', 'BONDED',
  'BONNET', 'BOOKED', 'BOOSTS', 'BOOTHS', 'BORDER', 'BORING', 'BORROW', 'BOSOMS', 'BOSSED', 'BOSSES',
  'BOTANY', 'BOTHER', 'BOTTLE', 'BOTTOM', 'BOUGHT', 'BOUNCE', 'BOUNCY', 'BOUNDS', 'BOWELS', 'BOWERS',
  'BOWING', 'BOWLED', 'BOWLER', 'BOWMAN', 'BOWMEN', 'BREADS', 'BRONZE', 'BUDGET', 'BURGER', 'BUTTER',
  'BUYERS', 'BUYING', 'CABLES', 'CACTUS', 'CADDIE', 'CADETS', 'CAMELS', 'CAMPED', 'CAMPER', 'CAMPUS',
  'CANALS', 'CANCEL', 'CANCER', 'CANDID', 'CANDLE', 'CANDOR', 'CANINE', 'CANNED', 'CANNER', 'CANNON',
  'CARROT', 'CHAIRS', 'CHALKS', 'CHANGE', 'CHEESE', 'CHERRY', 'CLIENT', 'COMEDY', 'COMICS', 'COOKIE',
  'COPPER', 'COSTLY', 'COUNTS', 'CRAYON', 'CREDIT', 'DEARER', 'DEARLY', 'DEBITS', 'DOLLAR', 'DONKEY',
  'DONUTS', 'DRAGON', 'DRAMAS', 'ERASER', 'EXPORT', 'FALCON', 'FIGURE', 'FISHES', 'FLUTES', 'FOLDER',
  'FRANCS', 'FUNDED', 'GARDEN', 'GARLIC', 'GLOBES', 'GOLDEN', 'GUITAR', 'HAMMER', 'HORSES', 'HUDDLE',
  'HUNGER', 'IDLERS', 'IDLING', 'IMPORT', 'INCOME', 'IRONED', 'IRONER', 'IRONIC', 'ISLAND', 'ITEMED',
  'JACKET', 'KETTLE', 'KOALAS', 'LADDER', 'LEARNS', 'LEDGER', 'LENTIL', 'LESSON', 'LETTER', 'MAGNET',
  'MARKER', 'MARKET', 'MONKEY', 'MOVIES', 'MUFFIN', 'NAPKIN', 'NICKEL', 'NOODLE', 'NOVELS', 'NUMBER',
  'ONIONS', 'ORANGE', 'OYSTER', 'PAINTS', 'PANDAS', 'PAPAYA', 'PAPERS', 'PASTAS', 'PEANUT', 'PENCIL',
  'PEPPER', 'PHRASE', 'PIANOS', 'PIZZAS', 'PLANET', 'POETRY', 'POTATO', 'POUNDS', 'PRICED', 'PRICES',
  'PROFIT', 'PUPILS', 'PURSES', 'QUILTS', 'RABBIT', 'READER', 'RETAIL', 'RULERS', 'RUPEES', 'SADDLE',
  'SALADS', 'SALARY', 'SCHOOL', 'SELLER', 'SHARED', 'SHARES', 'SHARKS', 'SILVER', 'SINGER', 'SNAILS',
  'SNAKES', 'SPELLS', 'SPENDS', 'STAKES', 'STAPLE', 'STOCKS', 'TABLES', 'TIGERS', 'TOASTS', 'TOMATO',
  'TRADED', 'TRADER', 'TRADES', 'TURKEY', 'VALLEY', 'VALUED', 'VALUES', 'VENDOR', 'VIOLIN', 'WAFFLE',
  'WALLET', 'WALNUT', 'WHALES', 'WINDOW', 'WOLVES', 'WORTHY', 'WRITER', 'WRITES', 'ZEBRAS',
];

const WORDS_7 = [
  'ABANDON', 'ABILITY', 'ABSENCE', 'ACCOUNT', 'ACHIEVE', 'ACQUIRE', 'ADDRESS', 'ADVANCE', 'AGAINST', 'AIRPORT',
  'ALREADY', 'ANCIENT', 'ANDROID', 'APPLIED', 'ARGUING', 'ARRIVES', 'ARSENAL', 'ARTICLE', 'ARTISAN', 'ARTISTS',
  'ARTLESS', 'ARTWORK', 'ASHAMED', 'ASPHALT', 'ASPIRES', 'ASSAULT', 'ATLASES', 'ATTEMPT', 'AUCTION', 'AWKWARD',
  'BALANCE', 'BALLOON', 'BANDAGE', 'BANKERS', 'BANQUET', 'BARGAIN', 'BARRAGE', 'BARRIER', 'BASKETS', 'BATHTUB',
  'BATTERY', 'BATTLES', 'BEACHES', 'BEACONS', 'BECAUSE', 'BEDROOM', 'BEDTIME', 'BELIEVE', 'BELONGS', 'BELOVED',
  'BENEATH', 'BENEFIT', 'BESIDES', 'BETRAYS', 'BETTERS', 'BETWEEN', 'BICYCLE', 'BIGGEST', 'BINDERS', 'BISCUIT',
  'BITTERS', 'BLANKET', 'BLENDER', 'BLINDED', 'BLINKED', 'BLINKER', 'BLISTER', 'BLOCKED', 'BLOOMED', 'BLOSSOM',
  'BLOUSES', 'BLOWING', 'BLUFFED', 'BLUNDER', 'BLUNTED', 'BLURRED', 'BLUSHED', 'BLUSHES', 'BOARDED', 'BOARDER',
  'BOASTED', 'BOATING', 'BOBCATS', 'BOOKLET', 'BOULDER', 'BOWLING', 'BRONZES', 'BRUSHES', 'BUDGETS', 'CANDLES',
  'CANINES', 'CANNERS', 'CANNERY', 'CANNING', 'CASHIER', 'CHANGED', 'CHANGES', 'CHEAPER', 'CHEAPLY', 'CLIENTS',
  'COINAGE', 'COLLEGE', 'COPPERS', 'COUNTED', 'COUNTER', 'CRAYONS', 'CREDITS', 'DEAREST', 'DIARIES', 'DOLLARS',
  'DRUMMER', 'ERASERS', 'EXPORTS', 'FIGURES', 'FOLDERS', 'FUNDING', 'GUITARS', 'IDOLISE', 'IDOLISM', 'IDOLIST',
  'IDOLIZE', 'IMPORTS', 'INCOMES', 'INVOICE', 'IRONERS', 'ITEMING', 'ITEMISE', 'ITEMIZE', 'JOURNAL', 'LEARNED',
  'LEDGERS', 'LESSONS', 'LETTERS', 'MARKERS', 'MARKETS', 'MUSICAL', 'NICKELS', 'NUMBERS', 'PAINTED', 'PAINTER',
  'PANCAKE', 'PAYMENT', 'PENCILS', 'PENNIES', 'PHRASES', 'PLANETS', 'PRICING', 'PROFITS', 'READERS', 'READING',
  'RECEIPT', 'RETAILS', 'SCHOOLS', 'SCISSOR', 'SELLERS', 'SELLING', 'SHARING', 'SILVERS', 'SINGERS', 'SPENDER',
  'STAPLER', 'STAPLES', 'STORIES', 'STUDENT', 'STUDIES', 'TEACHER', 'TRADERS', 'TRUMPET', 'VALUING', 'VENDORS',
  'VIOLINS', 'WALLETS', 'WRITERS', 'WRITING',
];

const WORDS_8 = [
  'ABSOLUTE', 'AUCTIONS', 'BALANCED', 'BARGAINS', 'BASEBALL', 'BIRTHDAY', 'BODILESS', 'BOOKSHOP', 'BOOKWORM', 'BOUTIQUE',
  'BROWNIES', 'BUDGETED', 'CALENDAR', 'CANNIBAL', 'CANNINGS', 'CASHIERS', 'CHEAPEST', 'CHERRIES', 'COCONUTS', 'COLLEGES',
  'COMEDIES', 'COMPUTER', 'CONSIDER', 'CONTINUE', 'COUNTERS', 'CURRENCY', 'CUSTARDS', 'CUSTOMER', 'DAUGHTER', 'DECEMBER',
  'DIVIDEND', 'DRUMMERS', 'ELEPHANT', 'ENVELOPE', 'EXCHANGE', 'EXERCISE', 'FOOTBALL', 'HAZELNUT', 'HOSPITAL', 'IDOLISED',
  'IDOLISES', 'IDOLISMS', 'IDOLIZED', 'IDOLIZER', 'IDOLIZES', 'INTEREST', 'INVOICES', 'IRONICAL', 'ITEMIZED', 'ITEMIZER',
  'ITEMIZES', 'JOURNALS', 'KEYBOARD', 'LANGUAGE', 'MOUNTAIN', 'MUSICALS', 'NOTEBOOK', 'PAINTING', 'PANCAKES', 'PAYMENTS',
  'POTATOES', 'PUDDINGS', 'QUESTION', 'READINGS', 'RECEIPTS', 'SALARIES', 'SANDWICH', 'SATURDAY', 'SCISSORS', 'SENTENCE',
  'SPELLING', 'SPENDERS', 'STANDARD', 'STUDENTS', 'TOMATOES', 'TRUMPETS', 'UMBRELLA', 'WHATEVER', 'WORTHIER', 'WRITINGS',
  'YOURSELF',
];

export const WORDS = new Set([...WORDS_3, ...WORDS_4, ...WORDS_5, ...WORDS_6, ...WORDS_7, ...WORDS_8]);

/** True when the market's dictionary knows this word. */
export function isWord(word) {
  return WORDS.has(word);
}

/** Letter counts of a tile rack: a Map from letter to how many tiles show it. */
export function rackCounts(tiles) {
  const counts = new Map();
  for (const tile of tiles) counts.set(tile.letter, (counts.get(tile.letter) ?? 0) + tile.stock);
  return counts;
}

/** Every dictionary word that can be spelled from the rack's letter counts. */
export function spellableWords(tiles) {
  const counts = rackCounts(tiles);
  const found = [];
  for (const word of WORDS) {
    if (word.length > MAX_WORD_LEN) continue;
    const need = new Map();
    let ok = true;
    for (const ch of word) {
      const n = (need.get(ch) ?? 0) + 1;
      if (n > (counts.get(ch) ?? 0)) { ok = false; break; }
      need.set(ch, n);
    }
    if (ok) found.push(word);
  }
  return found;
}

/** True when `word` has a double letter (BOOK, LETTER, EEL). */
export function hasDoubleLetter(word) {
  for (let i = 1; i < word.length; i += 1) if (word[i] === word[i - 1]) return true;
  return false;
}

// Late additions: everyday words the first pass missed, added when play-testing the rack
// showed players reaching for them. Kept as their own list so the miss stays visible.
const WORDS_EXTRA = [
  'SELL', 'CASTLE', 'CASTLES', 'BRIDGE', 'BRIDGES', 'RIVER', 'RIVERS', 'FOREST', 'FORESTS',
  'DESERT', 'DESERTS', 'JUNGLE', 'JUNGLES', 'MEADOW', 'MEADOWS', 'STREAM', 'STREAMS',
  'TUNNEL', 'TUNNELS', 'TEMPLE', 'TEMPLES', 'PALACE', 'PALACES', 'TOWER', 'TOWERS',
  'CHURCH', 'CHURCHES', 'MOSQUE', 'MOSQUES', 'VILLAGE', 'VILLAGES', 'CITIES', 'TOWN',
  'TOWNS', 'STREET', 'STREETS', 'AVENUE', 'AVENUES', 'SQUARE', 'SQUARES', 'SUBWAY',
  'SUBWAYS', 'TRAIN', 'TRAINS', 'TRAINED', 'TRAINER', 'TRAINERS', 'TRAINING', 'STATION',
  'STATIONS', 'AIRPORTS', 'HARBOUR', 'HARBOURS', 'HARBOR', 'HARBORS', 'PORT', 'PORTS',
  'DOCK', 'DOCKS', 'DOCKED', 'DOCKING', 'SHIP', 'SHIPS', 'SHIPPED', 'SHIPPING', 'SAIL',
  'SAILS', 'SAILED', 'SAILOR', 'SAILORS', 'SAILING', 'YACHT', 'YACHTS', 'CANOE', 'CANOES',
  'KAYAK', 'KAYAKS', 'RAFT', 'RAFTS', 'RAFTED', 'RAFTING',
];
for (const w of WORDS_EXTRA) WORDS.add(w);
