<template>
	<div>
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="endTime" ref="queryForm" :inline="true">
				<el-form-item label="日期">
					<el-date-picker v-model="endTime" type="date" clearable placeholder="日期" format="YYYY-MM-DD" value-format="YYYY-MM-DD" :size="size" />
				</el-form-item>
				<el-form-item>
					<el-button type="primary" icon="ele-Search" @click="handleQuery"> 查询 </el-button>
					<el-button icon="ele-Refresh" @click="handleQuery_reset"> 重置 </el-button>
				</el-form-item>
			</el-form>
		</el-card>
		<div class="fat_demo">
			<div class="card_item" v-for="(item, index) in dataSource" :span="2" :key="index">
				<span style="color: #1890ff; font-weight: 600">{{ item.code }}号交流电能表</span>
				<img class="img_card" src="../../../assets/img/ammeter.png" />
				<span style="color: #1890ff; font-size: 12px; font-weight: 600">
					千瓦时：
					<i style="font-weight: bold; color: #1890ff; font-size: 16px">{{ item.value }} (kwh)</i>
				</span>
				<!-- <span>
					能耗值：
					<i style="font-weight: bold; color: #1890ff">{{ item.f_TotalActiveEnergy }}</i>
				</span> -->
			</div>
		</div>
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { SysElectricityApi } from '/@/api-services/api';
import { ElMessageBox, ElMessage } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';

const dataSource = ref([]);
const endTime = ref(null);
onMounted(async () => {
	handleQuery();
});

const handleQuery = async () => {
	let str = null;
	if (endTime.value != null) {
		str = endTime.value.concat(' ', '23:59:59');
	}
	const response = await getAPI(SysElectricityApi).apiGetElecMeterParamValueDataPost(str);
	dataSource.value = response.data?.data.emeterEnergyChange;
};
const handleQuery_reset = async () => {
	endTime.value = null;
	handleQuery();
};
const fileList = ref([]);
</script>

<style lang="less" scoped>
.img_card {
	width: 82px;
	height: 102px;
}
.fat_demo {
	width: 100%;
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: flex-start;
	margin: 0 auto;
}
.card_item {
	padding: 10px 20px;
	box-sizing: border-box;
	border-radius: 10px;
	background: #fff;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: space-evenly;
	// width: 180px;
	height: 250px;
	margin: 10px;
	span {
		white-space: nowrap;
	}
}
</style>
