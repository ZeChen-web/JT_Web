<template>
	<div class="content">
		<div class="title_tops">
			<img src="../../../assets/imgs/充电顶部框.png" class="top_kuang" />
			<div class="left_imgs_posi">
				<span></span>
				<span style="font-family: UnidreamLED">Charging date monItoring screen</span>
			</div>
		</div>
		<el-row :gutter="15" class="bot_main">
			<el-col :span="5">
				<div class="left_hinge">
					<div>
						<div class="hinge_topsdates">
							<i class="el-icon-s-flag"></i>
							关键数据 / KEY DATA
						</div>

						<div class="interval_line"></div>
						<!--  -->
						<div class="batter_dates">
							<div>
								<div class="allow_big">
									<div>
										<span></span>
										<span class="numbers_family">{{ char_nums_obj.chargeTotalCount }}</span>
									</div>
									<span>累计充电次数</span>
								</div>
								<div class="allow_big">
									<div>
										<span></span>
										<span class="numbers_family">{{ char_nums_obj.chargeTodayCount }}</span>
									</div>
									<span>今日充电次数</span>
								</div>
							</div>
							<div>
								<div class="allow_big">
									<div>
										<span></span>
										<span class="numbers_family">{{ batter_status.btyTotalCount }}</span>
									</div>
									<span>站内总电池数</span>
								</div>
								<div class="allow_big">
									<div>
										<span></span>
										<span class="numbers_family">{{ batter_status.canSwapCount }}</span>
									</div>
									<span>可用电池数</span>
								</div>
							</div>
							<div>
								<div class="allow_big">
									<div>
										<span></span>
										<span class="numbers_family">{{ batter_status.chargingCount }}</span>
									</div>
									<span>正在充电电池数</span>
								</div>
								<div class="allow_big">
									<!-- <div>
										<span></span>
										<span>当前充电总功率</span>
									</div>
									<span>单位KW</span>
									<span class="numbers_family">{{ (all_powers / 1000).toFixed(2) }}</span> -->
								</div>
							</div>
						</div>
					</div>
					<!-- echarts 表格 -->
					<div class="batter_charts">
						<div id="charts_content" ref="homeLineRef" v-if="isshowing_charts" class="hover_steam_in"></div>
						<div id="charts_content_EQM" ref="homeLineRef_EQM" v-else class="hover_steam_in"></div>
					</div>
				</div>
			</el-col>
			<el-col :span="19">
				<div class="strategy_center">
					<div class="infor_monitor">
						<div class="strategy_soc">
							<span></span>
							<span>换电策略SOC</span>
							<span>{{ ChooseSpace.swapSoc }}%</span>
							<span></span>
							<span>充电策略SOC</span>
							<span>{{ ChooseSpace.chargeSoc }}%</span>
							<div class="moving_charg" v-if="demo_loading">({{ checkchargbino }})号仓 --> ({{ moveruleForm.name }})号仓 移仓进行中...</div>
						</div>
						<div>充电机信息监控</div>
					</div>
					<!--  -->
					<!--  -->

					<div class="center_table">
						<div v-for="(item, index) in batter_list" :key="index">
							<div class="tops_info">
								<div style="flex-direction: column">
									<div class="title">
										{{ index + 1 }}号仓
										<el-tag v-if="item.exists == 1" type="success">在位</el-tag>
										<el-tag v-if="item.exists == 0" type="danger">不在位</el-tag>
									</div>
									<div class="code">电池编号：{{ item.batteryNo }}</div>
								</div>
								<div>
									<battery :quantity="parseInt(item.soc == -1 ? 0 : item.soc)" :proIsCharge="item.chargeStatus == 1 ? true : false" :key="item.chargeStatus || item.exists || item.soc"></battery>
								</div>
							</div>
							<div class="tops_info btns">
								<el-button size="small" type="warning" @click="handle_remove(item.no, item.chargeStatus)" v-if="item.chargeStatus != 1 && item.exists == 1 && item.amtLock == 0">移仓</el-button>
								<el-dropdown @command="handleCommand($event, item)">
									<el-button type="primary">
										操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
									</el-button>
									<template #dropdown>
										<el-dropdown-menu>
											<el-dropdown-item command="a" v-if="item.chargeStatus != 1">充电启动</el-dropdown-item>
											<el-dropdown-item command="b" v-if="item.chargeStatus != 1">功率设置</el-dropdown-item>
											<el-dropdown-item command="c">充电停止</el-dropdown-item>
										</el-dropdown-menu>
									</template>
								</el-dropdown>
								<!-- <el-popconfirm title="确定要设置启动吗？" @confirm="getSWAPMONITORING_CHARGESTART(item.no)">
									<template #reference>
										<el-button size="small" type="success">充电启动</el-button>
									</template>
								</el-popconfirm>
								<el-button size="small" type="info" @click="handle_power(item)">功率设置</el-button>
								<el-popconfirm title="确定要设置停止吗？" @confirm="getSWAPMONITORING_CHARGESTOP(item.no)">
									<template #reference>
										<el-button size="small" type="danger">充电停止</el-button>
									</template>
								</el-popconfirm> -->
							</div>
							<div class="info_bottom">
								<div>
									<span>工作状态:</span>
									<span>
										<el-tag v-if="item.chargeStatus == 0" type="info">未知</el-tag>
										<el-tag v-if="item.chargeStatus == 1" type="success">正在充电</el-tag>
										<el-tag v-if="item.chargeStatus == 2" type="danger">无电池</el-tag>
										<el-tag v-if="item.chargeStatus == 3" type="danger">禁用</el-tag>
										<el-tag v-if="item.chargeStatus == 4" type="warning">充电完成</el-tag>
									</span>
								</div>
								<div>
									<span> 充电机连接状态: </span>
									<span>
										<el-tag v-if="item.chargeConnectFlag" type="success">已连接</el-tag>
										<el-tag v-else type="danger">未连接</el-tag>
									</span>
								</div>
								<div>
									<span>充电时间:</span>
									<span>{{ item.chargingTime }} (min)</span>
								</div>
								<div>
									<span>剩余时间:</span>
									<span>{{ item.estimatedRemainingTime }} (min)</span>
								</div>
								<!-- <div>
									<span>充电电量:</span>
									<span>{{ item.onceElectricCharge }}(kw.h)</span>
								</div> -->
								<div>
									<span>需求电压:</span>
									<span>{{ item.bmsNeedVoltage }} (V)</span>
								</div>
								<div>
									<span>需求电流:</span>
									<span>{{ item.bmsNeedCurrent }} (A)</span>
								</div>
								<div>
									<span>电池电流:</span>
									<span>{{ item.totalCurrent }} (A)</span>
								</div>
								<div>
									<span>电池最高温度:</span>

									<span>{{ item.cellTemperatureMax }} (°c)</span>
								</div>
								<div>
									<span>电池最低温度:</span>

									<span>{{ item.cellTemperatureMin }} (°c)</span>
								</div>
								<div>
									<span>充电口1温度:</span>

									<span>{{ item.chargingInterfaceDetectionOneTemp }} (°c)</span>
								</div>
								<div>
									<span>充电口2温度:</span>

									<span>{{ item.chargingInterfaceDetectionTwoTemp }} (°c)</span>
								</div>
								<div>
									<span>充电口3温度:</span>

									<span>{{ item.chargingInterfaceDetectionTheTemp }} (°c)</span>
								</div>
								<div>
									<span>充电口4温度:</span>

									<span>{{ item.chargingInterfaceDetectionFourTemp }} (°c)</span>
								</div>
								<div>
									<span> 功率:</span>
									<span> {{ (item.power / 1000).toFixed(2) }} (KW) </span>
								</div>
								<div>
									<span>是否鉴权:</span>
									<span>
										<el-tag v-if="item.isAuthed" type="success">是</el-tag>
										<el-tag v-else type="danger">否</el-tag>
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</el-col>
		</el-row>
		<el-dialog title="移仓选择" v-model="movedialogVisible" width="20%">
			<div>
				<el-form :model="moveruleForm" ref="moveruleFormref">
					<el-form-item label="选择移动到的仓位" prop="name" :rules="[{ required: true, message: '不能为空', trigger: 'change' }]">
						<el-select v-model="moveruleForm.name" placeholder="请选择" style="width: 100%">
							<el-option :label="item.name" :value="item.id" v-for="(item, index) in put_list" :key="index"></el-option>
						</el-select>
					</el-form-item>
				</el-form>
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="resetForm">取 消</el-button>
					<el-button type="primary" @click="submitForm()">确 定</el-button>
				</div>
			</template>
		</el-dialog>

		<el-dialog v-model="dialogFormVisible_power" title="设置充电机功率" width="500">
			<el-form :model="form_power" ref="ruleFormRef_power">
				<el-form-item label="充电机功率(KW)" prop="power" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
					<el-input-number v-model="form_power.power" :min="1" :max="280" />
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="reset_dialog_power">取消</el-button>
					<el-button type="primary" @click="submit_dialog_power"> 确认 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { SysChargeMonitorApi, SysSystemBaseconfigApi } from '/@/api-services/api';
