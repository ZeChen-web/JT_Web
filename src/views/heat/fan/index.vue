<template>
	<div>
		<el-row type="flex" justify="center" class="ac-list" style="margin-top: 20px">
			<el-col class="charge-bg-fan" :span="6" v-loading="loading">
				<div class="ac">
					<h1>风机控制</h1>
					<img src="../../../assets/img/fan_gray.png" style="margin-top: 8px" />
					<!-- <img v-else-if="item.status == 1" src="@/assets/img/fan_blue.gif" /> -->
					<p style="margin-top: 10px">
						当前状态：
						<el-tag type="info" v-if="status_fan == 1000">右侧打开,左侧关闭</el-tag>
						<el-tag type="info" v-if="status_fan == 1001">右侧关闭,左侧打开</el-tag>
						<el-tag type="success" v-if="status_fan == 1002">两侧全部打开</el-tag>
						<el-tag type="warning" v-if="status_fan == 1003">两侧全部关闭</el-tag>
					</p>
					<!-- <div class="check_dis">
            <span>温度阈值</span>
            <el-input v-model="temperature"></el-input>
            <span>度</span>
            <el-button style="background: #111997;">修改</el-button>
          </div> -->
					<!-- <div style="margin-top: 20px">
						<el-popconfirm title="确定要设置风机全部打开吗？" @confirm="ExhaustFanOn(1000)">
							<template #reference>
								<el-button style="margin: 0 10px" type="primary">打开</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置风机全部关闭吗？" @confirm="ExhaustFanOn(1010)">
							<template #reference>
								<el-button style="margin: 0 10px" type="primary" class="down">关闭</el-button>
							</template>
						</el-popconfirm>
					</div> -->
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

const loading = ref(false);
const status_fan = ref(0);
onMounted(async () => {
	handleQuery();
});

const handleQuery = async () => {
	const response = await getAPI(SysMonitorApi).apiAirBlowerStatusGet();
	status_fan.value = response.data.data;
};

const ExhaustFanOn = async (cmd) => {
	loading.value = true;
	const response = await getAPI(SysMonitorApi).apiAirBlowerControlGet(cmd);
	// console.log(response, '-----');
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handleQuery();
	loading.value = false;
};
</script>

<style>
.charge-bg-fan {
	text-align: center;
}

.charge-bg-fan img {
	width: 120px;
}
</style>
<style lang="less" scoped>
.check_dis {
	display: flex;
	white-space: nowrap;
	align-items: center;

	span {
		margin: 5px;
	}

	.el-button {
		color: #fff;
	}
}

.ac {
	border: 1px solid white;
	border-radius: 10px;
	// margin-bottom: 30px;
	background-color: white;
	padding: 20px 10px;
	// box-sizing: border-box;
}
</style>
