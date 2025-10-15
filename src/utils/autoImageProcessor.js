import openCVLoader from './opencvLoader';

/**
 * 자동 이미지 처리 유틸리티
 * 얼굴 인식, 자동 크롭, 배경 처리 등의 자동 편집 기능을 제공합니다.
 */
class AutoImageProcessor {
  constructor() {
    this.cv = null;
    this.faceCascade = null;
    this.isInitialized = false;
  }

  /**
   * OpenCV 초기화
   */
  async initialize() {
    if (this.isInitialized) return;

    try {
      await openCVLoader.loadOpenCV();
      this.cv = openCVLoader.getOpenCV();
      
      if (!this.cv) {
        throw new Error('OpenCV 로드 실패');
      }

      // 얼굴 인식용 Haar Cascade 로드
      await this.loadFaceCascade();
      
      this.isInitialized = true;
      console.log('AutoImageProcessor 초기화 완료');
    } catch (error) {
      console.error('AutoImageProcessor 초기화 실패:', error);
      throw error;
    }
  }

  /**
   * 얼굴 인식용 Haar Cascade 로드
   */
  async loadFaceCascade() {
    return new Promise((resolve, reject) => {
      const faceCascadeFile = 'https://raw.githubusercontent.com/opencv/opencv/master/data/haarcascades/haarcascade_frontalface_default.xml';
      
      this.cv.FS_createDataFile('/', 'haarcascade_frontalface_default.xml', faceCascadeFile, true, false, false);
      
      this.faceCascade = new this.cv.CascadeClassifier();
      this.faceCascade.load('haarcascade_frontalface_default.xml');
      
      resolve();
    });
  }

  /**
   * 이미지에서 얼굴 감지
   * @param {HTMLImageElement|HTMLCanvasElement} imageElement - 이미지 요소
   * @returns {Array} 감지된 얼굴 영역 배열
   */
  detectFaces(imageElement) {
    if (!this.isInitialized || !this.cv) {
      throw new Error('AutoImageProcessor가 초기화되지 않았습니다.');
    }

    // 이미지를 OpenCV Mat으로 변환
    const src = this.cv.imread(imageElement);
    const gray = new this.cv.Mat();
    
    // 그레이스케일로 변환
    this.cv.cvtColor(src, gray, this.cv.COLOR_RGBA2GRAY);
    
    // 얼굴 감지
    const faces = new this.cv.RectVector();
    this.faceCascade.detectMultiScale(gray, faces, 1.1, 3, 0);
    
    // 감지된 얼굴 영역 정보 추출
    const faceRegions = [];
    for (let i = 0; i < faces.size(); i++) {
      const face = faces.get(i);
      faceRegions.push({
        x: face.x,
        y: face.y,
        width: face.width,
        height: face.height,
        centerX: face.x + face.width / 2,
        centerY: face.y + face.height / 2
      });
    }

    // 메모리 정리
    src.delete();
    gray.delete();
    faces.delete();

    return faceRegions;
  }

  /**
   * 얼굴을 중심으로 한 자동 크롭 영역 계산
   * @param {Array} faceRegions - 감지된 얼굴 영역 배열
   * @param {number} imageWidth - 원본 이미지 너비
   * @param {number} imageHeight - 원본 이미지 높이
   * @param {Object} format - 사진 형식 설정
   * @returns {Object} 크롭 영역 정보
   */
  calculateCropArea(faceRegions, imageWidth, imageHeight, format) {
    if (faceRegions.length === 0) {
      // 얼굴이 감지되지 않은 경우 중앙 크롭
      return this.getCenterCrop(imageWidth, imageHeight, format);
    }

    // 가장 큰 얼굴 선택
    const mainFace = faceRegions.reduce((largest, face) => 
      face.width * face.height > largest.width * largest.height ? face : largest
    );

    // 크롭 영역 계산
    const { aspectRatio, padding = 0.3 } = format;
    const faceWidth = mainFace.width;
    const faceHeight = mainFace.height;
    
    // 얼굴 크기를 기준으로 크롭 영역 크기 계산
    const cropWidth = faceWidth * (1 + padding * 2);
    const cropHeight = cropWidth / aspectRatio;
    
    // 크롭 영역 위치 계산 (얼굴 중심)
    let cropX = mainFace.centerX - cropWidth / 2;
    let cropY = mainFace.centerY - cropHeight / 2;
    
    // 이미지 경계 내로 조정
    cropX = Math.max(0, Math.min(cropX, imageWidth - cropWidth));
    cropY = Math.max(0, Math.min(cropY, imageHeight - cropHeight));
    
    return {
      x: Math.round(cropX),
      y: Math.round(cropY),
      width: Math.round(cropWidth),
      height: Math.round(cropHeight),
      faceDetected: true,
      faceRegion: mainFace
    };
  }

  /**
   * 중앙 크롭 영역 계산 (얼굴이 감지되지 않은 경우)
   */
  getCenterCrop(imageWidth, imageHeight, format) {
    const { aspectRatio } = format;
    let cropWidth, cropHeight;
    
    if (imageWidth / imageHeight > aspectRatio) {
      cropHeight = imageHeight;
      cropWidth = cropHeight * aspectRatio;
    } else {
      cropWidth = imageWidth;
      cropHeight = cropWidth / aspectRatio;
    }
    
    return {
      x: Math.round((imageWidth - cropWidth) / 2),
      y: Math.round((imageHeight - cropHeight) / 2),
      width: Math.round(cropWidth),
      height: Math.round(cropHeight),
      faceDetected: false
    };
  }

