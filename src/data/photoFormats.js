const photoFormats = [
  {
    id: 'id-photo',
    title: '증명사진',
    description: '취업, 자격증 등에 사용되는 규격 증명사진',
    size: '3.5 x 4.5cm',
    preview: '/images/id-photo-preview.jpg',
    specs: [
      '흰색 배경',
      '정면 응시',
      '귀와 눈썹 보임'
    ]
  },
  {
    id: 'passport',
    title: '여권사진',
    description: '여권 발급용 규격 사진',
    size: '3.5 x 4.5cm',
    preview: '/images/passport-preview.jpg',
    specs: [
      '흰색 배경',
      '정면 응시',
      '입 다문 표정'
    ]
  },
  {
    id: 'visa',
    title: '비자사진',
    description: '비자 신청용 규격 사진',
    size: '2 x 2inch',
    preview: '/images/visa-preview.jpg',
    specs: [
      '흰색 배경',
      '정면 응시',
      '자연스러운 표정'
    ]
  },
  {
    id: 'profile',
    title: '프로필사진',
    description: 'SNS, 이력서 등에 사용할 프로필 사진',
    size: '자유 크기',
    preview: '/images/profile-preview.jpg',
    specs: [
      '자유로운 배경',
      '자연스러운 포즈',
      '고화질'
    ]
  }
];

export default photoFormats;