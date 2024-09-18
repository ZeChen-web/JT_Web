<template>
	<div>
		<el-row class="ac-list" :gutter="40" type="flex" justify="center">
			<el-col :span="12">
				<div class="ac">
					<el-row class="info" :gutter="20">
						<el-col class="left" :span="12" v-for="(item,index) in humidity_list" :key="index">
							<img src="../../../assets/imgs/温湿度.png" alt="" />
							<div>设备型号：{{ humidity_list == null ? '--' : item.equipmentType }}</div>
							<!-- <div>传感器位置 -- {{ item.label }}</div> -->
							<div>湿度(%RH): {{ humidity_list == null ? '--' : item.humidness }}</div>
							<div>温度(°C): {{ humidity_list == null ? '--' : item.temperature }}</div>
						</el-col>
					</el-row>
					<div class="op"></div>
				</div>
			</el-col>
		</el-row>
		<!-- <div>
      {{ check_dates }}
    </div> -->
		<!--  -->
		<el-dialog title="查看温湿度传感器" v-model="dialogVisible" width="35%">
			<el-row :gutter="20">
				<el-col :span="6">
					<div>
						<span>湿度(%RH)</span>
						<el-input>{{ check_dates.f_HumiValue }}</el-input>
					</div>
				</el-col>
				<el-col :span="6">
					<div>
						<span>温度(°C)</span>
						<el-input>{{ check_dates.f_TempValue }}</el-input>
					</div>
				</el-col>
			</el-row>
		</el-dialog>
	</div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
// import EditReplace from '/@/views/charge_battery/charging_real_result/component/editreplace.vue';

import { getAPI } from '/@/utils/axios-utils';
import { SysChargeMonitorApi } from '/@/api-services/api';

const humidity_list = ref(null);

onMounted(async () => {
	handleQuery();
});

const handleQuery = async () => {
	var res = await getAPI(SysChargeMonitorApi).apiGetHumitureGet();
	// console.log(res, "res")
	humidity_list.value = res.data;
};
</script>

<style scoped lang="less">
.ac-list {
	margin-top: 40px;
}

.ac {
	border: 1px solid white;
	border-radius: 10px;
	margin-bottom: 30px;
	background-color: white;
}

.ac .info {
	margin-top: 30px;
}

.info .view {
	margin-left: 10px;
	text-decoration: underline;
	cursor: pointer;
	color: #1890ff;
}

.ac .info .left {
	text-align: center;
}

.left img {
	width: 100px;
	height: 100px;
	margin-top: 10px;
}

.ac .op {
	text-align: center;
	margin-top: 20px;
}

.op button {
	margin: 0px 4%;
}

.down_btn {
	background: #1b1f83;
	color: #fff;
}
</style>
