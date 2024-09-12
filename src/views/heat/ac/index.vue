<template>
	<div>
		<el-row class="ac-list" :gutter="40" type="flex" justify="center">
			<el-col :span="6" v-loading="loading">
				<div class="ac">
					<el-row class="info">
						<el-col class="left" :span="24">
							<img src="../../../assets/imgs/电灯.png" alt="" />
							<p>
								当前状态：
								<el-tag type="info" v-if="isStatus == 0">无状态</el-tag>
								<el-tag type="success" v-else-if="isStatus == 1000">打开</el-tag>
								<el-tag type="warning" v-else-if="isStatus == 1010">关闭</el-tag>
							</p>

							<div class="op">
								<el-popconfirm title="确定要设置启动吗？" @confirm="turnOn">
									<template #reference>
										<el-button type="primary">打开</el-button>
									</template>
								</el-popconfirm>
								<el-popconfirm title="确定要设置关闭吗？" @confirm="turnOff">
									<template #reference>
										<el-button type="primary" class="down">关闭</el-button>
									</template>
								</el-popconfirm>
							</div>
						</el-col>
					</el-row>
					<div class="op"></div>
				</div>
			</el-col>
			<el-col :span="6" v-loading="loading_J">
				<div class="ac">
					<el-row class="info">
						<el-col class="left" :span="24">
							<img src="../../../assets/imgs/卷帘门.png" alt="" />
							<p>
								当前状态：
								<!-- <el-tag type="info" v-if="isStatus == 0">无状态</el-tag> -->
								<el-tag type="success" v-if="isStatus_j">打开</el-tag>
								<el-tag type="warning" v-else>关闭</el-tag>
							</p>

							<div class="op">
								<el-popconfirm title="确定要设置启动吗？" @confirm="turnOn_J">
									<template #reference>
										<el-button type="primary">打开</el-button>
									</template>
								</el-popconfirm>
								<el-popconfirm title="确定要设置关闭吗？" @confirm="turnOff_J">
									<template #reference>
										<el-button type="primary" class="down">关闭</el-button>
									</template>
								</el-popconfirm>
							</div>
						</el-col>
					</el-row>
					<div class="op"></div>
				</div>
			</el-col>
		</el-row>
	</div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
// import EditReplace from '/@/views/charge_battery/charging_real_result/component/editreplace.vue';

import { getAPI } from '/@/utils/axios-utils';
import { SysMonitorApi } from '/@/api-services/api';

onMounted(async () => {
	handle_date();
	handle_date_j();
});

const loading = ref(false);
const loading_J = ref(false);
const isStatus = ref(0);
const isStatus_j = ref(false);

const turnOn = async () => {
	loading.value = true;
	const response = await getAPI(SysMonitorApi).apiAllLightsOnPost();
	// console.log(response,'灯光控制开');
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
		loading.value = false;
	} else {
		ElMessage.error(response.data.msg);
		loading.value = false;
	}
	setTimeout(() => {
		handle_date();
	}, 4000);
};
const turnOn_J = async () => {
	loading_J.value = true;
	const response = await getAPI(SysMonitorApi).apiRollerShutterPost('1000');
	// console.log(response,'灯光控制开');
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
		loading_J.value = false;
	} else {
		ElMessage.error(response.data.msg);
		loading_J.value = false;
	}
	setTimeout(() => {
		handle_date_j();
	}, 4000);
};

const turnOff = async () => {
	loading.value = true;
	const response = await getAPI(SysMonitorApi).apiAllLightsOFFPost();
	// console.log(response,'灯光控制关');
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
		loading.value = false;
	} else {
		ElMessage.error(response.data.msg);
		loading.value = false;
	}
	setTimeout(() => {
		handle_date();
	}, 4000);
};

const turnOff_J = async () => {
	loading_J.value = true;
	const response = await getAPI(SysMonitorApi).apiRollerShutterPost('1010');
	// console.log(response,'灯光控制关');
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
		loading_J.value = false;
	} else {
		ElMessage.error(response.data.msg);
		loading_J.value = false;
	}
	setTimeout(() => {
		handle_date_j();
	}, 4000);
};

const handle_date = async () => {
	const response = await getAPI(SysMonitorApi).apiGetNowLightsOnPost();
	isStatus.value = response.data?.data;
};
const handle_date_j = async () => {
	const response = await getAPI(SysMonitorApi).apiGetRollerShutterPost();
	// console.log(response, '卷帘');
	isStatus_j.value = response.data?.data;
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
	margin-top: 10px;
}

.ac .op {
	text-align: center;
	margin-top: 20px;
}

.op button {
	margin: 0px 4%;
}
</style>
