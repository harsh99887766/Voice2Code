// Load saved settings on page load
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.sync.get(['openaiApiKey', 'groqApiKey'], (result) => {
    if (result.openaiApiKey) {
      document.getElementById('openaiApiKey').value = result.openaiApiKey;
    }
    if (result.groqApiKey) {
      document.getElementById('groqApiKey').value = result.groqApiKey;
    }
  });
});

// Save settings
document.getElementById('save').addEventListener('click', () => {
  const openaiApiKey = document.getElementById('openaiApiKey').value.trim();
  const groqApiKey = document.getElementById('groqApiKey').value.trim();
  const statusDiv = document.getElementById('status');

  if (!openaiApiKey || !groqApiKey) {
    statusDiv.textContent = '⚠️ Please fill in both API keys';
    statusDiv.className = 'status error';
    return;
  }

  chrome.storage.sync.set(
    {
      'openaiApiKey': openaiApiKey,
      'groqApiKey': groqApiKey
    },
    () => {
      statusDiv.textContent = '✓ Settings saved successfully!';
      statusDiv.className = 'status success';
      setTimeout(() => {
        statusDiv.className = 'status';
      }, 3000);
    }
  );
});
