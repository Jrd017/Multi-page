// blog.js
document.addEventListener('DOMContentLoaded', () => {
  const featuredEl = document.getElementById('featured');
  const postsListEl = document.getElementById('posts-list');
  const recentListEl = document.getElementById('recent-list');

  fetch('/api/posts')
    .then(res => {
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    })
    .then(posts => {
      if (!Array.isArray(posts) || posts.length === 0) {
        featuredEl.innerHTML = '<p>No posts found.</p>';
        return;
      }

      // Sort posts by date (desc), assume date strings are ISO-like
      posts.sort((a, b) => new Date(b.date) - new Date(a.date));

      // Featured = first post
      const featured = posts[0];
      featuredEl.innerHTML = `
        <article class="post featured-post">
          <div class="post-meta"><small>${featured.date}</small></div>
          <h2 class="post-title">${featured.title}</h2>
          <p class="post-excerpt">${featured.excerpt}</p>
          <div class="post-content" style="display:none;">${featured.content}</div>
          <button class="read-more">Read more</button>
        </article>
      `;

      // Toggle read more for featured
      featuredEl.querySelector('.read-more').addEventListener('click', (e) => {
        const content = featuredEl.querySelector('.post-content');
        content.style.display = content.style.display === 'none' ? 'block' : 'none';
        e.target.textContent = content.style.display === 'none' ? 'Read more' : 'Show less';
      });

      // Remaining posts in the main list
      const others = posts.slice(1);
      postsListEl.innerHTML = '';
      others.forEach(p => {
        const node = document.createElement('article');
        node.className = 'post card';
        node.innerHTML = `
          <div class="post-meta"><small>${p.date}</small></div>
          <h3 class="post-title">${p.title}</h3>
          <p class="post-excerpt">${p.excerpt}</p>
          <div class="post-content" style="display:none;">${p.content}</div>
          <button class="read-more small">Read</button>
        `;
        node.querySelector('.read-more').addEventListener('click', (ev) => {
          const content = node.querySelector('.post-content');
          content.style.display = content.style.display === 'none' ? 'block' : 'none';
          ev.target.textContent = content.style.display === 'none' ? 'Read' : 'Hide';
        });
        postsListEl.appendChild(node);
      });

      // Sidebar recent posts (top 3)
      recentListEl.innerHTML = '';
      posts.slice(0, 3).forEach(p => {
        const r = document.createElement('div');
        r.className = 'recent-post';
        r.innerHTML = `<a href="#" class="recent-link"><strong>${p.title}</strong><div class="recent-date">${p.date}</div></a>`;
        recentListEl.appendChild(r);
      });
    })
    .catch(err => {
      console.error('Failed loading posts:', err);
      featuredEl.innerHTML = '<p>Failed to load posts.</p>';
    });
});
