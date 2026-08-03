<template>
	<div class="content">
		<div class="title_header">
			<div class="left_tit">
				<span>换电数据监控大屏</span>
				<span style="font-family: UnidreamLED">BATTER SWAP MONITOR</span>
			</div>
			<div class="swap_Business_status">
				<div>
					<div class="posi_status">换电营业状态</div>
					<dv-decoration5 :dur="10" style="width: 300px; height: 30px" />
				</div>
				<div>
					<dv-border-box2 class="item_dvborder_2" :class="go_status == 1 ? 'blue_tooth_class' : ''"> 营业中 </dv-border-box2>
					<dv-border-box2 class="item_dvborder_2" :class="go_status == 2 ? 'blue_tooth_class' : ''"> 设备维护 </dv-border-box2>
					<dv-border-box2 class="item_dvborder_2" :class="go_status == 3 ? 'blue_tooth_class' : ''"> 歇业中 </dv-border-box2>
					<dv-border-box2 class="item_dvborder_2" :class="go_status == 4 ? 'blue_tooth_class' : ''"> 暂停营业 </dv-border-box2>
				</div>
			</div>
			<div class="swap_Business_status">
				<div>
					<div class="posi_status">PLC模式</div>
					<dv-decoration5 :dur="10" style="width: 300px; height: 30px" />
				</div>
				<div>
					<dv-border-box2 class="item_dvborder_2" :class="modelState == 1010 ? 'blue_tooth_class' : ''"> 自动 </dv-border-box2>
					<dv-border-box2 class="item_dvborder_2" :class="modelState == 1000 ? 'blue_tooth_class' : ''"> 手动 </dv-border-box2>
					<dv-border-box2 class="item_dvborder_2" :class="modelState == 0 ? 'blue_tooth_class' : ''"> 无效 </dv-border-box2>
				</div>
			</div>
			<div class="right_info">
				<div class="bot_item">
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
					<el-button class="btn_swap" @click="handlelocalset(1)" :disabled="issetstatus_loc_re == 1">本地换电</el-button>
					<el-button class="btn_swap" @click="handlelocalset(2)" :disabled="issetstatus_loc_re == 2">远程换电</el-button>
				</div>
			</div>
			<div class="times_now">
				<div id="clock">
					<div id="date">{{ timesNow_date }}</div>
					<div id="time">{{ timesNow_times }}</div>
				</div>
				<dv-decoration8 :reverse="true" />
			</div>
		</div>
		<el-row>
			<!-- 先雷达 - rfid 车辆 plc  -->
			<el-col :span="24">
				<div class="right_status" style="position: relative">
					<div class="posi_lefting">
						<el-icon color="#fff"><Connection /></el-icon>
						<span style="margin-left: 5px">设备信息</span>
					</div>
					<div class="first_power">
						<!-- <div class="bleth_status">
							<div>
								<div class="content_status" @click="handle_check_deviceLogs(0)">
									<span>雷达状态</span>
									<div class="public_flex fouth_south">
										<span :class="radarConnectFlag ? 'blue_tooth_class' : ''">连接</span>
										<span :class="radarConnectFlag == false ? 'blue_tooth_class' : ''">未连接</span>
									</div>
								</div>
							</div>
						</div> -->

						<!-- <div class="bleth_status">
							<div>
								<div class="content_status" @click="handle_check_deviceLogs(1)">
									<span>RFID状态</span>
									<div class="public_flex fouth_south">
										<span :class="rfidConnectFlag ? 'blue_tooth_class' : ''">连接</span>
										<span :class="rfidConnectFlag == false ? 'blue_tooth_class' : ''">未连接</span>
									</div>
								</div>
							</div>
						</div> -->
						<div class="bleth_status">
							<div>
								<div class="content_status">
									<span>车辆连接</span>
									<div class="public_flex fouth_south">
										<span :class="boxConnectFlag ? 'blue_tooth_class' : ''">连接</span>
										<span :class="boxConnectFlag == false ? 'blue_tooth_class' : ''">未连接</span>
									</div>
								</div>
							</div>
						</div>
						<div class="bleth_status">
							<div>
								<div class="content_status">
									<span>PLC状态</span>
									<div class="public_flex fouth_south">
										<span :class="plcConnectFlag ? 'blue_tooth_class' : ''">连接</span>
										<span :class="plcConnectFlag == false ? 'blue_tooth_class' : ''">未连接</span>
									</div>
								</div>
							</div>
						</div>
						<div class="bleth_status">
							<div>
								<div class="content_status">
									<span>云站连接状态</span>
									<div class="public_flex fouth_south">
										<span :class="cloudIsConnected ? 'blue_tooth_class' : ''">连接</span>
										<span :class="cloudIsConnected == false ? 'blue_tooth_class' : ''">未连接</span>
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
						</div>
						<div class="bleth_status">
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
									<span>遥本控状态</span>
									<div class="public_flex fouth_south">
										<span :class="modelState == 1010 ? 'blue_tooth_class' : ''">远程控制</span>
										<span :class="modelState == 1000 ? 'blue_tooth_class' : ''">本地控制</span>
										<span :class="modelState == 0 ? 'blue_tooth_class' : ''">无效</span>
									</div>
								</div>
							</div>
						</div>

						<!-- <el-button class="btn_swap" @click="dialogFormVisible_maunal_car = true">手动选择车辆</el-button> -->

						<el-button class="btn_swap" @click="open_dialog('车辆上锁')">手动上锁车辆</el-button>

						<el-button class="btn_swap" @click="open_dialog('车辆解锁')">手动解锁车辆</el-button>
						<el-popconfirm title="确定要设置上锁成功吗？" @confirm="isConfirmLockSucc">
							<template #reference>
								<el-button class="btn_swap">确认上锁成功</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置解锁成功吗？" @confirm="isConfirmUnLockSucc">
							<template #reference>
								<el-button class="btn_swap">确认解锁成功</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要继续换电吗？" @confirm="handleContinueBatterySwapping">
							<template #reference>
								<el-button class="btn_swap">继续换电</el-button>
							</template>
						</el-popconfirm>

						<el-popover ref="popoverRef" placement="top" trigger="click">
							<template #reference>
								<el-button class="btn_swap">结束换电</el-button>
							</template>
							<div class="flex_center">
								<h4>请选择操作</h4>
								<div style="margin-top: 10px">
									<el-button type="info" @click="per_dialog_open(2); popoverRef?.hide()">取消</el-button>
									<el-button type="success" style="margin-left: unset; margin-top: 5px" v-if="SwapPlcSucc" @click="per_dialog_open(1); popoverRef?.hide()">成功</el-button>
								</div>
							</div>
						</el-popover>
					</div>
				</div>
			</el-col>
		</el-row>
		<el-row>
			<el-col :span="24">
				<div class="step_status public_flex">
					<div class="posi_lefting">
						<el-icon color="#fff"><Connection /></el-icon>
						<span style="margin-left: 5px">换电步骤</span>
					</div>

					<div style="width: 100%">
						<el-steps style="width: 100%" :active="isStep_active" finish-status="success">
							<el-step :title="item.stepName" v-for="(item, index) in steps_list" :key="index" />
						</el-steps>
					</div>
				</div>
			</el-col>
		</el-row>
		<el-row :gutter="10" class="bot_maininfo">
			<el-col :span="5">
				<div class="info_double">
					<div class="left_order" style="position: relative">
						<div class="posi_lefting">
							<el-icon color="#fff"><Connection /></el-icon>
							<span style="margin-left: 5px">换电订单</span>
						</div>
						<div class="swapper_order">
							<div>
								<span>换电订单号:</span>
								<span style="word-break: break-all">{{ mStationSwapTruckField != null ? mStationSwapTruckField.orderNo : '--' }}</span>
							</div>

							<div>
								<span>取电池仓号:</span>
								<span>{{ mStationSwapTruckField != null ? mStationSwapTruckField.upBatteryBinNo : '--' }}</span>
							</div>

							<div>
								<span>放电池仓号:</span>
								<span>{{ mStationSwapTruckField != null ? mStationSwapTruckField.downBatteryBinNo : '--' }}</span>
							</div>
						</div>
					</div>
					<div class="left_order" style="margin-top: 10px; position: relative">
						<div class="posi_lefting">
							<el-icon color="#fff"><Connection /></el-icon>
							<span style="margin-left: 5px">车辆信息</span>
						</div>
						<div class="swapper_order">
							<div>
								<span>车牌号:</span>
								<span style="word-break: break-all">{{ mStationSwapTruckField != null ? mStationSwapTruckField.velNo : '--' }}</span>
							</div>

							<div>
								<span>车辆Vin码:</span>
								<span>{{ mStationSwapTruckField != null ? mStationSwapTruckField.velVin : '--' }}</span>
							</div>

							<div>
								<span>车辆Mac:</span>
								<span>{{ mStationSwapTruckField != null ? mStationSwapTruckField.velMac : '--' }}</span>
							</div>
						</div>
					</div>
				</div>
			</el-col>
			<el-col :span="16">
				<div class="bottom_second">
					<div class="posi_lefting">
						<el-icon color="#fff"><Connection /></el-icon>
						<span style="margin-left: 5px">充电桩状态</span>
					</div>
					<!--  -->
					<div class="center_charg">
						<div v-for="(item, index) in batter_list" :key="index" :class="handle_isgreen_brder(index)">
							<div class="title_posi">#{{ item.no }}</div>
							<div class="switch_posi" :class="item.exists == 1 ? 'switch_posi isswitch_posi' : 'switch_posi  isfalseswitch_posi'">{{ item.exists == 1 ? '在位' : '不在位' }}</div>
							<!--  -->
							<div class="form_info">
								<div>
									<el-switch
										disabled
										v-model="item.canSwapFlag"
										class="ml-2"
										inline-prompt
										style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
										active-text="可换电"
										inactive-text="不可换电"
									/>
									<el-switch
										disabled
										v-model="item.canChargeFlag"
										class="ml-2"
										inline-prompt
										style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
										active-text="可充电"
										inactive-text="不可充电"
									/>
								</div>
								<div>
									<span>电池编号：</span>
									<span>{{ item.batteryNo }}</span>
								</div>
								<div>
									<span>电池电量：</span>
									<span>{{ item.soc }}%</span>
								</div>

								<div>
									<span>是否预约：</span>
									<el-tag type="success" v-if="item.amtLock == 1">锁定</el-tag>
									<el-tag type="danger" v-else>未锁定</el-tag>
								</div>
								<div v-if="item.cacheBinFlag != 1">
									<span>充电机工作状态：</span>
									<el-tag v-if="item.chargeStatus == 0" type="info">未知</el-tag>
									<el-tag v-if="item.chargeStatus == 1" type="success">正在充电</el-tag>
									<el-tag v-if="item.chargeStatus == 2" type="danger">无电池</el-tag>
									<el-tag v-if="item.chargeStatus == 3" type="danger">故障</el-tag>
									<el-tag v-if="item.chargeStatus == 4" >充电完成</el-tag>
								</div>
							</div>
						</div>
					</div>
				</div>
			</el-col>
			<el-col :span="3">
				<div class="bottom_second">
					<div class="posi_lefting">
						<el-icon color="#fff"><Connection /></el-icon>
						<span style="margin-left: 5px">告警信息</span>
					</div>
					<!--  -->
					<div class="error_info">
						<div v-for="(item, index) in error_info_list" :key="item" :class="handle_item_sort(index)">
							<span> {{ index + 1 }}. {{ item.errorMsg }} {{ item.startTime }} </span>
							<img src="../../../assets/imgs/tail.png" alt="" v-if="index > 2" />
						</div>
					</div>
				</div>
			</el-col>
		</el-row>

		<!--  -->
		<el-dialog v-model="dialogFormVisible" :title="dialog_title" width="500">
			<el-form :model="form_car" ref="ruleFormRef">
				<el-form-item label="车辆编号" prop="carno" :rules="[{ required: true, message: '不能为空', trigger: 'change' }]">
					<el-select v-model="form_car.carno" placeholder="请选择操作" clearable>
						<el-option :label="item.carNo" :value="item.carNo" v-for="(item, index) in car_list" :key="index" />
					</el-select>
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="reset_dialog">取消</el-button>
					<el-button type="primary" @click="submit_dialog"> 确定 </el-button>
				</div>
			</template>
		</el-dialog>

		<el-dialog v-model="dialogFormVisible_maunal_car" title="选择车辆" width="500">
			<el-form :model="form_car" ref="ruleFormRef_car">
				<el-form-item label="车牌号" prop="velNo" :rules="[{ required: true, message: '请选择', trigger: 'change' }]">
					<el-select v-model="form_car.velNo" placeholder="" clearable>
						<el-option :label="item.vehicleNo" :value="item.vehicleNo" v-for="(item, index) in car_list_manual" :key="index" />
					</el-select>
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="reset_dialog_car">取消</el-button>
					<el-button type="primary" @click="submit_dialog_car"> 确定 </el-button>
				</div>
			</template>
		</el-dialog>

		<el-dialog v-model="dialogFormVisible_personnel" title="结束换电" width="500">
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
					<el-button type="primary" @click="submit_dialog_per"> 确定 </el-button>
				</div>
			</template>
		</el-dialog>
		<div class="popover_content" :class="isanimation ? 'animation' : ''" v-if="isanimation">
			<el-icon class="close_right" @click="isanimation = false"><Close /></el-icon>
			<div v-for="(item, index) in deviceLogs[check_deviceLogs]" :key="index">
				{{ index + 1 }}. 【 {{ item.type == 1 ? '发送' : '接受' }} 】 {{ item.desc }} 【 {{ item.time }} 】 数据： <span :title="item.data">{{ item.data }}</span>
			</div>
		</div>
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { SysMonitorApi, SysChargeMonitorApi, SysBtyModeInfoReaultApi, SysEquipAlarmLogApi } from '/@/api-services/api';
import { ElMessageBox, ElMessage } from 'element-plus';
import { ElNotification } from 'element-plus';
import { onMounted, reactive, ref, onBeforeUnmount } from 'vue';
import { storeToRefs } from 'pinia';
import { swappingInfo } from '/@/stores/swapping';

