/* tslint:disable */
/* eslint-disable */
/**
 * 车辆信息
 *
 * OpenAPI spec version: 1.0.0
 *
 * NOTE: This file is manually created to match the backend CarInfoController.
 */

/**
 * 车辆信息分页查询请求
 *
 * @export
 * @interface CarInfoPageInput
 */
export interface CarInfoPageInput {
    /**
     * 当前页码
     *
     * @type {number}
     * @memberof CarInfoPageInput
     */
    pageNum?: number;

    /**
     * 页码容量
     *
     * @type {number}
     * @memberof CarInfoPageInput
     */
    pageSize?: number;

    /**
     * 车辆VIN
     *
     * @type {string}
     * @memberof CarInfoPageInput
     */
    vehicleVin?: string | null;

    /**
     * 车牌号
     *
     * @type {string}
     * @memberof CarInfoPageInput
     */
    vehicleNo?: string | null;

    /**
     * 状态 0:正常 1:黑名单
     *
     * @type {number}
     * @memberof CarInfoPageInput
     */
    status?: number | null;

    /**
     * 开始时间
     *
     * @type {string}
     * @memberof CarInfoPageInput
     */
    beginTime?: string | null;

    /**
     * 结束时间
     *
     * @type {string}
     * @memberof CarInfoPageInput
     */
    endTime?: string | null;
}

/**
 * 车辆信息新增请求
 *
 * @export
 * @interface AddCarInfoInput
 */
export interface AddCarInfoInput {
    /**
     * 车辆VIN
     *
     * @type {string}
     * @memberof AddCarInfoInput
     */
    vehicleVin?: string | null;

    /**
     * 车牌号
     *
     * @type {string}
     * @memberof AddCarInfoInput
     */
    vehicleNo?: string | null;

    /**
     * 电池容量
     *
     * @type {string}
     * @memberof AddCarInfoInput
     */
    batteryCapacity?: string | null;

    /**
     * 车辆MAC
     *
     * @type {string}
     * @memberof AddCarInfoInput
     */
    vehicleMac?: string | null;

    /**
     * 状态 0:正常 1:黑名单
     *
     * @type {number}
     * @memberof AddCarInfoInput
     */
    status?: number | null;

    /**
     * 电池编码
     *
     * @type {string}
     * @memberof AddCarInfoInput
     */
    batteryNo?: string | null;

    /**
     * 车辆型号
     *
     * @type {string}
     * @memberof AddCarInfoInput
     */
    carModel?: string | null;
}

/**
 * 车辆信息修改请求 (继承新增请求 + id)
 *
 * @export
 * @interface UpdateCarInfoInput
 * @extends {AddCarInfoInput}
 */
export interface UpdateCarInfoInput extends AddCarInfoInput {
    /**
     * id
     *
     * @type {number}
     * @memberof UpdateCarInfoInput
     */
    id: number;
}

/**
 * 车辆信息响应
 *
 * @export
 * @interface CarInfoOutput
 */
export interface CarInfoOutput {
    /**
     * id
     *
     * @type {number}
     * @memberof CarInfoOutput
     */
    id?: number;

    /**
     * 状态 0:正常 1:黑名单
     *
     * @type {number}
     * @memberof CarInfoOutput
     */
    status?: number;

    /**
     * 电池容量
     *
     * @type {string}
     * @memberof CarInfoOutput
     */
    batteryCapacity?: string | null;

    /**
     * 车牌号
     *
     * @type {string}
     * @memberof CarInfoOutput
     */
    vehicleNo?: string | null;

    /**
     * 车辆VIN
     *
     * @type {string}
     * @memberof CarInfoOutput
     */
    vehicleVin?: string | null;

    /**
     * 车辆MAC
     *
     * @type {string}
     * @memberof CarInfoOutput
     */
    vehicleMac?: string | null;

    /**
     * 电池编码
     *
     * @type {string}
     * @memberof CarInfoOutput
     */
    batteryNo?: string | null;

    /**
     * 车辆型号
     *
     * @type {string}
     * @memberof CarInfoOutput
     */
    carModel?: string | null;

    /**
     * 创建人
     *
     * @type {string}
     * @memberof CarInfoOutput
     */
    createdBy?: string | null;

    /**
     * 创建时间
     *
     * @type {string}
     * @memberof CarInfoOutput
     */
    createdTime?: string | null;

    /**
     * 更新时间
     *
     * @type {string}
     * @memberof CarInfoOutput
     */
    updatedTime?: string | null;
}
