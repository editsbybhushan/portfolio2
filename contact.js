document.addEventListener("DOMContentLoaded", () => {
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailDisplay = document.getElementById("emailDisplay");

  if (copyEmailBtn && emailDisplay) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailText = emailDisplay.textContent.replace(/[\[\]]/g, "").trim();
      try {
        await navigator.clipboard.writeText(emailText);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy Email";
        }, 2000);
      } catch {
        copyEmailBtn.textContent = "Select & Copy Above";
      }
    });
  }

  const contactForm = document.getElementById("contactForm");
  const statusEl = document.getElementById("contactFormStatus");
  const copyMsgBtn = document.getElementById("copyMessageBtn");

  function buildMessagePayload() {
    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const topic = document.getElementById("messageTopic")?.value || "";
    const msg = document.getElementById("senderMessage")?.value.trim() || "";
    return { name, email, topic, msg };
  }

  if (contactForm && statusEl) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { name, email, topic, msg } = buildMessagePayload();

      if (!name || !email || !msg) {
        statusEl.textContent = "Please fill in your name, email, and message first.";
        return;
      }

      const recipient = (emailDisplay?.textContent || "your-email@example.com")
        .replace(/[\[\]]/g, "")
        .trim();
      const subject = encodeURIComponent(`[Portfolio Inquiry - ${topic}] from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}
Email: ${email}
Topic: ${topic}

Message:
${msg}`
      );

      statusEl.textContent = "Opening your email app with the pre-filled message...";
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }

  if (copyMsgBtn && statusEl) {
    copyMsgBtn.addEventListener("click", async () => {
      const { name, email, topic, msg } = buildMessagePayload();
      if (!name || !msg) {
        statusEl.textContent = "Enter your name and message before copying.";
        return;
      }
      const formatted = `Name: ${name}
Email: ${email}
Topic: ${topic}
Message: ${msg}`;
      try {
        await navigator.clipboard.writeText(formatted);
        statusEl.textContent = "Formatted message copied to clipboard!";
      } catch {
        statusEl.textContent = "Unable to access clipboard automatically.";
      }
    });
  }
});
