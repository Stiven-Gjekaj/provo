// `name` is "sessionStorage" or "localStorage". The browser can block both.
export function openStorage(name) {
  try {
    return window[name];
  } catch {
    return null;
  }
}

const empty = () => ({ platform: null, time: null, marks: {} });

// Keep the marks of one path below `key`, so a reload does not lose them.
export function makeResults(storage, key) {
  let data = empty();
  try {
    data = JSON.parse(storage.getItem(key)) ?? data;
  } catch {
    // The browser can block the storage. The page then uses memory only.
  }
  const save = () => {
    try {
      storage.setItem(key, JSON.stringify(data));
    } catch {
      // The results stay in memory.
    }
  };
  return {
    get data() {
      return data;
    },
    // `more` holds other values of this run, for example { seller: true }.
    reset(platform, time, more = {}) {
      data = { ...more, platform, time, marks: {} };
      save();
    },
    setPlatform(platform) {
      data.platform = platform;
      save();
    },
    mark(id, value) {
      data.marks[id] = value;
      save();
    },
    clear() {
      data = empty();
      try {
        storage.removeItem(key);
      } catch {
        // The marks were in memory only.
      }
    },
  };
}
