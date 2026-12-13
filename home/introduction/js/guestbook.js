// Guestbook built with Vue 3 only (Options API, no backend).
// Messages are saved in this browser's localStorage.
const STORAGE_KEY = "yumi-guestbook";

function loadBook() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}

function saveBook(book) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(book));
  } catch (e) {
    /* storage full or blocked: ignore */
  }
}

Vue.createApp({
  data() {
    return {
      name: "",
      website: "",
      message: "",
      entries: [],
      status: "",
      statusIsError: false,
    };
  },
  methods: {
    isLink(entry) {
      return /^https?:\/\//i.test(entry.website || "");
    },
    say(text, isError) {
      this.status = text;
      this.statusIsError = !!isError;
    },
    submit() {
      const name = this.name.trim();
      const message = this.message.trim();
      let website = this.website.trim();

      if (!name) return this.say("please enter your name \u2661", true);
      if (!message) return this.say("please write a message \u2661", true);
      if (website && !/^https?:\/\//i.test(website)) website = "https://" + website;

      this.entries.unshift({
        id: Date.now(),
        name,
        website,
        message,
        date: new Date().toLocaleDateString("en-GB"),
      });
      saveBook(this.entries);

      this.name = this.website = this.message = "";
      this.say("thank you for signing my guestbook \u2661");
    },
  },
  mounted() {
    this.entries = loadBook();
  },
}).mount("#guestbook-app");
