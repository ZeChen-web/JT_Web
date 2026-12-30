<template>
	<div style="" class="content">
		<div class="header_titles">
			<div>
				<span v-if="showBrandLogo" class="brand-logo"></span>
				<span>绿象智换换电站控制平台</span>
			</div>
			<div class="back_gopush" @click="router.go(-1)">返回</div>
		</div>
		<div class="botm_info">
			<div class="tops_row">
				<div class="public_column_flex">
					<div class="public_flex">
						<el-icon><MuteNotification /></el-icon>
						<span style="margin-left: 5px">告警信息</span>
					</div>
					<div style="padding: 10px; box-sizing: border-box">
						<el-descriptions :column="1" border>
							<el-descriptions-item label="单体电压过低轻微报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum11 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="单体电压过低一般报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum12 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="单体电压过低严重报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum13 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="单体电压过高轻微报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum14 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="单体电压过高一般报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum15 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="单体电压过高严重报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum16 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="单体压差过大轻微报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum17 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="单体压差过大一般报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum18 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="单体压差过大严重报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum21 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="电池温度过低轻微报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum22 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
							<el-descriptions-item label="电池温度过低一般报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum23 == 'true'"></div>
								<div class="error_item" v-else></div>
							</el-descriptions-item>
						</el-descriptions>
					</div>
				</div>
				<div style="" class="center_gauge">
					<div class="charts_gauge" style="margin: 0 20px">
						<div ref="homeGaugeRef" style="width: 100%; height: 100%"></div>
						<div class="title_number">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.power : '0' }}</div>
					</div>
					<div class="charts_gauge posi_left">
						<div ref="homeGaugeRef_two" style="width: 100%; height: 100%"></div>
						<div class="title_number">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.bmsNeedVoltage : '0' }}</div>
					</div>
					<div class="charts_gauge posi_right">
						<div ref="homeGaugeRef_three" style="width: 100%; height: 100%"></div>
						<div class="title_number">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.bmsNeedCurrent : '0' }}</div>
					</div>
					<div class="bot_code">
						<div>
							<el-icon><House /></el-icon>
							<span style="margin-left: 10px">仓位编号：</span>
							<span style="color: #fff">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.no : '--' }}</span>
						</div>
						<div>
							<el-icon><Guide /></el-icon>
							<span style="margin-left: 10px">充电机编号：</span>
							<span style="color: #fff">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.chargerNo : '--' }}</span>
						</div>
					</div>
				</div>
				<div>
					<div class="statistic_number">
						<div>
							<span style="color: #53c3ab">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.chargingTime : '--' }}</span>
							<span>充电时长(min)</span>
						</div>
						<div>
							<span style="color: #cbb748">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.power : '--' }}</span>
							<span>功率(kw)</span>
						</div>
						<div>
							<span style="color: #c073a1">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.onceElectricCharge : '--' }}</span>
							<span>单次充电电量(kwh)</span>
						</div>
						<div>
							<span style="color: #82ba71">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.estimatedRemainingTime : '--' }}</span>
							<span>剩余充电时间(min)</span>
						</div>
						<div>
							<span style="color: #82ba71">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.chargingInterfaceDetectionOneTemp : '--' }}</span>
							<span>枪温度ºC</span>
						</div>
						<div>
							<span style="color: #82ba71">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.chargingInterfaceDetectionTwoTemp : '--' }}</span>
							<span>电池最高温度</span>
						</div>
						<div>
							<span style="color: #82ba71">{{ preVersion_obj.batteryBaseInfoResp ? preVersion_obj.batteryBaseInfoResp.soh : '--' }}</span>
							<span>SOH</span>
						</div>
					</div>
					<div style="background: #28353f; margin-top: 10px; flex: 1">
						<div class="public_flex">
							<el-icon><MuteNotification /></el-icon>
							<span style="margin-left: 5px">告警信息</span>
						</div>
						<div style="padding: 10px; box-sizing: border-box">
							<el-descriptions :column="1" border>
								<el-descriptions-item label="电池温度过低严重报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
									<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum24 == 'true'"></div>
									<div class="error_item" v-else></div>
								</el-descriptions-item>
								<el-descriptions-item label="电池温度过高轻微报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
									<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum25 == 'true'"></div>
									<div class="error_item" v-else></div>
								</el-descriptions-item>
								<el-descriptions-item label="电池温度过高一般报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
									<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum26 == 'true'"></div>
									<div class="error_item" v-else></div>
								</el-descriptions-item>
								<el-descriptions-item label="电池温度过高严重报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
									<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum27 == 'true'"></div>
									<div class="error_item" v-else></div>
								</el-descriptions-item>
								<el-descriptions-item label="电池温度过高严重报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
									<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum28 == 'true'"></div>
									<div class="error_item" v-else></div>
								</el-descriptions-item>
								<el-descriptions-item label="电池温差过大一般报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
									<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum31 == 'true'"></div>
									<div class="error_item" v-else></div>
								</el-descriptions-item>
								<el-descriptions-item label="电池温差过大严重报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
									<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum32 == 'true'"></div>
									<div class="error_item" v-else></div>
								</el-descriptions-item>
								<el-descriptions-item label="SOC 过低轻微报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
									<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum33 == 'true'"></div>
									<div class="error_item" v-else></div>
								</el-descriptions-item>
								<el-descriptions-item label="SOC 过低一般报警" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
									<div class="success_item" v-if="preVersion_obj.batteryBaseInfoResp != null && preVersion_obj.batteryBaseInfoResp.faultNum34 == 'true'"></div>
									<div class="error_item" v-else></div>
								</el-descriptions-item>
							</el-descriptions>
						</div>
					</div>
				</div>
			</div>
			<div class="bottom_info">
				<div class="public_column_flex">
					<div class="public_flex">
						<el-icon><Link /></el-icon> <span style="margin-left: 5px">充电实时信息</span>
					</div>
					<div style="padding: 10px; box-sizing: border-box">
						<el-descriptions :column="1" border>
							<el-descriptions-item label="电池编码" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.BatteryNo }}
							</el-descriptions-item>
							<el-descriptions-item label="电池健康状态" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.soh }}
							</el-descriptions-item>
							<el-descriptions-item label="标称能量" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.nominalEnergy }}
							</el-descriptions-item>
							<el-descriptions-item label="充电开始时间" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.chargingStartTime }}
							</el-descriptions-item>
							<el-descriptions-item label="充电结束时间" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.chargingStopTime }}
							</el-descriptions-item>
							<el-descriptions-item label="是否鉴权" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.isAuthed == 'true' ? '是' : '否' }}
							</el-descriptions-item>
						</el-descriptions>
					</div>
				</div>
				<div style="margin: 0 10px; flex: 1" class="public_column_flex">
					<div class="public_flex">
						<el-icon><MuteNotification /></el-icon>
						<span style="margin-left: 5px">充电接口温度信息</span>
					</div>
					<div style="padding: 10px; box-sizing: border-box">
						<el-descriptions :column="1" border>
							<el-descriptions-item label="充电机编号" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.sn }}
							</el-descriptions-item>
							<el-descriptions-item label="导引电压" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.guideVolt }}
							</el-descriptions-item>
							<el-descriptions-item label="充电接口温度探头 1" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.chargingInterfaceDetectionOneTemp }}
							</el-descriptions-item>
							<el-descriptions-item label="充电接口温度探头 2" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.chargingInterfaceDetectionTwoTemp }}
							</el-descriptions-item>
							<el-descriptions-item label="充电接口温度探头 3" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.chargingInterfaceDetectionTheTemp }}
							</el-descriptions-item>
							<el-descriptions-item label="充电接口温度探头 4" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.chargingInterfaceDetectionFourTemp }}
							</el-descriptions-item>
						</el-descriptions>
					</div>
				</div>
				<div style="background: #28353f" class="public_column_flex">
					<div class="public_flex">
						<el-icon><MuteNotification /></el-icon>
						<span style="margin-left: 5px">充电BMS实时信息</span>
					</div>
					<div style="padding: 10px; box-sizing: border-box">
						<el-descriptions :column="1" border>
							<el-descriptions-item label="整车动力蓄电池额定总电压" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.ratedTotalVolt }}
							</el-descriptions-item>
							<el-descriptions-item label="BMS最高允许充电电压" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.bmsHighChargeVolt }}
							</el-descriptions-item>
							<el-descriptions-item label="充电机最低输出电流" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.minOutputCurrent }}
							</el-descriptions-item>
							<el-descriptions-item label="最高允许温度" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.highTemp }}
							</el-descriptions-item>
							<el-descriptions-item label="最大允许充电电流" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.highChargeCurrent }}
							</el-descriptions-item>
							<el-descriptions-item label="充电机最高输出电压" label-align="left" align="center" label-class-name="my-label" class-name="my-content">
								{{ preVersion_obj.batteryBaseInfoResp == null ? '--' : preVersion_obj.batteryBaseInfoResp.maxOutputVolt }}
							</el-descriptions-item>
						</el-descriptions>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { onMounted, reactive, ref, markRaw, onActivated, nextTick, watch, onBeforeUnmount } from 'vue';
