<template>
	<div v-loading="put_loading" element-loading-text="移仓中...">
		<el-row class="ac-list" :gutter="40" type="flex" justify="center">
			<el-col :span="10">
				<div class="ac">
					<el-row class="info" :gutter="10" type="flex" align="middle">
						<el-col class="left" :span="10">
							<img src="../../../assets/imgs/null_box.png" alt="" />
							<p style="margin-top: 5px">待转移电池,请点击选择...</p>
							<div class="op">
								<el-button class="down_btn" @click="handle_drawer">选择</el-button>
							</div>
						</el-col>
						<el-col class="left" :span="4">
							<img src="../../../assets/imgs/右箭头.png" alt="" />
						</el-col>
						<el-col class="left" :span="10">
							<img src="../../../assets/imgs/蓄电池组.png" alt="" />
							<p>仓位:消防仓</p>
							<span>(换电通道)</span>
						</el-col>
					</el-row>
					<div class="op"></div>
				</div>
			</el-col>
		</el-row>
		<!--  -->
		<el-drawer v-model="drawer" title="可转移仓位" direction="ltr">
			<!-- direction="direction" -->
			<div class="fat_list">
				<div v-for="(item, index) in batter_list" :key="index" :class="item.class" @click="handlecheck(item.no, item.exists)">
					<!-- <img :src="battery_true" alt="" /> -->
					<img :src="item.exists == 1 ? battery_true : battery_false" alt="" />
					<span>{{ item.name }}</span>
					<span>仓位编号: {{ item.no }}</span>
				</div>
			</div>
			<div class="bot_istrue">
				<el-button class="btn" @click="handleremove">确定移仓</el-button>
			</div>
		</el-drawer>
	</div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import battery_true from '/@/assets/imgs/battery.png';
import battery_false from '/@/assets/imgs/nobattery.png';

import { getAPI } from '/@/utils/axios-utils';
import { SysChargeMonitorApi, SysMonitorApi } from '/@/api-services/api';

onMounted(async () => {
	handle_charg_data();
});

const drawer = ref(false);
const put_loading = ref(false);
const batter_list = ref([]);
const checkbinno = ref(undefined);
const checkexists = ref(undefined);

const handlecheck = async (data, exists) => {
	batter_list.value.forEach((item, _index) => {
		if (data == item.no) {
			item.class = 'check';
		} else {
			item.class = '';
		}
	});
	checkbinno.value = data;
	checkexists.value = exists;
};
const handleremove = async () => {
	// console.log(checkbinno.value, '仓位');
	if (checkbinno.value == undefined) {
		ElMessage.error('请选择仓位');
	} else if (checkexists.value != 1) {
		ElMessage.error('请选择有电池的仓位');
	} else {
		drawer.value = false;

		ElMessageBox.confirm('即将进行消防移仓,请车辆驶离！！！', 'Warning', {
			confirmButtonText: '确认',
			cancelButtonText: '取消',
			type: 'warning',
		})
			.then(async () => {
				put_loading.value = true;
				const response = await getAPI(SysMonitorApi).apiFireProtectionRelocationPost(checkbinno.value);
				// console.log(response, '-----');
				if (response.data.isSuccess) {
					ElMessage.success('操作成功');
				} else {
					ElMessage.error('操作失败');
				}
				put_loading.value = false;
			})
			.catch(() => {
				ElMessage({
					type: 'info',
					message: '取消了移仓',
				});
			});
	}
};
const handle_charg_data = async () => {
	const response = await getAPI(SysChargeMonitorApi).apiGetChargeBinOptionPost();
	// console.log(response, '------');
	batter_list.value = response.data.data;
};
const handle_drawer = async () => {
	checkbinno.value = undefined;
	drawer.value = true;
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

.fat_list {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;

	// width: 640px;
	// margin: 0 auto;
	> div {
		margin: 0 5px 10px 5px;
		width: 150px;
		height: 150px;
		display: flex;
		flex-direction: column;
		justify-content: space-evenly;
		align-items: center;
		background: #d9e1dd;

		img {
			width: 80px;
		}
	}

	.check {
		border: 2px solid #cd540d;
		box-shadow: 2px 2px #e7d4c9;
	}
}
.bot_istrue {
	position: absolute;
	bottom: 10px;
	left: 50%;
	transform: translateX(-50%);
	.btn {
		background: #1890ff;
		color: #fff;
	}
}
</style>
