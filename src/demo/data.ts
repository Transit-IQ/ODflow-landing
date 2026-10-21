// נתוני דמו לאב-טיפוס ODflow — תל אביב-יפו. הכל סינתטי: מפה סכמטית במרחב SVG
// של 1000×800, עם ערכים מכוילים ידנית שמחקים את קלטי הצנרת האמיתית (GTFS,
// תיקופי רב-קו, ספירות תנועה בצמתים, מהירויות אוטובוס, אוכלוסייה, מטריצת OD).

export type Pt = [number, number];

export interface Period {
  name: string;
  hours: string;
  /** מכפיל מהירות (גודש). */
  speed: number;
  /** מכפיל נפח תנועה בצמתים. */
  traffic: number;
  /** מכפיל ביקוש לתח״צ. */
  demand: number;
  /** חלק העליות היומיות שבחלון. */
  share: number;
}

export const periods: Period[] = [
  { name: 'לפנות בוקר', hours: '04–06', speed: 1.32, traffic: 0.35, demand: 0.3, share: 0.012 },
  { name: 'שעת שיא בוקר', hours: '06–09', speed: 0.7, traffic: 1.15, demand: 1.3, share: 0.17 },
  { name: 'לפני הצהריים', hours: '09–12', speed: 0.9, traffic: 0.9, demand: 0.85, share: 0.145 },
  { name: 'צהריים', hours: '12–15', speed: 0.88, traffic: 0.92, demand: 0.9, share: 0.17 },
  { name: 'שיא אחר הצהריים', hours: '15–19', speed: 0.66, traffic: 1.2, demand: 1.25, share: 0.32 },
  { name: 'ערב', hours: '19–24', speed: 1.0, traffic: 0.7, demand: 0.6, share: 0.16 },
  { name: 'לילה', hours: '24–04', speed: 1.4, traffic: 0.2, demand: 0.15, share: 0.004 },
];

export const allDay: Period = { name: 'כל שעות היום', hours: 'ממוצע', speed: 0.92, traffic: 0.82, demand: 0.8, share: 1 };

export const days = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳'];
export const dayFactors = [1.04, 1.02, 1, 1, 1.06, 0.72];

export const speedBands = [
  { max: 8, color: '#e11d48', label: 'עד 8' },
  { max: 15, color: '#f97316', label: '8–15' },
  { max: 22, color: '#facc15', label: '15–22' },
  { max: 30, color: '#34d399', label: '22–30' },
  { max: Infinity, color: '#60a5fa', label: '30+' },
];

export function speedColor(kmh: number): string {
  return (speedBands.find((b) => kmh < b.max) ?? speedBands[speedBands.length - 1]).color;
}

// ---------- גאוגרפיה ----------

export const coastline: Pt[] = [
  [480, -400], [470, 0], [452, 80], [430, 170], [410, 262], [397, 340], [385, 420], [372, 500],
  [358, 560], [340, 605], [318, 645], [302, 700], [292, 770], [280, 1200],
];

export const cityBoundary: Pt[] = [
  [462, 40], [452, 80], [430, 170], [410, 262], [397, 340], [385, 420], [372, 500], [358, 560],
  [340, 605], [318, 645], [302, 700], [294, 770], [400, 775], [560, 756], [660, 702], [720, 622],
  [760, 522], [748, 452], [692, 392], [652, 322], [692, 272], [745, 202], [722, 92], [700, 40],
];

export const yarkon: Pt[] = [[410, 268], [450, 274], [520, 262], [580, 270], [640, 258], [700, 268], [790, 260]];

export const nearbyCities = [
  { name: 'הרצליה', at: [600, 22] as Pt },
  { name: 'רמת השרון', at: [790, 110] as Pt },
  { name: 'בני ברק', at: [790, 300] as Pt },
  { name: 'רמת גן', at: [800, 400] as Pt },
  { name: 'גבעתיים', at: [690, 330] as Pt },
  { name: 'חולון', at: [620, 790] as Pt },
  { name: 'בת ים', at: [370, 800] as Pt },
];

export interface Neighbourhood {
  id: string;
  name: string;
  at: Pt;
  pop: number;
  /** מדד ביקוש לתח״צ 0–1 (תיקופי רב-קו + קצוות OD + יעדים). */
  demand: number;
  /** שיעור התושבים במרחק 400 מ׳ מקו תדיר, 0–1. */
  coverage: number;
  north: boolean;
}

