<template>
	<div class="content">
		<div class="title_header">
			<div class="left_tit">
				<span></span>
				<span style="font-family: UnidreamLED">BATTER SWAP MONITOR</span>
			</div>
			<div class="right_info">
				<div class="bot_item">
					<el-card v-loading="isloading_car_lock" element-loading-text="操作中...">
						<el-popconfirm title="确定要设置自动启动吗？" @confirm="isAutoStart">
							<template #reference>
								<el-button class="btn_swap" :disabled="swapInitiateMode == 1">自动启动</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置手动启动吗？" @confirm="isManuallyStart">
							<template #reference>
								<el-button class="btn_swap" :disabled="swapInitiateMode == 2">手动启动</el-button>
							</template>
						</el-popconfirm>
					</el-card>
					<el-card>
						<el-button class="btn_swap" style="background: #1fcfd5; color: #fff" @click="dialogFormVisible_charg = true">手动鉴权</el-button>
					</el-card>
					<el-card v-loading="loading_operation" element-loading-text="操作中...">
						<el-popover placement="top" trigger="click">
							<template #reference>
								<el-button class="btn_swap" style="background: #e2ac47; color: #fff">人工操作</el-button>
							</template>
							<div class="flex_center">
								<h4>请选择操作</h4>
								<div style="margin-top: 10px">
									<el-button type="info" @click="per_dialog_open(2)">人工换电取消</el-button>
									<el-button type="success" style="margin-left: unset; margin-top: 5px" v-if="SwapPlcSucc" @click="per_dialog_open(1)">人工换电成功</el-button>
								</div>
							</div>
						</el-popover>
					</el-card>
					<!-- <el-popconfirm title="确定要锁清零吗？" @confirm="FaultRemove">
						<template #reference>
							<el-button class="btn_swap" style="background: #1fcfd5; color: #fff">人工断蓝牙</el-button>
						</template>
					</el-popconfirm> -->
					<el-card v-loading="loading_car_lock" element-loading-text="操作中...">
						<el-button class="btn_swap" style="background: #332424; color: #fff" @click="open_dialog('车辆上锁')">车辆上锁</el-button>

						<el-button class="btn_swap" style="background: #1fcfd5; color: #fff" @click="open_dialog('车辆解锁')">车辆解锁</el-button>
					</el-card>
					<el-card v-loading="isloading_car_lock" element-loading-text="操作中...">
						<el-popconfirm title="确定要设置上锁成功吗？" @confirm="isConfirmLockSucc">
							<template #reference>
								<el-button class="btn_swap" style="background: #332424; color: #fff">确认上锁成功</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置解锁成功吗？" @confirm="isConfirmUnLockSucc">
							<template #reference>
								<el-button class="btn_swap" style="background: #1fcfd5; color: #fff">确认解锁成功</el-button>
							</template>
						</el-popconfirm>
					</el-card>
					<el-card>
						<el-popconfirm title="确定要设置手动换电吗？" @confirm="handlemovement">
							<template #reference>
								<el-button class="btn_swap" :disabled="isbatter_btn == 2">手动换电</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置自动换电吗？" @confirm="handleautobtn">
							<template #reference>
								<el-button class="btn_swap" :disabled="isbatter_btn == 1">自动换电</el-button>
							</template>
						</el-popconfirm>
					</el-card>
					<el-card>
						<el-popconfirm title="确定要设置本地换电吗？" @confirm="handlelocalset(1)">
							<template #reference>
								<el-button class="btn_swap" :disabled="issetstatus_loc_re == 1">本地换电</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置远程换电吗？" @confirm="handlelocalset(2)">
							<template #reference>
								<el-button class="btn_swap" :disabled="issetstatus_loc_re == 2">远程换电</el-button>
							</template>
						</el-popconfirm>
					</el-card>
				</div>
			</div>
		</div>
		<el-row :gutter="10" class="bot_maininfo">
			<el-col :span="4">
				<div class="left_order">
					<div class="first_title">订单数据 / DATA</div>
					<div class="swapper_order">
						<div>
							<span>换电订单号:</span>
							<span style="word-break: break-all">{{ mStationSwapTruckField != null ? mStationSwapTruckField.orderNo : '--' }}</span>
						</div>

						<div>
							<span>车辆VIN码:</span>
							<span>{{ mStationSwapTruckField != null ? mStationSwapTruckField.velVin : '--' }}</span>
						</div>
						<!-- <div>
							<span>车辆MAC地址:</span>
							<span>{{ mStationSwapTruckField != null ? mStationSwapTruckField.velMac : '--' }}</span>
						</div> -->
						<div>
							<span>车型:</span>
							<span>{{ mStationSwapTruckField != null ? mStationSwapTruckField.velType : '--' }}</span>
						</div>
						<div>
							<span>车牌号:</span>
							<span>{{ mStationSwapTruckField != null ? mStationSwapTruckField.velNo : '--' }}</span>
						</div>
						<!-- <div>
							<span>电池SN码:</span>
							<span>{{ mStationTBoxRealDataField != null ? mStationTBoxRealDataField.f_battery_no : '--' }}</span>
						</div>
						<div>
							<span>电池SOC:</span>
							<span>{{ mStationTBoxRealDataField != null ? mStationTBoxRealDataField.f_battery_soc : '--' }}</span>
						</div> -->
					</div>
				</div>
			</el-col>
			<el-col :span="20">
				<div class="right_status">
					<div class="first_power">
						<div class="bleth_status">
							<div>
								<div class="content_status">
									<span>换电车辆连接状态</span>
									<div class="public_flex fouth_south">
										<span :class="boxConnectFlag ? 'blue_tooth_class' : ''">连接</span>
										<span :class="boxConnectFlag == false ? 'blue_tooth_class' : ''">未连接</span>
									</div>
								</div>
							</div>
							<div>
								<div class="content_status">
									<span>PLC模式</span>
									<div class="public_flex fouth_south">
										<span :class="modelState == 1010 ? 'blue_tooth_class' : ''">自动</span>
										<span :class="modelState == 1000 ? 'blue_tooth_class' : ''">手动</span>
										<span :class="modelState == 0 ? 'blue_tooth_class' : ''">无效</span>
									</div>
								</div>
							</div>
						</div>
						<div class="bleth_status">
							<div>
								<div class="content_status">
									<span>钥匙状态</span>
									<div class="public_flex fouth_south">
										<span :class="keyStatus == 2 ? 'blue_tooth_class' : ''">ON</span>
										<span :class="keyStatus == 1 ? 'blue_tooth_class' : ''">ACC</span>
										<span :class="keyStatus == 0 ? 'blue_tooth_class' : ''">OFF</span>
									</div>
								</div>
							</div>
							<div>
								<div class="content_status">
									<span>锁止状态</span>
									<div class="public_flex fouth_south">
										<span :class="lockStatus == 2 ? 'blue_tooth_class' : ''">上锁</span>
										<span :class="lockStatus == 1 ? 'blue_tooth_class' : ''">解锁</span>
									</div>
								</div>
							</div>
						</div>
						<div class="bleth_status">
							<div>
								<div class="content_status">
									<span>云站连接状态</span>
									<div class="public_flex">
										<span :class="cloudIsConnected ? 'blue_tooth_class' : ''">连接</span>
										<span :class="cloudIsConnected == false ? 'blue_tooth_class' : ''">断开</span>
									</div>
								</div>
							</div>
							<div>
								<div class="content_status" style="flex: 1">
									<span>营业状态</span>
									<div class="public_flex fouth_south">
										<span :class="go_status == '1' ? 'blue_tooth_class' : ''">营业</span>
										<span :class="go_status == '3' ? 'blue_tooth_class' : ''">维护</span>
										<span :class="go_status == '2' ? 'blue_tooth_class' : ''">歇业</span>
										<span :class="go_status == '4' ? 'blue_tooth_class' : ''">暂停</span>
									</div>
								</div>
							</div>
						</div>

						<!-- <div class="bleth_status">
							<div>
								<div class="content_status">
									<span>车辆档位</span>
									<div class="public_flex fouth_south">
										<span :class="gear < 0 ? 'blue_tooth_class' : ''">倒档</span>
										<span :class="gear == 0 ? 'blue_tooth_class' : ''">空档</span>
										<span :class="gear > 0 ? 'blue_tooth_class' : ''">前进</span>
									</div>
								</div>
							</div>
							<div>
								<div class="content_status">
									<span>刹车状态</span>
									<div class="public_flex fouth_south">
										<span :class="break_status == 0 ? 'blue_tooth_class' : ''">未拉手刹</span>
										<span :class="break_status == 1 ? 'blue_tooth_class' : ''">已拉手刹</span>
									</div>
								</div>
							</div>
						</div> -->

						<div class="bleth_status">
							<div>
								<div class="content_status">
									<span>遥本控状态</span>
									<div class="public_flex fouth_south">
										<span :class="modelState == 1010 ? 'blue_tooth_class' : ''">远程控制</span>
										<span :class="modelState == 1000 ? 'blue_tooth_class' : ''">本地控制</span>
										<span :class="modelState == 0 ? 'blue_tooth_class' : ''">无效</span>
									</div>
								</div>
							</div>
							<div></div>
						</div>

						<div class="batter_nums">
							<div>
								<span>电池总数</span>
								<span>{{ batteryInfo.batteryTotalCount }}</span>
							</div>
							<div>
								<span>可用换电电池数</span>
								<span>{{ batteryInfo.usingSwapBatteryCount }}</span>
							</div>
						</div>

						<div class="batter_nums">
							<div>
								<span>站外灯</span>
								<div class="power_three public_flex">
									<el-popconfirm title="确定要设置站外灯为红色吗？" @confirm="handlelamp(1020)">
										<template #reference>
											<span style="cursor: pointer" :class="stationInLampSts == 1020 ? 'lamp_red' : ''"></span>
										</template>
									</el-popconfirm>
									<el-popconfirm title="确定要设置站外灯为黄色吗？" @confirm="handlelamp(1040)">
										<template #reference>
											<span style="cursor: pointer" :class="stationInLampSts == 1040 ? 'lamp_yellow' : ''"></span>
										</template>
									</el-popconfirm>
									<el-popconfirm title="确定要设置站外灯为绿色吗？" @confirm="handlelamp(1000)">
										<template #reference>
											<span style="cursor: pointer" :class="stationInLampSts == 1000 ? 'lamp_green' : ''"></span>
										</template>
									</el-popconfirm>
								</div>
							</div>
							<div></div>
						</div>
					</div>
					<div class="step_status public_flex">
						<div class="over_dis public_flex" id="over_dis">
							<div class="public_flex">
								<div v-for="(item, index) in steps_list" :key="item.status" class="item_demosteps">
									<div :class="item.status == 0 ? 'last_swap' : 'last_swap check_steps'" v-if="index == 0">
										<!-- <i :class="item.icon"></i> -->
										<span>{{ item.stepName }}</span>
									</div>
									<div :class="item.status == 0 ? 'last_swap' : 'first_swap check_steps'" v-else-if="index == steps_list.length - 1">
										<!-- <i :class="item.icon"></i> -->
										<span>{{ item.stepName }}</span>
									</div>
									<div :class="item.status == 0 ? 'item_sweps' : 'last_swap check_steps'" v-else>
										<!-- <i :class="item.icon"></i> -->
										<span>{{ item.stepName }}</span>
									</div>
									<img :src="item.status == 0 ? arrow_false : arrow_true" style="width: 24px" v-if="index != steps_list.length - 1" alt="" />
								</div>
							</div>
						</div>
					</div>
					<div class="table_info" id="bot_content">
						<div class="content_list">
							<div v-for="(item, index) in content_list" :key="index">
								<span>{{ item.name }}</span>
								<span>{{ item.time }}</span>
							</div>
						</div>
					</div>
				</div>
			</el-col>
		</el-row>

		<!--  -->
		<el-dialog v-model="dialogFormVisible" :title="dialog_title" width="500">
			<el-form :model="form_car" ref="ruleFormRef">
				<el-form-item label="车辆编号" prop="carno" :rules="[{ required: true, message: '不能为空', trigger: 'change' }]">
					<el-select v-model="form_car.carno" placeholder="请选择" clearable>
						<!-- <el-option label="1" value="1" :key="index" /> -->
						<el-option :label="item.carNo" :value="item.carNo" v-for="(item, index) in car_list" :key="index" />
					</el-select>
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="reset_dialog">取消</el-button>
					<el-button type="primary" @click="submit_dialog"> 确认 </el-button>
				</div>
			</template>
		</el-dialog>

		<el-dialog v-model="dialogFormVisible_charg" title="选择充电机" width="500">
			<el-form :model="form_charg" ref="ruleFormRef_charg">
				<el-form-item label="充电机编号" prop="code" :rules="[{ required: true, message: '不能为空', trigger: 'change' }]">
					<el-select v-model="form_charg.code" placeholder="请选择" clearable>
						<el-option :label="item" :value="item" v-for="(item, index) in charg_list" :key="index" />
					</el-select>
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="reset_dialog_charg">取消</el-button>
					<el-button type="primary" @click="submit_dialog_charg"> 确认 </el-button>
				</div>
			</template>
		</el-dialog>

		<el-dialog v-model="dialogFormVisible_personnel" title="人工操作" width="500">
			<el-form :model="per_form" ref="per_ruleform" label-width="auto">
				<el-form-item label="操作人：" prop="operator" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
					<el-input v-model="per_form.operator" autocomplete="off" />
				</el-form-item>
				<el-form-item label="操作原因：" prop="reason" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
					<el-input v-model="per_form.reason" type="textarea" autocomplete="off" />
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="dialogFormVisible_personnel = false">取消</el-button>
					<el-button type="primary" @click="submit_dialog_per"> 确认 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { SysMonitorApi, SysChargeMonitorApi } from '/@/api-services/api';
