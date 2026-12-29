document.querySelectorAll(".article-video-frame iframe[data-src]").forEach((iframe) => {
    if (window.location.protocol === "file:") {
        const notice = document.createElement("p");
        notice.className = "article-video-local-notice";
        notice.textContent = "YouTube previews require an HTTP or HTTPS page. Use the YouTube link below.";
        iframe.replaceWith(notice);
        return;
    }

    iframe.src = iframe.dataset.src;
});
