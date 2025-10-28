# Prompt Maker AI

A simple web application built with React, TypeScript, and Google's Gemini API to transform your basic ideas into fully-formed, effective prompts for generative AI.

This project is set up to be deployed directly to GitHub Pages with zero build configuration.

## ✨ Features

-   **Simple Interface:** A clean and intuitive UI to enter your ideas.
-   **AI-Powered Enhancement:** Uses the Gemini API to generate detailed and structured prompts.
-   **Copy to Clipboard:** Easily copy the generated prompt with a single click.
-   **Responsive Design:** Works great on desktop and mobile devices.
-   **Zero-Build Deployment:** Ready to be pushed to GitHub and deployed via GitHub Pages.

## 🚀 How to Deploy on GitHub Pages

This project is designed for an easy, no-build-step deployment.

1.  **Create a GitHub Repository:** Create a new public repository on your GitHub account.

2.  **Push the Code:** Push all the files from this project to your new repository.

    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
    git push -u origin main
    ```

3.  **Enable GitHub Pages:**
    -   Go to your repository's **Settings** tab.
    -   Navigate to the **Pages** section in the left sidebar.
    -   Under "Build and deployment", select the source as **Deploy from a branch**.
    -   Choose the `main` branch and the `/ (root)` folder.
    -   Click **Save**.

4.  **Set `API_KEY`:**
    -   This application requires a Google Gemini API key. 
    -   **For Development (like in AI Studio):** The app reads the API key from `process.env.API_KEY`, which is managed securely by the environment.
    -   **For a public GitHub Pages site:** You cannot securely store an API key on the client-side. For a public beta, you would typically need to create a backend proxy that securely holds your API key and forwards requests to the Gemini API. This prevents public exposure of your key.

Your site should be live at `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/` in a few minutes!

---

Built with ❤️ and the [Google Gemini API](https://ai.google.dev/).