import { ElMessageBox, ElMessage } from 'element-plus';

import { onMounted, reactive, ref, onBeforeUnmount } from 'vue';
import { storeToRefs } from 'pinia';
import { swappingInfo } from '/@/stores/swapping';
import arrow_true from '/@/assets/imgs/arrow_true.png';
import arrow_false from '/@/assets/imgs/arrow_false.png';
const storesswappingInfo = swappingInfo();
const { wind_content_list } = storeToRefs(storesswappingInfo);

const isbatter_btn = ref(1);
const issetstatus_loc_re = ref(1);
const isgetswapway = ref(1);
const keyStatus = ref(1);
const lockStatus = ref(1);
const boxConnectFlag = ref(false);
const cloudIsConnected = ref(false);
const dialogFormVisible = ref(false);
const dialogFormVisible_charg = ref(false);
const dialogFormVisible_personnel = ref(false);
const loading_operation = ref(false);
const loading_car_lock = ref(false);
const isloading_car_lock = ref(false);
const form_car = ref({
	carno: undefined,
});
const form_charg = ref({
	code: undefined,
});
const per_form = ref({
	operator: undefined,
	reason: undefined,
	type: undefined,
});
const dialog_title = ref('车辆上锁');
const mStationSwapTruckField = ref(null);
const mStationTBoxRealDataField = ref(null);
const batteryInfo = ref({
	batteryTotalCount: 0,
	usingSwapBatteryCount: 0,
});
const stationInLampSts = ref(0);
const modelState = ref(0);
// const gear = ref(0);
// const break_status = ref(0);
const controlModel = ref(0);
const go_status = ref(1);
const swapInitiateMode = ref(1);
const stateInfo = ref(null);
const steps_list = ref([]);
const content_list = ref([]);
const car_list = ref([]);
const charg_list = ref([]);
const timer = ref(null);
onMounted(async () => {
	load();
	handle_GetStationSwapModel();
	handle_apiSwapPlcSuccGet();
	handle_SwapMonitorData();
	handle_GetDeviceState();
	timer.value = setInterval(() => {
		handle_SwapMonitorData();
		handle_GetDeviceState();
		handle_apiSwapPlcSuccGet();
	}, 4000);
	// console.log(wind_content_list.value, '---');
	handle_car_list();
	handle_charg_List();
});
onBeforeUnmount(() => {
	clearInterval(timer.value);
	timer.value = null;
});

