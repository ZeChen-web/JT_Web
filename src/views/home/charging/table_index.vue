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
			<el-col :span="4">
				<div class="left_hinge">
					<div>
						<div class="hinge_topsdates">
							<i class="el-icon-s-flag"></i>
							关键数据 / KEY DATA
						</div>
						<!--  -->
						<div class="today_energy">
							<div>
								<span>今日充电总能耗</span>
								<span>单位KWH</span>
							</div>
							<div>-------------------------</div>
							<div class="numbers_family">1793.338</div>
						</div>
						<!--  -->
						<div class="interval_line"></div>
						<!--  -->
						<div class="batter_dates">
							<div>
								<div class="allow_big">
									<div>
										<span></span>
										<span>允许充电最大总功率</span>
									</div>
									<span>单位KW</span>
									<span class="numbers_family">2240</span>
								</div>
								<div class="allow_big">
									<div>
										<span></span>
										<span>当前充电总功率</span>
									</div>
									<span>单位KW</span>
									<span class="numbers_family">{{ (all_powers / 1000).toFixed(2) }}</span>
								</div>
							</div>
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
							</div>
						</div>
					</div>
					<!-- echarts 表格 -->
					<div class="batter_charts">
						<div id="charts_content" ref="homeLineRef"></div>
						<!-- <Echart :options="options" id="charts_content" height="100%" width="100%"></Echart> -->
					</div>
				</div>
			</el-col>
			<el-col :span="20">
				<div class="strategy_center">
					<div class="infor_monitor">充电机信息监控</div>
					<!--  -->
					<div class="batter_eight">
						<!-- <div class="box_items" style="position: relative">
							<div>
								<span>0</span>
								<i class="el-icon-copy-document"></i>
							</div>
							<span>缓存仓</span>
							<span>是否有电池: {{ all_remove_list[0] == 3 ? '有电池' : '无电池' }}</span>
							<el-button class="moving" size="small" type="success" @click="handle_remove(0)" v-if="all_remove_list[0] == 3">移仓</el-button>
						</div> -->
						<div v-for="(item, index) in batter_list" :key="index" class="box_items" style="position: relative" v-loading="demo_loading" element-loading-text="移仓中...">
							<div>
								<span>{{ item.name }}</span>
								<i class="el-icon-copy-document"></i>
							</div>
							<span v-if="item.cacheBinFlag != 1">功率(kW):{{ (item.power / 1000).toFixed(2) }}</span>
							<span v-if="item.cacheBinFlag != 1">当前状态: {{ item.status == 0 ? '禁用' : '启用' }}</span>
							<el-button class="moving" size="small" type="success" @click="handle_remove(item.no)" v-if="item.exists == 1 && item.amtLock == 0 && (item.cacheBinFlag == 1 || item.chargeStatus == 2 || item.chargeStatus == 4)"
								>移仓</el-button
							>
							<el-popconfirm title="确定要设置禁用吗？" @confirm="dele_handle(item.no)" v-if="item.status == 1">
								<template #reference>
									<el-button type="danger" size="small" plain class="prohibit_btn">仓位禁用</el-button>
								</template>
							</el-popconfirm>
							<el-popconfirm title="确定要设置启用吗？" @confirm="dele_handle_able(item.no)" v-else>
								<template #reference>
									<el-button type="primary" size="small" plain class="prohibit_btn">仓位启用</el-button>
								</template>
							</el-popconfirm>
						</div>
					</div>
					<!--  -->
					<div class="strategy_soc">
						<span></span>
						<span>换电策略SOC</span>
						<span>{{ ChooseSpace.swapSoc }}%</span>
						<span></span>
						<span>充电策略SOC</span>
						<span>{{ ChooseSpace.chargeSoc }}%</span>
					</div>
					<div class="center_table">
						<el-table
							:data="batter_list"
							style="width: 100%"
							height="100%"
							:header-row-style="{
								fontSize: '12px',
							}"
							:default-expand-all="true"
							border
						>
							<el-table-column type="expand">
								<template #default="props">
									<el-row v-if="props.row.cacheBinFlag != 1">
										<el-col :span="3" style="padding: 3px 0; color: #11559c">充电时间:{{ props.row.chargingTime }}</el-col>
										<el-col :span="3" style="padding: 3px 0; color: #11559c">剩余时间:{{ props.row.estimatedRemainingTime }}</el-col>
										<el-col :span="3" style="padding: 3px 0; color: #11559c">充电电量:{{ props.row.onceElectricCharge }}</el-col>
										<el-col :span="3" style="padding: 3px 0; color: #11559c">需求电压:{{ props.row.bmsNeedVoltage }}</el-col>
										<el-col :span="3" style="padding: 3px 0; color: #11559c">需求电流:{{ props.row.bmsNeedCurrent }}</el-col>
										<el-col :span="3" style="padding: 3px 0; color: #11559c">充电电流:{{ props.row.totalCurrent }}</el-col>
										<el-col :span="3" style="padding: 3px 0; color: #11559c">电池最高温度:{{ props.row.cellTemperatureMax }}</el-col>
										<el-col :span="3" style="padding: 3px 0; color: #11559c">电池最低温度:{{ props.row.cellTemperatureMin }}</el-col>
									</el-row>
								</template>
							</el-table-column>
							<el-table-column label="仓位" align="center" type="index" width="100"></el-table-column>
							<el-table-column prop="batteryNo" label="电池编号" align="center"> </el-table-column>
							<el-table-column prop="batteryCapacity" label="电池度数(kWh)" align="center"> </el-table-column>
							<el-table-column prop="soc" label="当前SOC(%)" align="center"> </el-table-column>
							<el-table-column label="电池状态" align="center">
								<template #default="scope">
									<template v-if="scope.row.cacheBinFlag != 1">
										<el-tag v-if="scope.row.chargeStatus == 0"> 未知 </el-tag>
									<el-tag v-if="scope.row.chargeStatus == 1"> 正在充电 </el-tag>
									<el-tag v-if="scope.row.chargeStatus == 2"> 无电池 </el-tag>
									<el-tag v-if="scope.row.chargeStatus == 3"> 故障 </el-tag>
									<el-tag v-if="scope.row.chargeStatus == 4"> 充电完成 </el-tag>
									</template>
								</template>
							</el-table-column>
							<el-table-column label="充电机是否连接" width="200" align="center">
								<template v-slot="scope">
									<template v-if="scope.row.cacheBinFlag != 1">
										<el-tag v-if="scope.row.chargeConnectFlag" type="success"> 连接 </el-tag>
									<el-tag v-if="scope.row.chargeConnectFlag == false" type="info"> 未连接 </el-tag>
									</template>
								</template>
							</el-table-column>
							<el-table-column label="电池操作" width="200" align="center">
								<template v-slot="scope">
									<template v-if="scope.row.cacheBinFlag != 1">
										<el-popconfirm title="确定要设置启动吗？" @confirm="getSWAPMONITORING_CHARGESTART(scope.row.no)">
										<template #reference>
											<el-button size="small" type="primary">充电启动</el-button>
										</template>
									</el-popconfirm>
									<el-popconfirm title="确定要设置停止吗？" @confirm="getSWAPMONITORING_CHARGESTOP(scope.row.no)">
										<template #reference>
											<el-button size="small" type="danger">充电停止</el-button>
										</template>
									</el-popconfirm>
									</template>
								</template>
							</el-table-column>
						</el-table>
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
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { SysChargeMonitorApi, SysSystemBaseconfigApi } from '/@/api-services/api';
import { ElMessageBox, ElMessage } from 'element-plus';
import { storeToRefs } from 'pinia';
import { useTagsViewRoutes } from '/@/stores/tagsViewRoutes';
const storesTagsViewRoutes = useTagsViewRoutes();