import * as echarts from 'echarts';
import { showBrandLogo } from '/@/utils/brand';
import { useRoute, useRouter } from 'vue-router';
const props = defineProps({
	modelValue: {
		type: Object,
		required: true,
		default: {
			value: false,
		},
	},
});
const state = reactive({
	isShowDialog: false,
});
const route = useRoute();
const router = useRouter();

const homeGaugeRef = ref(null);
const homeGaugeRef_two = ref(null);
const homeGaugeRef_three = ref(null);

const preVersion_obj = ref({
	// 遥测
	uploadTelemetryDataResp: null,
	// 电池包基本信息
	batteryBaseInfoResp: null,
	// 电池包报警状态
	upAlarmResp: null,
	// 电池包基本参数2
	basicParameterResp: null,
	// 电压温度极值统计
	voltageExtremumStatisticsResp: null,
	// 电池包基本状态
	upBmsResp: null,
	// 电池包编码和SOC数据
	voltageCurrentSocResp: null,
});

onMounted(async () => {
	console.log(route.query, 'route.params');

	preVersion_obj.value.batteryBaseInfoResp = route.query;

	nextTick(() => {
		initLineChart();
		initLineChart_two();
		initLineChart_three();
	});
});

// 打开弹窗
const openDialog = (data) => {
	state.isShowDialog = true;
	// console.log(data, 'data');
	preVersion_obj.value.batteryBaseInfoResp = data;
};

