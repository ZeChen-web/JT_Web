<template>
	<div class="content">
		<div class="title_header">
			<div class="left_tit">
				<span></span>
				<span style="font-family: UnidreamLED">BATTER SWAP MONITOR</span>
			</div>
			<div class="right_info">
				<div class="bot_item">
					<!-- <el-popconfirm title="确定要设置换电成功吗？" @confirm="swapping_status(1)">
						<template #reference>
							<el-button class="btn_swap" style="background: #42e24f; color: #fff">换电成功</el-button>
						</template>
					</el-popconfirm>
					<el-popconfirm title="确定要设置换电失败吗？" @confirm="swapping_status(2)">
						<template #reference>
							<el-button class="btn_swap" style="background: #b9a888; color: #fff">换电失败</el-button>
						</template>
					</el-popconfirm> -->
					<el-button class="btn_swap" style="background: #e2ac47; color: #fff" @click="repeart_menu">程序复位</el-button>
					<!-- <el-popconfirm title="确定要锁清零吗？" @confirm="FaultRemove">
						<template #reference>
							<el-button class="btn_swap" style="background: #1fcfd5; color: #fff">人工断蓝牙</el-button>
						</template>
					</el-popconfirm> -->
					<el-popconfirm title="确定要车辆上锁吗？" @confirm="handle_LockCar">
						<template #reference>
							<el-button class="btn_swap" style="background: #332424; color: #fff">车辆上锁</el-button>
						</template>
					</el-popconfirm>
					<el-popconfirm title="确定要车辆解锁吗？" @confirm="handle_UnLockCar">
						<template #reference>
							<el-button class="btn_swap" style="background: #1fcfd5; color: #fff">车辆解锁</el-button>
						</template>
					</el-popconfirm>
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
					<el-button class="btn_swap" @click="handlelocalset(2)" :disabled="issetstatus_loc_re == 2">本地换电</el-button>
					<el-button class="btn_swap" @click="handlelocalset(1)" :disabled="issetstatus_loc_re == 1">远程换电</el-button>
				</div>
				<!-- <div class="bot_item">
					<div style="margin-left: 20px">
						设置换电方式:
						<el-radio-group v-model="isgetswapway" @change="handleremoteset">
							<el-radio :value="1">自动换电</el-radio>
							<el-radio :value="2">手动换电</el-radio>
							<el-radio :value="3">云平台确认</el-radio>
						</el-radio-group>
					</div>
					<div class="public_flex" style="margin-left: 30px">
						<el-switch v-model="value_blue" active-color="#13ce66" inactive-color="#ff4949" inactive-text="手刹检测" @change="handle_SetIsMonitoreEPBWork"> </el-switch>
					</div>
				</div> -->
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
						<div>
							<span>电池SN码:</span>
							<span>{{ mStationTBoxRealDataField != null ? mStationTBoxRealDataField.f_battery_no : '--' }}</span>
						</div>
						<div>
							<span>电池SOC:</span>
							<span>{{ mStationTBoxRealDataField != null ? mStationTBoxRealDataField.f_battery_soc : '--' }}</span>
						</div>
					</div>
				</div>
			</el-col>
			<el-col :span="20">
				<div class="right_status">
					<div class="first_power">
						<div class="bleth_status">
							<div>
								<div class="content_status">
									<span>TBOX</span>
									<div class="public_flex">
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
								<div v-for="(item, index) in steps_list" :key="index" class="item_sweps" :class="item.class">
									<i :class="item.icon"></i>
									<span>{{ item.name }}</span>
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
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { SysMonitorApi } from '/@/api-services/api';
import { ElMessageBox, ElMessage } from 'element-plus';

import { onMounted, reactive, ref, onBeforeUnmount } from 'vue';
import { storeToRefs } from 'pinia';
import { swappingInfo } from '/@/stores/swapping';

const storesswappingInfo = swappingInfo();
const { wind_content_list } = storeToRefs(storesswappingInfo);

