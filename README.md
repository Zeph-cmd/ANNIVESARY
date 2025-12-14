# Alma Mater — Anniversary (Static Site)

A simple, beautiful, static website template for celebrating your alma mater's anniversary. Uses only HTML, CSS, and vanilla JavaScript — suitable for GitHub Pages.

Files:
- `index.html` — main page
- `styles.css` — styling
- `app.js` — small interactive enhancements and card population

LocalStorage behavior:
- Submitted alumni tributes (name, batch year, message, and optional photo) are stored locally in the browser using `localStorage` under the key `epjhs_alumni_submissions_v1`. No external APIs or databases are used.

Publishing to GitHub Pages (step-by-step):

1. Create a new GitHub repository (for example `epjhs-anniversary`) and push these files to the `main` branch.
	- From your project folder:

```powershell
git init
git add .
git commit -m "Initial anniversary site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

2. In the repository on GitHub, go to **Settings → Pages** (or **Settings → Code and automation → Pages**).
	- Under "Source", choose `main` branch and `/ (root)` folder, then Save.
	- GitHub will publish the site at `https://<your-username>.github.io/<repo-name>/` shortly.

Notes for GitHub Pages compatibility:
- Use the files as-is — all links in `index.html` use relative paths (`styles.css`, `app.js`), so the site will work when served from the repository root (recommended).
- Do not add absolute filesystem paths or OneDrive/drive-specific URLs; keep references relative so GitHub Pages can serve them.
- This is a static, client-side site only. No server-side code, APIs, or databases are required or used.

Limitations and privacy notes:
- Submitted tributes are stored in each visitor's browser `localStorage`. That means entries are only available on the same device and browser where they were submitted. If you want centralized collection, consider adding a server or asking visitors to export and send data manually.
- Photos are stored as Data URLs in `localStorage`; storing many or large images may hit browser storage limits. Consider collecting photos separately if you expect many large uploads.

How to publish on GitHub Pages:
1. Create a new GitHub repository (e.g., `alma-anniversary`) and push these files to the `main` branch.
2. In the repository settings -> Pages, select the `main` branch and `/ (root)` folder.
3. Save; the site will be available at `https://<your-username>.github.io/<repo-name>/` shortly.

Local preview (quick):
- On Windows, you can open `index.html` in your browser directly. For a slightly better local test you can run a minimal static server; if you have Python installed, run:

```powershell
# from this project folder
python -m http.server 8000; Start-Process "http://localhost:8000"
```

Customization tips:
- Replace the text `Your Alma Mater` and descriptions in `index.html` / `app.js` with real names and content.
- Tweak colors in `styles.css` using the CSS variables at the top.

License: feel free to modify and use for your celebration.
