/* tslint:disable */
/* eslint-disable */
/**
 * 车辆信息 API
 *
 * 对应后端 CarInfoController
 */

import globalAxios, { AxiosResponse, AxiosInstance, AxiosRequestConfig } from 'axios';
import { Configuration } from '../configuration';
// @ts-ignore
import { BASE_PATH, BaseAPI } from '../base';
import { CarInfoPageInput, AddCarInfoInput, UpdateCarInfoInput } from '../models';

export const SysCarInfoApiAxiosParamCreator = function (configuration?: Configuration) {
    return {
        /**
         * @summary 分页查询车辆信息
         */
        apiCarInfoPagePost: async (body?: CarInfoPageInput, options: AxiosRequestConfig = {}): Promise<any> => {
            const localVarPath = `/api/CarInfo/page`;
            const localVarUrlObj = new URL(localVarPath, 'https://example.com');
            let baseOptions: any;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions: AxiosRequestConfig = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter: any = {};

            if (configuration && configuration.accessToken) {
                const accessToken = typeof configuration.accessToken === 'function'
                    ? await configuration.accessToken()
                    : await configuration.accessToken;
                localVarHeaderParameter["Authorization"] = "Bearer " + accessToken;
            }
            localVarHeaderParameter['Content-Type'] = 'application/json-patch+json';

            const query = new URLSearchParams(localVarUrlObj.search);
            for (const key in options.params) {
                query.set(key, options.params[key]);
            }
            localVarUrlObj.search = (new URLSearchParams(query)).toString();
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            const needsSerialization = (typeof body !== "string") || localVarRequestOptions.headers['Content-Type'] === 'application/json';
            localVarRequestOptions.data = needsSerialization ? JSON.stringify(body !== undefined ? body : {}) : (body || "");
            return { url: localVarUrlObj.pathname + localVarUrlObj.search + localVarUrlObj.hash, options: localVarRequestOptions };
        },

        /**
         * @summary 新增车辆信息
         */
        apiCarInfoAddPost: async (body?: AddCarInfoInput, options: AxiosRequestConfig = {}): Promise<any> => {
            const localVarPath = `/api/CarInfo/add`;
            const localVarUrlObj = new URL(localVarPath, 'https://example.com');
            let baseOptions: any;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions: AxiosRequestConfig = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter: any = {};
            if (configuration && configuration.accessToken) {
                const accessToken = typeof configuration.accessToken === 'function'
                    ? await configuration.accessToken()
                    : await configuration.accessToken;
                localVarHeaderParameter["Authorization"] = "Bearer " + accessToken;
            }
            localVarHeaderParameter['Content-Type'] = 'application/json-patch+json';
            const query = new URLSearchParams(localVarUrlObj.search);
            for (const key in options.params) { query.set(key, options.params[key]); }
            localVarUrlObj.search = (new URLSearchParams(query)).toString();
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            const needsSerialization = (typeof body !== "string") || localVarRequestOptions.headers['Content-Type'] === 'application/json';
            localVarRequestOptions.data = needsSerialization ? JSON.stringify(body !== undefined ? body : {}) : (body || "");
            return { url: localVarUrlObj.pathname + localVarUrlObj.search + localVarUrlObj.hash, options: localVarRequestOptions };
        },

        /**
         * @summary 修改车辆信息
         */
        apiCarInfoUpdatePost: async (body?: UpdateCarInfoInput, options: AxiosRequestConfig = {}): Promise<any> => {
            const localVarPath = `/api/CarInfo/update`;
            const localVarUrlObj = new URL(localVarPath, 'https://example.com');
            let baseOptions: any;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions: AxiosRequestConfig = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter: any = {};
            if (configuration && configuration.accessToken) {
                const accessToken = typeof configuration.accessToken === 'function'
                    ? await configuration.accessToken()
                    : await configuration.accessToken;
                localVarHeaderParameter["Authorization"] = "Bearer " + accessToken;
            }
            localVarHeaderParameter['Content-Type'] = 'application/json-patch+json';
            const query = new URLSearchParams(localVarUrlObj.search);
            for (const key in options.params) { query.set(key, options.params[key]); }
            localVarUrlObj.search = (new URLSearchParams(query)).toString();
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            const needsSerialization = (typeof body !== "string") || localVarRequestOptions.headers['Content-Type'] === 'application/json';
            localVarRequestOptions.data = needsSerialization ? JSON.stringify(body !== undefined ? body : {}) : (body || "");
            return { url: localVarUrlObj.pathname + localVarUrlObj.search + localVarUrlObj.hash, options: localVarRequestOptions };
        },

        /**
         * @summary 删除车辆信息
         */
        apiCarInfoDeleteByIdsPost: async (body?: number[], options: AxiosRequestConfig = {}): Promise<any> => {
            const localVarPath = `/api/CarInfo/deleteByIds`;
            const localVarUrlObj = new URL(localVarPath, 'https://example.com');
            let baseOptions: any;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions: AxiosRequestConfig = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter: any = {};
            if (configuration && configuration.accessToken) {
                const accessToken = typeof configuration.accessToken === 'function'
                    ? await configuration.accessToken()
                    : await configuration.accessToken;
                localVarHeaderParameter["Authorization"] = "Bearer " + accessToken;
            }
            localVarHeaderParameter['Content-Type'] = 'application/json-patch+json';
            const query = new URLSearchParams(localVarUrlObj.search);
            for (const key in options.params) { query.set(key, options.params[key]); }
            localVarUrlObj.search = (new URLSearchParams(query)).toString();
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            const needsSerialization = (typeof body !== "string") || localVarRequestOptions.headers['Content-Type'] === 'application/json';
            localVarRequestOptions.data = needsSerialization ? JSON.stringify(body !== undefined ? body : {}) : (body || "");
            return { url: localVarUrlObj.pathname + localVarUrlObj.search + localVarUrlObj.hash, options: localVarRequestOptions };
        },
    };
};

