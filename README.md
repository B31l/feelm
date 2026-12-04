# Feelm

영화를 검색하고 개인 보관함과 시리즈로 정리하는 모바일 앱입니다.

2022년 팀 프로젝트로 개발했습니다.

- React Native, JavaScript, Firebase Authentication, Firestore

## Initialization

### step 1: 일단 되는지 확인하기

- [깃허브](https://github.com/B31l/feelm)에서 프로젝트 파일을 Zip 형태로 다운받습니다.
- 작업 공간 폴더에서 터미널을 연 다음, `npx react-native init feelm` 명령어를 사용해 리액트 네이티브 프로젝트를 생성합니다.
- `cd feelm` 명령어를 사용해 새로 생성한 리액트 네이티브 프로젝트 폴더로 이동합니다.
- AVD를 실행하고, `npm run android` 명령어를 사용해 실행을 확인합니다.

### step 2: feelm이 되는지 확인하기

- 아까 다운받은 Zip의 압축을 풀고, 다음 폴더 및 파일을 복사합니다.

  - 📂 components/
  - 📂 contexts/
  - 📂 json/
  - 📂 lib/
  - 📂 screens/
  - .eslintrc.js
  - App.js
  - package.json
  - package-lock.json

- 터미널(리액트 네이티브 프로젝트 폴더 위치)에 `npm install` 명령을 입력합니다.

- `android/build.gradle` 수정

  ```
  buildscript {
    repositories {
      // Make sure that you have the following two repositories
      google()  // Google's Maven repository
  
      mavenCentral()  // Maven Central repository
  
    }
    dependencies {
      ...
      // Add the dependency for the Google services Gradle plugin
      classpath 'com.google.gms:google-services:4.3.13'
  
    }
  }
  
  allprojects {
    ...
    repositories {
      // Make sure that you have the following two repositories
      google()  // Google's Maven repository
  
      mavenCentral()  // Maven Central repository
  
    }
  }
  ```

- `feelm/app/build.gradle` 수정

  ```
  plugins {
      apply plugin: "com.android.application"
      apply plugin: "com.google.gms.google-services"
  
    ...
  }
  
  dependencies {
    // Import the Firebase BoM
    implementation platform('com.google.firebase:firebase-bom:31.0.3')
  
  
    // TODO: Add the dependencies for Firebase products you want to use
    // When using the BoM, don't specify versions in Firebase dependencies
    // https://firebase.google.com/docs/android/setup#available-libraries
  }
  
  
  android {
      ...
      defaultConfig {
          applicationId "com.feelm"
          minSdkVersion rootProject.ext.minSdkVersion
          targetSdkVersion rootProject.ext.targetSdkVersion
          versionCode 1
          versionName "1.0"
          buildConfigField "boolean", "IS_NEW_ARCHITECTURE_ENABLED", isNewArchitectureEnabled().toString()
          multiDexEnabled true
  ```

## Firebase

https://console.firebase.google.com/project/f-eelm/overview?hl=ko

