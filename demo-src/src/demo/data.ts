import type { ApiChat, ApiMessage, ApiUser } from '../api/types';

// Every person, number and message here is made up
export const SELF_ID = '1';

const DAY = 86400;
const now = Math.floor(Date.now() / 1000);

// `>` marks an own message, `name:` the author in a group
const PRIVATE: [id: string, first: string, last: string, bio: string, unread: number, ago: number, lines: string[]][] = [
  ['10', 'Aziza', 'Karimova', 'Dizayner. Choy va chiroyli shriftlar.', 0, 2, [
    'Salom! Yangi sayt qanday ketyapti?',
    '>Salom, deyarli tayyor. Dizaynlarni tekshiryapman',
    'Qaysi biri senga yoqdi?',
    '>Shafaq bilan Neon orasida qoldim 😅',
    'Shafaq kunduzi zoʻr, Neon esa kechasi',
    '>Toʻgʻri. Sozlamalarda bir bosishda almashtirsa boʻlarkan',
    'Yangi dizayn juda chiroyli chiqibdi 👍',
    'Bugun uchrashamizmi?',
    '>Ha, soat beshda boʻladi',
    'Yaxshi, kafeda kutaman',
  ]],
  ['11', 'Bobur', 'Aliyev', 'Loyiha rahbari', 2, 25, [
    '>Hujjatlarni yubordim, koʻrib chiqing',
    'Rahmat, hammasi joyida',
    'Ertaga yana bir marta tekshiramiz',
    'Soat oʻnda qoʻngʻiroq qilsam boʻladimi?',
  ]],
  ['12', 'Dilnoza', 'R.', 'Suratkash', 0, 70, [
    'Suratlarni tanlab boʻldim',
    '>Zoʻr! Kechqurun koʻraman',
    'Kelishdik',
  ]],
  ['13', 'Eldor', 'Tosh', 'Futbol, kitob, togʻ', 3, 140, [
    'Shanba kuni togʻga chiqamiz',
    'Sakkiz kishi boʻldik',
    'Sen ham borasanmi?',
  ]],
  ['14', 'Farhod', '', '', 0, 320, [
    '>Kitobni qachon qaytarasan?',
    'Ertaga olib kelaman, vaʼda',
    '>Uch haftadan beri ertaga 😄',
  ]],
  ['15', 'Gulnora', 'Usmon', 'Oʻqituvchi', 1, 900, [
    'Bayram dasturxoniga nima tayyorlaymiz?',
  ]],
  ['16', 'Husan', 'Mirzo', '', 0, 1500, [
    '>Tugʻilgan kuning bilan! 🎉',
    'Rahmat, katta rahmat!',
  ]],
  ['17', 'Iroda', 'S.', '', 0, 2900, [
    'Kurs jumadan boshlanadi',
    '>Yozib qoʻydim, rahmat',
  ]],
];

const GROUPS: [
  id: string, title: string, type: ApiChat['type'], about: string, members: number, unread: number, ago: number,
  lines: string[],
][] = [
  ['-1001', 'Dizayn jamoasi', 'chatTypeSuperGroup', 'Ishchi suhbat', 8, 5, 8, [
    '10:Kartalar dizaynining yangi varianti tayyor',
    '11:Koʻrdim, burchaklari yumshoqroq boʻpti',
    '>Telefon koʻrinishini ham tekshirdim, joyida',
    '12:Ikonkalarni bugun yuboraman',
    '14:Men Minimalni tanlayman, ortiqcha narsa yoʻq',
    '10:Unda ovoz beramiz',
  ]],
  ['-1002', 'Yangiliklar', 'chatTypeChannel', 'Telegrum yangiliklari', 1280, 1, 200, [
    'Telegrumda oltita dizayn bor: Shafaq, Shisha, Desktop, Neon, Kartalar va Minimal.',
    'Sozlamalar › Umumiy boʻlimida dizaynni almashtirib koʻring.',
    'AI vositalari xabardagi xatolarni tuzatadi, tarjima qiladi va qisqartiradi.',
  ]],
];

export const users: Record<string, ApiUser> = {
  [SELF_ID]: {
    id: SELF_ID, isMin: false, isSelf: true, type: 'userTypeRegular', firstName: 'Mehmon', phoneNumber: '998000000000',
    accessHash: '1',
  },
};
export const chats: Record<string, ApiChat> = {};
export const messages: Record<string, ApiMessage[]> = {};
export const unread: Record<string, number> = {};
export const abouts: Record<string, string> = { [SELF_ID]: 'Namuna hisob' };
export const groupMembers = ['10', '11', '12', '14', '15', '16', '17'];

function addChat(chat: ApiChat, about: string, unreadCount: number, minutesAgo: number, lines: string[]) {
  chats[chat.id] = chat;
  abouts[chat.id] = about;
  unread[chat.id] = unreadCount;
  const isPrivate = chat.type === 'chatTypePrivate';

  messages[chat.id] = lines.map((line, i) => {
    const [, own, author, text] = line.match(/^(>)?(?:(\d+):)?(.*)$/)!;
    return buildMessage(chat.id, i + 1, text, {
      date: now - minutesAgo * 60 - (lines.length - 1 - i) * 210,
      isOutgoing: Boolean(own),
      senderId: own ? SELF_ID : author || (isPrivate ? chat.id : undefined),
    });
  });
}

export function buildMessage(chatId: string, id: number, text: string, rest: Partial<ApiMessage>): ApiMessage {
  return {
    id, chatId, date: Math.floor(Date.now() / 1000), isOutgoing: false, content: { text: { text } }, ...rest,
  };
}

PRIVATE.forEach(([id, firstName, lastName, bio, unreadCount, ago, lines], i) => {
  users[id] = {
    id, isMin: false, isContact: true, type: 'userTypeRegular', firstName, lastName, accessHash: '1',
    phoneNumber: `99800000000${i + 1}`,
  };
  addChat({
    id, title: `${firstName} ${lastName}`.trim(), type: 'chatTypePrivate', accessHash: '1', isListed: true,
  }, bio, unreadCount, ago, lines);
});

GROUPS.forEach(([id, title, type, about, membersCount, unreadCount, ago, lines]) => {
  addChat({
    id, title, type, accessHash: '1', isListed: true, membersCount,
  }, about, unreadCount, ago, lines);
});

chats[SELF_ID] = {
  id: SELF_ID, title: 'Mehmon', type: 'chatTypePrivate', accessHash: '1', isListed: true,
};
messages[SELF_ID] = [buildMessage(SELF_ID, 1, 'Bu yerga oʻzingizga eslatma yozsangiz boʻladi', {
  date: now - 3 * DAY, isOutgoing: true, senderId: SELF_ID,
})];
unread[SELF_ID] = 0;

export const folders = {
  byId: {
    2: { id: 2, title: { text: 'Ish' }, includedChatIds: ['10', '11', '-1001'], excludedChatIds: [] },
    3: { id: 3, title: { text: 'Oila' }, includedChatIds: ['12', '15'], excludedChatIds: [] },
  },
  orderedIds: [0, 2, 3],
};

export const REPLIES = [
  'Zoʻr! Bu namuna suhbat, javobni ham men oʻzim yozyapman 🙂',
  'Endi Sozlamalar › Umumiy boʻlimiga kirib, dizaynni almashtirib koʻring',
  'Kelishdik 👍',
  'Yaxshi fikr. Ertaga batafsil gaplashamiz',
  'Haqiqiy suhbatlar uchun Telegrumni yuklab oling',
];
