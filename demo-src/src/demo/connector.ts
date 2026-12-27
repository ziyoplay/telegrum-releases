/*
 * Replaces `api/gramjs/worker/connector` in the website demo (see `vite.demo.config.ts`).
 * Answers from sample data in memory: no worker, no keys, no requests to Telegram.
 */
import { getActions } from '../global';

import type {
  ApiChat, ApiInitialArgs, ApiMessage, ApiUpdate, OnApiUpdate,
} from '../api/types';
import { MAIN_THREAD_ID } from '../api/types/messages';

import { buildFallbackStrings } from '../util/data/readFallbackStrings';
import { Bundles, loadBundle } from '../util/moduleLoader';
import {
  abouts, buildMessage, chats, folders, groupMembers, messages, REPLIES, SELF_ID, unread, users,
} from './data';
import { connectToSite, getInitialSettings } from './site';
import uzPack from './uz.strings?raw';

import { getIsMobile } from '../hooks/useAppLayout';

const SEND_DELAY = 250;
const READ_DELAY = 700;
const TYPING_DELAY = 1000;
const REPLY_DELAY = 2600;

let onUpdate: OnApiUpdate | undefined;
let localIdCounter = 0;
let replyIndex = 0;

const lastOf = (chatId: string) => messages[chatId][messages[chatId].length - 1];
const now = () => Math.floor(Date.now() / 1000);
const update = (value: ApiUpdate) => onUpdate?.(value);

const LANGUAGES = [
  ['uz', 'Uzbek', 'Oʻzbek'], ['en', 'English', 'English'],
].map(([langCode, name, nativeName]) => ({
  langCode, name, nativeName, pluralCode: langCode, isOfficial: true, stringsCount: 1, translatedCount: 1,
  translationsUrl: '',
}));

const userStatusesById = Object.fromEntries(Object.keys(users).map((id) => [id, Number(id) % 3 === 1
  ? { type: 'userStatusOnline', expires: now() + 1e6 } : { type: 'userStatusRecently' }]));

const CURRENT_SESSION = {
  hash: '0', isCurrent: true, isOfficialApp: false, isPasswordPending: false, deviceModel: 'Telegrum namunasi',
  platform: 'Web', systemVersion: '', appName: 'Telegrum', appVersion: TELEGRUM_VERSION, dateCreated: now(),
  dateActive: now(), ip: '', country: 'Oʻzbekiston', region: '', areCallsEnabled: true, areSecretChatsEnabled: false,
};

const buildPrivacy = (visibility: string) => ({
  visibility, allowUserIds: [], allowChatIds: [], blockUserIds: [], blockChatIds: [], botsPrivacy: 'none',
});

function markRead(chatId: string) {
  unread[chatId] = 0;
  update({
    '@type': 'updateThreadReadState',
    chatId,
    threadId: MAIN_THREAD_ID,
    readState: { lastReadInboxMessageId: lastOf(chatId)?.id, unreadCount: 0 },
  });
}

function replyTo(chatId: string) {
  const chat = chats[chatId];
  if (chatId === SELF_ID || chat.type === 'chatTypeChannel') return;
  const peerId = chat.type === 'chatTypePrivate' ? chatId : groupMembers[replyIndex % groupMembers.length];

  setTimeout(() => update({
    '@type': 'updateThreadReadState',
    chatId,
    threadId: MAIN_THREAD_ID,
    readState: { lastReadOutboxMessageId: lastOf(chatId).id },
  }), READ_DELAY);
  setTimeout(() => update({
    '@type': 'updateChatTypingStatus',
    id: chatId,
    peerId,
    typingStatus: { action: 'typing', timestamp: Date.now() },
  } as unknown as ApiUpdate), TYPING_DELAY);
  setTimeout(() => {
    const message = buildMessage(chatId, Math.floor(lastOf(chatId).id) + 1, REPLIES[replyIndex++ % REPLIES.length], {
      senderId: peerId,
    });
    messages[chatId].push(message);
    update({ '@type': 'newMessage', chatId, id: message.id, message });
    update({
      '@type': 'updateChatTypingStatus', id: chatId, peerId, typingStatus: undefined,
    });
  }, REPLY_DELAY);
}

