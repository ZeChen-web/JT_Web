/* tslint:disable */
/* eslint-disable */
/**
 * 电池型号信息 API
 *
 * OpenAPI spec version: 1.0.0
 *
 * NOTE: This file is manually created to match the backend BatteryInfoController.
 */

import globalAxios, { AxiosResponse, AxiosInstance, AxiosRequestConfig } from 'axios';
import { Configuration } from '../configuration';
// @ts-ignore
import { BASE_PATH, COLLECTION_FORMATS, RequestArgs, BaseAPI, RequiredError } from '../base';
import { BatteryInfoPageInput, BatteryInfoInput, BatteryInfoOutput } from '../models';

/**
 * SysBatteryInfoApi - axios parameter creator
 * @export
 */
export const SysBatteryInfoApiAxiosParamCreator = function (configuration?: Configuration) {
    return {
        /**
         * @summary 查询电池信息分页数据
         * @param {BatteryInfoPageInput} [body]
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         */
        apiBatteryInfoGetBatteryInfoPost: async (body?: BatteryInfoPageInput, options: AxiosRequestConfig = {}): Promise<RequestArgs> => {
            const localVarPath = `/api/BatteryInfo/GetBatteryInfo`;
            const localVarUrlObj = new URL(localVarPath, 'https://example.com');
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions: AxiosRequestConfig = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            if (configuration && configuration.accessToken) {
                const accessToken = typeof configuration.accessToken === 'function'
                    ? await configuration.accessToken()
                    : await configuration.accessToken;
                localVarHeaderParameter["Authorization"] = "Bearer " + accessToken;
            }

            localVarHeaderParameter['Content-Type'] = 'application/json-patch+json';

            const query = new URLSearchParams(localVarUrlObj.search);
            for (const key in localVarQueryParameter) {
                query.set(key, localVarQueryParameter[key]);
            }
            for (const key in options.params) {
                query.set(key, options.params[key]);
            }
            localVarUrlObj.search = (new URLSearchParams(query)).toString();
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            const needsSerialization = (typeof body !== "string") || localVarRequestOptions.headers['Content-Type'] === 'application/json';
            localVarRequestOptions.data = needsSerialization ? JSON.stringify(body !== undefined ? body : {}) : (body || "");

            return {
                url: localVarUrlObj.pathname + localVarUrlObj.search + localVarUrlObj.hash,
                options: localVarRequestOptions,
            };
        },

        /**
         * @summary 修改电池信息
         * @param {BatteryInfoInput} [body]
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         */
        apiBatteryInfoUpdateBatteryInfoPost: async (body?: BatteryInfoInput, options: AxiosRequestConfig = {}): Promise<RequestArgs> => {
            const localVarPath = `/api/BatteryInfo/UpdateBatteryInfo`;
            const localVarUrlObj = new URL(localVarPath, 'https://example.com');
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions: AxiosRequestConfig = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            if (configuration && configuration.accessToken) {
                const accessToken = typeof configuration.accessToken === 'function'
                    ? await configuration.accessToken()
                    : await configuration.accessToken;
                localVarHeaderParameter["Authorization"] = "Bearer " + accessToken;
            }

            localVarHeaderParameter['Content-Type'] = 'application/json-patch+json';

            const query = new URLSearchParams(localVarUrlObj.search);
            for (const key in localVarQueryParameter) {
                query.set(key, localVarQueryParameter[key]);
            }
            for (const key in options.params) {
                query.set(key, options.params[key]);
            }
            localVarUrlObj.search = (new URLSearchParams(query)).toString();
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            const needsSerialization = (typeof body !== "string") || localVarRequestOptions.headers['Content-Type'] === 'application/json';
            localVarRequestOptions.data = needsSerialization ? JSON.stringify(body !== undefined ? body : {}) : (body || "");

            return {
                url: localVarUrlObj.pathname + localVarUrlObj.search + localVarUrlObj.hash,
                options: localVarRequestOptions,
            };
        },

        /**
         * @summary 新增电池信息
         * @param {BatteryInfoInput} [body]
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         */
        apiBatteryInfoAddPost: async (body?: BatteryInfoInput, options: AxiosRequestConfig = {}): Promise<RequestArgs> => {
            const localVarPath = `/api/BatteryInfo/add`;
            const localVarUrlObj = new URL(localVarPath, 'https://example.com');
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions: AxiosRequestConfig = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            if (configuration && configuration.accessToken) {
                const accessToken = typeof configuration.accessToken === 'function'
                    ? await configuration.accessToken()
                    : await configuration.accessToken;
                localVarHeaderParameter["Authorization"] = "Bearer " + accessToken;
            }

            localVarHeaderParameter['Content-Type'] = 'application/json-patch+json';

            const query = new URLSearchParams(localVarUrlObj.search);
            for (const key in localVarQueryParameter) {
                query.set(key, localVarQueryParameter[key]);
            }
            for (const key in options.params) {
                query.set(key, options.params[key]);
            }
            localVarUrlObj.search = (new URLSearchParams(query)).toString();
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            const needsSerialization = (typeof body !== "string") || localVarRequestOptions.headers['Content-Type'] === 'application/json';
            localVarRequestOptions.data = needsSerialization ? JSON.stringify(body !== undefined ? body : {}) : (body || "");

            return {
                url: localVarUrlObj.pathname + localVarUrlObj.search + localVarUrlObj.hash,
                options: localVarRequestOptions,
            };
        },

        /**
         * @summary 删除电池信息
         * @param {number[]} [body] id列表
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         */
        apiBatteryInfoDeleteByIdsPost: async (body?: number[], options: AxiosRequestConfig = {}): Promise<RequestArgs> => {
            const localVarPath = `/api/BatteryInfo/deleteByIds`;
            const localVarUrlObj = new URL(localVarPath, 'https://example.com');
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions: AxiosRequestConfig = { method: 'POST', ...baseOptions, ...options };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            if (configuration && configuration.accessToken) {
                const accessToken = typeof configuration.accessToken === 'function'
                    ? await configuration.accessToken()
                    : await configuration.accessToken;
                localVarHeaderParameter["Authorization"] = "Bearer " + accessToken;
            }

            localVarHeaderParameter['Content-Type'] = 'application/json-patch+json';

            const query = new URLSearchParams(localVarUrlObj.search);
            for (const key in localVarQueryParameter) {
                query.set(key, localVarQueryParameter[key]);
            }
            for (const key in options.params) {
                query.set(key, options.params[key]);
            }
            localVarUrlObj.search = (new URLSearchParams(query)).toString();
            let headersFromBaseOptions = baseOptions && baseOptions.headers ? baseOptions.headers : {};
            localVarRequestOptions.headers = { ...localVarHeaderParameter, ...headersFromBaseOptions, ...options.headers };
            const needsSerialization = (typeof body !== "string") || localVarRequestOptions.headers['Content-Type'] === 'application/json';
            localVarRequestOptions.data = needsSerialization ? JSON.stringify(body !== undefined ? body : {}) : (body || "");

            return {
                url: localVarUrlObj.pathname + localVarUrlObj.search + localVarUrlObj.hash,
                options: localVarRequestOptions,
            };
        },
    };
};