const state_chart = reactive({
	homeChartOne: null,
	homeChartTwo: null,
	homeChartThree: null,
	myCharts: [],
	theme: '',
});

// 折线图
const initLineChart = () => {
	state_chart.homeChartOne = markRaw(echarts.init(homeGaugeRef.value, state_chart.theme));
	const option = {
		// grid: { top: 10, right: 10, bottom: 10, left: 10 },
		series: [
			{
				type: 'gauge',
				radius: '100%',
				axisLine: {
					lineStyle: {
						width: 10,
						color: [
							[0.35, '#22d4e6'],
							[0.45, '#63d5af'],
							[0.6, '#b9dd48'],
							[1, '#e3d048'],
						],
					},
				},
				pointer: {
					itemStyle: {
						color: 'auto',
					},
				},
				axisTick: {
					distance: -10,
					length: 5,
					lineStyle: {
						color: '#fff',
						width: 1,
					},
				},
				splitLine: {
					distance: -8,
					length: 10,
					lineStyle: {
						color: '#fff',
						width: 2,
					},
				},
				axisLabel: {
					color: 'inherit',
					distance: 10,
					fontSize: 12,
				},
				detail: {
					valueAnimation: true,
					formatter: '功率 kw',
					color: 'inherit',
					fontSize: 12,
				},
				data: [
					{
						value: preVersion_obj.value.batteryBaseInfoResp.power,
					},
				],
			},
		],
	};
	state_chart.homeChartOne.setOption(option);
	state_chart.myCharts.push(state_chart.homeChartOne);
};
const initLineChart_two = () => {
	state_chart.homeChartTwo = markRaw(echarts.init(homeGaugeRef_two.value, state_chart.theme));
	const option = {
		// grid: { top: 10, right: 10, bottom: 10, left: 10 },
		series: [
			{
				type: 'gauge',
				radius: '100%',
				min: 0,
				max: 720,
				// splitNumber: 72,
				axisLine: {
					lineStyle: {
						width: 10,
						color: [
							[0.35, '#22d4e6'],
							[0.45, '#63d5af'],
							[0.6, '#b9dd48'],
							[1, '#e3d048'],
						],
					},
				},
				pointer: {
					itemStyle: {
						color: 'auto',
					},
				},
				axisTick: {
					distance: -10,
					length: 5,
					lineStyle: {
						color: '#fff',
						width: 1,
					},
				},
				splitLine: {
					distance: -8,
					length: 10,
					lineStyle: {
						color: '#fff',
						width: 2,
					},
				},
				axisLabel: {
					color: 'inherit',
					distance: 10,
					fontSize: 12,
				},
				detail: {
					valueAnimation: true,
					formatter: '电压 (V)',
					color: 'inherit',
					fontSize: 12,
				},
				data: [
					{
						value: preVersion_obj.value.batteryBaseInfoResp.bmsNeedVoltage,
					},
				],
			},
		],
	};
	state_chart.homeChartTwo.setOption(option);
	state_chart.myCharts.push(state_chart.homeChartTwo);
};
const initLineChart_three = () => {
	state_chart.homeChartThree = markRaw(echarts.init(homeGaugeRef_three.value, state_chart.theme));
	const option = {
		// grid: { top: 10, right: 10, bottom: 10, left: 10 },
		series: [
			{
				type: 'gauge',
				radius: '100%',
				min: 0,
				max: 420,
				axisLine: {
					lineStyle: {
						width: 10,
						color: [
							[0.35, '#22d4e6'],
							[0.45, '#63d5af'],
							[0.6, '#b9dd48'],
							[1, '#e3d048'],
						],
					},
				},
				pointer: {
					itemStyle: {
						color: 'auto',
					},
				},
				axisTick: {
					distance: -10,
					length: 5,
					lineStyle: {
						color: '#fff',
						width: 1,
					},
				},
				splitLine: {
					distance: -8,
					length: 10,
					lineStyle: {
						color: '#fff',
						width: 2,
					},
				},
				axisLabel: {
					color: 'inherit',
					distance: 10,
					fontSize: 12,
				},
				detail: {
					valueAnimation: true,
					formatter: '电流 (A)',
					color: 'inherit',
					fontSize: 12,
				},
				data: [
					{
						value: preVersion_obj.value.batteryBaseInfoResp.bmsNeedCurrent,
					},
				],
			},
		],
	};
	state_chart.homeChartThree.setOption(option);
	state_chart.myCharts.push(state_chart.homeChartThree);
};
</script>

