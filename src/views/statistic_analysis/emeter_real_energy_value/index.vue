<template>
	<div class="sys-tenant-container">
		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<h2>电能表分钟值直流图表</h2>
			<div id="charts_content" ref="homeLineRef"></div>
		</el-card>
		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<h2>电能表分钟值交流图表</h2>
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
	handleQuery();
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
	var res = await getAPI(SysEmeterTotalEnergyApi).apiGetGetTodayMinutelyElectricalData();
	state.loading_Eme = false;
	let str_emeterEnergy = res.data.data?.emeterEnergy || [];
	let str_emeterEnergy_EQM = res.data.data?.emeterEnergyChange || [];
	state.tenantData_Eme = [...str_emeterEnergy, ...str_emeterEnergy_EQM];

	let x_data: any[] = [];
	let x_data_EQM: any[] = [];
	let emeterEnergy_y_data: any[] = [];
	let emeterEnergy_y_data_EQN: any[] = [];
	if (str_emeterEnergy.length > 0) {
		for (var i = 0; i < str_emeterEnergy.length; i++) {
			x_data.push(str_emeterEnergy[i].code + '(' + str_emeterEnergy[i].minute + ')');
			emeterEnergy_y_data.push(str_emeterEnergy[i].value);
		}
	}
	if (str_emeterEnergy_EQM.length > 0) {
		for (var i = 0; i < str_emeterEnergy_EQM.length; i++) {
			x_data_EQM.push(str_emeterEnergy_EQM[i].code + '(' + str_emeterEnergy_EQM[i].minute + ')');
			emeterEnergy_y_data_EQN.push(str_emeterEnergy_EQM[i].value);
		}
	}
	state.seven_x_data = x_data;
	state.seven_x_data_EQM = x_data_EQM;
	state.seven_y_data_emeterEnergy = emeterEnergy_y_data;
	state.seven_y_data_emeterEnergy_EQM = emeterEnergy_y_data_EQN;

	nextTick(() => {
		initLineChart();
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
		legend: { data: ['直流'], right: 0 },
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
				name: '直流',
				type: 'line',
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
// 折线图交流
const initLineChart_EQM = () => {
	state_chart.homeChartTwo = markRaw(echarts.init(homeLineRef_EQM.value, state_chart.theme));
	const option = {
		backgroundColor: '',
		grid: { top: 70, right: 20, bottom: 30, left: 30 },
		tooltip: {
			trigger: 'axis',
		},
		legend: { data: ['交流'], right: 0 },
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
				name: '交流',
				type: 'line',
				symbolSize: 6,
				symbol: 'circle',
				smooth: true,
				data: state.seven_y_data_emeterEnergy_EQM,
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
				label: {
					show: true,
					position: 'top',
				},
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
