<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="充电机编号">
					<el-input v-model="state.queryParams.chargerNo" placeholder="请输入" clearable />
				</el-form-item>
				<el-form-item label="时间跨度">
					<!-- <el-input v-model="state.queryParams.timeType" placeholder="请选择" clearable /> -->
					<el-select v-model="state.queryParams.timeType" placeholder="请选择" size="small">
						<el-option label="日" value="1" />
						<el-option label="月" value="2" />
						<el-option label="年" value="3" />
					</el-select>
				</el-form-item>
				<el-form-item label="时间">
					<el-date-picker
						v-model="state.times"
						type="datetimerange"
						start-placeholder="开始"
						end-placeholder="结束"
						format="YYYY-MM-DD HH:mm:ss"
						value-format="YYYY-MM-DD HH:mm:ss"
						date-format="YYYY/MM/DD ddd"
						time-format="A hh:mm:ss"
						v-if="state.queryParams.timeType == '1'"
					/>
					<el-date-picker
						v-model="state.times"
						type="daterange"
						value-format="YYYY-MM-DD"
						range-separator="to"
						start-placeholder="开始"
						end-placeholder="结束"
						size="small"
						v-if="state.queryParams.timeType == '2'"
					/>

					<el-date-picker v-model="state.times" type="month" range-separator="to" value-format="YYYY-MM" size="small" v-if="state.queryParams.timeType == '3'" />
				</el-form-item>
				<el-form-item>
					<el-button-group>
						<el-button type="primary" icon="ele-Search" @click="handleQuery_dates"> 查询 </el-button>
						<el-button icon="ele-Refresh" @click="resetQuery"> 重置 </el-button>
						<el-button icon="ele-FolderOpened" @click="handleExport"> 导出 </el-button>

					</el-button-group>
				</el-form-item>
			</el-form>
		</el-card>
		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<h2>充电量统计信息</h2>
			<div id="charts_content" ref="homeLineRef"></div>
		</el-card>
		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<h2>充电量统计表信息</h2>
			<el-table :data="state.tenantData_Eme" style="width: 100%; margin-top: 10px" v-loading="state.loading_Eme" border ref="tableRef_eme">
				<!-- <el-table-column type="selection" width="55" fixed> </el-table-column> -->
				<el-table-column type="index" label="序号" width="55" align="center" fixed />
				<el-table-column prop="chargerNo" label="充电机编号" align="center" show-overflow-tooltip />
				<!-- <el-table-column prop="value" :label="$t('message.emeter_total_energy_value.Kilowatt_hour')" align="center" show-overflow-tooltip /> -->
				<el-table-column prop="time" label="上报时间" align="center" show-overflow-tooltip />
				<el-table-column prop="chargeCount" label="充电度数(kwh)" align="center" show-overflow-tooltip />
			</el-table>
			<el-pagination
				v-model:currentPage="state.tableParams.pageNum"
				v-model:page-size="state.tableParams.pageSize"
				:total="state.toTal"
				:page-sizes="[10, 20, 50, 100]"
				small
				background
				@size-change="handleSizeChange"
				@current-change="handleCurrentChange"
				layout="total, sizes, prev, pager, next, jumper"
			/>
		</el-card>
	</div>
</template>

<script lang="ts" setup name="sysTenant">
// 类型 1 2 3 日月年
import { onMounted, reactive, ref, markRaw, nextTick, onActivated, watch } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import { downloadByData, getFileName } from '/@/utils/download';

import { getAPI } from '/@/utils/axios-utils';
import { SysChargCapacityApi } from '/@/api-services/api';
import { storeToRefs } from 'pinia';
import { useTagsViewRoutes } from '/@/stores/tagsViewRoutes';
import * as echarts from 'echarts';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
const storesTagsViewRoutes = useTagsViewRoutes();

const { isTagsViewCurrenFull } = storeToRefs(storesTagsViewRoutes);
const tableRef = ref<RefType>();

const state = reactive({
	loading: false,
	loading_Eme: false,
	selectlist: [] as EmptyObjectType[],
	tenantData: [] as any,
	tenantData_Eme: [] as any,
	queryParams: {
		chargerNo: undefined,
		timeType: '2',
		startTime: undefined,
		endTime: undefined,
	},
	times: '',
	tableParams: {
		pageNum: 1,
		pageSize: 10,
	},
	toTal: 0 as any,
	editTenantTitle: '',
	seven_x_data: [] as any,
	seven_y_data_emeterEnergy: [] as any,
	seven_y_data_emeterEnergy_EQM: [] as any,
});
const homeLineRef = ref();

onMounted(async () => {
	handleQuery();
	handleQuery_table();
	initEchartsResize();
});
// 由于页面缓存原因，keep-alive
onActivated(() => {
	initEchartsResizeFun();
});
watch(
	() => isTagsViewCurrenFull,

	() => {
		initEchartsResizeFun();
	}
);

