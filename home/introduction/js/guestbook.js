const API = "";

const form = document.getElementById("guestbook-form");
const nameInput = document.getElementById("guestbook-name");
const websiteInput = document.getElementById("guestbook-website");
const messageInput = document.getElementById("guestbook-message");
const characterCount = document.getElementById("guestbook-character-count");
const submitButton = document.getElementById("guestbook-submit");
const statusBox = document.getElementById("guestbook-form-status");
const countBox = document.getElementById("guestbook-count");
const messagesBox = document.getElementById("guestbook-messages");

let entries = [];
let state = "loading";

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function hideOnError(img) {
  img.addEventListener("error", () => { img.style.display = "none"; });
}

function isLink(entry) {
  return /^https?:\/\//i.test(entry.website || "");
}

function say(text, isError) {
  statusBox.textContent = text;
  statusBox.classList.toggle("error", !!isError);
}

function updateCharacterCount() {
  characterCount.textContent = messageInput.value.length;
}

function buildEntry(entry) {
  const article = make("article", "guestbook-entry");

  const header = make("div", "guestbook-entry-header");
  const nameGroup = make("div", "guestbook-entry-name-group");

  const typing = make("img", "guestbook-typing-icon");
  typing.src = "assets/images/icons/typing.gif";
  typing.alt = "";
  hideOnError(typing);
  nameGroup.appendChild(typing);

  const displayName = entry.name || "anonymous";
  if (isLink(entry)) {
    const link = make("a", "guestbook-entry-name", displayName);
    link.href = entry.website;
    link.target = "_blank";
    link.rel = "noopener";
    nameGroup.appendChild(link);
  } else {
    nameGroup.appendChild(make("span", "guestbook-entry-name", displayName));
  }

  header.appendChild(nameGroup);
  header.appendChild(make("span", "guestbook-entry-date", entry.date));
  article.appendChild(header);

  article.appendChild(make("p", "guestbook-entry-message", entry.message));

  if (entry.reply) {
    const reply = make("div", "guestbook-reply");
    const paw = make("img", "guestbook-reply-paw");
    paw.src = "img/pawprint.gif";
    paw.alt = "";
    hideOnError(paw);
    reply.appendChild(paw);
    reply.appendChild(make("p", "guestbook-reply-title", "yumi replied \u2764\uFE0E"));
    reply.appendChild(make("p", "guestbook-reply-text", entry.reply));
    article.appendChild(reply);
  }

  return article;
}

function render() {
  messagesBox.textContent = "";

  if (state === "loading") {
    messagesBox.appendChild(make("div", "guestbook-loading", "opening the guestbook . . \u2661"));
  } else if (state === "error") {
    messagesBox.appendChild(make("div", "guestbook-load-error", "the guestbook could not be opened right now. please try again later \u2661"));
  } else if (!entries.length) {
    messagesBox.appendChild(make("div", "guestbook-empty", "no messages yet . . be the first to leave a message \uA4B0\u25DC\u1D55\u25DD\uA4B1"));
  }

  entries.forEach(entry => messagesBox.appendChild(buildEntry(entry)));
}

async function load() {
  if (!API) { state = "ready"; render(); return; }
  state = "loading";
  render();
  try {
    const result = await (await fetch(API + "?time=" + Date.now())).json();
    if (!result.success) throw new Error(result.error);
    entries = Array.isArray(result.entries) ? result.entries : [];
    countBox.textContent = result.count || entries.length;
    state = "ready";
  } catch (error) {
    console.error("guestbook loading error:", error);
    state = "error";
  }
  render();
}

async function submit(event) {
  event.preventDefault();
  if (!API) return say("the guestbook is not open yet \u2661", true);

  const name = nameInput.value.trim();
  const website = websiteInput.value.trim();
  const message = messageInput.value.trim();
  if (!name) return say("please enter your name \u2661", true);
  if (!message) return say("please write a message \u2661", true);

  const data = new URLSearchParams({ name, website, message });
  submitButton.disabled = true;
  submitButton.textContent = "sending your note...";
  try {
    await fetch(API, { method: "POST", mode: "no-cors", body: data });
    nameInput.value = websiteInput.value = messageInput.value = "";
    updateCharacterCount();
    say("thank you for signing my guestbook \u2661 your message will appear after it has been approved \u2661");
  } catch (error) {
    say("your message could not be sent. please try again \u2661", true);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "sign guestbook";
  }
}

form.addEventListener("submit", submit);
messageInput.addEventListener("input", updateCharacterCount);
load();
