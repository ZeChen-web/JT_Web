<template>
	<div id="content" style="height: calc(100vh - 150px); display: flex; flex-direction: column">
		<!-- 上下 -->
		<div class="tops_content">
			<div class="electricity_status">
				<div class="div_shadowing">
					<span>当前换电状态:</span>
					<span class="block_spans"> {{ bmsSwapSts.stepName }} </span>
				</div>
				<div class="bottom_status div_shadowing">
					<div>
						<span style="font-size: 20px; font-family: UnidreamLED; font-weight: 700">{{ char_nums_obj.chargeTodayCount }}</span>
						<span style="font-size: 12px">当日充电 (次)</span>
					</div>
					<div>
						<span style="font-size: 20px; font-family: UnidreamLED; font-weight: 700">{{ char_nums_obj.swapTodayElectricity }}</span>
						<span style="font-size: 12px">当日换电量 (度)</span>
					</div>
					<div>
						<span style="font-size: 20px; font-family: UnidreamLED; font-weight: 700">{{ char_nums_obj.swapTodayCount }}</span>
						<span style="font-size: 12px">当日换电 (次)</span>
					</div>
					<div>
						<span style="font-size: 20px; font-family: UnidreamLED; font-weight: 700">{{ char_nums_obj.swapTotalCount }}</span>
						<span style="font-size: 12px">累计换电 (次)</span>
					</div>
					<div>
						<span style="font-size: 20px; font-family: UnidreamLED; font-weight: 700">{{ char_nums_obj.swapMonthElectricity }}</span>
						<span style="font-size: 12px">当月换电量 (度)</span>
					</div>
					<div>
						<span style="font-size: 20px; font-family: UnidreamLED; font-weight: 700">{{ char_nums_obj.chargeTotalCount }}</span>
						<span style="font-size: 12px">累计充电 (次)</span>
					</div>
				</div>
			</div>
			<div class="electricity_imgs">
				<div class="bg_imgs">
					<!-- <img src="../../../assets/imgs/9.png" class="position_imgs1" /> -->
					<div v-for="(item, index) in img_list" :key="index">
						<div :class="item.offectleft" style="position: absolute">
							<span class="posi_imgs_soc">soc: {{ item.soc }}%</span>
							<img :src="item.url" style="filter: grayscale(100%)" v-if="item.exists == 0" />
							<img :src="item.url_A" v-if="item.exists == 1 && item.chargeStatus == 0" />
							<img :src="item.url_A" v-if="item.exists == 1 && item.chargeStatus == 2" />
							<img :src="item.url_A" v-if="item.exists == 1 && item.chargeStatus == 3" />
							<img :src="item.url_A" v-if="item.exists == 1 && item.chargeStatus == 4" />
							<img :src="item.url" v-if="item.exists == 1 && item.chargeStatus == 1" />
						</div>
						<!-- <div
							:class="item.offectleft"
							:style="{
								'background-image': item.url,
								width: '85px',
								height: '70px',
							}"
						></div> -->
					</div>
					<!-- <el-popover title="电池数据" width="50" v-for="(item, index) in img_list" :key="index" :visible="vistrue" :placement="index > 3 ? 'bottom' : 'top'">
						<div class="popover_in">
							<div style="flex: 1">
								<div class="item_pop">
									<span>电池状态:</span>
									<el-tag v-if="item.chargeStatus == 0" type="info">未知</el-tag>
									<el-tag v-else-if="item.chargeStatus == 1" type="success">正在充电</el-tag>
									<el-tag v-else-if="item.chargeStatus == 2" type="info">无电池</el-tag>
									<el-tag v-else-if="item.chargeStatus == 3" type="danger">禁用</el-tag>
									<el-tag v-else-if="item.chargeStatus == 4" type="warning">充电停止</el-tag>
								</div>
								<div class="item_pop">
									<span>电池SOC:</span>
									<span>{{ item.soc }}%</span>
								</div>
							</div>
						</div>
						<template #reference>
							
						</template>
					</el-popover> -->
				</div>
			</div>
		</div>
		<!-- 下 -->
		<div class="bottom_tips">
			<div class="div_shadowing">
				<img src="../../../assets/imgs/故障提示.png" />
				<span class="tips_font">故障提示</span>
				<span class="tips_font" style="font-size: 25px; color: black">{{ error_Total }}</span>
			</div>
			<div class="left_icons div_shadowing">
				<div>
					<img src="../../../assets/imgs/电池总数.png" />
					<div class="flex_public">
						<span class="tips_font">电池总数</span>
						<span class="tips_font" style="font-size: 25px; color: black">{{ batter_status.btyTotalCount }}</span>
					</div>
				</div>
				<div>
					<img src="../../../assets/imgs/满电数量.png" />
					<div class="flex_public">
						<span class="tips_font">满足换电数量</span>
						<span class="tips_font" style="font-size: 25px; color: black">{{ batter_status.canSwapCount }}</span>
					</div>
				</div>
				<div>
					<img src="../../../assets/imgs/充电中.png" />
					<div class="flex_public">
						<span class="tips_font">充电中</span>
						<span class="tips_font" style="font-size: 25px; color: black">{{ batter_status.chargingCount }}</span>
					</div>
				</div>
				<!-- <div>
					<img src="../../../assets/imgs/故障电池.png" />
					<div class="flex_public">
						<span class="tips_font">故障电池</span>
						<span class="tips_font" style="font-size: 25px; color: black">{{ batter_status.f_fault_batt_count }}</span>
					</div>
				</div>
				<div>
					<img src="../../../assets/imgs/电池维护中.png" />
					<div class="flex_public">
						<span class="tips_font">维护中电池</span>
						<span class="tips_font" style="font-size: 25px; color: black">{{ batter_status.f_bty_other_count }}</span>
					</div>
				</div> -->
			</div>
		</div>
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { SysMonitorApi, SysChargeMonitorApi, SysEquipAlarmLogApi } from '/@/api-services/api';
import home_imgs from '/@/assets/imgs/A1.png';
import home_imgs_A1 from '/@/assets/imgs/9.png';
import home_imgs_2 from '/@/assets/imgs/3.png';
import home_imgs_3 from '/@/assets/imgs/5.png';
import home_imgs_4 from '/@/assets/imgs/7.png';
import home_imgs_5 from '/@/assets/imgs/2.png';
import home_imgs_6 from '/@/assets/imgs/4.png';
import home_imgs_7 from '/@/assets/imgs/6.png';
import home_imgs_8 from '/@/assets/imgs/8.png';
import home_imgs_A2 from '/@/assets/imgs/A3_black.png';
import home_imgs_A3 from '/@/assets/imgs/A5_black.png';
import home_imgs_A4 from '/@/assets/imgs/A7_black.png';
import home_imgs_A5 from '/@/assets/imgs/A2_black.png';
import home_imgs_A6 from '/@/assets/imgs/A4_black.png';
import home_imgs_A7 from '/@/assets/imgs/A6_black.png';
import home_imgs_A8 from '/@/assets/imgs/A8_black.png';
import { onMounted, reactive, ref } from 'vue';
const bmsSwapSts = ref({
	stepName: '空闲',
});
const vistrue = ref(false);
const char_nums_obj = ref({
	chargeTotalCount: 0,
	chargeTodayCount: 0,
	swapTotalCount: 0,
	swapTodayCount: 0,
	swapTodayElectricity: 0,
	swapMonthElectricity: 0,
});
const img_list = ref([
	{
		soc: 20,
		exists: 0,
		offectleft: 'position_imgs1',
		offecttop: '0',
		chargeStatus: 0,
		url: home_imgs,
		url_A: home_imgs_A1,
	},
	{
		soc: 20,
		exists: 0,
		offectleft: 'position_imgs2',
		offecttop: '0',
		chargeStatus: 0,
		url: home_imgs_2,
		url_A: home_imgs_A2,
	},
	{
		soc: 20,
		exists: 0,
		offectleft: 'position_imgs3',
		offecttop: '0',
		chargeStatus: 0,
		url: home_imgs_3,
		url_A: home_imgs_A3,
	},
	{
		soc: 20,
		exists: 0,
		offectleft: 'position_imgs4',
		offecttop: '0',
		chargeStatus: 0,
		url: home_imgs_4,
		url_A: home_imgs_A4,
	},
	{
		soc: 20,
		exists: 0,
		offectleft: 'position_imgs5',
		offecttop: '860px',
		chargeStatus: 0,
		url: home_imgs_5,
		url_A: home_imgs_A5,
	},
	{
		soc: 20,
		exists: 0,
		offectleft: 'position_imgs6',
		offecttop: '765px',
		chargeStatus: 0,
		url: home_imgs_6,
		url_A: home_imgs_A6,
	},
	{
		soc: 20,
		exists: 0,
		offectleft: 'position_imgs7',
		offecttop: '669px',
		chargeStatus: 0,
		url: home_imgs_7,
		url_A: home_imgs_A7,
	},
	{
		soc: 20,
		exists: 0,
		offectleft: 'position_imgs8',
		offecttop: '0',
		chargeStatus: 0,
		url: home_imgs_8,
		url_A: home_imgs_A8,
	},
]);
const tableData_center = ref([]);
const batter_status = ref({
	btyTotalCount: 0,
	canSwapCount: 0,
	chargingCount: 0,
});
const error_Total = ref(0);
onMounted(async () => {
	getswapstatus();
	getbattery_data();
	handle_char_count();
	handle_BatteryStatusInfo();
	handleQuery_error();
	setTimeout(() => {
		vistrue.value = true;
	}, 1000);
});
const handle_BatteryStatusInfo = async () => {
	const response = await getAPI(SysChargeMonitorApi).apiBatteryStatusInfoGet();
	batter_status.value = response.data?.data;
};

