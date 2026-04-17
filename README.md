# Node.js REST API with CI/CD

Simple Express API with a health endpoint and a complete CI/CD pipeline.

## Endpoint

- `GET /health` returns API status.

## Run Locally

```bash
npm install
npm start
```

Test:

```bash
npm test
```

## Docker

Build image:

```bash
docker build -t cicd-node-api:latest .
```

Run container:

```bash
docker run --rm -p 3000:3000 --name cicd-node-api cicd-node-api:latest
```

Check health:

```bash
curl http://localhost:3000/health
```

## GitHub Actions CI/CD

Single workflow file: `.github/workflows/ci-cd.yml`

Pipeline stages:

1. Install dependencies
2. Run tests
3. Build app
4. Build and push Docker image to GHCR
5. Deploy to Render via deploy hook

## Required GitHub Secret

- `RENDER_DEPLOY_HOOK_URL`: Render deploy hook URL for your service.

## Push to GitHub

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git add .
git commit -m "This is the new CI/CD pipeline for CA2"
git push -u origin main
```