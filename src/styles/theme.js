// 반응형 디자인을 위한 브레이크포인트 설정
const size = {
  mobile: '320px',
  tablet: '768px',
}

// 미디어쿼리 헬퍼 함수
const device = {
  mobile: `@media screen and (min-width: ${size.mobile})`,
  tablet: `@media screen and (min-width: ${size.tablet})`,
}

// 테마 설정
const theme = {
  colors: {
    primary: '#007AFF',
    secondary: '#5856D6',
    background: '#FFFFFF',
    text: '#000000',
    gray: '#8E8E93',
  },
  fonts: {
    regular: 'sans-serif',
  },
  size,
  device,
}

export default theme;