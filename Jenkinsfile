pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Source code retrieved'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker --version'
            }
        }
    }
}