const handleExport = async () => {
	// let params = {};
	let params = Object.assign(state.queryParams, state.tableParams);
	const response = await getAPI(SysChargCapacityApi).apiExportEquipAlarmProcessRecordPost(params, { responseType: 'blob' });
	// var fileName = getFileName(response.headers);
	var fileName = '充电量统计表.xlsx';
	// var fileName = '设备已处理故障日志表.xlsx';
	downloadByData(response.data as any, fileName);
};

// 批量设置 echarts resize
const initEchartsResize = () => {
	window.addEventListener('resize', initEchartsResizeFun);
};

const resetQuery = () => {
	state.queryParams.chargerNo = undefined;
	(state.queryParams.startTime = undefined), (state.queryParams.endTime = undefined), (state.queryParams.timeType = '2'), handleQuery();
	handleQuery_table();
};

const handleQuery_table = async () => {
	let params = Object.assign(state.queryParams, state.tableParams);

	var res = await getAPI(SysChargCapacityApi).apiGetAllEmeterEnergyChangeGet(params);
	// console.log(res, 'table');

	state.tenantData_Eme = res.data.data?.rows ?? [];
	state.toTal = res.data.data?.toTal ?? 0;
};

const handleSizeChange = (val: number) => {
	state.tableParams.pageSize = val;
	handleQuery_table();
};

// 改变页码序号
const handleCurrentChange = (val: number) => {
	state.tableParams.pageNum = val;
	handleQuery_table();
};
// 批量设置 echarts resize
const initEchartsResizeFun = () => {
	nextTick(() => {
		for (let i = 0; i < state_chart.myCharts.length; i++) {
			setTimeout(() => {
				state_chart.myCharts[i].resize();
			}, i * 1000);
		}
	});
};
const handleQuery_dates = () => {
	// console.log(state.times[state.times.length - 1], 'times');
	if (state.queryParams.timeType == '3' && state.times != '') {
		state.queryParams.startTime = state.times + '-01 00:00:00';
		state.queryParams.endTime = getCurrentDate() + ' 23:59:59';
	} else if (state.queryParams.timeType == '2' && state.times != '') {
		state.queryParams.startTime = state.times[0] + ' 00:00:00';
		state.queryParams.endTime = state.times[1] + ' 23:59:59';
	} else if (state.queryParams.timeType == '1' && state.times != '') {
		// console.log(state.times);
		state.queryParams.startTime = state.times[0];
		state.queryParams.endTime = state.times[1];
	}
	handleQuery();
	handleQuery_table();
};
const getCurrentDate = () => {
	const date = new Date();
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始
	const day = String(date.getDate()).padStart(2, '0');

	return `${year}-${month}-${day}`;
};
// 查询操作
const handleQuery = async () => {
	state.loading_Eme = true;
	// console.log(state.queryParams, 'state.queryParams');

	var res = await getAPI(SysChargCapacityApi).apiTEgEmeterTotalEnergyValuePageGet(state.queryParams);
	let tenantData_Eme = res.data?.data ?? [];
	// console.log(res, 'res');
	let x_data = [];
	let y_data = [];
	for (let item of tenantData_Eme) {
		x_data.push(item.time);
		y_data.push(item.chargeCount);
	}
	state.seven_x_data = x_data;
	state.seven_y_data_emeterEnergy = y_data;

	state.loading_Eme = false;

	nextTick(() => {
		initLineChart();
	});
};

const state_chart = reactive({
	homeChartOne: null as any,
	homeChartTwo: null,
	myCharts: [] as any,
	theme: '',
});

// 折线图
const initLineChart = () => {
	state_chart.homeChartOne = markRaw(echarts.init(homeLineRef.value, state_chart.theme));
	const option = {
		backgroundColor: '',
		grid: { top: 70, right: 20, bottom: 30, left: 50 },
		tooltip: {
			trigger: 'axis',
		},
		legend: {
			data: ['充电量'],

			right: 0,
		},
		xAxis: {
			data: state.seven_x_data,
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
				name: '充电量',
				// name: "直流",

				type: 'bar',
				symbolSize: 6,
				symbol: 'circle',
				smooth: true,
				data: state.seven_y_data_emeterEnergy,
				lineStyle: { color: '#fe9a8b' },
				itemStyle: { color: '#fe9a8b', borderColor: '#fe9a8b' },
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{ offset: 0, color: '#fe9a8bb3' },
						{ offset: 1, color: '#fe9a8b03' },
					]),
				},
				label: {
					show: true,
					position: 'top',
				},
			},
		],
	};
	state_chart.homeChartOne.setOption(option);
	state_chart.myCharts.push(state_chart.homeChartOne);
};
</script>
<style lang="less" scoped>
#charts_content {
	width: 100%;
	height: 100%;
}
</style>