import { ElMessageBox, ElMessage } from 'element-plus';
import { storeToRefs } from 'pinia';
import { useTagsViewRoutes } from '/@/stores/tagsViewRoutes';
import battery from './components/battery.vue';
import { ArrowDown } from '@element-plus/icons-vue';
const storesTagsViewRoutes = useTagsViewRoutes();

const { isTagsViewCurrenFull } = storeToRefs(storesTagsViewRoutes);

import { onMounted, reactive, ref, markRaw, onActivated, nextTick, watch, onBeforeUnmount } from 'vue';
import * as echarts from 'echarts';

const char_nums_obj = ref({
	chargeTotalCount: 0,
	chargeTodayCount: 0,
});
const moveruleFormref = ref(null);
const all_powers = ref(0);
const mBmBatteryCountInfo = ref(null);
const tableData_center = ref(null);
const batter_list = ref([]);
const fSwapSoc = ref(null);
const fFullSoc = ref(null);
const checkchargbino = ref(null);
const table_error_list = ref(null);
const movedialogVisible = ref(false);
const dialogFormVisible_power = ref(false);
const demo_loading = ref(false);
const isshowing_charts = ref(false);
const innerVisible = ref(false);
const moveruleForm = ref({
	name: undefined,
});
const homeLineRef = ref(null);
const homeLineRef_EQM = ref(null);
const batter_status = ref({
	btyTotalCount: 0,
	canSwapCount: 0,
	chargingCount: 0,
});
const state = ref({
	loading: false,
	tableParams: {
		page: 1,
		pageSize: 10,
	},
	tenantData: [],
});
const put_list = ref([]);
const moverules = ref({
	name: [{ required: true, message: '请选择', trigger: 'blur' }],
});
const ChooseSpace = ref({
	swapSoc: 0,
	chargeSoc: 0,
});
const timer = ref(null);
const timer_charts = ref(null);
const seven_x_data = ref([]);
const seven_x_data_EQM = ref([]);
const seven_y_data_emeterEnergy = ref([]);
const seven_y_data_emeterEnergyChange = ref([]);
onMounted(async () => {
	handle_charge();
	timer.value = setInterval(() => {
		handle_charge();
	}, 4000);
	timer_charts.value = setInterval(() => {
		isshowing_charts.value = !isshowing_charts.value;
		if (isshowing_charts.value) {
			nextTick(() => {
				initLineChart();
			});
		} else {
			nextTick(() => {
				initLineChart_EQM();
			});
		}
	}, 10000);
	handle_chargeBin();
	// handle_char_info_table();
	initEchartsResize();
	handle_char_count();
	handle_getsoc();
	handle_BatteryStatusInfo();
	handle_apiSevenDaysElectricalEnergyGet();
});

