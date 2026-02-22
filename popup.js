document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openBtn');
    const urlInput = document.getElementById('urlInput');
    const statusDiv = document.getElementById('status');

    openBtn.addEventListener('click', () => {
        const rawInput = urlInput.value;
        if (!rawInput.trim()) {
            showStatus('Please paste some URLs first.', 'error');
            return;
        }

        // Split by comma, newline, or space to be flexible
        const urls = rawInput.split(/[\n, ]+/)
            .map(url => url.trim())
            .filter(url => url.length > 0);

        if (urls.length === 0) {
            showStatus('No valid URLs found.', 'error');
            return;
        }

        let openedCount = 0;

        urls.forEach(url => {
            let finalUrl = url;
            // Simple check to add http protocol if missing
            if (!/^https?:\/\//i.test(url)) {
                finalUrl = 'http://' + url;
            }

            chrome.tabs.create({ url: finalUrl }, () => {
                // Determine if we encountered an error (e.g. invalid URL)
                if (chrome.runtime.lastError) {
                    console.error('Error opening ' + finalUrl, chrome.runtime.lastError);
                }
            });
            openedCount++;
        });

        showStatus(`Opened ${openedCount} link${openedCount !== 1 ? 's' : ''}!`, 'success');
    });

    function showStatus(message, type) {
        statusDiv.textContent = message;
        statusDiv.style.opacity = '1';
        statusDiv.style.color = type === 'error' ? '#ff6b6b' : '#51cf66';
        
        // Hide after 3 seconds
        setTimeout(() => {
            statusDiv.style.opacity = '0';
        }, 3000);
    }
});
