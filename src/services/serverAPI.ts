import axios from 'axios';
import {
  IActor,
  IActorsResponse,
  IAuthUserResponse,
  ICheckUserResponse,
  ICreateUserDto,
  IDirector,
  IDirectorsResponse,
  IErrorResponse,
  ILoginUserDto,
  IMovie,
  IMoviesResponse,
  ISearch,
  IUpdateUserDto,
} from '../types/serverAPITypes';

import { apiPath } from '../constants/serverApiPath';
import storageAPI from './storageAPI';

class ServerAPI {
  private api = axios.create({
    baseURL: `${apiPath}/api`,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-Tunnel-Skip-Anti-Phishing-Page': '1',
    },
  });

  private async getAuthHeader() {
    try {
      const token = await storageAPI.get('token');
      return token ? { Authorization: `Bearer ${token}` } : {};
    } catch (e) {
      console.error('Error reading token:', e);
      return {};
    }
  }

  async register(
    userDto: ICreateUserDto,
    successCallback?: (value: IAuthUserResponse) => void,
    errorCallback?: (message?: string) => void,
  ) {
    try {
      const response = await this.api.post('auth/registration', {
        name: userDto.name,
        surname: userDto.surname,
        email: userDto.email,
        password: userDto.password,
      });

      if (response.data.token) {
        await this.setToken(response.data.token);
      }

      successCallback?.(response.data);
    } catch (error) {
      if ((error as IErrorResponse).response) {
        errorCallback?.((error as IErrorResponse).response.data.message);
      } else {
        errorCallback?.('Error');
      }
    }
  }

  async login(
    userDto: ILoginUserDto,
    successCallback?: (value: IAuthUserResponse) => void,
    errorCallback?: (message?: string) => void,
  ) {
    try {
      const response = await this.api.post('auth/login', {
        email: userDto.email,
        password: userDto.password,
      });

      if (response.data.token) {
        await this.setToken(response.data.token);
      }

      successCallback?.(response.data);
    } catch (error) {
      if ((error as IErrorResponse).response) {
        errorCallback?.((error as IErrorResponse).response.data.message);
      } else {
        errorCallback?.('Error');
      }
    }
  }

  async updateUserInfo(
    id: number,
    userDto: IUpdateUserDto,
    successCallback?: (value: IAuthUserResponse) => void,
    errorCallback?: (message?: string) => void,
  ) {
    try {
      const headers = await this.getAuthHeader();

      const response = await this.api.patch(
        `users/${id}`,
        {
          ...(userDto.name !== '' ? { name: userDto.name } : {}),
          ...(userDto.surname !== '' ? { surname: userDto.surname } : {}),
          ...(userDto.email !== '' ? { email: userDto.email } : {}),
          ...(userDto.password !== '' ? { password: userDto.password } : {}),
          ...(userDto.oldPassword !== ''
            ? { oldPassword: userDto.oldPassword }
            : {}),
        },
        { headers },
      );

      successCallback?.(response.data);
    } catch (error) {
      if ((error as IErrorResponse).response) {
        errorCallback?.((error as IErrorResponse).response.data.message);
      } else {
        errorCallback?.('Error');
      }
    }
  }

  async checkUser(callback?: (response: ICheckUserResponse) => void) {
    try {
      const headers = await this.getAuthHeader();

      const response = await this.api.get('auth/check', { headers });

      callback?.({ isAuthorized: true, user: response.data });
    } catch {
      callback?.({ isAuthorized: false, user: undefined });
    }
  }

  async addMovieToFavorites(
    id: number,
    successCallback?: (id: number) => void,
    unathorizedCallback?: () => void,
  ) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.post(
        `users/favorites/movie/${id}`,
        {},
        { headers },
      );

      successCallback?.(id);
      return response;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
      return e;
    }
  }

  async removeMovieFromFavorites(
    id: number,
    successCallback?: (id: number) => void,
    unathorizedCallback?: () => void,
  ) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.delete(`users/favorites/movie/${id}`, {
        headers,
      });

      successCallback?.(id);
      return response;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
      return e;
    }
  }

  async addActorToFavorites(
    id: number,
    successCallback?: (id: number) => void,
    unathorizedCallback?: () => void,
  ) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.post(
        `users/favorites/actor/${id}`,
        {},
        { headers },
      );

      successCallback?.(id);
      return response;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
      return e;
    }
  }

  async removeActorFromFavorites(
    id: number,
    successCallback?: (id: number) => void,
    unathorizedCallback?: () => void,
  ) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.delete(`users/favorites/actor/${id}`, {
        headers,
      });

      successCallback?.(id);
      return response;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
      return e;
    }
  }

  async addDirectorToFavorites(
    id: number,
    successCallback?: (id: number) => void,
    unathorizedCallback?: () => void,
  ) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.post(
        `users/favorites/director/${id}`,
        {},
        { headers },
      );

      successCallback?.(id);
      return response;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
      return e;
    }
  }

  async removeDirectorFromFavorites(
    id: number,
    successCallback?: (id: number) => void,
    unathorizedCallback?: () => void,
  ) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.delete(`users/favorites/director/${id}`, {
        headers,
      });

      successCallback?.(id);
      return response;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
      return e;
    }
  }

  async logout() {
    await storageAPI.remove('token');
  }

  async getMovies(params: ISearch): Promise<IMoviesResponse> {
    const response = await this.api.get('movies', {
      params: {
        ...(params.search !== '' ? { search: params.search } : {}),
        ...(params.sortBy !== '' ? { sortBy: params.sortBy } : {}),
        ...(params.sortOrder !== '' ? { sortOrder: params.sortOrder } : {}),
        page: params.page,
        limit: params.limit,
      },
    });
    return response.data;
  }

  async getMovie(
    id: number,
    errorCallback: (message: string) => void,
  ): Promise<IMovie | undefined> {
    try {
      const response = await this.api.get(`movies/${id}`);
      return response.data;
    } catch {
      errorCallback?.('Nothing was found');
    }
  }

  async getActors(params: ISearch): Promise<IActorsResponse> {
    const response = await this.api.get('actors', {
      params: {
        ...(params.search !== '' ? { search: params.search } : {}),
        ...(params.sortBy !== '' ? { sortBy: params.sortBy } : {}),
        ...(params.sortOrder !== '' ? { sortOrder: params.sortOrder } : {}),
        page: params.page,
        limit: params.limit,
      },
    });
    return response.data;
  }

  async getActor(
    id: number,
    errorCallback: (message: string) => void,
  ): Promise<IActor | undefined> {
    try {
      const response = await this.api.get(`actors/${id}`);
      return response.data;
    } catch {
      errorCallback?.('Nothing was found');
    }
  }

  async getDirectors(params: ISearch): Promise<IDirectorsResponse> {
    const response = await this.api.get('directors', {
      params: {
        ...(params.search !== '' ? { search: params.search } : {}),
        ...(params.sortBy !== '' ? { sortBy: params.sortBy } : {}),
        ...(params.sortOrder !== '' ? { sortOrder: params.sortOrder } : {}),
        page: params.page,
        limit: params.limit,
      },
    });
    return response.data;
  }

  async getDirector(
    id: number,
    errorCallback: (message: string) => void,
  ): Promise<IDirector | undefined> {
    try {
      const response = await this.api.get(`directors/${id}`);
      return response.data;
    } catch {
      errorCallback?.('Nothing was found');
    }
  }

  async getFavoriteMovies(
    unathorizedCallback?: () => void,
  ): Promise<IMovie[] | undefined> {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.get('users/favorites/movies', {
        headers,
      });
      return response.data;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
    }
  }

  async getFavoriteActors(
    unathorizedCallback?: () => void,
  ): Promise<IActor[] | undefined> {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.get('users/favorites/actors', {
        headers,
      });
      return response.data;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
    }
  }

  async getFavoriteDirectors(
    unathorizedCallback?: () => void,
  ): Promise<IDirector[] | undefined> {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.get('users/favorites/directors', {
        headers,
      });
      return response.data;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
    }
  }

  async getFavoriteMoviesReportPdf(unathorizedCallback?: () => void) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.get('reports/favorites/movies/pdf', {
        headers,
        responseType: 'blob',
      });
      return response.data;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
    }
  }

  async getFavoriteMoviesReportDocx(unathorizedCallback?: () => void) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.get('reports/favorites/movies/docx', {
        headers,
        responseType: 'blob',
      });
      return response.data;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
    }
  }

  async getFavoriteActorsReportPdf(unathorizedCallback?: () => void) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.get('reports/favorites/actors/pdf', {
        headers,
        responseType: 'blob',
      });
      return response.data;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
    }
  }

  async getFavoriteActorsReportDocx(unathorizedCallback?: () => void) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.get('reports/favorites/actors/docx', {
        headers,
        responseType: 'blob',
      });
      return response.data;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
    }
  }

  async getFavoriteDirectorsReportPdf(unathorizedCallback?: () => void) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.get('reports/favorites/directors/pdf', {
        headers,
        responseType: 'blob',
      });
      return response.data;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
    }
  }

  async getFavoriteDirectorsReportDocx(unathorizedCallback?: () => void) {
    try {
      const headers = await this.getAuthHeader();
      const response = await this.api.get('reports/favorites/directors/docx', {
        headers,
        responseType: 'blob',
      });
      return response.data;
    } catch (e) {
      if ((e as any)?.response?.status === 401) {
        unathorizedCallback?.();
      }
    }
  }

  async getToken() {
    return await storageAPI.get('token');
  }

  async setToken(token: string) {
    await storageAPI.set('token', token);
  }
}

const serverAPI = new ServerAPI();
export default serverAPI;