onBeforeUnmount(() => {
	clearInterval(timer.value);
	clearInterval(timer_charts.value);
	timer.value = null;
	timer_charts.value = null;
});
// 由于页面缓存原因，keep-alive
onActivated(() => {
	initEchartsResizeFun();
});
watch(
	() => isTagsViewCurrenFull.value,

	() => {
		initEchartsResizeFun();
	}
);
const handle_getsoc = async () => {
	const response = await getAPI(SysSystemBaseconfigApi).apiBaseSetStationConfigInfoPost();
	ChooseSpace.value = response.data?.data;
};

const handle_chargestatus = async (data) => {
	switch (data) {
		case 0:
			return '未知';
		case 1:
			return '正在充电';
		case 2:
			return '无电池';
		case 3:
			return '禁用';
		case 4:
			return '充电停止';
	}
};
const handle_charge = async () => {
	// const response = await getAPI(SysChargeMonitorApi).apiChargeChargePositionQueryPost(data);
	const response = await getAPI(SysChargeMonitorApi).apiGetChargMonitorChargBinData();
	batter_list.value = response.data?.data;
	if (batter_list.value.length > 0) {
		let str = 0;
		for (var i = 0; i < batter_list.value.length; i++) {
			str += batter_list.value[i].power;
		}
		all_powers.value = str;
	}
};