export const neighbourhoods: Neighbourhood[] = [
  { id: 'tel-baruch', name: 'תל ברוך', at: [500, 72], pop: 9800, demand: 0.4, coverage: 0.55, north: true },
  { id: 'afeka', name: 'אפקה', at: [590, 96], pop: 15200, demand: 0.5, coverage: 0.6, north: true },
  { id: 'ramat-aviv', name: 'רמת אביב', at: [478, 168], pop: 24600, demand: 0.78, coverage: 0.7, north: true },
  { id: 'neve-avivim', name: 'נווה אביבים', at: [566, 196], pop: 16100, demand: 0.6, coverage: 0.55, north: true },
  { id: 'ramat-hahayal', name: 'רמת החייל', at: [684, 168], pop: 11300, demand: 0.85, coverage: 0.3, north: true },
  { id: 'old-north', name: 'הצפון הישן', at: [432, 322], pop: 31400, demand: 0.85, coverage: 0.9, north: false },
  { id: 'new-north', name: 'הצפון החדש', at: [506, 318], pop: 22800, demand: 0.75, coverage: 0.82, north: false },
  { id: 'bavli', name: 'בבלי', at: [592, 300], pop: 9400, demand: 0.55, coverage: 0.6, north: false },
  { id: 'lev-hair', name: 'לב העיר', at: [432, 432], pop: 27600, demand: 0.95, coverage: 0.94, north: false },
  { id: 'sarona', name: 'שרונה', at: [548, 404], pop: 8200, demand: 0.92, coverage: 0.85, north: false },
  { id: 'nahalat-yitzhak', name: 'נחלת יצחק', at: [652, 404], pop: 10600, demand: 0.6, coverage: 0.55, north: false },
  { id: 'neve-tzedek', name: 'נווה צדק', at: [396, 526], pop: 11800, demand: 0.7, coverage: 0.75, north: false },
  { id: 'florentin', name: 'פלורנטין', at: [446, 580], pop: 17900, demand: 0.8, coverage: 0.72, north: false },
  { id: 'neve-shaanan', name: 'נווה שאנן', at: [510, 548], pop: 13300, demand: 0.88, coverage: 0.7, north: false },
  { id: 'yad-eliyahu', name: 'יד אליהו', at: [650, 484], pop: 21500, demand: 0.7, coverage: 0.5, north: false },
  { id: 'bitzaron', name: 'ביצרון', at: [712, 470], pop: 9100, demand: 0.65, coverage: 0.35, north: false },
  { id: 'hatikva', name: 'התקווה', at: [674, 590], pop: 19200, demand: 0.82, coverage: 0.3, north: false },
  { id: 'shapira', name: 'שפירא', at: [534, 628], pop: 12400, demand: 0.7, coverage: 0.5, north: false },
  { id: 'old-jaffa', name: 'יפו העתיקה', at: [364, 614], pop: 14100, demand: 0.75, coverage: 0.7, north: false },
  { id: 'ajami', name: 'עג׳מי', at: [336, 690], pop: 15800, demand: 0.7, coverage: 0.48, north: false },
  { id: 'neve-ofer', name: 'נווה עופר', at: [448, 682], pop: 12900, demand: 0.68, coverage: 0.4, north: false },
  { id: 'jaffa-d', name: 'יפו ד׳', at: [404, 742], pop: 16600, demand: 0.78, coverage: 0.32, north: false },
  { id: 'kiryat-shalom', name: 'קריית שלום', at: [546, 718], pop: 14700, demand: 0.66, coverage: 0.34, north: false },
];

// ---------- רשת הדרכים (מקטעי מהירות) ----------

export interface Road {
  id: string;
  name: string;
  pts: Pt[];
  /** מהירות אוטובוס בסיסית, קמ״ש. */
  speed: number;
  highway?: boolean;
}

