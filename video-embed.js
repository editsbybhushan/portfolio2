// =========================================================================
// Social Media Video Integration (YouTube & Instagram Official Embeds + Showreels)
// =========================================================================

const SHOWREELS_HIGHLIGHT_URL = "https://www.instagram.com/stories/highlights/18359369593268896/";

const featuredVideos = [
  {
    title: "Official Instagram Showreels Highlight (@edits.by_bhushan)",
    platform: "Instagram Showreels",
    channelUrl: SHOWREELS_HIGHLIGHT_URL,
    videoUrl: "",
    isHighlight: true,
    thumbnail: "assets/thumbnails/instagram-placeholder.svg"
  },
  {
    title: "[Your Featured YouTube Video Title #1]",
    platform: "YouTube",
    channelUrl: "https://www.youtube.com/@edits.by_Bhushan",
    videoUrl: "", // Paste real YouTube URL e.g. "https://www.youtube.com/watch?v=VIDEO_ID"
    thumbnail: "assets/thumbnails/youtube-placeholder.svg"
  },
  {
    title: "[Your Featured Instagram Reel #1]",
    platform: "Instagram",
    channelUrl: "https://www.instagram.com/edits.by_bhushan/",
    videoUrl: "", // Paste real individual Reel URL e.g. "https://www.instagram.com/reel/REEL_CODE/"
    thumbnail: "assets/thumbnails/instagram-placeholder.svg"
  },
  {
    title: "[Your Featured YouTube Video Title #2]",
    platform: "YouTube",
    channelUrl: "https://www.youtube.com/@edits.by_Bhushan",
    videoUrl: "",
    thumbnail: "assets/thumbnails/youtube-placeholder.svg"
  }
];

function parseEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    return {
      platform: "YouTube",
      embedSrc: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}`,
      watchUrl: trimmed
    };
  }

  const igMatch = trimmed.match(
    /instagram\.com\/(?:reel|p|tv)\/([a-zA-Z0-9_-]+)/
  );
  if (igMatch && igMatch[1]) {
    return {
      platform: "Instagram",
      embedSrc: `https://www.instagram.com/reel/${igMatch[1]}/embed`,
      watchUrl: trimmed
    };
  }

  return null;
}

function renderVideoCardsHtml(list) {
  return list
    .map((item, idx) => {
      if (item.isHighlight) {
        return `
          <article class="card video-card featured-profile reveal visible">
            <div class="card-top-meta">
              <span class="status-badge status-primary">Official Showreels</span>
              <span class="domain-tag">@edits.by_bhushan</span>
            </div>
            <div class="video-thumb-box">
              <img src="${item.thumbnail}" alt="Instagram Showreels Highlight" />
            </div>
            <h3>${item.title}</h3>
            <p>Watch my curated video editing and videography showreels directly on Instagram Story Highlights.</p>
            <div class="video-card-actions">
              <a href="${item.channelUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Watch Showreels on Instagram &rarr;</a>
            </div>
          </article>
        `;
      }

      const parsed = parseEmbedUrl(item.videoUrl);
      if (parsed) {
        return `
          <article class="card video-card reveal visible">
            <div class="card-top-meta">
              <span class="status-badge status-primary">${parsed.platform} Embed</span>
              <span class="domain-tag">@edits.by_bhushan</span>
            </div>
            <div class="responsive-embed-wrapper">
              <iframe
                src="${parsed.embedSrc}"
                title="${item.title}"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
              </iframe>
            </div>
            <h3>${item.title}</h3>
            <div class="video-card-actions">
              <a href="${parsed.watchUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Open on ${parsed.platform} &rarr;</a>
            </div>
          </article>
        `;
      }

      return `
        <article class="card video-card reveal visible" data-slot="${idx}">
          <div class="card-top-meta">
            <span class="status-badge status-placeholder">Awaiting Individual Video URL</span>
            <span class="domain-tag">${item.platform}</span>
          </div>
          <div class="video-thumb-box">
            <img src="${item.thumbnail}" alt="${item.platform} Video Placeholder" />
          </div>
          <h3>${item.title}</h3>
          <p>Paste a real ${item.platform} video or Reel link in <code>js/video-embed.js</code> to display the embedded player here.</p>
          <div class="video-card-actions">
            <a href="${item.channelUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Visit ${item.platform} &rarr;</a>
          </div>
        </article>
      `;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("videoCardsGrid");
  if (grid) {
    grid.innerHTML = renderVideoCardsHtml(featuredVideos);
  }

  const liveForm = document.getElementById("liveEmbedForm");
  const urlInput = document.getElementById("embedUrlInput");
  const titleInput = document.getElementById("embedTitleInput");
  const feedback = document.getElementById("embedFeedback");
  const stage = document.getElementById("liveEmbedContainer");

  if (liveForm && urlInput && stage) {
    liveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = urlInput.value.trim();
      if (raw.includes("instagram.com/stories/highlights/")) {
        feedback.textContent = "Instagram Story Highlights open directly in Instagram:";
        stage.innerHTML = `
          <div style="margin-top:1rem;">
            <a href="${raw}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Instagram Highlight &rarr;</a>
          </div>
        `;
        return;
      }

      const parsed = parseEmbedUrl(raw);
      if (!parsed) {
        feedback.textContent =
          "Please enter a valid YouTube video/shorts URL or individual Instagram Reel/Post URL.";
        stage.innerHTML = "";
        return;
      }

      const customTitle =
        (titleInput && titleInput.value.trim()) ||
        `Embedded ${parsed.platform} Video Preview`;
      feedback.textContent = `Loaded ${parsed.platform} player successfully.`;

      stage.innerHTML = `
        <div style="margin-top: 1.25rem;">
          <div class="responsive-embed-wrapper">
            <iframe
              src="${parsed.embedSrc}"
              title="${customTitle}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          </div>
          <p><strong>${customTitle}</strong> &bull; <a href="${parsed.watchUrl}" target="_blank" rel="noopener noreferrer">Open Original Link &rarr;</a></p>
        </div>
      `;
    });
  }
});
