<template>
	<div style="height: calc(100vh - 70px)">
		<div class="contents">
			<!-- 左边 -->
			<div style="width: 26%">
				<div style="background-color: #28353f; height: 100%; border-radius: 8px; padding-top: 10px">
					<span style="color: #fff; font-size: 26px; font-weight: 900; padding-left: 20px">绿象智换换电站控制平台</span>
					<div class="swapper_order">
						<div>
							<el-icon color="#fff"><House /></el-icon>
							<span class="mini_title">站点信息</span>
						</div>
						<div style="color: #fff">
							<div class="left_titzz" style="display: flex">
								<span v-if="showBrandLogo">
									<img :src="logoImage" alt="Logo" style="width: 110px; height: 80px; margin-top: 10px" />
									<!-- <el-image :src="imgs_url" style="width: 150px; height: 80px;  margin-top: 10px" :alt="$t('message.stop.swapStationImage')" /> -->
								</span>

								<span style="font-family: UnidreamLED; margin-left: 10%; margin-top: 6%">
									<div>运输轻卡换电站</div>
									<div style="display: flex; margin-top: 20px; margin-left: -15%">
										<div v-if="info.stationStatus == 1" style="width: 15px; height: 15px; border-radius: 50%; background-color: aqua"></div>
										<div v-else style="width: 15px; height: 15px; border-radius: 50%; background-color: gray"></div>
										<div style="margin-left: 5%">正常</div>
										<div style="margin-left: 10%">
											<div v-if="info.stationStatus == 2 || info.stationStatus == 3 || info.stationStatus == 4" style="width: 15px; height: 15px; border-radius: 50%; background-color: aqua"></div>
											<div v-else style="width: 15px; height: 15px; border-radius: 50%; background-color: gray"></div>
										</div>

										<div style="margin-left: 5%">停运</div>
									</div>
								</span>
							</div>
							<div style="margin-top: 20px">
								<span>联系方式:</span>
								<span>{{ info.contactWay ? info.contactWay : '--' }}</span>
							</div>
							<div style="margin-top: 20px">
								<span>营业时间:</span>
								<span>{{ info.operatetionetime ? info.operatetionstime : '--' }}——{{ info.operatetionetime ? info.operatetionetime : '--' }}</span>
							</div>
						</div>
					</div>
					<div class="swapper_order" style="height: 200px">
						<div>
							<el-icon color="#fff"><TakeawayBox /></el-icon>
							<span class="mini_title">月度数据</span>
						</div>
						<div style="display: flex; margin-left: 20px">
							<el-icon color="#48b3d2" size="40px"><Connection /></el-icon>
							<div style="margin-left: 5px">
								<div class="color_blue">{{ monthData.swapCount ? monthData.swapCount : 0 }}</div>
								<div>换电总量/次</div>
							</div>
							<el-icon color="#48b3d2" size="40px" style="margin-left: 20px"><Guide /></el-icon>
							<div style="margin-left: 5px">
								<div class="color_blue">{{ monthData.chargeFrequency ? monthData.chargeFrequency : 0 }}</div>

								<div>充电总量/次</div>
							</div>
						</div>
						<div style="display: flex; margin-left: 20px">
							<el-icon color="#48b3d2" size="40px"><Van /></el-icon>
							<div style="margin-left: 5px">
								<div class="color_blue">{{ monthData.vehicleCount ? monthData.vehicleCount : 0 }}</div>
								<div>服务车辆/辆</div>
							</div>
							<el-icon color="#48b3d2" size="40px" style="margin-left: 20px"><Files /></el-icon>
							<div style="margin-left: 5px">
								<div class="color_blue">{{ monthData.chargeCount ? monthData.chargeCount : 0 }}</div>
								<div>充电总量kWH</div>
							</div>
						</div>
					</div>
					<div class="swapper_order1">
						<div>
							<el-icon color="#fff"><Calendar /></el-icon>
							<span class="mini_title">今日数据</span>
						</div>
						<div style="display: flex">
							<div style="display: flex">
								<el-icon color="#48b3d2" size="40px"><Connection /></el-icon>
								<div>
									<div class="color_blue">{{ monthData.daySwapCount ? monthData.daySwapCount : 0 }}</div>

									<div>换电总量/次</div>
								</div>
							</div>
							<div style="display: flex">
								<el-icon color="#48b3d2" size="40px"><Guide /></el-icon>
								<div>
									<div class="color_blue">{{ monthData.dayChargeCount ? monthData.dayChargeCount : 0 }}</div>
									<div>换电总量kwh</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<!-- 右边 -->
			<div style="flex: 1; margin-left: 10px" class="right_demo">
				<div style="background-color: #28353f; border-radius: 8px">
					<div style="height: 100%; padding-top: 10px">
						<el-icon color="#fff"><DataLine /></el-icon>
						<span class="mini_title">月换电详情</span>
						<myEcharts style="height: 250px" />
					</div>
				</div>

				<div style="margin-top: 10px; background-color: #28353f; border-radius: 8px; padding: 10px; box-sizing: border-box">
					<div>
						<el-icon color="#fff"><House /></el-icon>
						<span class="mini_title">仓位信息</span>
					</div>

					<br />
					<!-- <div> -->
					<div style="height: calc(100% - 50px)">
						<div class="tops_title">
							<span scope="col" style="font-size: 13px">仓位</span>
							<span scope="col" style="font-size: 13px">充电桩编号</span>
							<span scope="col" style="font-size: 13px">连接状态</span>
							<!--  -->
							<span scope="col" style="font-size: 13px">充电状态</span>
							<span scope="col" style="font-size: 13px">充电总时长/h</span>
							<span scope="col" style="font-size: 13px">充电总量/kwh</span>
							<span scope="col" style="font-size: 13px">电池编号</span>
							<span scope="col" style="font-size: 13px">SOC(%)</span>
							<span scope="col" style="font-size: 13px">换电状态</span>
						</div>

						<div class="eq_box_table">
							<div class="main_content">
								<div v-for="(item, index) in zzlist.dataList" :key="index" class="item_box">
									<span>{{ item.no }}</span>
									<span>{{ item.chargerNo }}</span>
									<span>{{ item.chargeConnectFlag == true ? '是' : '否' }}</span>
									<span
										>{{
											item.chargeStatus == 0
												? '待机'
												: '--' || item.chargeStatus == 1
													? '正在充电'
													: '--' || item.chargeStatus == 2
														? '无电池'
														: '--' || item.chargeStatus == 3
															? '禁用'
															: '--' || item.chargeStatus == 4
																? '停止充电'
																: '--'
										}}
									</span>
									<!-- 0-待机；1-正在充电；2-无电池；3-禁用；4-充电停止 -->
									<span>{{ item.chargingTime }} </span>
									<span>{{ item.onceElectricCharge }} </span>
									<span>{{ item.batteryNo }} </span>
									<span>{{ item.soc }} </span>
									<span>{{ item.canSwapFlag == 0 ? '不可换电' : '--' || item.canSwapFlag == 1 ? '可以换电' : '--' }} </span>
									<!-- 0:不可换电 1:可以换电 -->
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { showBrandLogo } from '/@/utils/brand';
import logoImage from '/@/assets/imgs/logo_only.png';
import { getAPI } from '/@/utils/axios-utils';
import { SysHomePageApi } from '/@/api-services/api';
import myEcharts from './component/myEcharts.vue';
import { onMounted, reactive, ref } from 'vue';
// 站点信息
import { SysSideBasisApi } from '/@/api-services/api';

