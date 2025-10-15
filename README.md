# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

# Video Call App 프로젝트 구조

```
video_call_app/
│
├── src/                     # 소스 코드 메인 폴더
│   ├── components/          # 컴포넌트 폴더
│   │   ├── common/          # 공통 컴포넌트
│   │   │   ├── Header.jsx   # 헤더 컴포넌트
│   │   │   └── Footer.jsx   # 푸터 컴포넌트
│   │   └── ui/              # UI 컴포넌트
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       └── Select.jsx
│   
│   ├── pages/               # 페이지 컴포넌트
│   │   ├── Home/            # 홈 페이지 관련
│   │   │   ├── index.jsx    # 메인 페이지 컴포넌트
│   │   │   └── HomeComponent.jsx  # 홈 페이지 전용 컴포넌트
│   │   └── VideoCall/       # 화상통화 페이지 관련
│   │       ├── index.jsx
│   │       └── VideoComponent.jsx
│   
│   ├── routes/              # 라우팅 관련
│   │   └── Router.jsx       # 메인 라우터 설정
│   
│   ├── styles/              # 스타일 관련 파일
│   │   ├── global.css       # 전역 스타일
│   │   └── theme.js         # 테마 설정
│   
│   ├── utils/               # 유틸리티 함수
│   │   ├── api.js           # API 관련 유틸리티
│   │   └── helpers.js       # 헬퍼 함수
│   
│   ├── constants/           # 상수 정의
│   │   └── index.js         # 공통 상수
│   
│   ├── hooks/              # 커스텀 훅
│   │   └── useVideoCall.js  # 화상통화 관련 훅
│   
│   ├── App.jsx              # 앱 메인 컴포넌트
│   └── index.jsx            # 앱 진입점
│
├── public/                  # 정적 파일
│   └── assets/              # 이미지, 폰트 등
│
├── node_modules/            # 외부 라이브러리 (git ignore)
├── package.json             # 프로젝트 설정 및 의존성
└── README.md                # 프로젝트 설명
```

## 폴더 구조 설명

### 📁 src/
- 프로젝트의 모든 소스 코드가 위치하는 루트 폴더

### 📁 components/
- **common/**: 여러 페이지에서 재사용되는 공통 컴포넌트
- **ui/**: 기본 UI 컴포넌트 (버튼, 인풋 등)

### 📁 pages/
- 각 페이지별 컴포넌트 폴더
- 각 페이지 폴더 내부에는 `index.jsx`와 해당 페이지 전용 컴포넌트 포함

### 📁 routes/
- 라우팅 관련 설정 파일
- React Router v6 기반 라우팅 구성 (JavaScript 기반, JSX 파일 사용)

### 📁 styles/
- 전역 스타일 및 테마 설정
- styled-components 또는 CSS를 이용한 스타일링

### 📁 utils/
- 유틸리티 함수 모음
- API 호출, 헬퍼 함수 등

### 📁 constants/
- 상수 정의
- 환경 변수, 설정값 등

### 📁 hooks/
- 커스텀 훅 모음
- 비즈니스 로직 분리

## 컴포넌트 구조 규칙

1. **페이지 컴포넌트**
   - `pages/` 폴더 내 위치
   - 폴더명은 페이지 이름과 동일
   - `index.jsx`를 메인 진입점으로 사용

2. **공통 컴포넌트**
   - `components/common/` 내 위치
   - 여러 페이지에서 재사용되는 컴포넌트

3. **UI 컴포넌트**
   - `components/ui/` 내 위치
   - 기본적인 UI 요소들의 모음

## 스타일 가이드

- styled-components를 사용할 경우, 컴포넌트별 스타일은 해당 컴포넌트 파일 내에 정의
- 전역 스타일은 `styles/global.css`에 정의

## 라우팅

- React Router v6 사용
- 라우트 정의는 `routes/Router.jsx`에서 중앙 관리 (JSX 파일 사용)

## 타입 관리

- 이 프로젝트는 JavaScript를 사용하므로, 별도의 타입 정의 파일은 없습니다.
- 필요한 경우 JSDoc을 활용해 타입 힌트를 추가할 수 있습니다.

## 기타

- Git 및 기타 도구를 사용하여 협업 개발을 진행합니다.