// import { useI18n } from 'vue-i18n';
import * as signalR from '@microsoft/signalr';
// const { t } = useI18n();

const storesswappingInfo = swappingInfo();
const { wind_content_list } = storeToRefs(storesswappingInfo);
const switch_is_swap = ref(false);
const timesNow_date = ref('');
const timesNow_times = ref('');
const isbatter_btn = ref(1);
const issetstatus_loc_re = ref(1);
const isgetswapway = ref(1);
const keyStatus = ref(1);
const lockStatus = ref(1);
const boxConnectFlag = ref(false);
const cloudIsConnected = ref(false);
const dialogFormVisible = ref(false);
const dialogFormVisible_maunal_car = ref(false);
const dialogFormVisible_personnel = ref(false);
const loading_operation = ref(false);
const loading_car_lock = ref(false);
const isloading_car_lock = ref(false);
const form_car = ref({
	velNo: undefined,
	velVin: undefined,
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
const stateInfo = ref(null);
const steps_list = ref([]);
const content_list = ref([]);
const car_list = ref([]);
const car_list_manual = ref([]);
const charg_list = ref([]);
const timer = ref(null);
const timer_one = ref(null);
const error_info_list = ref([]);
const batter_list = ref([]);
const isStep_active = ref(1);
const plcConnectFlag = ref(false);
const radarConnectFlag = ref(false);
const rfidConnectFlag = ref(false);
const isanimation = ref(false);
const deviceLogs = ref([]);
const check_deviceLogs = ref(0);
const popoverRef = ref(null);
onMounted(async () => {
	// start();
	updateTime();
	handle_error_list();
	handle_charge();
	// load();
	handle_GetStationSwapModel();
	handle_apiSwapPlcSuccGet();
	handle_SwapMonitorData();
	handle_GetDeviceState();
	timer.value = setInterval(() => {
		handle_SwapMonitorData();
		handle_GetDeviceState();
		handle_apiSwapPlcSuccGet();
	}, 4000);
	timer_one.value = setInterval(() => {
		updateTime();
	}, 1000);
	// // console.log(wind_content_list.value, '---');
	handle_car_list();
	handle_charg_List();
	// handle_car_maual_list();
});
onBeforeUnmount(() => {
	clearInterval(timer.value);
	clearInterval(timer_one.value);
	timer.value = null;
	timer_one.value = null;
	connection.stop();
});
//
const connection = new signalR.HubConnectionBuilder().withUrl('http://localhost:5034/realtime').configureLogging(signalR.LogLevel.Information).build();

async function start() {
	try {
		await connection.start();
		console.log('SignalR Connected.');
	} catch (err) {
		console.log(err);
		// setTimeout(start, 5000);
	}
}

connection.onclose(async () => {
	await start();
});

// Start the connection.

connection.on('s2cMsg', (message) => {
	// console.log(message, 'message');
	let data = JSON.parse(message);
	if (data.Cmd == 'BeginStopCharging') {
		open_error();
	} else if (data.Cmd == 'BeginStopChargingDone') {
		notice_elnotify.value.close();
	}
	// 开始停止充电...  BeginStopCharging
	//   BeginStopChargingDone   关闭弹框
});
const notice_elnotify = ref(null);
const open_error = () => {
	notice_elnotify.value = ElNotification({
		title: 'Error',
		message: '开始停止充电...',
		type: 'error',
		duration: 0,
	});
};

//
const handle_GetDeviceState = async () => {
	const response = await getAPI(SysMonitorApi).apiGetDeviceStatePost();
	cloudIsConnected.value = response.data?.data.cloudConnectFlag;
	boxConnectFlag.value = response.data?.data.boxConnectFlag;
	plcConnectFlag.value = response.data?.data.plcConnectFlag;
	radarConnectFlag.value = response.data?.data.radarConnectFlag;
	rfidConnectFlag.value = response.data?.data.rfidConnectFlag;
};

const handle_error_list = async () => {
	let params = {
		pageSize: 10,
		pageNum: 1,
	};
	const response = await getAPI(SysEquipAlarmLogApi).apiQueryEquipAlarmPagePost(params);
	error_info_list.value = response.data.data?.rows ?? [];
};

const handle_charge = async () => {
	const response = await getAPI(SysChargeMonitorApi).apiGetChargMonitorChargBinData();
	let array = response.data?.data;
	for (let item of array) {
		if (item.canChargeFlag == 1) {
			item.canChargeFlag = true;
		} else {
			item.canChargeFlag = false;
		}
		if (item.canSwapFlag == 1) {
			item.canSwapFlag = true;
		} else {
			item.canSwapFlag = false;
		}
	}
	batter_list.value = array;
};

const handle_isgreen_brder = (index) => {
	const truckField = mStationSwapTruckField.value;

	if (!truckField) {
		return '';
	}

	if (
		index + 1 == truckField.downBatteryBinNo ||
		index + 1 == truckField.upBatteryBinNo
	) {
		return 'isborder_green';
	}

	return '';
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
const handle_car_maual_list = async () => {
	const response = await getAPI(SysMonitorApi).apiGetVehicleListGet();
	car_list_manual.value = response.data?.data;
};
const open_dialog = async (title) => {
	dialog_title.value = title;
	dialogFormVisible.value = true;
};
const reset_dialog = async () => {
	form_car.value.carno = undefined;
	dialogFormVisible.value = false;
};

const reset_dialog_car = async () => {
	form_car.value.velNo = undefined;
	form_car.value.velVin = undefined;
	dialogFormVisible_maunal_car.value = false;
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

const createFilter = (queryString) => {
	return (car_list_manual) => {
		return car_list_manual.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0;
	};
};

const querySearch_cerNo = (queryString, cb) => {
	const results = queryString ? car_list_manual.value.vehicleNo.filter(createFilter(queryString)) : car_list_manual.value.vehicleNo;
	// call callback function to return suggestions
	cb(results);
};

const ruleFormRef_car = ref(null);

const submit_dialog_car = async () => {
	ruleFormRef_car.value.validate(async (valid) => {
		if (!valid) return;
		for (let item of car_list_manual.value) {
			if (item.vehicleNo == form_car.value.velNo) {
				form_car.value.velVin = item.vehicleVin;
			}
		}
		// console.log(form_car.value, 'form_car');

		const response = await getAPI(SysBtyModeInfoReaultApi).apiSysWriteVinPost(form_car.value);
		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error('操作失败');
		}
		reset_dialog_car();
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
			// 结束后立即刷新监控数据，避免依赖轮询延迟
			handle_SwapMonitorData();
			handle_GetDeviceState();
			handle_apiSwapPlcSuccGet();
		} else {
			ElMessage.error('操作失败');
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
		ElMessage.error('操作失败');
	}
	isloading_car_lock.value = false;
};

const isConfirmUnLockSucc = async () => {
	isloading_car_lock.value = true;
	const response = await getAPI(SysMonitorApi).apiConfirmUnLockSuccGet();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	isloading_car_lock.value = false;
};


	const handleContinueBatterySwapping = async () => {
		const response = await getAPI(SysMonitorApi).apiContinueBatterySwappingGet();
		if (response.data.isSuccess) {
			ElMessage.success('继续换电操作成功');
		} else {
			ElMessage.error(response.data?.msg || '操作失败');
		}
	};

	
// 车辆上锁
const handle_LockCar = async () => {
	loading_car_lock.value = true;
	dialogFormVisible.value = false;
	const response = await getAPI(SysMonitorApi).apiLockCarPost(form_car.value.carno);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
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
		ElMessage.error('操作失败');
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

const handle_check_deviceLogs = (data) => {
	check_deviceLogs.value = data;
	isanimation.value = true;
};
const handle_SwapMonitorData = async () => {
	try {
		const response = await getAPI(SysMonitorApi).apiGetSwapMonitorDataGet();
		// console.log(response, '数据');
		if (response.data?.isSuccess) {
			let obj_data = response.data?.data;
			if (!obj_data) return;
			stationInLampSts.value = obj_data.plcSwapModel?.stationInLampSts;
			modelState.value = obj_data.plcSwapModel?.modelState;
			controlModel.value = obj_data.plcSwapModel?.controlModel;
			keyStatus.value = obj_data.vehicleInfo?.keyStatus;
			lockStatus.value = obj_data.vehicleInfo?.lockStatus;
			mStationSwapTruckField.value = obj_data?.vehicleInfo;
			batteryInfo.value = obj_data?.batteryInfo;
			steps_list.value = obj_data.stateInfo ?? [];
			// deviceLogs.value = Object.values(obj_data?.deviceLogs);
			let hasActive = false;
			for (var i = 0; i < steps_list.value.length; i++) {
				if (steps_list.value[i]?.status == 1) {
					isStep_active.value = i + 1;
					hasActive = true;
				}
			}
			// 结束后无活跃步骤时重置为0，避免步骤条卡在上次状态
			if (!hasActive) {
				isStep_active.value = 0;
			}
		}
	} catch (e) {
		// 避免单次轮询异常导致 setInterval 停止，后续轮询仍可正常执行
		console.error('获取换电监控数据失败:', e);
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

const handle_item_sort = (data) => {
	switch (data) {
		case 0:
			return 'one';
		case 1:
			return 'two';
		case 2:
			return 'three';
		default:
			return 'default';
	}
};

const updateTime = () => {
	const now = new Date();

	// 获取年月日
	const year = now.getFullYear();
	const month = String(now.getMonth() + 1).padStart(2, '0'); // 月份从0开始，+1是正常月份
	const day = String(now.getDate()).padStart(2, '0');
	const dateString = `${year}-${month}-${day}`;
	timesNow_date.value = dateString;

	// 获取时间
	const hours = String(now.getHours()).padStart(2, '0');
	const minutes = String(now.getMinutes()).padStart(2, '0');
	const seconds = String(now.getSeconds()).padStart(2, '0');
	const timeString = `${hours}:${minutes}:${seconds}`;
	// timesNow.value = dateString + timeString;
	timesNow_times.value = timeString;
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
:deep(.my-label) {
	background: var(--el-color-success-light-9) !important;
}
:deep(.my-content) {
	background: var(--el-color-danger-light-9);
}
:deep(.el-step__icon-inner) {
	font-size: 19px !important;
}
:deep(.el-step__title) {
	white-space: nowrap;
}
:deep(.el-steps .el-step:nth-child(odd) .el-step__title) {
	position: absolute;
	top: -35px;
}
:deep(.el-steps .el-step:last-child .el-step__title) {
	left: -100px;
	top: -35px;
}
:deep(.is-process) {
	color: #3475f7 !important;
}
</style>