const isAutoStart = async () => {
	const response = await getAPI(SysMonitorApi).apiAutoInitiatePost();
	// console.log(response, '---');
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
	handle_GetStationSwapModel()
};

const isManuallyStart = async () => {
	const response = await getAPI(SysMonitorApi).apiManualInitiatePost();
	// console.log(response, '---');
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
	handle_GetStationSwapModel()
};

const handle_GetDeviceState = async () => {
	const response = await getAPI(SysMonitorApi).apiGetDeviceStatePost();
	cloudIsConnected.value = response.data?.data.cloudConnectFlag;
	boxConnectFlag.value = response.data?.data.boxConnectFlag;
};

const per_dialog_open = async (data) => {
	dialogFormVisible_personnel.value = true;
	per_form.value.type = data;
};
const SwapPlcSucc = ref(false);

const handle_apiSwapPlcSuccGet = async () => {
	const response = await getAPI(SysMonitorApi).apiSwapPlcSuccGet();
	SwapPlcSucc.value = response.data?.data;
};

const handle_charg_List = async () => {
	const response = await getAPI(SysChargeMonitorApi).apiGetChargerCodeListGET();
	charg_list.value = response.data?.data;
};

const handle_car_list = async () => {
	const response = await getAPI(SysMonitorApi).apiGetCarListGet();
	car_list.value = response.data?.data;
};
const open_dialog = async (title) => {
	dialog_title.value = title;
	dialogFormVisible.value = true;
};
const reset_dialog = async () => {
	form_car.value.carno = undefined;
	dialogFormVisible.value = false;
};
const reset_dialog_charg = async () => {
	form_charg.value.code = undefined;
	dialogFormVisible_charg.value = false;
};
const ruleFormRef = ref(null);

