export type BloodType = "A" | "B" | "O" | "AB" | "不明";
export type Generation = "1期生" | "2期生" | "3期生" | "4期生";

export interface Member {
  id: string;
  name: string;
  nameRomaji: string;
  nickname?: string;
  birthday: string;
  bloodType: BloodType;
  height: number;
  hometown: string;
  generation: Generation;
  position?: string;
  color?: string;
  isActive: boolean;
  unit?: string;
}

export const members: Member[] = [
  // 1期生
  {
    id: "moriya-rena",
    name: "守屋麗奈",
    nameRomaji: "Moriya Rena",
    nickname: "れなぁ",
    birthday: "2001-02-01",
    bloodType: "B",
    height: 153,
    hometown: "東京都",
    generation: "1期生",
    position: "キャプテン",
    isActive: true,
  },
  {
    id: "ozono-rei",
    name: "大園玲",
    nameRomaji: "Ozono Rei",
    nickname: "れいちゃん",
    birthday: "2001-09-11",
    bloodType: "O",
    height: 164,
    hometown: "鹿児島県",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "takemoto-yui",
    name: "武元唯衣",
    nameRomaji: "Takemoto Yui",
    nickname: "ゆい",
    birthday: "2001-11-28",
    bloodType: "B",
    height: 162,
    hometown: "大阪府",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "tamura-hono",
    name: "田村保乃",
    nameRomaji: "Tamura Hono",
    nickname: "ほのすー",
    birthday: "2001-09-19",
    bloodType: "O",
    height: 163,
    hometown: "福島県",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "fujiyoshi-karin",
    name: "藤吉夏鈴",
    nameRomaji: "Fujiyoshi Karin",
    nickname: "かりん",
    birthday: "2002-10-04",
    bloodType: "A",
    height: 165,
    hometown: "三重県",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "matsuda-rina",
    name: "松田里奈",
    nameRomaji: "Matsuda Rina",
    nickname: "りなり",
    birthday: "2000-09-10",
    bloodType: "O",
    height: 160,
    hometown: "千葉県",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "kosaka-marino",
    name: "幸阪茉里乃",
    nameRomaji: "Kosaka Marino",
    nickname: "まりの",
    birthday: "2002-05-19",
    bloodType: "B",
    height: 161,
    hometown: "大阪府",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "masumoto-kira",
    name: "増本綺良",
    nameRomaji: "Masumoto Kira",
    nickname: "きら",
    birthday: "2003-07-05",
    bloodType: "A",
    height: 155,
    hometown: "熊本県",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "murayama-miu",
    name: "村山美羽",
    nameRomaji: "Murayama Miu",
    nickname: "みう",
    birthday: "2003-06-13",
    bloodType: "A",
    height: 157,
    hometown: "兵庫県",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "taniguchi-akari",
    name: "谷口あかり",
    nameRomaji: "Taniguchi Akari",
    nickname: "あかりん",
    birthday: "2003-09-05",
    bloodType: "A",
    height: 159,
    hometown: "大阪府",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "yamazaki-ten",
    name: "山崎天",
    nameRomaji: "Yamazaki Ten",
    nickname: "そら",
    birthday: "2003-10-20",
    bloodType: "O",
    height: 168,
    hometown: "愛知県",
    generation: "1期生",
    isActive: true,
  },
  {
    id: "endo-riko",
    name: "遠藤理子",
    nameRomaji: "Endo Riko",
    nickname: "りこぴ",
    birthday: "2002-04-23",
    bloodType: "B",
    height: 158,
    hometown: "宮城県",
    generation: "1期生",
    isActive: true,
  },
  // 2期生
  {
    id: "inoue-rina",
    name: "井上梨名",
    nameRomaji: "Inoue Rina",
    nickname: "りなり",
    birthday: "2004-03-01",
    bloodType: "A",
    height: 156,
    hometown: "埼玉県",
    generation: "2期生",
    isActive: true,
  },
  {
    id: "habu-mizuho",
    name: "土生瑞穂",
    nameRomaji: "Habu Mizuho",
    nickname: "みずほ",
    birthday: "1997-08-23",
    bloodType: "O",
    height: 169,
    hometown: "岐阜県",
    generation: "2期生",
    isActive: true,
  },
  {
    id: "kobayashi-yui",
    name: "小林由依",
    nameRomaji: "Kobayashi Yui",
    nickname: "ゆいぽん",
    birthday: "1999-09-29",
    bloodType: "A",
    height: 163,
    hometown: "東京都",
    generation: "2期生",
    isActive: true,
  },
  {
    id: "sugai-yuuka",
    name: "菅井友香",
    nameRomaji: "Sugai Yuuka",
    nickname: "ゆうかちゃん",
    birthday: "1997-11-29",
    bloodType: "O",
    height: 165,
    hometown: "東京都",
    generation: "2期生",
    isActive: false,
  },
  {
    id: "watanabe-risa",
    name: "渡辺梨加",
    nameRomaji: "Watanabe Rika",
    nickname: "てち",
    birthday: "1998-10-01",
    bloodType: "A",
    height: 158,
    hometown: "静岡県",
    generation: "2期生",
    isActive: false,
  },
  {
    id: "uemura-rina",
    name: "上村莉菜",
    nameRomaji: "Uemura Rina",
    nickname: "りーちゃん",
    birthday: "2001-12-26",
    bloodType: "B",
    height: 159,
    hometown: "佐賀県",
    generation: "2期生",
    isActive: true,
  },
  {
    id: "matsudaira-riko",
    name: "松平璃子",
    nameRomaji: "Matsudaira Riko",
    nickname: "りこ",
    birthday: "2003-04-18",
    bloodType: "AB",
    height: 161,
    hometown: "愛知県",
    generation: "2期生",
    isActive: true,
  },
  {
    id: "nakashima-yuzuki",
    name: "中島凪沙",
    nameRomaji: "Nakashima Nagisa",
    nickname: "なぎさ",
    birthday: "2002-09-30",
    bloodType: "O",
    height: 162,
    hometown: "東京都",
    generation: "2期生",
    isActive: true,
  },
  // 3期生
  {
    id: "tamamoto-kirari",
    name: "玉田杏里",
    nameRomaji: "Tamamoto Kirari",
    nickname: "きらり",
    birthday: "2005-01-15",
    bloodType: "A",
    height: 160,
    hometown: "神奈川県",
    generation: "3期生",
    isActive: true,
  },
  {
    id: "fujiwara-sakura",
    name: "藤原さくら",
    nameRomaji: "Fujiwara Sakura",
    nickname: "さくら",
    birthday: "2005-03-22",
    bloodType: "B",
    height: 157,
    hometown: "大阪府",
    generation: "3期生",
    isActive: true,
  },
  {
    id: "ikeda-ren",
    name: "池田蓮",
    nameRomaji: "Ikeda Ren",
    nickname: "れん",
    birthday: "2004-11-08",
    bloodType: "O",
    height: 165,
    hometown: "福岡県",
    generation: "3期生",
    isActive: true,
  },
  {
    id: "mori-kotoka",
    name: "森琴果",
    nameRomaji: "Mori Kotoka",
    nickname: "ことか",
    birthday: "2005-06-30",
    bloodType: "A",
    height: 158,
    hometown: "兵庫県",
    generation: "3期生",
    isActive: true,
  },
  {
    id: "yamauchi-riona",
    name: "山内凛花",
    nameRomaji: "Yamauchi Riona",
    nickname: "りおな",
    birthday: "2005-08-14",
    bloodType: "B",
    height: 163,
    hometown: "東京都",
    generation: "3期生",
    isActive: true,
  },
];