  /**
   * 자동 배경 제거 (색상 기반)
   * @param {HTMLCanvasElement} canvas - 처리할 Canvas
   * @param {Object} options - 배경 제거 옵션
   * @returns {HTMLCanvasElement} 배경이 제거된 Canvas
   */
  removeBackground(canvas, options = {}) {
    const {
      backgroundColor = { r: 255, g: 255, b: 255 }, // 기본 흰색 배경
      tolerance = 30, // 색상 허용 오차
      edgeSmoothing = true // 가장자리 부드럽게 처리
    } = options;

    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    // 각 픽셀을 확인하여 배경 제거
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // 배경색과의 거리 계산
      const distance = Math.sqrt(
        Math.pow(r - backgroundColor.r, 2) +
        Math.pow(g - backgroundColor.g, 2) +
        Math.pow(b - backgroundColor.b, 2)
      );
      
      if (distance <= tolerance) {
        // 배경으로 판단된 픽셀을 투명하게 처리
        data[i + 3] = 0; // 알파 채널을 0으로 설정
      }
    }

    // 수정된 이미지 데이터를 Canvas에 다시 그리기
    ctx.putImageData(imageData, 0, 0);
    
    // 새로운 Canvas에 흰색 배경과 함께 그리기
    const newCanvas = document.createElement('canvas');
    const newCtx = newCanvas.getContext('2d');
    newCanvas.width = canvas.width;
    newCanvas.height = canvas.height;
    
    // 흰색 배경 채우기
    newCtx.fillStyle = `rgb(${backgroundColor.r}, ${backgroundColor.g}, ${backgroundColor.b})`;
    newCtx.fillRect(0, 0, newCanvas.width, newCanvas.height);
    
    // 원본 이미지 그리기
    newCtx.drawImage(canvas, 0, 0);
    
    return newCanvas;
  }

  /**
   * 이미지 품질 개선
   * @param {HTMLCanvasElement} canvas - 처리할 Canvas
   * @returns {HTMLCanvasElement} 품질이 개선된 Canvas
   */
  improveImageQuality(canvas) {
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    // 선명도 개선 (언샤프 마스킹)
    const tempData = new Uint8ClampedArray(data);
    const width = canvas.width;
    const height = canvas.height;
    const factor = 0.5; // 선명도 강도

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;
        
        // 주변 픽셀과의 차이를 이용한 선명도 개선
        for (let c = 0; c < 3; c++) {
          const center = tempData[idx + c];
          const neighbors = [
            tempData[((y-1) * width + (x-1)) * 4 + c],
            tempData[((y-1) * width + x) * 4 + c],
            tempData[((y-1) * width + (x+1)) * 4 + c],
            tempData[(y * width + (x-1)) * 4 + c],
            tempData[(y * width + (x+1)) * 4 + c],
            tempData[((y+1) * width + (x-1)) * 4 + c],
            tempData[((y+1) * width + x) * 4 + c],
            tempData[((y+1) * width + (x+1)) * 4 + c]
          ];
          
          const average = neighbors.reduce((sum, val) => sum + val, 0) / neighbors.length;
          const sharpened = center + factor * (center - average);
          
          data[idx + c] = Math.max(0, Math.min(255, sharpened));
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  /**
   * 자동 편집 실행
   * @param {HTMLImageElement|HTMLCanvasElement} imageElement - 원본 이미지
   * @param {Object} format - 사진 형식 설정
   * @param {Object} options - 편집 옵션
   * @returns {Promise<Object>} 편집 결과
   */
  async processImage(imageElement, format, options = {}) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      // 1. 얼굴 감지
      const faceRegions = this.detectFaces(imageElement);
      console.log(`감지된 얼굴 수: ${faceRegions.length}`);

      // 2. 크롭 영역 계산
      const cropArea = this.calculateCropArea(
        faceRegions, 
        imageElement.width || imageElement.naturalWidth,
        imageElement.height || imageElement.naturalHeight,
        format
      );

      // 3. 크롭된 이미지 생성
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = format.width || cropArea.width;
      canvas.height = format.height || cropArea.height;

      // 크롭 영역 그리기
      ctx.drawImage(
        imageElement,
        cropArea.x, cropArea.y, cropArea.width, cropArea.height,
        0, 0, canvas.width, canvas.height
      );

      // 4. 배경 처리 (옵션)
      if (options.removeBackground) {
        const processedCanvas = this.removeBackground(canvas, options.backgroundOptions);
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
        canvas.getContext('2d').drawImage(processedCanvas, 0, 0);
      }

      // 5. 품질 개선 (옵션)
      if (options.improveQuality) {
        this.improveImageQuality(canvas);
      }

      // 6. 결과 반환
      const result = {
        canvas,
        cropArea,
        faceRegions,
        faceDetected: faceRegions.length > 0,
        format,
        processedAt: new Date().toISOString()
      };

      return result;
    } catch (error) {
      console.error('자동 편집 처리 실패:', error);
      throw error;
    }
  }
}

// 싱글톤 인스턴스 생성
const autoImageProcessor = new AutoImageProcessor();

export default autoImageProcessor;
