Voice Hybrid Coder – Security Practices
API Key Handling

This extension follows standard security practices for managing API credentials.

Overview

API keys are never hardcoded in the source code. Instead, they are stored securely using Chrome’s chrome.storage.sync API. This ensures that:

API keys are not exposed in the repository

Each user configures their own credentials

Secrets are not bundled with the extension package

Data remains isolated per extension

API keys are retrieved at runtime only when required for API requests.

Setup Instructions

Install the extension in Chrome.

Open the extension options page.

Enter your API key (OpenAI or Groq).

Save the configuration.

The key will be securely stored using Chrome’s extension storage system.

Development Guidelines

When working on this project:

Do not hardcode API keys inside JavaScript files.

Do not commit .env files containing real credentials.

Do not share API keys publicly.

Ensure .env is listed in .gitignore.

Example .gitignore entries:

.env
.env.local
.env.*.local
node_modules/
dist/
Security Considerations

This project follows the principle of least privilege by requesting only the required storage permission in manifest.json.

Sensitive credentials are:

Not embedded in source files

Not committed to version control

Not shared between users

If an API key is missing, the extension will display a configuration error and prompt the user to set it via the options page.

Key Rotation

If you need to rotate an API key:

Generate a new key from the provider dashboard.

Open the extension options page.

Replace the existing key.

Save the changes.

The previous key will automatically be overwritten.