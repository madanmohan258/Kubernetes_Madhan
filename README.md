# Kubernetes Deployment - Flask and Express

## Project Overview
Containerized Python Flask backend and Node.js Express frontend deployed using Docker and Kubernetes.

## Technologies
- Windows 11
- Docker Desktop
- Docker Hub
- Minikube
- Kubernetes
- Python Flask
- Node.js Express

## Architecture
Browser -> Express Frontend -> Flask Backend

## Docker Images
- madanmohan629/express-frontend:v1
- madanmohan629/flask-backend:v1

## Kubernetes Resources

### Flask Backend
- Deployment: flask-backend
- Service: ClusterIP
- Port: 5000

### Express Frontend
- Deployment: express-frontend
- Service: NodePort
- Port: 3000
- NodePort: 30080

## Deployment Commands
    minikube start --driver=docker

    minikube image load madanmohan629/flask-backend:v1
    minikube image load madanmohan629/express-frontend:v1

    kubectl apply -f kubernetes/backend-deployment.yaml
    kubectl apply -f kubernetes/backend-service.yaml
    kubectl apply -f kubernetes/frontend-deployment.yaml
    kubectl apply -f kubernetes/frontend-service.yaml

## Verification
    kubectl get pods
    kubectl get deployments
    kubectl get services

## API Test
    /api/hello

Expected response:
    {
      "message": "Hello from Flask Docker Container!",
      "technology": "Python Flask"
    }

## Deployment Result
- Flask backend: Running
- Express frontend: Running
- Both deployments: 1/1 Available
- Backend communication: Successful

## Screenshots
See the screenshots folder for deployment evidence.