export const SysBatteryInfoApiFp = function (configuration?: Configuration) {
    return {
        async apiBatteryInfoGetBatteryInfoPost(body?: BatteryInfoPageInput, options?: AxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => Promise<AxiosResponse<any>>> {
            const localVarAxiosArgs = await SysBatteryInfoApiAxiosParamCreator(configuration).apiBatteryInfoGetBatteryInfoPost(body, options);
            return (axios: AxiosInstance = globalAxios, basePath: string = BASE_PATH) => {
                const axiosRequestArgs: AxiosRequestConfig = { ...localVarAxiosArgs.options, url: basePath + localVarAxiosArgs.url };
                return axios.request(axiosRequestArgs);
            };
        },

        async apiBatteryInfoUpdateBatteryInfoPost(body?: BatteryInfoInput, options?: AxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => Promise<AxiosResponse<any>>> {
            const localVarAxiosArgs = await SysBatteryInfoApiAxiosParamCreator(configuration).apiBatteryInfoUpdateBatteryInfoPost(body, options);
            return (axios: AxiosInstance = globalAxios, basePath: string = BASE_PATH) => {
                const axiosRequestArgs: AxiosRequestConfig = { ...localVarAxiosArgs.options, url: basePath + localVarAxiosArgs.url };
                return axios.request(axiosRequestArgs);
            };
        },

        async apiBatteryInfoAddPost(body?: BatteryInfoInput, options?: AxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => Promise<AxiosResponse<any>>> {
            const localVarAxiosArgs = await SysBatteryInfoApiAxiosParamCreator(configuration).apiBatteryInfoAddPost(body, options);
            return (axios: AxiosInstance = globalAxios, basePath: string = BASE_PATH) => {
                const axiosRequestArgs: AxiosRequestConfig = { ...localVarAxiosArgs.options, url: basePath + localVarAxiosArgs.url };
                return axios.request(axiosRequestArgs);
            };
        },

        async apiBatteryInfoDeleteByIdsPost(body?: number[], options?: AxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => Promise<AxiosResponse<any>>> {
            const localVarAxiosArgs = await SysBatteryInfoApiAxiosParamCreator(configuration).apiBatteryInfoDeleteByIdsPost(body, options);
            return (axios: AxiosInstance = globalAxios, basePath: string = BASE_PATH) => {
                const axiosRequestArgs: AxiosRequestConfig = { ...localVarAxiosArgs.options, url: basePath + localVarAxiosArgs.url };
                return axios.request(axiosRequestArgs);
            };
        },
    };
};

export const SysBatteryInfoApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    return {
        async apiBatteryInfoGetBatteryInfoPost(body?: BatteryInfoPageInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
            return SysBatteryInfoApiFp(configuration).apiBatteryInfoGetBatteryInfoPost(body, options).then((request) => request(axios, basePath));
        },

        async apiBatteryInfoUpdateBatteryInfoPost(body?: BatteryInfoInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
            return SysBatteryInfoApiFp(configuration).apiBatteryInfoUpdateBatteryInfoPost(body, options).then((request) => request(axios, basePath));
        },

        async apiBatteryInfoAddPost(body?: BatteryInfoInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
            return SysBatteryInfoApiFp(configuration).apiBatteryInfoAddPost(body, options).then((request) => request(axios, basePath));
        },

        async apiBatteryInfoDeleteByIdsPost(body?: number[], options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
            return SysBatteryInfoApiFp(configuration).apiBatteryInfoDeleteByIdsPost(body, options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * SysBatteryInfoApi
 * @export
 * @class SysBatteryInfoApi
 * @extends {BaseAPI}
 */
export class SysBatteryInfoApi extends BaseAPI {
    public async apiBatteryInfoGetBatteryInfoPost(body?: BatteryInfoPageInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
        return SysBatteryInfoApiFp(this.configuration).apiBatteryInfoGetBatteryInfoPost(body, options).then((request) => request(this.axios, this.basePath));
    }

    public async apiBatteryInfoUpdateBatteryInfoPost(body?: BatteryInfoInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
        return SysBatteryInfoApiFp(this.configuration).apiBatteryInfoUpdateBatteryInfoPost(body, options).then((request) => request(this.axios, this.basePath));
    }

    public async apiBatteryInfoAddPost(body?: BatteryInfoInput, options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
        return SysBatteryInfoApiFp(this.configuration).apiBatteryInfoAddPost(body, options).then((request) => request(this.axios, this.basePath));
    }

    public async apiBatteryInfoDeleteByIdsPost(body?: number[], options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
        return SysBatteryInfoApiFp(this.configuration).apiBatteryInfoDeleteByIdsPost(body, options).then((request) => request(this.axios, this.basePath));
    }
}