// 查询操作
const handleQuery_error = async () => {
	let comm = {
		pageNum: 1,
		pageSize: 10,
	};
	var res = await getAPI(SysEquipAlarmLogApi).apiQueryEquipAlarmPagePost(comm);
	// console.log(res, '故障');
	error_Total.value = res.data.data?.toTal;
};

const handle_char_count = async () => {
	const response = await getAPI(SysChargeMonitorApi).apiGetSwapAndChargingCountData();
	char_nums_obj.value = response.data.data;
};

// 获取数据
const getswapstatus = async () => {
	var response = await getAPI(SysMonitorApi).apiGetSwapMonitorDataPost();
	if (response.data.data.stateInfo.length > 0) {
		bmsSwapSts.value = response.data.data.stateInfo[response.data.data.stateInfo.length - 1];
	}
	// bmsSwapSts.value = response.data.data?.tboxInfo.bmsSwapSts;
};
const getbattery_data = async () => {
	var response = await getAPI(SysChargeMonitorApi).apiGetChargMonitorChargBinData();
	// img_list.value = response.data.data;
	let str = response.data.data;
	// console.log(str,'str');
	img_list.value[0].soc = str[0].soc;
	img_list.value[0].exists = str[0].exists;
	img_list.value[0].chargeStatus = str[0].chargeStatus;
	img_list.value[1].soc = str[2].soc;
	img_list.value[1].exists = str[2].exists;
	img_list.value[1].chargeStatus = str[2].chargeStatus;
	img_list.value[2].soc = str[4].soc;
	img_list.value[2].exists = str[4].exists;
	img_list.value[2].chargeStatus = str[4].chargeStatus;
	img_list.value[3].soc = str[6].soc;
	img_list.value[3].exists = str[6].exists;
	img_list.value[3].chargeStatus = str[6].chargeStatus;
	img_list.value[4].soc = str[1].soc;
	img_list.value[4].exists = str[1].exists;
	img_list.value[4].chargeStatus = str[1].chargeStatus;
	img_list.value[5].soc = str[3].soc;
	img_list.value[5].exists = str[3].exists;
	img_list.value[5].chargeStatus = str[3].chargeStatus;
	img_list.value[6].soc = str[5].soc;
	img_list.value[6].exists = str[5].exists;
	img_list.value[6].chargeStatus = str[5].chargeStatus;
	img_list.value[7].soc = str[7].soc;
	img_list.value[7].exists = str[7].exists;
	img_list.value[7].chargeStatus = str[7].chargeStatus;
};
</script>

<style lang="less" scoped>
@import url(./index.less);
</style>
