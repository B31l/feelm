# Feelm

영화를 검색하고 개인 보관함과 시리즈로 정리하는 모바일 앱입니다.

2022년 팀 프로젝트로 개발했습니다.

- React Native, JavaScript, Firebase Authentication, Firestore

## Initialization

### step 1: 일단 되는지 확인하기

- [깃허브](https://github.com/B31l/feelm)에서 프로젝트 파일을 ZIP 형태로 다운로드합니다.
- 작업 공간에서 터미널을 열고, 당시 사용한 React Native 버전으로 프로젝트를 생성합니다.

  ```bash
  npx react-native init feelm --version 0.70.1
  cd feelm
  ```

- AVD를 실행한 뒤 `npm run android`로 기본 앱 실행을 확인합니다.

### step 2: feelm이 되는지 확인하기

- 다운로드한 ZIP의 압축을 풀고, 다음 폴더와 파일을 생성한 프로젝트에 복사합니다.

  - 📂 components/
  - 📂 contexts/
  - 📂 lib/
  - 📂 screens/
  - .eslintrc.js
  - App.js
  - package.json
  - package-lock.json

- 프로젝트 폴더에서 의존성을 설치합니다.

  ```bash
  npm install
  ```

- `android/build.gradle`의 기존 설정에 Google Services 플러그인을 추가합니다.

  ```groovy
  buildscript {
      repositories {
          google()
          mavenCentral()
      }

      dependencies {
          // 기존 설정 유지
          classpath 'com.google.gms:google-services:4.3.13'
      }
  }

  allprojects {
      repositories {
          google()
          mavenCentral()
      }
  }
  ```

- `android/app/build.gradle`의 기존 `apply plugin` 설정 아래에 추가합니다.

  ```groovy
  apply plugin: "com.google.gms.google-services"
  ```

- 같은 파일의 `dependencies`에 Firebase BoM을 추가합니다.

  ```groovy
  dependencies {
      // 기존 설정 유지
      implementation platform('com.google.firebase:firebase-bom:31.0.3')
  }
  ```

- `android > defaultConfig`에서 아래 항목을 확인합니다. 나머지 설정은 유지합니다.

  ```groovy
  android {
      defaultConfig {
          applicationId "com.feelm"
          multiDexEnabled true

          // 기존 설정 유지
      }
  }
  ```

## Firebase

Firebase 프로젝트에 Android 앱을 등록하고 패키지 이름을 `com.feelm`으로 설정합니다.

발급받은 `google-services.json`은 `android/app/`에 추가합니다.

[Firebase Console](https://console.firebase.google.com/)

## 실행 전 확인

당시 개발 환경 기준의 안내입니다. 현재 환경에서는 의존성·빌드 호환성 확인이 필요합니다.

영화 정보 서버의 접속 주소와 저장소에 누락된 참조 컴포넌트도 확인해야 합니다.
