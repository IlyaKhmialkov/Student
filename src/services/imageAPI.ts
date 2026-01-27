import { apiPath } from '../constants/serverApiPath';

class ImageAPI {
  getImage(image: string) {
    return `${apiPath}/${image}`;
  }
}

const imageAPI = new ImageAPI();
export default imageAPI;