export const roads: Road[] = [
  { id: 'ayalon', name: 'נתיבי איילון', highway: true, speed: 44, pts: [[628, 30], [618, 150], [612, 240], [606, 350], [598, 434], [590, 510], [584, 585], [576, 680], [566, 780]] },
  { id: 'namir', name: 'אבן גבירול / דרך נמיר', speed: 16, pts: [[486, 500], [482, 438], [486, 356], [500, 300], [521, 245], [543, 158], [562, 50]] },
  { id: 'dizengoff', name: 'דיזנגוף', speed: 11, pts: [[440, 470], [432, 410], [428, 356], [436, 300]] },
  { id: 'hayarkon', name: 'הירקון / הרברט סמואל', speed: 17, pts: [[410, 262], [399, 340], [388, 420], [378, 452], [372, 500]] },
  { id: 'arlozorov', name: 'ארלוזורוב', speed: 12, pts: [[394, 358], [428, 356], [486, 356], [550, 352], [606, 350], [660, 360]] },
  { id: 'kaplan', name: 'קפלן / דרך השלום', speed: 11, pts: [[440, 442], [482, 438], [532, 436], [598, 434], [660, 440], [722, 454]] },
  { id: 'begin', name: 'דרך מנחם בגין', speed: 13, pts: [[560, 640], [545, 560], [532, 500], [532, 436], [548, 380], [570, 320]] },
  { id: 'rokach', name: 'שדרות רוקח', speed: 27, pts: [[440, 250], [521, 245], [612, 240], [690, 236]] },
  { id: 'einstein', name: 'איינשטיין / חיים לבנון', speed: 23, pts: [[462, 168], [543, 158], [618, 150], [690, 150]] },
  { id: 'allenby', name: 'אלנבי', speed: 8, pts: [[378, 452], [420, 492], [470, 518], [532, 500]] },
  { id: 'jerusalem', name: 'שדרות ירושלים', speed: 14, pts: [[352, 596], [354, 650], [360, 720], [366, 772]] },
  { id: 'herzl', name: 'הרצל', speed: 13, pts: [[418, 545], [430, 600], [442, 655], [452, 740]] },
  { id: 'kibbutz-galuyot', name: 'קיבוץ גלויות / סלמה', speed: 19, pts: [[330, 648], [354, 650], [442, 655], [510, 648], [560, 640], [640, 626], [712, 612]] },
  { id: 'hahagana', name: 'דרך ההגנה', speed: 17, pts: [[545, 560], [584, 585], [650, 566], [726, 540]] },
  { id: 'ben-yehuda', name: 'בן יהודה', speed: 13, pts: [[420, 290], [412, 360], [404, 430], [398, 452]] },
  { id: 'rothschild', name: 'שדרות רוטשילד', speed: 10, pts: [[440, 470], [424, 498], [410, 528]] },
  { id: 'yehuda-halevi', name: 'יהודה הלוי', speed: 9, pts: [[500, 498], [452, 518], [412, 540]] },
  { id: 'nordau', name: 'נורדאו / פנקס', speed: 15, pts: [[406, 302], [436, 300], [500, 300], [560, 302], [608, 300]] },
  { id: 'eshkol', name: 'לוי אשכול / בני אפרים', speed: 21, pts: [[462, 222], [520, 206], [566, 196], [616, 186]] },
  { id: 'wallenberg', name: 'ראול ולנברג', speed: 18, pts: [[640, 110], [660, 170], [670, 230]] },
  { id: 'yigal-alon', name: 'יגאל אלון', speed: 12, pts: [[626, 280], [622, 350], [618, 420]] },
  { id: 'bar-lev', name: 'דרך חיים בר-לב', speed: 20, pts: [[620, 500], [680, 500], [740, 490]] },
  { id: 'laguardia', name: 'לה גארדיה', speed: 14, pts: [[600, 476], [640, 520], [668, 566]] },
  { id: 'etzel', name: 'אצ״ל / התקווה', speed: 11, pts: [[640, 600], [690, 580], [730, 560]] },
  { id: 'derech-yafo', name: 'דרך יפו', speed: 12, pts: [[470, 518], [440, 560], [410, 588], [378, 600]] },
  { id: 'yefet', name: 'יפת', speed: 13, pts: [[352, 596], [340, 640], [330, 700]] },
  { id: 'ben-zvi', name: 'שדרות בן צבי', speed: 18, pts: [[380, 690], [450, 700], [520, 690]] },
];

export interface Junction {
  id: string;
  name: string;
  at: Pt;
  /** נפח בשעה בתנאי בסיס (מכפיל 1). */
  base: number;
  /** קיבולת, רכבים לשעה. */
  cap: number;
}

