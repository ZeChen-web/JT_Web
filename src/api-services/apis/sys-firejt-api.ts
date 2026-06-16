/* tslint:disable */
/* eslint-disable */
/**
 * 消防监控 API
 * 手动添加，用于获取消防设备状态和回路状态
 *
 * OpenAPI spec version: 1.0.0
 */

import globalAxios, { AxiosResponse, AxiosInstance, AxiosRequestConfig } from 'axios';
import { Configuration } from '../configuration';
import { BASE_PATH, COLLECTION_FORMATS, RequestArgs, BaseAPI, RequiredError } from '../base';

/**
 * SysFireJtApi - axios parameter creator
 * @export
 */
export const SysFireJtApiAxiosParamCreator = function (configuration?: Configuration) {
    return {
        /**
         * @summary 获取消防设备状态和回路状态
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         */
        apiFireJtGetDeviceStatusGet: async (options: AxiosRequestConfig = {}): Promise<RequestArgs> => {
            const localVarPath = `/api/FireJt/GetDeviceStatus`;
            const localVarUrlObj = new URL(localVarPath, 'https://example.com');
            let baseOptions;
            if (configuration) {
                baseOptions = configuration.baseOptions;
            }
            const localVarRequestOptions: AxiosRequestConfig = { method: 'GET', ...baseOptions, ...options };
            const localVarHeaderParameter = {} as any;
            const localVarQueryParameter = {} as any;

            // authentication Bearer required
            if (configuration && configuration.accessToken) {
                const accessToken = typeof configuration.accessToken === 'function'
                    ? await configuration.accessToken()
                    : await configuration.accessToken;
                localVarHeaderParameter["Authorization"] = "Bearer " + accessToken;
            }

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

            return {
                url: localVarUrlObj.pathname + localVarUrlObj.search + localVarUrlObj.hash,
                options: localVarRequestOptions,
            };
        },
    };
};

export const SysFireJtApiFp = function (configuration?: Configuration) {
    return {
        /**
         * @summary 获取消防设备状态和回路状态
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         */
        async apiFireJtGetDeviceStatusGet(options?: AxiosRequestConfig): Promise<(axios?: AxiosInstance, basePath?: string) => Promise<AxiosResponse<any>>> {
            const localVarAxiosArgs = await SysFireJtApiAxiosParamCreator(configuration).apiFireJtGetDeviceStatusGet(options);
            return (axios: AxiosInstance = globalAxios, basePath: string = BASE_PATH) => {
                const axiosRequestArgs: AxiosRequestConfig = { ...localVarAxiosArgs.options, url: basePath + localVarAxiosArgs.url };
                return axios.request(axiosRequestArgs);
            };
        },
    };
};

export const SysFireJtApiFactory = function (configuration?: Configuration, basePath?: string, axios?: AxiosInstance) {
    return {
        /**
         * @summary 获取消防设备状态和回路状态
         * @param {*} [options] Override http request option.
         * @throws {RequiredError}
         */
        async apiFireJtGetDeviceStatusGet(options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
            return SysFireJtApiFp(configuration).apiFireJtGetDeviceStatusGet(options).then((request) => request(axios, basePath));
        },
    };
};

/**
 * SysFireJtApi - object-oriented interface
 * @export
 * @class SysFireJtApi
 * @extends {BaseAPI}
 */
export class SysFireJtApi extends BaseAPI {
    /**
     * @summary 获取消防设备状态和回路状态
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SysFireJtApi
     */
    public async apiFireJtGetDeviceStatusGet(options?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
        return SysFireJtApiFp(this.configuration).apiFireJtGetDeviceStatusGet(options).then((request) => request(this.axios, this.basePath));
    }
}
