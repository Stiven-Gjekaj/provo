const KEY = "provo-results";

// Keep the results until the tab closes. Thus a reload does not lose them.
export function makeResults(storage) {
  let data = { platform: null, time: null, marks: {} };
  try {
    data = JSON.parse(storage.getItem(KEY)) ?? data;
  } catch {
    // The browser can block the storage. The page then uses memory only.
  }
  const save = () => {
    try {
      storage.setItem(KEY, JSON.stringify(data));
    } catch {
      // The results stay in memory.
    }
  };
  return {
    get data() {
      return data;
    },
    reset(platform, time) {
      data = { platform, time, marks: {} };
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
  };
}