<style scoped lang="less">
:deep(.my-label) {
	background: #28353f !important;
	color: #5ac1e0 !important;
}
:deep(.my-content) {
	color: #fff !important;
	background: #28353f !important;
	position: relative;
}

.content {
	padding: 10px;
	// box-sizing: border-box;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}
.header_titles {
	display: flex;
	justify-content: space-between;
	align-items: center;
	color: #fff;
	font-size: 12px;
	background: #28353f;
	padding: 10px;
	> div:first-child {
		display: flex;
		align-items: center;
		> .brand-logo {
			width: 60px;
			height: 60px;
			background: url('../../../../assets/imgs/logo_only.png') no-repeat center;
			background-size: 100%, 100%;
		}

		> span:last-child {
			font-size: 25px;
			color: #fff;
			font-weight: 800;
		}
	}
	.back_gopush {
		width: 80px;
		line-height: 25px;
		text-align: center;
		border: 2px solid #8f84c0;
		border-radius: 5px;
		font-size: 12px;
	}
}
.botm_info {
	height: calc(100% - 100px);
	width: 100%;
	display: flex;
	flex-direction: column;
	// margin-top: 10px;
	// background: #fff;
	.tops_row,
	.bottom_info {
		height: 60%;
		display: flex;
		> div {
			background: #28353f;
			height: 100%;
		}
		> div:first-child {
			width: 30%;
		}
		> div:last-child {
			width: 30%;
			background: unset;
			display: flex;
			flex-direction: column;
		}
	}
	.bottom_info {
		margin-top: 10px;
		flex: 1;
	}
	.center_gauge {
		margin: 0 10px;
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		position: relative;
		.posi_left {
			position: absolute;
			top: 150px;
			left: 5%;
		}
		.posi_right {
			position: absolute;
			top: 150px;
			right: 5%;
		}
		.bot_code {
			width: 100%;
			height: 100px;
			// background: #fff;
			display: flex;
			flex-direction: column;
			align-items: center;
			font-size: 12px;
			font-weight: bold;
			color: #f9e200;
			justify-content: space-evenly;
			> div {
				// width: 200px;
				display: flex;
				align-items: center;
				justify-content: space-between;
			}
		}
	}
}
.charts_gauge {
	width: 50%;
	height: 200px;
	position: relative;
	.title_number {
		color: #fff;
		font-size: 18px;
		font-weight: 800;
		font-style: italic;
		position: absolute;
		top: 35px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 999;
	}
}
.public_flex {
	display: flex;
	align-items: center;
	font-size: 12px;
	font-weight: bold;
	color: #fff;
	padding: 10px;
}
.statistic_number {
	display: flex;
	font-size: 12px;
	// font-weight: bold;
	background: #28353f;
	padding: 15px 0;

	color: #46dbf5;
	> div {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		> span:first-child {
			font-size: 14px;
		}
	}
}
.public_column_flex {
	display: flex;
	flex-direction: column;
	justify-content: space-evenly;
}
.error_item {
	width: 20px;
	height: 20px;
	background: red;
	border-radius: 50%;
	position: absolute;
	left: 50%;
	top: 50%;
	transform: translate(-50%, -50%);
}
.success_item {
	width: 20px;
	height: 20px;
	background: #1bfc1e;
	border-radius: 50%;
	position: absolute;
	left: 50%;
	top: 50%;
	transform: translate(-50%, -50%);
}
</style>