const submit_dialog = async () => {
	ruleFormRef.value.validate(async (valid) => {
		if (!valid) return;
		if (dialog_title.value == '车辆上锁') {
			handle_LockCar();
		} else {
			handle_UnLockCar();
		}
	});
};

const ruleFormRef_charg = ref(null);

const submit_dialog_charg = async () => {
	ruleFormRef_charg.value.validate(async (valid) => {
		if (!valid) return;
		const response = await getAPI(SysChargeMonitorApi).apiChargerSendAuthGet(form_charg.value.code);
		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error(response.data.msg);
		}
		reset_dialog_charg();
	});
};

const per_ruleform = ref(null);

const submit_dialog_per = async () => {
	per_ruleform.value.validate(async (valid) => {
		if (!valid) return;
		loading_operation.value = true;
		dialogFormVisible_personnel.value = false;
		const response = await getAPI(SysMonitorApi).apiManualOperateSwapPost(per_form.value);
		// console.log(response, 'response');

		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error(response.data.msg);
		}
		loading_operation.value = false;
	});
};
const isConfirmLockSucc = async () => {
	isloading_car_lock.value = true;
	const response = await getAPI(SysMonitorApi).apiConfirmLockSuccGet();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
	isloading_car_lock.value = false;
};

const isConfirmUnLockSucc = async () => {
	isloading_car_lock.value = true;
	const response = await getAPI(SysMonitorApi).apiConfirmUnLockSuccGet();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
	isloading_car_lock.value = false;
};