const methods: Record<string, (...args: any[]) => unknown> = {
  fetchLanguage: ({ langCode }) => LANGUAGES.find((lang) => lang.langCode === langCode),
  fetchLanguages: () => LANGUAGES,
  fetchLangPack: ({ langCode }) => ({
    langCode, version: 1, strings: langCode === 'uz' ? buildFallbackStrings(uzPack).langPack.strings : {}, keysToRemove: [],
  }),

  fetchChats: ({ archived }) => {
    const chatIds = archived ? [] : Object.keys(chats)
      .filter((id) => lastOf(id))
      .sort((a, b) => lastOf(b).date - lastOf(a).date);
    return {
      chatIds,
      chats: chatIds.map((id) => chats[id]),
      users: Object.values(users),
      userStatusesById,
      draftsById: {},
      aiStylesById: {},
      orderedPinnedIds: [],
      totalChatCount: chatIds.length,
      lastMessageByChatId: Object.fromEntries(chatIds.map((id) => [id, lastOf(id).id])),
      messages: chatIds.map(lastOf),
      notifyExceptionById: {},
      isFullyLoaded: true,
      isLastPage: true,
      threadReadStatesById: Object.fromEntries(chatIds.map((id) => [id, {
        unreadCount: unread[id],
        lastReadOutboxMessageId: lastOf(id).id,
        lastReadInboxMessageId: lastOf(id).id - unread[id],
      }])),
      threadInfos: chatIds.map((chatId) => ({
        isCommentsInfo: false, chatId, threadId: MAIN_THREAD_ID, lastMessageId: lastOf(chatId).id,
      })),
    };
  },
  fetchChatFolders: () => folders,
  fetchChat: ({ type, user }) => ({ chatId: type === 'self' ? SELF_ID : user?.id }),
  fetchContactList: () => ({
    users: Object.values(users).filter(({ isContact }) => isContact), userStatusesById,
  }),
  fetchFullUser: ({ id }) => ({
    user: users[id], fullInfo: { bio: abouts[id] }, users: [], chats: [], userStatusesById,
  }),
  fetchFullChat: ({ id }: ApiChat) => ({
    chats: [],
    userStatusesById,
    membersCount: chats[id].membersCount,
    fullInfo: {
      about: abouts[id],
      canViewMembers: chats[id].type !== 'chatTypeChannel',
      members: chats[id].type === 'chatTypeChannel' ? undefined
        : [SELF_ID, ...groupMembers].map((userId) => ({ userId })),
    },
  }),

  // Chats are short, so the whole history is one page
  fetchMessages: ({ chat }) => ({
    messages: messages[chat.id] || [], users: [], chats: [], count: messages[chat.id]?.length || 0, topics: [],
  }),
  fetchMessagesById: ({ chat, messageIds }) => (
    messages[chat.id]?.filter(({ id }) => messageIds.includes(id))
  ),
  searchMessagesInChat: ({ peer, query, type }) => {
    const found = type && type !== 'text' ? [] : find(messages[peer.id] || [], query);
    return { messages: found, totalCount: found.length, userStatusesById: {}, topics: [] };
  },
  searchMessagesGlobal: ({ query, type }) => {
    const found = type && type !== 'text' ? [] : find(Object.values(messages).flat(), query);
    return {
      messages: found, totalCount: found.length, userStatusesById: {}, topics: [], lastReadInboxMessageIds: {},
    };
  },
  searchChats: ({ query }) => {
    const ids = Object.values(chats).filter(({ title }) => matches(title, query)).map(({ id }) => id);
    return { accountResultIds: ids, globalResultIds: [] };
  },

  markMessageListRead: ({ chat }) => markRead(chat.id),
  sendMessageLocal: (params) => {
    const { chat, text, entities, richMessage, replyInfo, localMessage } = params;
    if (localMessage) return localMessage;
    const message = {
      ...buildMessage(chat.id, lastOf(chat.id).id + ++localIdCounter / 1e4, text || '', {
        isOutgoing: chat.type !== 'chatTypeChannel', senderId: SELF_ID, replyInfo,
        sendingState: 'messageSendingStatePending',
      }),
      content: richMessage ? { richMessage } : { text: { text: text || '', entities } },
    } as ApiMessage;
    update({
      '@type': 'newMessage', id: message.id, chatId: chat.id, message, wasDrafted: params.wasDrafted,
    });
    return message;
  },
  sendMessage: (params) => {
    const { chat, text, richMessage } = params;
    // Files, polls and the like have no server to go to
    if (!text && !richMessage) return showDemoNotice();
    const localMessage = methods.sendMessageLocal(params) as ApiMessage;
    setTimeout(() => {
      const message: ApiMessage = {
        ...localMessage, id: Math.floor(lastOf(chat.id).id) + 1, sendingState: undefined,
      };
      messages[chat.id].push(message);
      update({
        '@type': 'updateMessageSendSucceeded', chatId: chat.id, localId: localMessage.id, message,
      });
      replyTo(chat.id);
    }, SEND_DELAY);
    return undefined;
  },
  editMessage: ({ chat, message, text, entities }) => {
    const target = messages[chat.id].find(({ id }) => id === message.id);
    if (!target) return;
    target.content = { ...target.content, text: { text, entities } };
    target.isEdited = true;
    update({
      '@type': 'updateMessage', chatId: chat.id, id: target.id, message: { ...target }, isFull: true,
    });
  },
  deleteMessages: ({ chat, messageIds }) => {
    messages[chat.id] = messages[chat.id].filter(({ id }) => !messageIds.includes(id));
    update({ '@type': 'deleteMessages', ids: messageIds, chatId: chat.id });
  },
  sendReaction: () => true,

  fetchPrivacySettings: () => ({ rules: buildPrivacy('contacts') }),
  setPrivacySettings: ({ rules }) => ({ rules: buildPrivacy(rules.visibility) }),
  fetchDefaultHistoryTtl: () => 0,
  setDefaultHistoryTtl: () => true,
  fetchPasskeys: () => [],
  fetchBlockedUsers: () => ({ blockedIds: [], totalCount: 0 }),
  fetchAuthorizations: () => ({ ttlDays: 180, authorizations: { 0: CURRENT_SESSION } }),

  composeMessageWithAI: () => ({
    result: { resultText: { text: 'Bu namuna. AI vositalari Telegrum ilovasining oʻzida ishlaydi.' } },
  }),
  // Logging out starts the demo over instead of showing the login form
  destroy: () => window.location.reload(),
};

