<template>
	<div class="sys-tenant-container">
		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<h2>电能表小时值直流图表</h2>
			<div id="charts_content" ref="homeLineRef"></div>
		</el-card>
		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<h2>电能表小时值交流图表</h2>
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
	seven_x_tips: [] as any,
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
	var res = await getAPI(SysEmeterTotalEnergyApi).apiGetLastDayMeterData();
	// console.log(res);

	state.loading_Eme = false;
	let str_emeterEnergy = res.data?.data;
	let y_name = [];
	let y_value_array = [];
	let y_value_array_EQM = [];
	for (let i = 0; i < str_emeterEnergy.length; i++) {
		let index = str_emeterEnergy[i].time.lastIndexOf(':');
		let str = str_emeterEnergy[i].time.substring(0, index);
		state.seven_x_data.push(str);
		if (i == 0) {
			for (let j = 0; j < str_emeterEnergy[i].emeterEnergy.length; j++) {
				y_name.push(str_emeterEnergy[i].emeterEnergy[j].code);
			}
		}
	}
	state.seven_x_tips = y_name;
	for (let k = 0; k < y_name.length; k++) {
		let y_value_item = [];
		let y_value_item_EQM = [];
		for (let j = 0; j < str_emeterEnergy.length; j++) {
			y_value_item.push(str_emeterEnergy[j].emeterEnergy[k].value);
			y_value_item_EQM.push(str_emeterEnergy[j].emeterEnergyChange[k].value);
		}
		let str_item = {
			name: y_name[k],
			type: 'line',
			barWidth: 30,
			label: {
				show: true,
				position: 'top',
			},
			data: y_value_item,
		};
		let str_item_EQM = {
			name: y_name[k],
			type: 'line',
			barWidth: 30,
			label: {
				show: true,
				position: 'top',
			},
			data: y_value_item_EQM,
		};
		y_value_array[k] = str_item;
		y_value_array_EQM[k] = str_item_EQM;
	}
	state.seven_y_data_emeterEnergy = y_value_array;
	state.seven_y_data_emeterEnergy_EQM = y_value_array_EQM;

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
		legend: { data: state.seven_x_tips, right: 0 },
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
		series: state.seven_y_data_emeterEnergy,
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
		legend: { data: state.seven_x_tips, right: 0 },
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
		series: state.seven_y_data_emeterEnergy_EQM,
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
