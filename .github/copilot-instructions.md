# Copilot Instructions for the Project

이 파일은 AI 코딩 에이전트가 이 프로젝트의 전체 구조와 개발 관행을 빠르게 이해하고, 생산적으로 작업할 수 있도록 도와주는 문서입니다.

## 프로젝트 개요
- 이 프로젝트는 JavaScript 기반의 React 프로젝트입니다.
- 주요 라이브러리: styled-components, react-router-dom (v6 사용)
- 주요 폴더 및 파일:
  - `src/components/`: 공통 컴포넌트와 UI 컴포넌트 (예: `Header.jsx`, `Button.jsx`)
  - `src/pages/`: 페이지 단위 컴포넌트 (예: `Home/index.jsx`, `VideoCall/index.jsx`)
  - `src/routes/`: 라우터 설정 (`Router.jsx`에서 중앙 관리)
  - `src/styles/`: 전역 스타일과 테마 설정 (`global.css`, `theme.js`)
  - `src/utils/`: 유틸리티 함수 모음
  - `src/hooks/`: 커스텀 훅

## 주요 개발 워크플로우
- 개발 서버 실행: `npm start`
- 빌드: `npm run build`
- 테스트 및 디버깅: 프로젝트 내 주요 파일 (예: `App.jsx`, `Router.jsx`)를 참고하여 필요한 작업 진행

## 코드 작성 및 구조 규칙
- **컴포넌트 구조**: 작은 단위의 재사용 가능한 컴포넌트 중심으로 구성
- **DRY 원칙**: 중복 코드를 최소화하여 유지 보수성을 높임
- **가독성 우선**: 명확한 네이밍과 주석, 한국어 설명 포함
- **성능 고려**: 효율적인 렌더링과 상태 관리
- **라우팅**: React Router v6의 `useRoutes` 사용, `Router.jsx`에서 관리

## 프로젝트 특화 패턴 및 통합
- **스타일링**: styled-components를 활용한 컴포넌트 단위 스타일 관리
- **데이터 흐름 및 서비스 경계**: 컴포넌트 간 명확한 역할 분리, 유틸리티 및 hooks를 통한 로직 재사용
- **외부 의존성 관리**: 주요 라이브러리(react, react-dom, styled-components, react-router-dom)와의 통합

## 참고 파일 및 디렉토리
- `README.md`: 프로젝트 전반적인 구조와 가이드라인 참조
- `src/components/Header.jsx`: 공통 Header 컴포넌트 예시
- `src/routes/Router.jsx`: 라우팅 설정 예시

## 추가 지침
- 모든 코드 작성 시, 단계별 계획과 신중한 검토를 수행할 것
- 문제 발생 시, 명확하고 자세한 설명과 함께 단계별 접근 방법 제시
- 이 문서의 내용을 변경할 경우, 팀원들과 충분히 공유하여 일관성 유지

이 파일의 내용은 AI 에이전트와 개발자가 이 코드베이스에 신속하게 적응하고, 생산적인 개발을 수행하는 데 도움을 주기 위한 것입니다. 변경이나 보완할 부분이 있으면 팀원들과 논의 바랍니다.
