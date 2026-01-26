class ImageAPI {
  private baseUrl = 'https://9l414r4x-5000.euw.devtunnels.ms';

  getImage(image: string) {
    return `${this.baseUrl}/${image}`;
  }
}

const imageAPI = new ImageAPI();
export default imageAPI;