export const junctions: Junction[] = [
  { id: 'j1', name: 'אבן גבירול / קפלן', at: [482, 438], base: 3900, cap: 4200 },
  { id: 'j2', name: 'אבן גבירול / ארלוזורוב', at: [486, 356], base: 3600, cap: 4000 },
  { id: 'j3', name: 'דיזנגוף / ארלוזורוב', at: [428, 356], base: 2400, cap: 3000 },
  { id: 'j4', name: 'קפלן / בגין', at: [532, 436], base: 4300, cap: 4400 },
  { id: 'j5', name: 'מחלף השלום', at: [598, 434], base: 6900, cap: 7600 },
  { id: 'j6', name: 'מחלף ארלוזורוב', at: [606, 350], base: 6100, cap: 7200 },
  { id: 'j7', name: 'נמיר / רוקח', at: [521, 245], base: 4100, cap: 5200 },
  { id: 'j8', name: 'מחלף רוקח', at: [612, 240], base: 5600, cap: 7000 },
  { id: 'j9', name: 'נמיר / איינשטיין', at: [543, 158], base: 3500, cap: 4600 },
  { id: 'j10', name: 'אלנבי / בגין', at: [532, 500], base: 2900, cap: 3100 },
  { id: 'j11', name: 'בגין / ההגנה', at: [545, 560], base: 3300, cap: 3900 },
  { id: 'j12', name: 'מחלף ההגנה', at: [584, 585], base: 5400, cap: 6200 },
  { id: 'j13', name: 'הרצל / קיבוץ גלויות', at: [442, 655], base: 2700, cap: 3400 },
  { id: 'j14', name: 'שד׳ ירושלים / קיבוץ גלויות', at: [354, 650], base: 3000, cap: 3500 },
  { id: 'j15', name: 'סלמה / בגין', at: [560, 640], base: 3100, cap: 3800 },
];

// ---------- קווי אוטובוס קיימים (GTFS) ----------

export interface BusLine {
  id: string;
  name: string;
  pts: Pt[];
  /** אוטובוסים לשעה בשיא. */
  freq: number;
}

export const busLines: BusLine[] = [
  { id: '5', name: 'קו 5 · התחנה המרכזית – רמת אביב', freq: 10, pts: [[510, 548], [470, 518], [440, 470], [432, 410], [428, 356], [436, 300], [470, 250], [478, 168]] },
  { id: '18', name: 'קו 18 · עג׳מי – הצפון החדש', freq: 9, pts: [[336, 690], [354, 650], [364, 614], [396, 526], [440, 470], [482, 438], [486, 356], [506, 318]] },
  { id: '61', name: 'קו 61 · אבן גבירול – אפקה', freq: 8, pts: [[486, 500], [482, 438], [486, 356], [500, 300], [521, 245], [543, 158], [590, 96]] },
  { id: '89', name: 'קו 89 · ארלוזורוב', freq: 6, pts: [[394, 358], [428, 356], [486, 356], [550, 352], [606, 350], [652, 404]] },
  { id: '10', name: 'קו 10 · חוף – יפו', freq: 6, pts: [[440, 250], [410, 262], [399, 340], [388, 420], [396, 526], [364, 614]] },
  { id: '40', name: 'קו 40 · קפלן – יד אליהו', freq: 6, pts: [[440, 442], [482, 438], [532, 436], [598, 434], [650, 484]] },
  { id: '16', name: 'קו 16 · התקווה – פלורנטין', freq: 3, pts: [[674, 590], [640, 626], [560, 640], [534, 628], [446, 580]] },
];

// ---------- מטריצת מוצא–יעד ----------

export interface ODFlow {
  id: string;
  from: string;
  to: string;
  /** נסיעות ביום (שני הכיוונים). */
  trips: number;
  servedBy?: string;
}

export const odFlows: ODFlow[] = [
  { id: 'ra-rh', from: 'ramat-aviv', to: 'ramat-hahayal', trips: 4200 },
  { id: 'na-rh', from: 'neve-avivim', to: 'ramat-hahayal', trips: 2300 },
  { id: 'ht-sa', from: 'hatikva', to: 'sarona', trips: 3800 },
  { id: 'bz-lh', from: 'bitzaron', to: 'lev-hair', trips: 2100 },
  { id: 'jd-ns', from: 'jaffa-d', to: 'neve-shaanan', trips: 3100 },
  { id: 'no-ns', from: 'neve-ofer', to: 'neve-shaanan', trips: 1600 },
  { id: 'ks-ht', from: 'kiryat-shalom', to: 'hatikva', trips: 1400 },
  { id: 'on-lh', from: 'old-north', to: 'lev-hair', trips: 5600, servedBy: '5' },
  { id: 'oj-lh', from: 'old-jaffa', to: 'lev-hair', trips: 4400, servedBy: '18' },
  { id: 'fl-sa', from: 'florentin', to: 'sarona', trips: 2900, servedBy: '40' },
  { id: 'ra-nn', from: 'ramat-aviv', to: 'new-north', trips: 3300, servedBy: '61' },
];

// ---------- הצעות ODflow ----------

export interface Suggestion {
  id: string;
  code: string;
  name: string;
  kind: 'קו חדש' | 'תגבור תדירות';
  pts: Pt[];
  stops: string[];
  headway: string;
  riders: number;
  minutesSaved: number;
  /** עלות שנתית, מיליוני ₪. */
  cost: number;
  buses: number;
  score: number;
  boost: Record<string, number>;
  serves: string[];
  rationale: string;
}

