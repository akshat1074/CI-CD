# Production-Ready API Service & CI/CD Pipeline

A production-ready template for a Node.js API service with full CI/CD pipeline and Infrastructure as Code.

## 🚀 Features

- **Node.js API**: Express-based with security best practices (Helmet, CORS).
- **Dockerized**: Multi-stage builds for optimized small images.
- **CI/CD**: GitHub Actions pipeline for Linting, Testing, Building, and Deploying.
- **Infrastructure**: Terraform code to provision AWS EC2 resources.
- **Zero-Downtime Deployment**: Configurable strategies.
- **Observability**: Health and Status endpoints.

## 📂 Project Structure

```
├── .github/          # GitHub Actions workflows
├── infra/            # Terraform Infrastructure code
├── src/              # Application source code
├── tests/            # Integration tests
├── Dockerfile        # Docker build definition
└── package.json      # Dependencies and scripts
```

## 🛠️ Setup Instructions

### 1. Prerequisites
- Docker
- Node.js 18+
- Terraform
- AWS Account

### 2. Infrastructure Provisioning
1. Navigate to the infra folder: `cd infra`
2. Initialize Terraform: `terraform init`
3. Plan the deployment: `terraform plan`
4. Apply: `terraform apply`
   - *Note: You need to set your AWS credentials in your environment or `~/.aws/credentials`.*
   - *Ensure you generate an SSH keypair for EC2 access.*

### 3. GitHub Actions Secrets
Go to your GitHub Repo -> Settings -> Secrets and variables -> Actions and add:
- `SSH_HOST`: The Public IP of your EC2 instance (output from Terraform).
- `SSH_USER`: `ubuntu` (for the AWS AMI used).
- `SSH_PRIVATE_KEY`: Your private SSH key content.

### 4. Running Locally
```bash
# Install deps
npm install

# Run dev server
npm run dev

# Run tests
npm test
```

## 🔄 CI/CD Flow
1. **Push to any branch**: triggers Lint and Test jobs.
2. **Merge to `main`**:
   - Runs Tests.
   - Builds Docker Image.
   - Pushes to GitHub Container Registry (`ghcr.io`).
   - SSHs into the EC2 instance.
   - Pulls the new image.
   - Restarts the container.

## 🔙 Rollback Instructions
If a bad deployment occurs:
1. **Revert the Commit**: In GitHub, revert the merge commit on `main`.
2. **Auto-Deploy**: The pipeline will automatically build and deploy the previous stable content.
3. **Manual Rollback (Emergency)**:
   SSH into the server and run:
   ```bash
   # Find the previous image ID or tag
   docker images
   
   # Stop current
   docker stop api-service
   
   # Run previous
   docker run -d --name api-service -p 3000:3000 <previous-image-id>
   ```

## 🌐 API Endpoints
- `GET /health`: Health check.
- `GET /status`: System status.
- `POST /predict`: Mock AI prediction endpoint.
