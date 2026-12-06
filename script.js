
const chats = [
 {
  id:1,name:"Ava Bennett",initial:"A",color:"",
  status:"Online now",time:"now",preview:"That sounds like a plan ✨",
  unread:2,group:false,
  msg:[
   ["in","Hey! Have you checked the photos I sent?","10:42 AM"],
   ["out","Just checked them — they look amazing!","10:44 AM"],
   ["in","We should visit that café this weekend.","10:45 AM"],
   ["out","Definitely! Let's plan it.","10:47 AM"]
  ]
 },
 {
  id:2,name:"Noah Williams",initial:"N",color:"green",
  status:"Online now",time:"2m",preview:"Haha, exactly 😂",
  unread:0,group:false,
  msg:[
   ["in","Did you see the new update?","9:20 AM"],
   ["out","Not yet, what changed?","9:21 AM"],
   ["in","The new design is much cleaner!","9:22 AM"]
  ]
 },
 {
  id:3,name:"The Weekend Crew",initial:"W",color:"orange",
  status:"4 members",time:"18m",
  preview:"Mia: Saturday works for everyone",
  unread:3,group:true,
  msg:[
   ["in","Mia: Saturday works for everyone 🎉","9:05 AM"],
   ["in","Leo: Count me in!","9:08 AM"],
   ["out","Perfect, I will be there.","9:10 AM"]
  ]
 },
 {
  id:4,name:"Mia Chen",initial:"M",color:"pink",
  status:"Last seen recently",time:"1h",
  preview:"Sent you a little reminder",
  unread:0,group:false,
  msg:[["in","Sent you a little reminder 💜","Yesterday"]]
 },
 {
  id:5,name:"Ethan Brooks",initial:"E",color:"blue",
  status:"Online now",time:"3h",
  preview:"Thanks for sharing!",
  unread:0,group:false,
  msg:[["in","Thanks for sharing!","Yesterday"]]
 }
];

let active = 1;
let filter = "all";

const $ = id => document.getElementById(id);

function notify(message) {
 const toast = $("toast");
 toast.textContent = message;
 toast.classList.add("show");
 setTimeout(() => toast.classList.remove("show"), 2200);
}

function drawContacts() {
 const query = $("search").value.toLowerCase();
 $("contacts").innerHTML = "";

 chats.filter(c =>
  (c.name.toLowerCase().includes(query) ||
   c.preview.toLowerCase().includes(query)) &&
  (filter === "all" ||
   (filter === "unread" && c.unread) ||
   (filter === "groups" && c.group))
 ).forEach(c => {
  const item = document.createElement("div");
  item.className = "contact" + (c.id === active ? " active" : "");

  item.innerHTML = `
   <div class="avatar ${c.color}">
    ${c.initial}
    ${c.status === "Online now" ? '<i class="online-dot"></i>' : ""}
   </div>
   <div class="contact-main">
    <div class="contact-top">
     <strong>${c.name}</strong>
     <span class="time">${c.time}</span>
    </div>
    <div class="preview">${c.preview}</div>
   </div>
   ${c.unread ? `<span class="unread">${c.unread}</span>` : ""}
  `;

  item.onclick = () => selectChat(c.id);
  $("contacts").appendChild(item);
 });
}

function selectChat(id) {
 active = id;

 const c = chats.find(x => x.id === id);
 c.unread = 0;

 $("headName").textContent = c.name;
 $("headStatus").innerHTML =
  `<i class="fa-solid fa-circle" style="font-size:7px;margin-right:5px"></i>${c.status}`;

 $("headAvatar").className = "avatar " + c.color;
 $("headAvatar").innerHTML = c.initial +
  (c.status === "Online now" ? '<i class="online-dot"></i>' : "");

 drawMessages();
 drawContacts();

 $("app").classList.add("chat-open");
}

function drawMessages() {
 const c = chats.find(x => x.id === active);
 $("messages").innerHTML = '<div class="date-pill">TODAY</div>';

 c.msg.forEach(m => addBubble(m[0], m[1], m[2]));
 $("messages").scrollTop = $("messages").scrollHeight;
}

function addBubble(type, text, time) {
 const wrapper = document.createElement("div");
 wrapper.className = "msg " + type;

 const bubble = document.createElement("div");
 bubble.className = "bubble";
 bubble.textContent = text;

 const stamp = document.createElement("span");
 stamp.className = "stamp";
 stamp.textContent = time + (type === "out" ? " · ✓✓" : "");

 wrapper.append(bubble, stamp);
 $("messages").appendChild(wrapper);
}

$("form").addEventListener("submit", event => {
 event.preventDefault();

 const input = $("message");
 const value = input.value.trim();

 if (!value) return;

 const c = chats.find(x => x.id === active);

 const time = new Date().toLocaleTimeString([], {
  hour:"2-digit",
  minute:"2-digit"
 });

 c.msg.push(["out", value, time]);
 c.preview = value;
 c.time = "now";

 addBubble("out", value, time);

 input.value = "";
 $("messages").scrollTop = $("messages").scrollHeight;

 drawContacts();
});

$("search").addEventListener("input", drawContacts);

document.querySelectorAll(".tab").forEach(button => {
 button.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(b =>
   b.classList.remove("active")
  );

  button.classList.add("active");
  filter = button.dataset.filter;
  drawContacts();
 });
});

$("back").addEventListener("click", () => {
 $("app").classList.remove("chat-open");
});

$("emoji").addEventListener("click", () => {
 $("message").value += " 😊";
 $("message").focus();
});

drawContacts();
selectChat(1);
