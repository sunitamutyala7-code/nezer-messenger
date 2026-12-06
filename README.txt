
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Nezer Messenger</title>
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">
</head>
<body>

<div class="app" id="app">

<nav class="rail">
 <div class="logo">N</div>
 <button class="rail-btn active"><i class="fa-solid fa-comments"></i></button>
 <button class="rail-btn"><i class="fa-solid fa-users"></i></button>
 <button class="rail-btn"><i class="fa-solid fa-phone"></i></button>
 <div class="rail-spacer"></div>
 <button class="rail-btn"><i class="fa-solid fa-gear"></i></button>
</nav>

<aside class="sidebar">
 <div class="side-head">
  <div class="brandline">
   <div class="brand">nezer<span>.</span></div>
   <button class="icon"><i class="fa-solid fa-pen-to-square"></i></button>
  </div>
  <div class="tagline">A little closer, wherever you are.</div>
  <div class="search">
   <input id="search" placeholder="Search conversations">
  </div>
 </div>

 <div class="tabs">
  <button class="tab active" data-filter="all">All chats</button>
  <button class="tab" data-filter="unread">Unread</button>
  <button class="tab" data-filter="groups">Groups</button>
 </div>

 <div class="label">YOUR CONVERSATIONS</div>
 <div class="contact-list" id="contacts"></div>

 <div class="me">
  <div class="avatar pink">Y</div>
  <div class="me-info">
   <b>Your profile</b>
   <small>Demo account</small>
  </div>
  <button class="icon"><i class="fa-solid fa-gear"></i></button>
 </div>
</aside>

<main class="conversation">
 <header class="chat-head">
  <button class="tool-btn mobile-back" id="back">
   <i class="fa-solid fa-arrow-left"></i>
  </button>

  <div class="avatar" id="headAvatar">A</div>

  <div class="chat-person">
   <b id="headName">Ava Bennett</b>
   <small id="headStatus">Online now</small>
  </div>

  <div class="head-actions">
   <button title="Voice call"><i class="fa-solid fa-phone"></i></button>
   <button title="Video call"><i class="fa-solid fa-video"></i></button>
   <button title="More"><i class="fa-solid fa-ellipsis-vertical"></i></button>
  </div>
 </header>

 <section class="chat-scroll" id="messages"></section>

 <div class="composer-wrap">
  <form class="composer" id="form">
   <button type="button" class="tool-btn" id="emoji">
    <i class="fa-solid fa-face-smile"></i>
   </button>

   <button type="button" class="tool-btn" title="Attachment">
    <i class="fa-solid fa-paperclip"></i>
   </button>

   <input id="message" placeholder="Write a message..." autocomplete="off">

   <button class="send" type="submit">
    Send <i class="fa-solid fa-paper-plane"></i>
   </button>
  </form>
  <div class="hint">Enter to send · Nezer Messenger</div>
 </div>
</main>

</div>

<div class="toast" id="toast"></div>

<script src="script.js"></script>
</body>
</html>
