<template>
	<div class="sys-tenant-container">
		<!-- <el-card class="full-table" shadow="hover" style="margin-top: 5px"> -->
			
			<div id="charts_content_one" ref="homeLineRef"></div>
		<!-- </el-card> -->
	
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref, markRaw, nextTick, onActivated, watch } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import { SysHomePageApi } from '/@/api-services/api';
import { getAPI } from '/@/utils/axios-utils';
import { SysEmeterTotalEnergyApi } from '/@/api-services/api';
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
		code: undefined,
	},
	tableParams: {
		pageNum: 1,
		pageSize: 10,
	},
	total: 0 as any,
	editTenantTitle: '',
	seven_x_data: [] as any,
	seven_y_data_emeterEnergy: [] as any,
	seven_y_data_emeterEnergy_EQM: [] as any,
});
const homeLineRef = ref();

onMounted(async () => {
	
	handleQuery();
	getswapstatus();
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

const lists = reactive({
	daylist: [] as any,
	countlist: [] as any,
	chargeCountlist: [] as any,
})

// 获取数据
const getswapstatus = async () => {
	var response = await getAPI(SysHomePageApi).apiGetHomePagelinePost();
	let alllist = response.data?.data || [];
	

	// console.log(alllist.day,"xxxxxxxx")
	// if (response.data.data.length > 0) {
		let day =[];
		let count =  [];
		let chargeCount = []
		for (var i = 0; i < alllist.length; i++) {
			day.push(alllist[i].day) 
			count.push(alllist[i].count) 
			chargeCount.push(alllist[i].chargeCount) 

		}
		lists.daylist = [...day]
		lists.countlist = [...count]		
		lists.chargeCountlist= [...chargeCount]	
	
	nextTick(() => {
		initLineChart();
	});
};
// 查询操作
const handleQuery = async () => {
	state.loading_Eme = true;
	var res = await getAPI(SysEmeterTotalEnergyApi).apiTEgEmeterTotalEnergyValuePageGet();
	// console.log(res,"res")
	state.loading_Eme = false;
	let str_emeterEnergy = res.data.data?.emeterEnergy || [];
	let str_emeterEnergy_EQM = res.data.data?.emeterEnergyChange || [];
	state.tenantData_Eme = [...str_emeterEnergy, ...str_emeterEnergy_EQM];

	let x_data: any[] = [];
	let emeterEnergy_y_data: any[] = [];
	let emeterEnergy_y_data_EQN: any[] = [];
	if (str_emeterEnergy.length > str_emeterEnergy_EQM.length) {
		for (var i = 0; i < str_emeterEnergy.length; i++) {
			// let uploadTime = new RegExp('00:00:00');
			x_data.push(str_emeterEnergy[i].code);
			emeterEnergy_y_data.push(str_emeterEnergy[i].value);
			for (var j = 0; j < str_emeterEnergy_EQM.length; j++) {
				if (str_emeterEnergy[i].code == str_emeterEnergy_EQM[j].code) {
					emeterEnergy_y_data_EQN.push(str_emeterEnergy_EQM[j].value);
				} else {
					emeterEnergy_y_data_EQN.push(0);
				}
			}
		}
	} else {
		foofat: for (var i = 0; i < str_emeterEnergy_EQM.length; i++) {
			// let uploadTime = new RegExp('00:00:00');
			x_data.push(str_emeterEnergy_EQM[i].code);
			emeterEnergy_y_data_EQN.push(str_emeterEnergy_EQM[i].value);
			foo: for (var j = 0; j < str_emeterEnergy.length; j++) {
				if (str_emeterEnergy_EQM[i].code == str_emeterEnergy[j].code) {
					// console.log(str_emeterEnergy_EQM[i].code, 'str_emeterEnergy_EQM[i].code');
					// console.log(str_emeterEnergy[j].code, 'str_emeterEnergy[j].code');
					// console.log(str_emeterEnergy[j].value, 'str_emeterEnergy[j].value');
					emeterEnergy_y_data.push(str_emeterEnergy[j].value);
					// return;
					break foo;
				}
			}
		}
	}
	state.seven_x_data = x_data;
	state.seven_y_data_emeterEnergy = emeterEnergy_y_data;
	state.seven_y_data_emeterEnergy_EQM = emeterEnergy_y_data_EQN;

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
		grid: { top: 70, right: 60, bottom: 30, left: 40 },
		tooltip: {
			trigger: 'axis',
		},
		legend: { 
			data: [ '换电数量', '充电电量'], 
		
		right: 0,
		textStyle: {
                    color: "#fff"
                }
 },
		// legend: { data: [ '直流', '交流'], 
		
		// right: 0 },
		xAxis: {
			// data:[1,2,3,4,5,6,7,8],
			data: lists.daylist,
			// data: state.seven_x_data,
			axisLine: {  //这是x轴文字颜色
                lineStyle: {
                    color: "#fff",
                }
            }

		},
		yAxis: [
			{
				type: 'value',
				name: '换电数量',
				axisLine: {  //这是x轴文字颜色
                lineStyle: {
                    color: "#fff",
                },
				axisLabel: {
        formatter: '{value} 次'
      }
            },
				splitLine: { show: true, lineStyle: { type: 'dashed', color: '#7bc9dc' } },
			},
			{
				type: 'value',
				name: '充电电量',
				axisLine: {  //这是x轴文字颜色
                lineStyle: {
                    color: "#fff",
                },
				axisLabel: {
        formatter: '{value} kwh'
      }
            },
			
			},
		],
		series: [
	
			{
			
				name:'换电数量',
				// name: "直流",
			
				type: 'bar',
				symbolSize: 6,
				symbol: 'circle',
				smooth: true,
	
				// data: [1,2,3,4,5,6,7,8],
				// data: state.seven_y_data_emeterEnergy,
				data: lists.countlist,
				lineStyle: { color: '#00ffff' },
				itemStyle: { color: '#00ffff', borderColor: '#00ffff' },
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{ offset: 0, color: '#00ffffb3' },
						{ offset: 1, color: '#00ffff03' },
					]),
				},
				label: {
					show: true,
					position: 'top',
				},
			},

			{
				name:  '充电电量',
				// name: '交流',
				type: 'line',
				symbolSize: 6,
				symbol: 'circle',
				smooth: true,
				yAxisIndex: 1,
				tooltip: {
        valueFormatter: function (value:any) {
          return value + ' kwh';
        }
      },
				// data: [1,2,3,4,5,6,7,8,],
				data: lists.chargeCountlist,
				// data: state.seven_y_data_emeterEnergy_EQM,
				lineStyle: { color: '#f4eea1' },
				itemStyle: { color: '#f4eea1', borderColor: '#f4eea1' },
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{ offset: 0, color: '#f4eea1b3' },
						{ offset: 1, color: '#f4eea103' },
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
	state_chart.homeChartOne.setOption(option);
	state_chart.myCharts.push(state_chart.homeChartOne);
};
</script>
<style lang="less" scoped>
#charts_content_one {
	width: 100%;
	height: 100%;
}
</style>
