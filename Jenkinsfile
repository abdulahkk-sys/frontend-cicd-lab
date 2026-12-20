pipeline {
  agent any

  environment {
    DOCKERHUB_USER = 'abdjozu'
    IMAGE_NAME     = 'frontend-app'
    CONTAINER_NAME = 'frontend-live'
    HOST_PORT      = '8090'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Test & Quality Gate') {
      steps {
        sh 'npm ci'
        sh 'npm run test:ci'
      }
      post {
        always {
          junit allowEmptyResults: true, testResults: 'reports/junit.xml'
        }
      }
    }

    stage('Build Image') {
      steps {
        sh "docker build -t ${DOCKERHUB_USER}/${IMAGE_NAME}:${BUILD_NUMBER} -t ${DOCKERHUB_USER}/${IMAGE_NAME}:latest ."
      }
    }

    stage('Push to Docker Hub') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh 'echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin'
          sh "docker push ${DOCKERHUB_USER}/${IMAGE_NAME}:${BUILD_NUMBER}"
          sh "docker push ${DOCKERHUB_USER}/${IMAGE_NAME}:latest"
        }
      }
    }

    stage('Deploy Live Container') {
      steps {
        sh """
          docker rm -f ${CONTAINER_NAME} || true
          docker run -d --name ${CONTAINER_NAME} -p ${HOST_PORT}:80 ${DOCKERHUB_USER}/${IMAGE_NAME}:latest
        """
      }
    }
  }
}
