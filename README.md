# Cloud Computing - CodeNova Internship (Batch 02)

A cloud cost estimator web app, deployed to GitHub Pages with continuous deployment.

* **Task 1:** Single-Page Web App Edge Deployment
* **Task 4:** Cloud Infrastructure Cost Estimator Calculator

**Live demo:** [https://rony1211.github.io/CLOUD-COMPUTING/](https://rony1211.github.io/CLOUD-COMPUTING/)

## Features

* Inputs for server hours, storage, database instances and outbound data
* Free-tier allowances deducted before billing
* Comparison of on-demand, 1-year reserved and serverless (Lambda)
* Budget alerts and recommendations
* Downloadable report ([sample](/rony1211/CLOUD-COMPUTING/blob/main/sample-report.md))

## Tech stack

HTML, CSS, JavaScript (no dependencies), JSON pricing data, GitHub Actions, GitHub Pages.

## Run locally

```bash
git clone [https://github.com/rony1211/CLOUD-COMPUTING.git](https://github.com/rony1211/CLOUD-COMPUTING.git)
cd CLOUD-COMPUTING
python3 -m http.server 8000   # open http://localhost:8000
node test.js                  # run the calculation tests
```

## Screenshots

### Application

[![Application](Screenshot_2026-12-08-23-16-23-70_40deb401b9ffe8e1df2f1cc5ba480b12.jpg)](/rony1211/CLOUD-COMPUTING/blob/main/Screenshot_2026-12-08-23-16-23-70_40deb401b9ffe8e1df2f1cc5ba480b12.jpg)

### GitHub Pages settings

[![Pages settings](Screenshot_2026-12-08-23-14-01-34_40deb401b9ffe8e1df2f1cc5ba480b12.jpg)](/rony1211/CLOUD-COMPUTING/blob/main/Screenshot_2026-12-08-23-14-01-34_40deb401b9ffe8e1df2f1cc5ba480b12.jpg)

### Deployment run

[![Actions run](Screenshot_2026-12-08-23-19-29-57_40deb401b9ffe8e1df2f1cc5ba480b12.jpg)](/rony1211/CLOUD-COMPUTING/blob/main/Screenshot_2026-12-08-23-19-29-57_40deb401b9ffe8e1df2f1cc5ba480b12.jpg)

## Task 1: Deployment walkthrough

1. Push the code to the `main` branch of a public repository.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs the tests, builds the site folder and publishes it.
4. Every later push to `main` redeploys automatically.

### HTTPS and DNS

* The site uses the default `rony1211.github.io` domain, so GitHub manages DNS and the TLS certificate.
* GitHub Pages enforces HTTPS on `github.io` sites, redirecting HTTP to HTTPS.
* For a custom domain: add a `CNAME` DNS record pointing to `rony1211.github.io
