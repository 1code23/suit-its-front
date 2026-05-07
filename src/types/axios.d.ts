import {AxiosRequestConfig, AxiosResponseHeaders} from "axios";

declare module 'axios' {
  export interface AxiosResponse<T = any, D = any>  {
    data: T;
    status: number;
    statusText: string;
    headers: AxiosResponseHeaders;
    config: AxiosRequestConfig<D>;
    request?: any;
    result: T;
    success: boolean;
    message: string;
  }
}
