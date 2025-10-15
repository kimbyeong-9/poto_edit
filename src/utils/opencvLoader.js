/**
 * OpenCV.js 로더 유틸리티
 * OpenCV.js 라이브러리를 비동기적으로 로드하고 초기화합니다.
 */

class OpenCVLoader {
  constructor() {
    this.isLoaded = false;
    this.isLoading = false;
    this.loadPromise = null;
  }

  /**
   * OpenCV.js를 로드합니다
   * @returns {Promise<boolean>} 로드 성공 여부
   */
  async loadOpenCV() {
    if (this.isLoaded) {
      return true;
    }

    if (this.isLoading) {
      return this.loadPromise;
    }

    this.isLoading = true;
    this.loadPromise = this._loadScript();

    try {
      await this.loadPromise;
      this.isLoaded = true;
      this.isLoading = false;
      console.log('OpenCV.js 로드 완료');
      return true;
    } catch (error) {
      this.isLoading = false;
      console.error('OpenCV.js 로드 실패:', error);
      throw error;
    }
  }

  /**
   * OpenCV.js 스크립트를 동적으로 로드
   * @private
   */
  _loadScript() {
    return new Promise((resolve, reject) => {
      // 이미 로드된 경우
      if (window.cv) {
        resolve();
        return;
      }

      // CDN에서 OpenCV.js 로드
      const script = document.createElement('script');
      script.src = 'https://docs.opencv.org/4.8.0/opencv.js';
      script.async = true;
      
      script.onload = () => {
        // OpenCV가 완전히 로드될 때까지 대기
        const checkOpenCV = () => {
          if (window.cv && window.cv.Mat) {
            resolve();
          } else {
            setTimeout(checkOpenCV, 100);
          }
        };
        checkOpenCV();
      };

      script.onerror = () => {
        reject(new Error('OpenCV.js 로드 실패'));
      };

      document.head.appendChild(script);
    });
  }

  /**
   * OpenCV가 로드되었는지 확인
   * @returns {boolean}
   */
  isOpenCVReady() {
    return this.isLoaded && window.cv && window.cv.Mat;
  }

  /**
   * OpenCV 인스턴스 반환
   * @returns {Object|null}
   */
  getOpenCV() {
    return this.isOpenCVReady() ? window.cv : null;
  }
}

// 싱글톤 인스턴스 생성
const openCVLoader = new OpenCVLoader();

export default openCVLoader;