onMounted(async () => {
	handleQuery();
	getchargerInfo();
	getchargerList();
	// setTimeout(() => {

	// 	vistrue.value = true;
	// }, 1000);
});
const zzlist = reactive({
	dataList: [],
});
const imgs_url = ref();
// 站点信息
const info = ref({
	contactWay: null,
	operatetionstime: null,
	operatetionetime: null,
	cover: '/20240701/146.png',
});
const monthData = reactive({
	swapCount: null,
	chargeFrequency: null,
	vehicleCount: null,
	chargeCount: null,
	daySwapCount: null,
	dayChargeCount: null,
});
// const  = reactive([]);

const getbinlist = ref([]);

// 站点信息
const handleQuery = async () => {
	const response = await getAPI(SysSideBasisApi).apiStationBaseInfoPost();
	//console.log(response, 'response');
	info.value = response.data?.data;
	imgs_url.value = response.data?.data.cover;
};

// 获取月/日
const getchargerInfo = async () => {
	var res = await getAPI(SysHomePageApi).apiGetChargerInfoListGET();
	console.log(res,'res');

	monthData.swapCount = res.data.data.swapCount;
	monthData.chargeFrequency = res.data.data.chargeFrequency;
	monthData.vehicleCount = res.data.data.vehicleCount;
	monthData.chargeCount = res.data.data.chargeCount;
	monthData.daySwapCount = res.data.data.daySwapCount;
	monthData.dayChargeCount = res.data.data.dayChargeCount;
	console.log(monthData, 'res');
};
// 仓列表
const getchargerList = async () => {
	var response = await getAPI(SysHomePageApi).apiGetChargMonitorChargBinData();
	let alllist = response.data?.data ?? [];
	zzlist.dataList = [...alllist];
};
</script>

<style lang="less" scoped>
@import url('./index.less');
:deep(.el-dialog__title) {
	font-size: 12px;
	color: #fff;
}
:deep(.el-loading-spinner) {
	top: 30%;
}
.el-card {
	margin-left: 5px;
}
:deep(.my-label) {
	background: var(--el-color-success-light-9) !important;
}
:deep(.my-content) {
	background: var(--el-color-danger-light-9);
}
:deep(.el-step__icon-inner) {
	font-size: 19px !important;
}
</style>
