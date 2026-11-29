pipeline {
    agent any
    options { disableConcurrentBuilds() }
    triggers { githubPush() }
    environment { IMAGE = 'devops-demo' }
    stages {
        stage('Checkout') { steps { checkout scm } }
        stage('Test') { steps { sh 'docker run --rm -v "$WORKSPACE:/app:ro" -w /app node:24-alpine node --test' } }
        stage('Build') { steps { sh 'docker build -t "$IMAGE:$BUILD_NUMBER" .' } }
        stage('Deploy') { steps { sh '''
            docker rm -f devops-demo-candidate 2>/dev/null || true
            docker run -d --name devops-demo-candidate -p 127.0.0.1:3001:3000 "$IMAGE:$BUILD_NUMBER"
            trap 'docker rm -f devops-demo-candidate >/dev/null 2>&1 || true' EXIT
            curl -fsS --retry 10 --retry-connrefused --retry-delay 1 http://127.0.0.1:3001/health
            docker rm -f devops-demo 2>/dev/null || true
            docker run -d --restart unless-stopped --name devops-demo -p 3000:3000 "$IMAGE:$BUILD_NUMBER"
            curl -fsS --retry 10 --retry-connrefused --retry-delay 1 http://127.0.0.1:3000/health
        ''' } }
    }
    post {
    success {
        echo 'Deployment successful'
    }
    failure {
        echo 'Pipeline failed; inspect console output'
    }
}
}