export function formatBirthday(birthday: string): string {
  const [year, month, day] = birthday.split("-");
  return `${year}年${parseInt(month)}月${parseInt(day)}日`;
}

export function calculateAge(birthday: string): number {
  const today = new Date();
  const birth = new Date(birthday);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

export function getZodiacSign(birthday: string): string {
  const date = new Date(birthday);
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "牡羊座";
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "牡牛座";
  if ((month === 5 && day >= 21) || (month === 6 && day <= 21)) return "双子座";
  if ((month === 6 && day >= 22) || (month === 7 && day <= 22)) return "蟹座";
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "獅子座";
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "乙女座";
  if ((month === 9 && day >= 23) || (month === 10 && day <= 23)) return "天秤座";
  if ((month === 10 && day >= 24) || (month === 11 && day <= 22)) return "蠍座";
  if ((month === 11 && day >= 23) || (month === 12 && day <= 21)) return "射手座";
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "山羊座";
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "水瓶座";
  return "魚座";
}

export const GENERATIONS: Generation[] = ["1期生", "2期生", "3期生", "4期生"];
export const BLOOD_TYPES: BloodType[] = ["A", "B", "O", "AB", "不明"];

export function getUniqueHometowns(members: Member[]): string[] {
  return [...new Set(members.map((m) => m.hometown))].sort();
}
