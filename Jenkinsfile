pipeline {
    agent any

    environment {
        NODE_ENV = 'production'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                // Code checkout is automatically managed by Jenkins if linked to VCS
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing frontend dependencies...'
                dir('frontend') {
                    bat 'npm install'
                }
                
                echo 'Installing backend dependencies...'
                dir('backend') {
                    bat 'pip install -r requirements.txt'
                }
            }
        }

        stage('Lint & Quality Checks') {
            steps {
                echo 'Running frontend lint checks...'
                dir('frontend') {
                    // Fail-safe execution of lint if script exists
                    bat 'npm run lint --if-present'
                }
            }
        }

        stage('Build Frontend') {
            steps {
                echo 'Building React static files...'
                dir('frontend') {
                    bat 'npm run build'
                }
            }
        }

        stage('Backend Testing') {
            steps {
                echo 'Running backend unit tests...'
                dir('backend') {
                    bat 'python -m pytest --if-present'
                }
            }
        }

        stage('Package and Archive') {
            steps {
                echo 'Archiving build artifacts...'
                archiveArtifacts artifacts: 'frontend/dist/**/*', onlyIfSuccessful: true
            }
        }

        stage('Deployment Readiness') {
            steps {
                echo 'Lattea Cafe is fully built and ready to deploy to Vercel/Production!'
            }
        }
    }

    post {
        always {
            echo 'Pipeline execution complete.'
        }
        success {
            echo 'Build, test, and verification succeeded! Lattea is stable.'
        }
        failure {
            echo 'Build pipeline failed. Please review console output.'
        }
    }
}