// 车辆上锁
const handle_LockCar = async () => {
	loading_car_lock.value = true;
	dialogFormVisible.value = false;
	const response = await getAPI(SysMonitorApi).apiLockCarPost(form_car.value.carno);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
	loading_car_lock.value = false;
	reset_dialog();
};
// 车辆解锁
const handle_UnLockCar = async () => {
	loading_car_lock.value = true;
	dialogFormVisible.value = false;
	const response = await getAPI(SysMonitorApi).apiUnLockCarPost(form_car.value.carno);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
	reset_dialog();
};
const swapping_status = async (data) => {
	if (mStationSwapTruckField != null) {
		let swapNo = mStationSwapTruckField.value.orderNo;
		let status = data;
		const response = await getAPI(SysMonitorApi).apiManualSwapStatusPost(swapNo, status);
		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error('操作失败');
		}
	} else {
		ElMessage.error('当前无换电操作');
	}

	// console.log(response, 'response');
};
const repeart_menu = async () => {
	const response = await getAPI(SysMonitorApi).apiSwapResetPost();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
};
const FaultRemove = async () => {
	const response = await getAPI(SysMonitorApi).apiLockResetPost();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
};
const handlemovement = async () => {
	const response = await getAPI(SysMonitorApi).apiManualSwappingPost();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_GetStationSwapModel();
};
const handleautobtn = async () => {
	const response = await getAPI(SysMonitorApi).apiAutoSwappingPost();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_GetStationSwapModel();
};
const handlelocalset = async (data) => {
	const response = await getAPI(SysMonitorApi).apiSetSwapModelPost(data);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_GetStationSwapModel();
};
const handle_GetStationSwapModel = async () => {
	const response = await getAPI(SysMonitorApi).apiGetStationSwapModelPost();
	issetstatus_loc_re.value = response.data?.data.stationModel;
	isbatter_btn.value = response.data?.data.stationWay;
	go_status.value = response.data?.data.stationStatus;
	swapInitiateMode.value = response.data?.data.swapInitiateMode;
};
const handleremoteset = async () => {
	let data = isgetswapway.value;
	const response = await getAPI(SysMonitorApi).apiSetSwapWayPost(data);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_GetStationSwapModel();
};