export const SysCarInfoApiFp = function (configuration?: Configuration) {
    return {
        async apiCarInfoPagePost(body?: CarInfoPageInput, options?: AxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => Promise<AxiosResponse<any>>> {
            const localVarAxiosArgs = await SysCarInfoApiAxiosParamCreator(configuration).apiCarInfoPagePost(body, options);
            return (axios: AxiosInstance = globalAxios, basePath: string = BASE_PATH) => {
                const axiosRequestArgs: AxiosRequestConfig = { ...localVarAxiosArgs.options, url: basePath + localVarAxiosArgs.url };
                return axios.request(axiosRequestArgs);
            };
        },
        async apiCarInfoAddPost(body?: AddCarInfoInput, options?: AxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => Promise<AxiosResponse<any>>> {
            const localVarAxiosArgs = await SysCarInfoApiAxiosParamCreator(configuration).apiCarInfoAddPost(body, options);
            return (axios: AxiosInstance = globalAxios, basePath: string = BASE_PATH) => {
                const axiosRequestArgs: AxiosRequestConfig = { ...localVarAxiosArgs.options, url: basePath + localVarAxiosArgs.url };
                return axios.request(axiosRequestArgs);
            };
        },
        async apiCarInfoUpdatePost(body?: UpdateCarInfoInput, options?: AxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => Promise<AxiosResponse<any>>> {
            const localVarAxiosArgs = await SysCarInfoApiAxiosParamCreator(configuration).apiCarInfoUpdatePost(body, options);
            return (axios: AxiosInstance = globalAxios, basePath: string = BASE_PATH) => {
                const axiosRequestArgs: AxiosRequestConfig = { ...localVarAxiosArgs.options, url: basePath + localVarAxiosArgs.url };
                return axios.request(axiosRequestArgs);
            };
        },
        async apiCarInfoDeleteByIdsPost(body?: number[], options?: AxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => Promise<AxiosResponse<any>>> {
            const localVarAxiosArgs = await SysCarInfoApiAxiosParamCreator(configuration).apiCarInfoDeleteByIdsPost(body, options);
            return (axios: AxiosInstance = globalAxios, basePath: string = BASE_PATH) => {
                const axiosRequestArgs: AxiosRequestConfig = { ...localVarAxiosArgs.options, url: basePath + localVarAxiosArgs.url };
                return axios.request(axiosRequestArgs);
            };
        },
    };
};

export const SysCarInfoApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    return {
        async apiCarInfoPagePost(body?: CarInfoPageInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
            return SysCarInfoApiFp(configuration).apiCarInfoPagePost(body, options).then((request) => request(axios, basePath));
        },
        async apiCarInfoAddPost(body?: AddCarInfoInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
            return SysCarInfoApiFp(configuration).apiCarInfoAddPost(body, options).then((request) => request(axios, basePath));
        },
        async apiCarInfoUpdatePost(body?: UpdateCarInfoInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
            return SysCarInfoApiFp(configuration).apiCarInfoUpdatePost(body, options).then((request) => request(axios, basePath));
        },
        async apiCarInfoDeleteByIdsPost(body?: number[], options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
            return SysCarInfoApiFp(configuration).apiCarInfoDeleteByIdsPost(body, options).then((request) => request(axios, basePath));
        },
    };
};

export class SysCarInfoApi extends BaseAPI {
    public async apiCarInfoPagePost(body?: CarInfoPageInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
        return SysCarInfoApiFp(this.configuration).apiCarInfoPagePost(body, options).then((request) => request(this.axios, this.basePath));
    }
    public async apiCarInfoAddPost(body?: AddCarInfoInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
        return SysCarInfoApiFp(this.configuration).apiCarInfoAddPost(body, options).then((request) => request(this.axios, this.basePath));
    }
    public async apiCarInfoUpdatePost(body?: UpdateCarInfoInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
        return SysCarInfoApiFp(this.configuration).apiCarInfoUpdatePost(body, options).then((request) => request(this.axios, this.basePath));
    }
    public async apiCarInfoDeleteByIdsPost(body?: number[], options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
        return SysCarInfoApiFp(this.configuration).apiCarInfoDeleteByIdsPost(body, options).then((request) => request(this.axios, this.basePath));
    }
}
