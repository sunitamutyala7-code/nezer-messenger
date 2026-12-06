
/* =========================================
   NEZER MESSENGER
   Supabase authentication + demo chat UI
========================================= */

// SUPABASE CONNECTION
const SUPABASE_URL = "https://cwexungqtmwhstybplnn.supabase.co";

const SUPABASE_KEY = "sb_publishable_bjQBt-UWcqEhFQxZvHzylQ_fi49xltm";
const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
console.log("Supabase connected:", !!db);

// ELEMENTS
const authScreen = document.getElementById("authScreen");
const messenger = document.getElementById("messenger");
const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authSubmit = document.getElementById("authSubmit");
const authMessage = document.getElementById("authMessage");
const toggleAuth = document.getElementById("toggleAuth");
const nameField = document.getElementById("nameField");
const displayName = document.getElementById("displayName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

let signupMode = true;
let currentUser = null;
let activeChatId = null;
let currentFilter = "all";

// DEMO CONVERSATIONS
// These are sample contacts, not registered Nezer users.
const chats = [
  {
    id: 1,
    name: "Ava Bennett",
    message: "Hey! How are you?",
    time: "10:30",
    avatar: "A",
    group: false,
    unread: true,
    messages: [
      { text: "Hey! How are you?", mine: false },
      { text: "I'm doing great!", mine: true }
    ]
  },
  {
    id: 2,
    name: "Noah Williams",
    message: "See you tomorrow!",
    time: "09:45",
    avatar: "N",
    group: false,
    unread: false,
    messages: [
      { text: "Are we meeting tomorrow?", mine: false },
      { text: "Yes, see you tomorrow!", mine: true }
    ]
  },
  {
    id: 3,
    name: "The Weekend Crew",
    message: "Let's plan something!",
    time: "Yesterday",
    avatar: "W",
    group: true,
    unread: true,
    messages: [
      { text: "Let's plan something!", mine: false }
    ]
  },
  {
    id: 4,
    name: "Mia Chen",
    message: "Thanks for your help!",
    time: "Yesterday",
    avatar: "M",
    group: false,
    unread: false,
    messages: [
      { text: "Thanks for your help!", mine: false }
    ]
  },
  {
    id: 5,
    name: "Ethan Brooks",
    message: "That sounds amazing.",
    time: "Mon",
    avatar: "E",
    group: false,
    unread: false,
    messages: [
      { text: "That sounds amazing.", mine: false }
    ]
  }
];

// AUTH MODE
function setAuthMode(isSignup) {
  signupMode = isSignup;

  authTitle.textContent = signupMode
    ? "Welcome to Nezer"
    : "Welcome back";

  authSubtitle.textContent = signupMode
    ? "Create your account and connect with everyone."
    : "Log in to continue your conversations.";

  authSubmit.textContent = signupMode
    ? "Create account"
    : "Log in";

  toggleAuth.textContent = signupMode
    ? "Already have an account? Log in"
    : "New to Nezer? Create account";

  nameField.classList.toggle("hidden", !signupMode);
  displayName.required = signupMode;

  passwordInput.autocomplete = signupMode
    ? "new-password"
    : "current-password";

  authMessage.textContent = "";
}

toggleAuth.addEventListener("click", () => {
  setAuthMode(!signupMode);
});

// REGISTER AND LOGIN
authForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  authSubmit.disabled = true;
  authMessage.textContent = "Please wait...";

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  try {
    if (signupMode) {
      const name = displayName.value.trim();

      if (!name) {
        throw new Error("Please enter your name.");
      }

      const { data, error } = await db.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: name
          },
          emailRedirectTo:
            "https://sunitamutayala7-code.github.io/nezer-messenger/"
        }
      });

      if (error) throw error;

      if (data.session) {
        showToast("Your account was created!");
        await loadUser();
      } else {
        authMessage.textContent =
          "Account created! Check your email and confirm your account before logging in.";
      }

    } else {
      const { data, error } = await db.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      currentUser = data.user;
      await loadUser();
      showToast("Welcome back to Nezer!");
    }

  } catch (error) {
    authMessage.textContent = error.message;
  } finally {
    authSubmit.disabled = false;
  }
});

// LOAD PROFILE AND SHOW APP
async function loadUser() {
  const { data: sessionData, error: sessionError } =
    await db.auth.getSession();

  if (sessionError) {
    authMessage.textContent = sessionError.message;
    return;
  }

  const user = sessionData.session?.user;

  if (!user) {
    showAuth();
    return;
  }

  currentUser = user;

  const name =
    user.user_metadata?.display_name ||
    user.email?.split("@")[0] ||
    "Nezer user";

  document.getElementById("myName").textContent = name;
  document.getElementById("myEmail").textContent = user.email || "";
  document.getElementById("myAvatar").textContent =
    name.charAt(0).toUpperCase();

  authScreen.classList.add("hidden");
  messenger.classList.remove("hidden");

  renderChats();
}