function matches(text: string, query = '') {
  return text.toLowerCase().includes(query.toLowerCase());
}

function find(list: ApiMessage[], query?: string) {
  return query ? list.filter(({ content }) => matches(content.text?.text || '', query)).reverse() : [];
}

function showDemoNotice() {
  getActions().showNotification({ message: 'Bu namuna: fayl va soʻrovnomalar ilovaning oʻzida yuboriladi' });
}

export async function callApi(name: string, ...args: any[]): Promise<any> {
  return methods[name]?.(...args);
}

export const callApiLocal = callApi;

export async function initApi(callback: OnApiUpdate, _args: ApiInitialArgs) {
  onUpdate = callback;
  getActions().setSharedSettingOption(getInitialSettings());
  await loadBundle(Bundles.Main);

  update({ '@type': 'updateAuthorizationState', authorizationState: 'authorizationStateReady' });
  update({ '@type': 'updateConnectionState', connectionState: 'connectionStateReady' });
  update({
    '@type': 'updateCurrentUser', currentUser: users[SELF_ID], currentUserFullInfo: { bio: abouts[SELF_ID] },
  });
  update({ '@type': 'updateApiReady' });
  if (import.meta.env.VITE_DEMO_KEYS) (window as any).demoActions = getActions();
  getActions().sync();
  connectToSite();
  if (!getIsMobile()) getActions().openChat({ id: '10' });
}

const noop = () => undefined;

export {
  noop as prepareApiWorker, noop as initApiOnMasterTab, noop as callApiOnMasterTab, noop as closeApi,
  noop as reconnectApi, noop as cancelApiProgress, noop as cancelApiProgressMaster, noop as handleMethodCallback,
  noop as handleMethodResponse, noop as updateFullLocalDb, noop as updateLocalDb, noop as setShouldEnableDebugLog,
};