const handle_BatteryStatusInfo = async () => {
	const response = await getAPI(SysChargeMonitorApi).apiBatteryStatusInfoGet();
	batter_status.value = response.data?.data;
};

const handle_char_count = async () => {
	const response = await getAPI(SysChargeMonitorApi).apiGetSwapAndChargingCountData();
	char_nums_obj.value = response.data.data;
};

const handle_apiSevenDaysElectricalEnergyGet = async () => {
	const response = await getAPI(SysChargeMonitorApi).apiSevenDaysElectricalEnergyGet();
	let str_emeterEnergy = response.data.data?.emeterEnergy;
	let str_emeterEnergyChange = response.data.data?.emeterEnergyChange;
	let x_data = [];
	let x_data_EQM = [];
	let emeterEnergy_y_data = [];
	let emeterEnergyChange_y_data = [];
	if (str_emeterEnergy.length > 0) {
		for (var i = 0; i < str_emeterEnergy.length; i++) {
			let uploadTime = new RegExp('00:00:00');
			x_data.push(str_emeterEnergy[i].uploadTime.replace(uploadTime, ''));
			// x_data.push(str_emeterEnergy[i].uploadTime);
			emeterEnergy_y_data.push(str_emeterEnergy[i].value);
		}
		for (var i = 0; i < str_emeterEnergyChange.length; i++) {
			let uploadTime = new RegExp('00:00:00');
			x_data_EQM.push(str_emeterEnergy[i].uploadTime.replace(uploadTime, ''));
			emeterEnergyChange_y_data.push(str_emeterEnergy[i].value);
		}
	}
	seven_x_data.value = x_data;
	seven_x_data_EQM.value = x_data_EQM;
	seven_y_data_emeterEnergy.value = emeterEnergy_y_data;
	seven_y_data_emeterEnergyChange.value = emeterEnergyChange_y_data;
	nextTick(() => {
		initLineChart_EQM();
	});
};

const handle_char_info_table = async () => {
	state.value.loading = true;
	let params = Object.assign(state.value.tableParams);
	var res = await getAPI(SysChargeMonitorApi).apiChargeChargePositionQueryPost(params);
	// console.log(res, '数据');

	state.value.tenantData = res.data?.items;
	state.value.loading = false;
};

