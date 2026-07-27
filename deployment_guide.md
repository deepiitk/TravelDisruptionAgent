# Deployment Guide - Hosting on Vercel

Since the **AMEX Proactive Disruption Concierge** is a static web application (HTML, CSS, JS), it can be hosted on Vercel for free in under two minutes. Below are the two easiest methods to deploy it.

---

## Method 1: Using the Vercel Dashboard (via GitHub)
*This is the recommended method for hackathons, as it automatically redeploys your project every time you commit changes to your repository.*

### Step 1: Initialize Git and Push to GitHub
1. Open a terminal (PowerShell, Command Prompt, or Git Bash) on your computer.
2. Navigate to your project folder:
   ```bash
   cd C:\Users\deepa\.gemini\antigravity\scratch\amex-disruption-concierge
   ```
3. Initialize a Git repository, add your files, and make your first commit:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   ```
4. Create a new repository on your [GitHub account](https://github.com/new). Do not initialize it with a README.
5. Link your local project to GitHub and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Import to Vercel
1. Go to [vercel.com](https://vercel.com/) and sign in using your GitHub account.
2. Click the **Add New...** button in the top right, then select **Project**.
3. Under **Import Git Repository**, locate your repository and click **Import**.
4. Leave all settings at their default values (Vercel automatically detects it is a static HTML/CSS/JS project).
5. Click **Deploy**. Vercel will build your project and generate a live URL (e.g., `https://amex-disruption-concierge.vercel.app/`).

---

## Method 2: Deploying Directly from the Terminal (via Vercel CLI)
*This method allows you to deploy directly from your local terminal without pushing to GitHub.*

### Step 1: Install Vercel CLI
If you have Node.js installed, open terminal/PowerShell and install the Vercel CLI globally:
```bash
npm install -g vercel
```

### Step 2: Run the Deploy Command
1. Navigate to your project folder:
   ```bash
   cd C:\Users\deepa\.gemini\antigravity\scratch\amex-disruption-concierge
   ```
2. Run the deployment command:
   ```bash
   vercel
   ```
3. Follow the CLI prompts:
   *   **Set up and deploy?** Yes (`y`)
   *   **Which scope?** (Select your personal account workspace)
   *   **Link to existing project?** No (`n`)
   *   **Project Name?** `amex-disruption-concierge`
   *   **In which directory is your code located?** `./` (Press Enter)
   *   **Want to modify settings?** No (`n`)

4. The CLI will output a preview URL.
5. To deploy to production and get your final link, run:
   ```bash
   vercel --prod
   ```
   This will output your final live production link!
