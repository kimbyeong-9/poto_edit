/**
 * Canvas API를 사용한 기본 이미지 편집 유틸리티
 * 크롭, 리사이즈, 회전, 필터 등의 기본 편집 기능을 제공합니다.
 */

class CanvasImageEditor {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.originalImage = null;
    this.currentImage = null;
  }

  /**
   * Canvas 초기화
   * @param {HTMLCanvasElement} canvas - Canvas 요소
   */
  initCanvas(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
  }

  /**
   * 이미지 로드
   * @param {File|string} imageSource - 이미지 파일 또는 URL
   * @returns {Promise<HTMLImageElement>} 로드된 이미지
   */
  async loadImage(imageSource) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        this.originalImage = img;
        this.currentImage = img;
        this.drawImage();
        resolve(img);
      };
      
      img.onerror = () => {
        reject(new Error('이미지 로드 실패'));
      };

      if (typeof imageSource === 'string') {
        img.src = imageSource;
      } else {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target.result;
        };
        reader.readAsDataURL(imageSource);
      }
    });
  }

  /**
   * 이미지를 Canvas에 그리기
   * @param {Object} options - 그리기 옵션
   */
  drawImage(options = {}) {
    if (!this.ctx || !this.currentImage) return;

    const {
      x = 0,
      y = 0,
      width = this.canvas.width,
      height = this.canvas.height,
      cropX = 0,
      cropY = 0,
      cropWidth = this.currentImage.width,
      cropHeight = this.currentImage.height
    } = options;

    // Canvas 클리어
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 이미지 그리기
    this.ctx.drawImage(
      this.currentImage,
      cropX, cropY, cropWidth, cropHeight,
      x, y, width, height
    );
  }

  /**
   * 이미지 크롭
   * @param {Object} cropArea - 크롭 영역 {x, y, width, height}
   * @returns {HTMLCanvasElement} 크롭된 이미지가 그려진 Canvas
   */
  cropImage(cropArea) {
    if (!this.ctx || !this.currentImage) return null;

    const { x, y, width, height } = cropArea;
    
    // 새로운 Canvas 생성
    const cropCanvas = document.createElement('canvas');
    const cropCtx = cropCanvas.getContext('2d');
    cropCanvas.width = width;
    cropCanvas.height = height;

    // 크롭 영역 그리기
    cropCtx.drawImage(
      this.currentImage,
      x, y, width, height,
      0, 0, width, height
    );

    return cropCanvas;
  }

  /**
   * 이미지 리사이즈
   * @param {number} width - 새로운 너비
   * @param {number} height - 새로운 높이
   * @param {boolean} maintainAspectRatio - 비율 유지 여부
   */
  resizeImage(width, height, maintainAspectRatio = true) {
    if (!this.ctx || !this.currentImage) return;

    let newWidth = width;
    let newHeight = height;

    if (maintainAspectRatio) {
      const aspectRatio = this.currentImage.width / this.currentImage.height;
      if (width / height > aspectRatio) {
        newWidth = height * aspectRatio;
      } else {
        newHeight = width / aspectRatio;
      }
    }

    // Canvas 크기 조정
    this.canvas.width = newWidth;
    this.canvas.height = newHeight;

    // 이미지 다시 그리기
    this.drawImage({
      width: newWidth,
      height: newHeight
    });
  }

  /**
   * 이미지 회전
   * @param {number} angle - 회전 각도 (도 단위)
   */
  rotateImage(angle) {
    if (!this.ctx || !this.currentImage) return;

    const radians = (angle * Math.PI) / 180;
    const centerX = this.canvas.width / 2;
    const centerY = this.canvas.height / 2;

    // Canvas 클리어
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 회전 변환 적용
    this.ctx.save();
    this.ctx.translate(centerX, centerY);
    this.ctx.rotate(radians);
    this.ctx.drawImage(
      this.currentImage,
      -this.currentImage.width / 2,
      -this.currentImage.height / 2
    );
    this.ctx.restore();
  }

  /**
   * 이미지 뒤집기
   * @param {string} direction - 'horizontal' 또는 'vertical'
   */
  flipImage(direction) {
    if (!this.ctx || !this.currentImage) return;

    const scaleX = direction === 'horizontal' ? -1 : 1;
    const scaleY = direction === 'vertical' ? -1 : 1;
    const translateX = direction === 'horizontal' ? -this.canvas.width : 0;
    const translateY = direction === 'vertical' ? -this.canvas.height : 0;

    this.ctx.save();
    this.ctx.scale(scaleX, scaleY);
    this.ctx.drawImage(
      this.currentImage,
      translateX,
      translateY,
      this.canvas.width,
      this.canvas.height
    );
    this.ctx.restore();
  }

  /**
   * 색상 조정
   * @param {Object} adjustments - 색상 조정 값
   */
  adjustColors(adjustments) {
    if (!this.ctx || !this.currentImage) return;

    const { brightness = 0, contrast = 0, saturation = 0 } = adjustments;

    // 현재 이미지 그리기
    this.drawImage();

    // ImageData 가져오기
    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    const data = imageData.data;

    // 각 픽셀에 색상 조정 적용
    for (let i = 0; i < data.length; i += 4) {
      let r = data[i];
      let g = data[i + 1];
      let b = data[i + 2];

      // 밝기 조정
      if (brightness !== 0) {
        r += brightness;
        g += brightness;
        b += brightness;
      }

      // 대비 조정
      if (contrast !== 0) {
        const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
        r = factor * (r - 128) + 128;
        g = factor * (g - 128) + 128;
        b = factor * (b - 128) + 128;
      }

      // 채도 조정 (간단한 구현)
      if (saturation !== 0) {
        const gray = 0.299 * r + 0.587 * g + 0.114 * b;
        r = gray + (r - gray) * (1 + saturation / 100);
        g = gray + (g - gray) * (1 + saturation / 100);
        b = gray + (b - gray) * (1 + saturation / 100);
      }

      // 값 범위 제한
      data[i] = Math.max(0, Math.min(255, r));
      data[i + 1] = Math.max(0, Math.min(255, g));
      data[i + 2] = Math.max(0, Math.min(255, b));
    }

    // 수정된 ImageData 다시 그리기
    this.ctx.putImageData(imageData, 0, 0);
  }

  /**
   * 필터 적용
   * @param {string} filterType - 필터 타입
   */
  applyFilter(filterType) {
    if (!this.ctx || !this.currentImage) return;

    this.drawImage();

    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    const data = imageData.data;

    switch (filterType) {
      case 'grayscale':
        this._applyGrayscale(data);
        break;
      case 'sepia':
        this._applySepia(data);
        break;
      case 'blur':
        this._applyBlur(imageData);
        break;
      case 'sharpen':
        this._applySharpen(imageData);
        break;
    }

    this.ctx.putImageData(imageData, 0, 0);
  }

  /**
   * 그레이스케일 필터
   * @private
   */
  _applyGrayscale(data) {
    for (let i = 0; i < data.length; i += 4) {
      const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      data[i] = gray;
      data[i + 1] = gray;
      data[i + 2] = gray;
    }
  }

  /**
   * 세피아 필터
   * @private
   */
  _applySepia(data) {
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      data[i] = Math.min(255, (r * 0.393) + (g * 0.769) + (b * 0.189));
      data[i + 1] = Math.min(255, (r * 0.349) + (g * 0.686) + (b * 0.168));
      data[i + 2] = Math.min(255, (r * 0.272) + (g * 0.534) + (b * 0.131));
    }
  }

  /**
   * 블러 필터 (간단한 구현)
   * @private
   */
  _applyBlur(imageData) {
    const data = imageData.data;
    const width = imageData.width;
    const height = imageData.height;
    const tempData = new Uint8ClampedArray(data);

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;
        
        let r = 0, g = 0, b = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nIdx = ((y + dy) * width + (x + dx)) * 4;
            r += tempData[nIdx];
            g += tempData[nIdx + 1];
            b += tempData[nIdx + 2];
          }
        }
        
        data[idx] = r / 9;
        data[idx + 1] = g / 9;
        data[idx + 2] = b / 9;
      }
    }
  }

  /**
   * 샤프닝 필터
   * @private
   */
  _applySharpen(imageData) {
    const data = imageData.data;
    const width = imageData.width;
    const height = imageData.height;
    const tempData = new Uint8ClampedArray(data);

    const kernel = [
      0, -1, 0,
      -1, 5, -1,
      0, -1, 0
    ];

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;
        
        let r = 0, g = 0, b = 0;
        for (let ky = 0; ky < 3; ky++) {
          for (let kx = 0; kx < 3; kx++) {
            const nIdx = ((y + ky - 1) * width + (x + kx - 1)) * 4;
            const weight = kernel[ky * 3 + kx];
            r += tempData[nIdx] * weight;
            g += tempData[nIdx + 1] * weight;
            b += tempData[nIdx + 2] * weight;
          }
        }
        
        data[idx] = Math.max(0, Math.min(255, r));
        data[idx + 1] = Math.max(0, Math.min(255, g));
        data[idx + 2] = Math.max(0, Math.min(255, b));
      }
    }
  }

  /**
   * Canvas를 Blob으로 변환
   * @param {string} type - MIME 타입
   * @param {number} quality - 품질 (0-1)
   * @returns {Promise<Blob>} Blob 객체
   */
  toBlob(type = 'image/jpeg', quality = 0.9) {
    return new Promise((resolve) => {
      this.canvas.toBlob(resolve, type, quality);
    });
  }

  /**
   * Canvas를 Data URL로 변환
   * @param {string} type - MIME 타입
   * @param {number} quality - 품질 (0-1)
   * @returns {string} Data URL
   */
  toDataURL(type = 'image/jpeg', quality = 0.9) {
    return this.canvas.toDataURL(type, quality);
  }

  /**
   * 편집 상태 초기화
   */
  reset() {
    if (this.originalImage) {
      this.currentImage = this.originalImage;
      this.drawImage();
    }
  }
}

export default CanvasImageEditor;