const handle_chargeBin = async () => {
	let data = {
		page: 1,
		pageSize: 10,
	};
	const response = await getAPI(SysChargeMonitorApi).apiGetChargeBinOptionPost();
	let array = response.data.data;
	let array_xiu = array.filter((item) => {
		// return (item.chargeStatus == 2 || item.chargeStatus == 4) && item.exists == 0 && item.amtLock == 0 && item.status == 1;
		return item.exists == 0 && item.amtLock == 0 && item.status == 1;
	});
	put_list.value = array_xiu;
};
const ischargeStatus_dialog = ref(false);
const handle_remove = async (data, chargeStatus) => {
	if (chargeStatus == 0) {
		ischargeStatus_dialog.value = true;
	}
	// alert('1');
	handle_chargeBin();
	checkchargbino.value = data;
	movedialogVisible.value = true;
};
const dele_handle = async (data) => {
	const response = await getAPI(SysChargeMonitorApi).apiSetChargingBinStatusPost(data, 0);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
};
const dele_handle_able = async (data) => {
	const response = await getAPI(SysChargeMonitorApi).apiSetChargingBinStatusPost(data, 1);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
};
const getSWAPMONITORING_CHARGESTART = async (data) => {
	const response = await getAPI(SysChargeMonitorApi).apiSetStartChargeByBinNoGet(data);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
};
const getSWAPMONITORING_CHARGESTOP = async (data) => {
	const response = await getAPI(SysChargeMonitorApi).apiSetStopChargeByBinNoGet(data);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
};
const getUpdateCanChargeFlagGet = async (id, flag) => {
	const response = await getAPI(SysChargeMonitorApi).apiUpdateCanChargeFlagGet(id, flag);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
};

const getapiUpdateCanSwapFlagGet = async (id, flag) => {
	const response = await getAPI(SysChargeMonitorApi).apiUpdateCanSwapFlagGet(id, flag);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
};

const handlepusherror = async () => {};
const handlepushlog = async () => {};
const resetForm = async () => {
	ischargeStatus_dialog.value = false;
	movedialogVisible.value = false;
	moveruleForm.value.name = undefined;
};
const submitForm = async () => {
	moveruleFormref.value.validate(async (valid) => {
		if (valid) {
			if (ischargeStatus_dialog.value) {
				ElMessageBox.confirm('当前充电机状态未知,是否确认移仓？', '警告', {
					confirmButtonText: '确认',
					cancelButtonText: '取消',
					type: 'warning',
				})
					.then(async () => {
						innerVisible.value = false;
						movedialogVisible.value = false;
						demo_loading.value = true;
						let data = {
							removeBinNo: checkchargbino.value,
							putBinNo: moveruleForm.value.name,
						};
						const response = await getAPI(SysChargeMonitorApi).apiSetBatteryRelocationPost(data.removeBinNo, data.putBinNo);
						if (response.data.isSuccess) {
							ElMessage.success('操作成功');
						} else {
							ElMessage.error(response.data.msg);
						}
						demo_loading.value = false;
						resetForm();
					})
					.catch(() => {
						
					});
			} else {
				innerVisible.value = false;
				movedialogVisible.value = false;
				demo_loading.value = true;
				let data = {
					removeBinNo: checkchargbino.value,
					putBinNo: moveruleForm.value.name,
				};
				const response = await getAPI(SysChargeMonitorApi).apiSetBatteryRelocationPost(data.removeBinNo, data.putBinNo);
				if (response.data.isSuccess) {
					ElMessage.success('操作成功');
				} else {
					ElMessage.error(response.data.msg);
				}
				demo_loading.value = false;
				resetForm();
			}
		} else {
			// console.log('error');
			return false;
		}
	});
};
const state_chart = ref({
	homeChartOne: null,
	homeChartTwo: null,
	myCharts: [],
	theme: '',
});
// 折线图
const initLineChart = () => {
	state_chart.value.homeChartOne = markRaw(echarts.init(homeLineRef.value, state_chart.value.theme));
	const option = {
		backgroundColor: '',
		title: {
			text: '整站七天内直流电能数据',
			x: 'left',
			textStyle: { fontSize: '15', color: '#303133' },
		},
		grid: { top: 70, right: 20, bottom: 30, left: 30 },
		tooltip: {
			trigger: 'axis',
		},
		legend: { data: ['直流'], right: 0 },
		xAxis: {
			data: seven_x_data.value,
		},
		yAxis: [
			{
				type: 'value',
				name: '(kwh)',
				splitLine: { show: true, lineStyle: { type: 'dashed', color: '#f5f5f5' } },
			},
		],
		series: [
			{
				name: '直流',
				type: 'line',
				symbolSize: 6,
				symbol: 'circle',
				smooth: true,
				data: seven_y_data_emeterEnergy.value,
				lineStyle: { color: '#fe9a8b' },
				itemStyle: { color: '#fe9a8b', borderColor: '#fe9a8b' },
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{ offset: 0, color: '#fe9a8bb3' },
						{ offset: 1, color: '#fe9a8b03' },
					]),
				},
			},
		],
	};
	state_chart.value.homeChartOne.setOption(option);
	state_chart.value.myCharts.push(state_chart.value.homeChartOne);
};

