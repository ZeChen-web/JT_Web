<template>
	<div class="sys-tenant-container">
		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<h2>换电次数月份统计图(当月)</h2>
			<div id="charts_content" ref="homeLineRef"></div>
		</el-card>
		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<h2>换电次数年份统计图(今年)</h2>
			<div id="charts_content_EQM" ref="homeLineRef_EQM"></div>
		</el-card>
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref, markRaw, nextTick, onActivated, watch } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';

import { getAPI } from '/@/utils/axios-utils';
import { SysEmeterTotalEnergyApi } from '/@/api-services/api';
import { storeToRefs } from 'pinia';
import { useTagsViewRoutes } from '/@/stores/tagsViewRoutes';
import * as echarts from 'echarts';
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
		code: undefined,
	},
	tableParams: {
		pageNum: 1,
		pageSize: 10,
	},
	total: 0 as any,
	editTenantTitle: '',
	seven_x_data: [] as any,
	seven_x_data_EQM: [] as any,
	seven_y_data_emeterEnergy: [] as any,
	seven_y_data_emeterEnergy_EQM: [] as any,
});
const homeLineRef = ref();
const homeLineRef_EQM = ref();

onMounted(async () => {
	// 月
	handleQuery();
	handleQuery_EQM();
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
// 批量设置 echarts resize
const initEchartsResize = () => {
	window.addEventListener('resize', initEchartsResizeFun);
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
// 查询操作
const handleQuery = async () => {
	state.loading_Eme = true;
	var res = await getAPI(SysEmeterTotalEnergyApi).apiGetMonthResultData();

	state.loading_Eme = false;
	let str_emeterEnergy = res.data?.data || [];
	let x_data: any[] = [];
	let emeterEnergy_y_data: any[] = [];

	for (var i = 0; i < str_emeterEnergy.length; i++) {
		x_data.push(str_emeterEnergy[i].createdTime.slice(0,10));
		emeterEnergy_y_data.push(str_emeterEnergy[i].toltalSwapCount);
	}	
	state.seven_x_data = x_data;
	state.seven_y_data_emeterEnergy = emeterEnergy_y_data;

	nextTick(() => {
		initLineChart();
		// initLineChart_EQM();
	});
};

const handleQuery_EQM = async () => {
	state.loading_Eme = true;
	var res = await getAPI(SysEmeterTotalEnergyApi).apiGetYearResultData();

	state.loading_Eme = false;
	let str_emeterEnergy = res.data?.data || [];
	let x_data: any[] = [];
	let emeterEnergy_y_data: any[] = [];

	for (var i = 0; i < str_emeterEnergy.length; i++) {
		x_data.push(str_emeterEnergy[i].createdTime);
		emeterEnergy_y_data.push(str_emeterEnergy[i].toltalSwapCount);
	}	
	state.seven_x_data_EQM = x_data;
	state.seven_y_data_emeterEnergy_EQM = emeterEnergy_y_data;

	nextTick(() => {
		// initLineChart();
		initLineChart_EQM();
	});
};

const state_chart = reactive({
	homeChartOne: null as any,
	homeChartTwo: null as any,
	myCharts: [] as any,
	theme: '',
});

// 折线图直流
const initLineChart = () => {
	state_chart.homeChartOne = markRaw(echarts.init(homeLineRef.value, state_chart.theme));
	const option = {
		backgroundColor: '',
		grid: { top: 70, right: 20, bottom: 30, left: 30 },
		tooltip: {
			trigger: 'axis',
		},
		legend: { data: ['换电次数'], right: 0 },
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
				name: '换电次数',
				type: 'bar',
				barWidth: 30,
				label: {
					show: true,
					position: 'top',
				},
				// yAxisIndex: 1,
				itemStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{ offset: 0, color: 'rgba(108,80,243,0.3)' },
						{ offset: 1, color: 'rgba(108,80,243,0)' },
					]),
					//柱状图圆角
					borderRadius: [30, 30, 0, 0],
				},
				data: state.seven_y_data_emeterEnergy,
			},
		],
	};
	state_chart.homeChartOne.setOption(option);
	state_chart.myCharts.push(state_chart.homeChartOne);
};
// 折线图交流
const initLineChart_EQM = () => {
	state_chart.homeChartTwo = markRaw(echarts.init(homeLineRef_EQM.value, state_chart.theme));
	const option = {
		backgroundColor: '',
		grid: { top: 70, right: 20, bottom: 30, left: 30 },
		tooltip: {
			trigger: 'axis',
		},
		legend: { data: ['换电次数'], right: 0 },
		xAxis: {
			data: state.seven_x_data_EQM,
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
				name: '换电次数',
				type: 'bar',
				barWidth: 30,
				label: {
					show: true,
					position: 'top',
				},
				// yAxisIndex: 1,
				itemStyle: {
					color: new echarts.graphic.LinearGradient(2, 2, 4, 1, [
						{ offset: 0, color: 'rgba(80, 195, 148,1)' },
						{ offset: 1, color: 'rgba(148,195,80,0.5)' },
					]),
					//柱状图圆角
					borderRadius: [30, 30, 0, 0],
				},
				data: state.seven_y_data_emeterEnergy_EQM,
			},
		],
	};
	state_chart.homeChartTwo.setOption(option);
	state_chart.myCharts.push(state_chart.homeChartTwo);
};
</script>
<style lang="less" scoped>
#charts_content,
#charts_content_EQM {
	width: 100%;
	height: 100%;
}
</style>
