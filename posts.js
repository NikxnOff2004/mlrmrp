function getPosts() {
  return JSON.parse(localStorage.getItem("publishedPosts") || "[]");
}

function getPendingPosts() {
  return JSON.parse(localStorage.getItem("pendingPosts") || "[]");
}

function savePosts() {
  localStorage.setItem("publishedPosts", JSON.stringify(getPosts()));
}

function savePending() {
  localStorage.setItem("pendingPosts", JSON.stringify(getPendingPosts()));
}

function renderPosts() {
  const container = document.getElementById("postsContainer");
  if (!container) return;
  container.innerHTML = "";
  const posts = getPosts().reverse();
  posts.forEach(post => {
    const card = document.createElement("div");
    card.className = "post-card";
    card.innerHTML = `
      <div class="post-content">
        <h3>${post.title}</h3>
        <div class="post-meta">Автор: ${post.author || "Москва-Live"} • ${new Date(post.date).toLocaleDateString("ru")}</div>
        <p class="post-text">${post.text.substring(0, 150)}...</p>
        <a href="#" style="color:var(--primary)">Читать полностью →</a>
      </div>
    `;
    container.appendChild(card);
  });
}

// Форма предложения поста
function initSuggestForm() {
  const user = getCurrentUser();
  if (user && user.role === "citizen") {
    document.getElementById("suggestForm").style.display = "block";
  }

  document.getElementById("suggestPostForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const post = {
      title: document.getElementById("postTitle").value,
      text: document.getElementById("postText").value,
      category: document.getElementById("postCategory").value,
      media: document.getElementById("postMedia").value,
      author: getCurrentUser().name,
      date: new Date().toISOString(),
      status: "pending"
    };
    const pending = getPendingPosts();
    pending.push(post);
    savePending();
    alert("Ваша новость отправлена на модерацию!");
    e.target.reset();
  });
}