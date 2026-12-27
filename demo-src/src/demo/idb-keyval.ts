// `idb-keyval` in memory: a passcode or a wallpaper set in the demo is gone with the next visit
type Store = Map<string, any>;

export const createStore = (): Store => new Map();
export const get = async (key: string, store: Store) => store.get(key);
export const getMany = async (keyList: string[], store: Store) => keyList.map((key) => store.get(key));
export const set = async (key: string, value: any, store: Store) => void store.set(key, value);
export const setMany = async (list: [string, any][], store: Store) => list.forEach(([key, value]) => store.set(key, value));
export const update = async (key: string, updater: (value: any) => any, store: Store) => (
  void store.set(key, updater(store.get(key)))
);
export const del = async (key: string, store: Store) => void store.delete(key);
export const delMany = async (keyList: string[], store: Store) => keyList.forEach((key) => store.delete(key));
export const clear = async (store: Store) => store.clear();
export const keys = async (store: Store) => [...store.keys()];
export const values = async (store: Store) => [...store.values()];
export const entries = async (store: Store) => [...store.entries()];