// SHOW AUTH SCREEN
function showAuth() {
  currentUser = null;
  messenger.classList.add("hidden");
  authScreen.classList.remove("hidden");
}

// LOGOUT
async function logout() {
  const { error } = await db.auth.signOut();

  if (error) {
    showToast(error.message);
    return;
  }

  showAuth();
  setAuthMode(false);
  authForm.reset();
  showToast("You have logged out.");
}

document.getElementById("logoutButton")
  .addEventListener("click", logout);

document.getElementById("footerLogout")
  .addEventListener("click", logout);

// PROFILE BUTTON
document.getElementById("profileButton")
  .addEventListener("click", () => {
    if (!currentUser) return;

    const name =
      currentUser.user_metadata?.display_name || "Nezer user";

    showToast("Signed in as " + name);
  });

// RENDER CHAT LIST
function renderChats() {
  const list = document.getElementById("chatList");
  const search = document.getElementById("searchInput")
    .value.toLowerCase();

  list.innerHTML = "";

  const filtered = chats.filter(chat => {
    const matchesSearch =
      chat.name.toLowerCase().includes(search);

    const matchesFilter =
      currentFilter === "all" ||
      (currentFilter === "unread" && chat.unread) ||
      (currentFilter === "groups" && chat.group);

    return matchesSearch && matchesFilter;
  });

  if (filtered.length === 0) {
    list.innerHTML =
      '<p style="padding:20px;color:#8994ae;font-size:12px;">No conversations found.</p>';
    return;
  }

  filtered.forEach(chat => {
    const item = document.createElement("div");

    item.className =
      "chat-item" + (chat.id === activeChatId ? " active" : "");

    item.innerHTML = `
      <div class="avatar">${escapeHTML(chat.avatar)}</div>
      <div class="chat-info">
        <strong>${escapeHTML(chat.name)}</strong>
        <span>${escapeHTML(chat.message)}</span>
      </div>
      <div class="chat-time">${escapeHTML(chat.time)}</div>
    `;

    item.addEventListener("click", () => {
      openChat(chat.id);
    });

    list.appendChild(item);
  });
}

// OPEN CONVERSATION
function openChat(id) {
  activeChatId = id;

  const chat = chats.find(item => item.id === id);

  if (!chat) return;

  chat.unread = false;

  document.getElementById("activeName").textContent = chat.name;
  document.getElementById("activeAvatar").textContent = chat.avatar;
  document.getElementById("activeStatus").textContent =
    "Demo conversation";

  document.getElementById("messageInput").disabled = false;
  document.getElementById("sendButton").disabled = false;

  messenger.classList.add("mobile-chat-open");

  renderMessages();
  renderChats();
}

// RENDER MESSAGES
function renderMessages() {
  const chat = chats.find(item => item.id === activeChatId);
  const container = document.getElementById("messages");

  if (!chat) return;

  container.innerHTML = "";

  chat.messages.forEach(message => {
    const row = document.createElement("div");

    row.className =
      "message-row" + (message.mine ? " mine" : "");

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    const text = document.createElement("span");
    text.textContent = message.text;

    const time = document.createElement("small");
    time.textContent = message.time || "Just now";

    bubble.appendChild(text);
    bubble.appendChild(time);
    row.appendChild(bubble);
    container.appendChild(row);
  });

  container.scrollTop = container.scrollHeight;
}

// SEND DEMO MESSAGE
document.getElementById("messageForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const input = document.getElementById("messageInput");
    const text = input.value.trim();

    if (!text || !activeChatId) return;

    const chat = chats.find(item => item.id === activeChatId);

    if (!chat) return;

    chat.messages.push({
      text,
      mine: true,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    });

    chat.message = text;
    chat.time = "Now";

    input.value = "";

    renderMessages();
    renderChats();
  });

// SEARCH
document.getElementById("searchInput")
  .addEventListener("input", renderChats);

// FILTERS
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    currentFilter = button.dataset.filter;

    renderChats();
  });
});

// SAFE TEXT DISPLAY
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// TOAST
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// AUTH STATE
db.auth.onAuthStateChange((event, session) => {
  if (event === "SIGNED_OUT") {
    showAuth();
  }

  if (event === "SIGNED_IN" && session?.user) {
    currentUser = session.user;
    loadUser();
  }
});

// INITIAL STARTUP
async function startNezer() {
  setAuthMode(true);

  try {
    const { data, error } = await db.auth.getSession();

    if (error) throw error;

    if (data.session) {
      await loadUser();
    } else {
      showAuth();
    }
  } catch (error) {
    showAuth();
    authMessage.textContent =
      "Could not connect to Nezer: " + error.message;
  }
}

startNezer();