const { isTagsViewCurrenFull } = storeToRefs(storesTagsViewRoutes);

import { onMounted, reactive, ref, markRaw, onActivated, nextTick, watch,onBeforeUnmount } from 'vue';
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
const demo_loading = ref(false);
const moveruleForm = ref({
	name: undefined,
});
const homeLineRef = ref(null);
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

onMounted(async () => {
	handle_charge();
	timer.value = setInterval(() => {
		handle_charge();
	}, 4000);
	handle_chargeBin();
	// handle_char_info_table();
	setTimeout(() => {
		initLineChart();
	}, 500);
	initEchartsResize();
	handle_char_count();
	handle_getsoc();
	handle_BatteryStatusInfo();
});

onBeforeUnmount(() => {
	clearInterval(timer.value);
	timer.value = null;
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
		return (item.chargeStatus == 2 || item.chargeStatus == 4) && item.exists == 0 && item.amtLock == 0 && item.status == 1;
	});
	put_list.value = array_xiu;
};

const handle_remove = async (data) => {
	// alert('1');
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
	movedialogVisible.value = false;
	moveruleForm.name = undefined;
};
const submitForm = async () => {
	moveruleFormref.value.validate(async (valid) => {
		if (valid) {
			demo_loading.value = true;
			let data = {
				removeBinNo: checkchargbino.value,
				putBinNo: moveruleForm.value.name,
			};
			// console.log(data, '数据');
			const response = await getAPI(SysChargeMonitorApi).apiSetBatteryRelocationPost(data.removeBinNo, data.putBinNo);
			if (response.data.isSuccess) {
				ElMessage.success('操作成功');
			} else {
				ElMessage.error(response.data.msg);
			}
			demo_loading.value = false;
			resetForm();
		} else {
			// console.log('error');
			return false;
		}
	});
};
const state_chart = ref({
	homeChartOne: null,
	myCharts: [],
	theme: '',
});
// 折线图
const initLineChart = () => {
	state_chart.value.homeChartOne = markRaw(echarts.init(homeLineRef.value, state_chart.value.theme));
	const option = {
		backgroundColor: '',
		title: {
			text: '整站七天内电能数据',
			x: 'left',
			textStyle: { fontSize: '15', color: '#303133' },
		},
		grid: { top: 70, right: 20, bottom: 30, left: 30 },
		tooltip: { trigger: 'axis' },
		legend: { data: ['七天', '电能'], right: 0 },
		xAxis: {
			data: ['5.30', '5.29', '5.28', '5.27', '5.26'],
		},
		yAxis: [
			{
				type: 'value',
				name: '价格',
				splitLine: { show: true, lineStyle: { type: 'dashed', color: '#f5f5f5' } },
			},
		],
		series: [
			{
				name: '七天',
				type: 'line',
				symbolSize: 6,
				symbol: 'circle',
				smooth: true,
				data: [0, 41.1, 30.4, 65.1, 53.3],
				lineStyle: { color: '#fe9a8b' },
				itemStyle: { color: '#fe9a8b', borderColor: '#fe9a8b' },
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{ offset: 0, color: '#fe9a8bb3' },
						{ offset: 1, color: '#fe9a8b03' },
					]),
				},
			},
			{
				name: '电能',
				type: 'line',
				symbolSize: 6,
				symbol: 'circle',
				smooth: true,
				data: [0, 24.1, 7.2, 15.5, 42.4],
				lineStyle: { color: '#9E87FF' },
				itemStyle: { color: '#9E87FF', borderColor: '#9E87FF' },
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{ offset: 0, color: '#9E87FFb3' },
						{ offset: 1, color: '#9E87FF03' },
					]),
				},
				emphasis: {
					itemStyle: {
						color: {
							type: 'radial',
							x: 0.5,
							y: 0.5,
							r: 0.5,
							colorStops: [
								{ offset: 0, color: '#9E87FF' },
								{ offset: 0.4, color: '#9E87FF' },
								{ offset: 0.5, color: '#fff' },
								{ offset: 0.7, color: '#fff' },
								{ offset: 0.8, color: '#fff' },
								{ offset: 1, color: '#fff' },
							],
						},
						borderColor: '#9E87FF',
						borderWidth: 2,
					},
				},
			},
		],
	};
	state_chart.value.homeChartOne.setOption(option);
	state_chart.value.myCharts.push(state_chart.value.homeChartOne);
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
</style>