const initLineChart_EQM = () => {
	state_chart.value.homeChartTwo = markRaw(echarts.init(homeLineRef_EQM.value, state_chart.value.theme));
	const option_EQM = {
		backgroundColor: '',
		title: {
			text: '整站七天内交流电能数据',
			x: 'left',
			textStyle: { fontSize: '15', color: '#303133' },
		},
		grid: { top: 70, right: 20, bottom: 30, left: 30 },
		tooltip: {
			trigger: 'axis',
		},
		legend: { data: ['交流'], right: 0 },
		xAxis: {
			data: seven_x_data_EQM.value,
		},
		yAxis: [
			{
				type: 'value',
				name: '(kwh)',
				splitLine: { show: true, lineStyle: { type: 'dashed', color: '#f5f5f5' } },
			},
		],
		series: [
			{
				name: '交流',
				type: 'line',
				symbolSize: 6,
				symbol: 'circle',
				smooth: true,
				data: seven_y_data_emeterEnergyChange.value,
				lineStyle: { color: '#fe9a8b' },
				itemStyle: { color: '#fe9a8b', borderColor: '#fe9a8b' },
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{ offset: 0, color: '#fe9a8bb3' },
						{ offset: 1, color: '#fe9a8b03' },
					]),
				},
			},
		],
	};
	state_chart.value.homeChartTwo.setOption(option_EQM);
	state_chart.value.myCharts.push(state_chart.value.homeChartTwo);
};

// 批量设置 echarts resize
const initEchartsResizeFun = () => {
	nextTick(() => {
		for (let i = 0; i < state_chart.value.myCharts.length; i++) {
			setTimeout(() => {
				state_chart.value.myCharts[i].resize();
			}, i * 1000);
		}
	});
};

const handleCommand = (command, item) => {
	// console.log(command, 'command');
	// console.log(item, 'item');
	switch (command) {
		case 'a':
			getSWAPMONITORING_CHARGESTART(item.no);
			break;
		case 'b':
			handle_power(item);
			break;
		case 'c':
			getSWAPMONITORING_CHARGESTOP(item.no);
			break;
	}
};

const handle_power = async (row) => {
	const response = await getAPI(SysChargeMonitorApi).apiSetBinInfoChargePowerGet(row.code);
	if (response.data.isSuccess) {
		form_power.value.power = response.data.data;
	} else {
		ElMessage.error(response.data.msg);
	}
	form_power.value.code = row.code;
	dialogFormVisible_power.value = true;
};
const form_power = ref({
	code: undefined,
	power: 100,
});
const reset_dialog_power = async () => {
	form_power.value.code = undefined;
	form_power.value.power = 100;
	dialogFormVisible_power.value = false;
};

const ruleFormRef_power = ref(null);

const submit_dialog_power = async () => {
	ruleFormRef_power.value.validate(async (valid) => {
		if (!valid) return;
		const response = await getAPI(SysChargeMonitorApi).apiSendPowerRegulationGet(form_power.value.code, form_power.value.power);
		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error(response.data.msg);
		}
		reset_dialog_power();
	});
};

// 批量设置 echarts resize
const initEchartsResize = () => {
	window.addEventListener('resize', initEchartsResizeFun);
};
</script>

<style lang="less" scoped>
@import url('./index.less');
.error_table {
	display: flex;
	flex-direction: column;
}
// :deep() .el-table__header-wrapper {
// 	height: 48px;
// }
:deep(.el-dialog__title) {
	color: #fff;
	font-size: 12px;
}
:deep(.el-overlay-dialog .el-dialog__title) {
	color: #fff;
	font-size: 12px;
}
:deep(.el-carousel__container) {
	height: 100% !important;
	// background: skyblue;
}
</style>
