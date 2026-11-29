pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        skipDefaultCheckout()
        timestamps()
    }

    triggers {
        githubPush()
    }

    environment {
        IMAGE = 'devops-demo'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Test') {
            steps {
                sh '''
                    docker run --rm \
                    -v "$WORKSPACE:/app:ro" \
                    -w /app node:24-alpine node --test
                '''
            }
        }

        stage('Build') {
            steps {
                sh '''
                    docker build -t "$IMAGE:$BUILD_NUMBER" .
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f devops-demo-candidate \
                    2>/dev/null || true

                    docker run -d \
                    --name devops-demo-candidate \
                    -p 127.0.0.1:3001:3000 \
                    "$IMAGE:$BUILD_NUMBER"

                    trap 'docker rm -f devops-demo-candidate >/dev/null 2>&1 || true' EXIT

                    echo "Waiting for application startup..."
                    sleep 5

                    echo "Checking candidate container health..."

                    if ! curl -fsS \
                        --retry 10 \
                        --retry-all-errors \
                        --retry-delay 2 \
                        --max-time 5 \
                        http://127.0.0.1:3001/health
                    then
                        docker logs devops-demo-candidate
                        exit 1
                    fi

                    echo "Candidate health check passed"

                    docker rm -f devops-demo \
                    2>/dev/null || true

                    docker run -d \
                    --restart unless-stopped \
                    --name devops-demo \
                    -p 3005:3000 \
                    "$IMAGE:$BUILD_NUMBER"

                    sleep 5

                    if ! curl -fsS \
                        --retry 10 \
                        --retry-all-errors \
                        --retry-delay 2 \
                        --max-time 5 \
                        http://127.0.0.1:3000/health
                    then
                        docker logs devops-demo
                        exit 1
                    fi

                    echo "Application deployed successfully"
                '''
            }
        }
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