document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('blog-container');

  fetch('/api/posts')
    .then(res => {
      if (!res.ok) throw new Error('Failed to fetch posts');
      return res.json();
    })
    .then(posts => {
      if (!posts.length) {
        container.innerHTML = '<p>No blog posts yet.</p>';
        return;
      }

      // Show the newest post only
      const post = posts.sort((a, b) => new Date(b.date) - new Date(a.date))[0];

      container.innerHTML = `
        <h2 class="article-title">${post.title}</h2>
        <div class="article-meta">By Amanda Weiner · ${post.date} · 14 min read</div>
        <div class="article-content">${post.content}</div>
      `;
    })
    .catch(err => {
      console.error(err);
      container.innerHTML = '<p>Failed to load post.</p>';
    });
});
