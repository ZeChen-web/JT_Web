/* tslint:disable */
/* eslint-disable */
/**
 * 电池型号信息
 *
 * OpenAPI spec version: 1.0.0
 *
 * NOTE: This file is manually created to match the backend BatteryInfoController.
 */

/**
 * 电池信息分页查询请求
 *
 * @export
 * @interface BatteryInfoPageInput
 */
export interface BatteryInfoPageInput {
    /**
     * 当前页码
     *
     * @type {number}
     * @memberof BatteryInfoPageInput
     */
    pageNum?: number;

    /**
     * 页码容量
     *
     * @type {number}
     * @memberof BatteryInfoPageInput
     */
    pageSize?: number;

    /**
     * 电池编码
     *
     * @type {string}
     * @memberof BatteryInfoPageInput
     */
    batteryNo?: string | null;

    /**
     * 电池型号 0:电池型号单一;76:电池容量76;
     *
     * @type {number}
     * @memberof BatteryInfoPageInput
     */
    batteryModel?: number | null;
}

/**
 * 电池信息新增/修改请求
 *
 * @export
 * @interface BatteryInfoInput
 */
export interface BatteryInfoInput {
    /**
     * id (修改时必填)
     *
     * @type {number}
     * @memberof BatteryInfoInput
     */
    id?: number;

    /**
     * 电池编码
     *
     * @type {string}
     * @memberof BatteryInfoInput
     */
    batteryNo?: string | null;

    /**
     * 电池型号 0:电池型号单一;76:电池容量276;
     *
     * @type {number}
     * @memberof BatteryInfoInput
     */
    batteryModel?: number | null;
}

/**
 * 电池信息响应
 *
 * @export
 * @interface BatteryInfoOutput
 */
export interface BatteryInfoOutput {
    /**
     * id
     *
     * @type {number}
     * @memberof BatteryInfoOutput
     */
    id?: number;

    /**
     * 电池编码
     *
     * @type {string}
     * @memberof BatteryInfoOutput
     */
    batteryNo?: string | null;

    /**
     * 电池型号 0:电池型号单一;76:电池容量76;
     *
     * @type {number}
     * @memberof BatteryInfoOutput
     */
    batteryModel?: number;

    /**
     * 创建时间
     *
     * @type {string}
     * @memberof BatteryInfoOutput
     */
    createdTime?: string | null;

    /**
     * 更新时间
     *
     * @type {string}
     * @memberof BatteryInfoOutput
     */
    updatedTime?: string | null;
}