export const suggestions: Suggestion[] = [
  {
    id: 'odx1',
    code: 'ODX1',
    name: 'קו רוחב צפוני',
    kind: 'קו חדש',
    pts: [[478, 168], [520, 186], [566, 196], [612, 186], [650, 174], [684, 168]],
    stops: ['רמת אביב', 'נווה אביבים', 'מחלף רוקח', 'רמת החייל'],
    headway: 'כל 8 דק׳',
    riders: 6400,
    minutesSaved: 17,
    cost: 11.5,
    buses: 8,
    score: 93,
    boost: { 'ramat-hahayal': 0.42, 'neve-avivim': 0.2, 'ramat-aviv': 0.08, afeka: 0.08 },
    serves: ['ra-rh', 'na-rh'],
    rationale: '6,500 נסיעות ביום בין רמת אביב לרמת החייל עוברות היום דרך מרכז העיר עם מעבר. תיקופי רב-קו ברמת החייל מגיעים לשיא ב־08:10.',
  },
  {
    id: 'odx2',
    code: 'ODX2',
    name: 'התקווה – שרונה',
    kind: 'קו חדש',
    pts: [[674, 590], [700, 530], [712, 470], [650, 470], [598, 434], [548, 404]],
    stops: ['התקווה', 'ביצרון', 'יד אליהו', 'מחלף השלום', 'שרונה'],
    headway: 'כל 10 דק׳',
    riders: 5600,
    minutesSaved: 14,
    cost: 9.8,
    buses: 7,
    score: 89,
    boost: { hatikva: 0.38, bitzaron: 0.36, 'yad-eliyahu': 0.18, 'nahalat-yitzhak': 0.06 },
    serves: ['ht-sa', 'bz-lh'],
    rationale: 'התקווה וביצרון עם כיסוי של 30–35% בלבד, בעוד ספירות הצמתים בקפלן/בגין מראות עומס של 98% — קו ישיר יחסוך 14 דק׳ לנוסע.',
  },
  {
    id: 'odx3',
    code: 'ODX3',
    name: 'יפו ד׳ – התחנה המרכזית',
    kind: 'קו חדש',
    pts: [[404, 742], [448, 682], [500, 650], [534, 628], [510, 548]],
    stops: ['יפו ד׳', 'נווה עופר', 'שפירא', 'נווה שאנן'],
    headway: 'כל 12 דק׳',
    riders: 4300,
    minutesSaved: 12,
    cost: 8.2,
    buses: 6,
    score: 82,
    boost: { 'jaffa-d': 0.4, 'neve-ofer': 0.32, shapira: 0.18, ajami: 0.08 },
    serves: ['jd-ns', 'no-ns'],
    rationale: '4,700 נסיעות ביום מדרום יפו לאזור התחנה המרכזית מחייבות שני מעברים. המהירות בקיבוץ גלויות נשמרת על 19 קמ״ש גם בשיא.',
  },
  {
    id: 'upg16',
    code: '16+',
    name: 'תגבור קו 16',
    kind: 'תגבור תדירות',
    pts: [[546, 718], [600, 690], [640, 626], [674, 590]],
    stops: ['קריית שלום', 'סלמה', 'התקווה'],
    headway: 'כל 20 ← 10 דק׳',
    riders: 1900,
    minutesSaved: 9,
    cost: 3.1,
    buses: 3,
    score: 71,
    boost: { 'kiryat-shalom': 0.36, hatikva: 0.06 },
    serves: ['ks-ht'],
    rationale: 'קו 16 מלא בשיא (תפוסה 112% לפי רב-קו) ואינו מגיע לקריית שלום. הארכה והכפלת תדירות.',
  },
];

export const analysisSteps = [
  { label: 'טעינת קווים ומסלולים (GTFS)', detail: '7 קווים · 318 תחנות' },
  { label: 'שיוך תיקופי רב-קו לתחנות', detail: '422,400 תיקופים ביום' },
  { label: 'צירוף נפחי תנועה בצמתים', detail: '15 צמתים · 7 חלונות זמן' },
  { label: 'מהירויות אוטובוס לפי מקטע', detail: '86 מקטעים' },
  { label: 'בניית מטריצת מוצא–יעד', detail: '23 × 23 אזורים' },
  { label: 'דירוג פערי שירות והצעת קווים', detail: '132 חלופות ← 4 מומלצות' },
];

export const DAILY_BOARDINGS = 422400;