const isbatter_btn = ref(1);
const issetstatus_loc_re = ref(1);
const isgetswapway = ref(1);
const keyStatus = ref(1);
const lockStatus = ref(1);
const value_blue = ref(false);
const boxConnectFlag = ref(false);
const cloudIsConnected = ref(false);
const mStationSwapTruckField = ref(null);
const mStationTBoxRealDataField = ref(null);
const batteryInfo = ref({
	batteryTotalCount: 0,
	usingSwapBatteryCount: 0,
});
const stationInLampSts = ref(0);
const modelState = ref(0);
const controlModel = ref(0);
const go_status = ref(1);
const mBmBatteryCountInfo = ref(null);
const check_step = ref(0);
const stateInfo = ref(null);
const steps_list = ref([
	{
		name: '空闲',
		icon: 'el-icon-refresh',
		class: '',
		type: '0',
	},
	{
		name: '车辆到站(入口雷达检测到车辆驶入)',
		icon: 'el-icon-d-arrow-right',
		class: '',
		type: '1',
	},
	{
		name: 'RFID扫描完成',
		icon: 'el-icon-caret-right',
		class: '',
		type: '2',
	},
	{
		name: '云平台验证完成',
		icon: 'el-icon-full-screen',
		class: '',
		type: '3',
	},
	{
		name: '车辆到位',
		icon: 'el-icon-aim',
		class: '',
		type: '4',
	},
	{
		name: '云平台下发换电指令',
		icon: 'el-icon-place',
		class: '',
		type: '5',
	},
	{
		name: '车辆解锁',
		icon: 'el-icon-orange',
		class: '',
		type: '6',
	},
	{
		name: '下发plc选包',
		icon: 'el-icon-time',
		class: '',
		type: '7',
	},
	{
		name: '开始换电',
		icon: 'el-icon-s-release',
		class: '',
		type: '8',
	},
	{
		name: '拆旧电池',
		icon: 'el-icon-s-marketing',
		class: '',
		type: '9',
	},
	{
		name: '入库旧电池',
		icon: 'el-icon-s-opportunity',
		class: '',
		type: '10',
	},
	{
		name: '搬运新电池',
		icon: 'el-icon-s-flag',
		class: '',
		type: '11',
	},
	{
		name: '安装新电池',
		icon: 'el-icon-sort-down',
		class: '',
		type: '12',
	},
	{
		name: '安装完成',
		icon: 'el-icon-sort-down',
		class: '',
		type: '13',
	},
	{
		name: '车辆上锁',
		icon: 'el-icon-sort-down',
		class: '',
		type: '14',
	},
	{
		name: '换电完成(车辆驶离)',
		icon: 'el-icon-sort-down',
		class: '',
		type: '15',
	},
	{
		name: '换电失败(车辆驶离)',
		icon: 'el-icon-sort-down',
		class: '',
		type: '16',
	},
]);
const content_list = ref([]);
const timer = ref(null);
onMounted(async () => {
	load();
	handle_GetStationSwapModel();
	handle_SwapMonitorData();
	handle_GetDeviceState();
	timer.value = setInterval(() => {
		handle_SwapMonitorData();
	}, 4000);
	// console.log(wind_content_list.value, '---');
});
onBeforeUnmount(() => {
	clearInterval(timer.value);
	timer.value = null;
});
const handle_GetDeviceState = async () => {
	const response = await getAPI(SysMonitorApi).apiGetDeviceStatePost();
	cloudIsConnected.value = response.data?.data.cloudConnectFlag;
	boxConnectFlag.value = response.data?.data.boxConnectFlag;
};

const handle_LockCar = async () => {
	const response = await getAPI(SysMonitorApi).apiLockCarPost();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
};
const handle_UnLockCar = async () => {
	const response = await getAPI(SysMonitorApi).apiUnLockCarPost();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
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
};
const handleautobtn = async () => {
	const response = await getAPI(SysMonitorApi).apiAutoSwappingPost();
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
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
		stateInfo.value = obj_data.stateInfo[obj_data.stateInfo.length - 1];
		//  console.log(typeof(stateInfo.value),'---');
		let step = window.sessionStorage.getItem('check_step_info');
		if (check_step.value == 0) {
			window.sessionStorage.setItem('check_step_info', stateInfo.value.stepNo);
			moveid_scroll();
		}

		if (stateInfo.value == null) {
			if (step != stateInfo.value.stepNo || step == null) {
				check_step.value++;
				window.sessionStorage.setItem('check_step_info', stateInfo.value.stepNo);
				moveid_scroll();
			}
		}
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
</style>