const handle_SetIsMonitoreEPBWork = () => {};
const getanimation = (data) => {
	if (data != null) {
		let f_station_in_lamp_sts = data.f_station_in_lamp_sts;
	}
};
const handlelamp = async (data) => {
	let lampCmd = data;
	const response = await getAPI(SysMonitorApi).apiOperateOutstationLampPost(lampCmd);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
};

const handle_SwapMonitorData = async () => {
	const response = await getAPI(SysMonitorApi).apiGetSwapMonitorDataGet();
	// console.log(response, '数据');
	if (response.data?.isSuccess) {
		let obj_data = response.data?.data;
		stationInLampSts.value = obj_data?.plcSwapModel.stationInLampSts;
		modelState.value = obj_data?.plcSwapModel.modelState;
		controlModel.value = obj_data?.plcSwapModel.controlModel;
		keyStatus.value = obj_data?.vehicleInfo.keyStatus;
		lockStatus.value = obj_data?.vehicleInfo.lockStatus;
		mStationSwapTruckField.value = obj_data?.vehicleInfo;
		batteryInfo.value = obj_data?.batteryInfo;
		steps_list.value = obj_data.stateInfo;
		//
		let check_steps_name = obj_data.stateInfo.filter((item) => item.status == 1);
		// console.log(check_steps_name, 'check_steps_name');
		let str = {
			name: check_steps_name[check_steps_name.length - 1].stepName,
			time: check_steps_name[check_steps_name.length - 1].startTime,
		};
		let array = wind_content_list.value;
		if (array.length == 30) {
			content_list.value.splice(0, 14);
		}
		if (content_list.value.length == 0) {
			content_list.value.push(str);
		} else {
			if (content_list.value[content_list.value.length - 1].name != check_steps_name[check_steps_name.length - 1].stepName) {
				content_list.value.push(str);
			}
		}
		storesswappingInfo.setwind_content_list(content_list.value);

		setTimeout(() => {
			load();
		}, 500);
	}
};

const moveid_scroll = async () => {
	const element = document.getElementById('over_dis');
	let left_scroll = stateInfo.value.stepNo * 250;
	steps_list.value.forEach((item, index) => {
		if (index == stateInfo.value.stepNo) {
			item.class = 'check_steps';
		} else {
			item.class = '';
		}
	});
	element.scrollTo({ behavior: 'smooth', left: left_scroll });
	let str = {
		name: stateInfo.value.stepName,
		time: stateInfo.value.startTime,
	};
	let array = wind_content_list.value;
	if (array.length == 30) {
		content_list.value.splice(0, 14);
	}
	if (content_list.value.length == 0) {
		content_list.value.push(str);
	} else {
		if (content_list.value[content_list.value.length - 1].name != stateInfo.value.stepName) {
			content_list.value.push(str);
		}
	}
	storesswappingInfo.setwind_content_list(content_list.value);
	setTimeout(() => {
		load();
	}, 500);
};
const load = async () => {
	const element = document.getElementById('bot_content');
	// element.scrollTo(0,1000,500);
	element.scrollTop = 1000;
};
</script>

<style lang="less" scoped>
@import url('./index.less');
:deep(.el-dialog__title) {
	font-size: 12px;
	color: #fff;
}
:deep(.el-loading-spinner) {
	top: 30%;
}
.el-card {
	margin-left: 5px;
}
</style>
