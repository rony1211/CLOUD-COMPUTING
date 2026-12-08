# Cloud Computing - CodeNova Internship (Batch 02)

A cloud cost estimator web app, deployed to GitHub Pages with continuous deployment.

- **Task 1:** Single-Page Web App Edge Deployment
- **Task 4:** Cloud Infrastructure Cost Estimator Calculator

**Live demo:** https://rony1211.github.io/CLOUD-COMPUTING/

## Features
- Inputs for server hours, storage, database instances and outbound data
- Free-tier allowances deducted before billing
- Comparison of on-demand, 1-year reserved and serverless (Lambda)
- Budget alerts and recommendations
- Downloadable report ([sample](sample-report.md))

## Tech stack
HTML, CSS, JavaScript (no dependencies), JSON pricing data, GitHub Actions, GitHub Pages.

## Run locally
```bash
git clone https://github.com/rony1211/CLOUD-COMPUTING.git
cd CLOUD-COMPUTING
python3 -m http.server 8000   # open http://localhost:8000
node test.js                  # run the calculation tests
```

## Screenshots
![Application](app.png)

### GitHub Pages settings
![Pages settings](pages-settings.png)

### Deployment run
![Actions run](actions-run.png)

## Task 1: Deployment walkthrough
1. Push the code to the `main` branch of a public repository.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs the tests, builds the site folder and publishes it.
4. Every later push to `main` redeploys automatically.

### HTTPS and DNS
- The site uses the default `rony1211.github.io` domain, so GitHub manages DNS and the TLS certificate.
- GitHub Pages enforces HTTPS on `github.io` sites, redirecting HTTP to HTTPS.
- For a custom domain: add a `CNAME` DNS record pointing to `rony1211.github.io`, enter the domain under Settings > Pages, then tick **Enforce HTTPS**.
- All asset paths are relative, so they work under the `/CLOUD-COMPUTING/` sub-path.

## Task 4: Pricing formulas and assumptions
AWS us-east-1 list prices in [`pricing.json`](pricing.json), entered by hand on 2026-12-08. Check the AWS pricing pages before real budgeting.

| Item | Formula (per month) |
|---|---|
| Servers, on-demand | max(0, servers x hours - 750 free) x hourly rate |
| Servers, reserved | servers x 730 x reserved rate (paid even when idle; no free tier) |
| Database | max(0, databases x 730 - 750) x rate + max(0, total GB - 20) x $0.115 |
| File storage | max(0, GB - 5) x $0.023 |
| Data transfer | max(0, GB - 100) x $0.09 |
| Lambda | max(0, requests - 1M) / 1M x $0.20 + max(0, GB-seconds - 400,000) x $0.0000166667 |

- The EC2 and RDS hour allowances apply only to micro instances.
- The 12-month allowances (EC2, RDS, S3) apply to AWS accounts created before 15 July 2025. Newer accounts get credits instead, so untick the free-tier box for them.
- Not included: taxes, EBS volumes, public IPv4 addresses, load balancers, S3 requests, backups.

## Architecture recommendations
- **Spiky or low traffic:** serverless, since you pay per request.
- **Steady, always-on traffic:** reserved instances.
- **Short-lived or uncertain workloads:** on-demand.
- Put a CDN in front of static files and set budget alerts at 50%, 80% and 100%.
