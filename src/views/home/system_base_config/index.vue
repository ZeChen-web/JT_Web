<template>
	<div style="padding: 10px" class="content">
		<el-row :gutter="20">
			<el-col :span="12">
				<el-card>
					<template #header>
						<div class="card-header">
							<span>换电策略设置</span>
						</div>
					</template>
					<div class="form-item">
						<label class="label">换电SOC阈值:</label>
						<el-input-number v-model="ChooseSpace.swapSoc" />
						<label class="label">充电SOC阈值:</label>
						<el-input-number v-model="ChooseSpace.chargeSoc" />
					</div>

					<div style="margin-top: 10px">
						<el-popconfirm title="确定要设置策略吗？" @confirm="SetChooseSpace">
							<template #reference>
								<el-button type="primary" style="margin-left: 10px">保存</el-button>
							</template>
						</el-popconfirm>
					</div>
				</el-card>
			</el-col>

			<!-- <el-col :span="12">
				<el-card>
					<template #header>
						<div class="card-header">
							<span>灯光日间时间</span>
						</div>
					</template>
					<div class="form-item">
						<label class="label">灯光日间时间:</label>
						<el-time-picker use24-hours @change="onChange" format="HH:mm" v-model="ChooseSpace.ligthStartTime" valueFormat="HH:mm" />
						<label class="label">—</label>
						<el-time-picker format="HH:mm" use24-hours @change="onChange" v-model="ChooseSpace.ligthEndTime" valueFormat="HH:mm" />
					</div>
					<div style="margin-top: 10px">
						<el-popconfirm title="确定要设置灯光日间时间吗？" @confirm="SetLightTime">
							<template #reference>
								<el-button type="primary" style="margin-left: 10px">保存</el-button>
							</template>
						</el-popconfirm>
					</div>
				</el-card>
			</el-col> -->
			<el-col :span="12">
				<el-card>
					<template #header>
						<div class="card-header">
							<span>换电站营业状态</span>
						</div>
					</template>
					<div class="form-item">
						<label class="label">换电站营业状态:</label>
						<el-radio-group v-model="ChooseSpace.stationStatus">
							<el-radio :value="1">营运中</el-radio>
							<el-radio :value="2">歇业中</el-radio>
							<el-radio :value="3">设备维护状态</el-radio>
							<el-radio :value="4">暂停营业</el-radio>
						</el-radio-group>
					</div>
					<div style="margin-top: 10px">
						<el-popconfirm title="确定要设置换电站营业状态吗？" @confirm="SetChooseSpace">
							<template #reference>
								<el-button type="primary" style="margin-left: 10px">保存</el-button>
							</template>
						</el-popconfirm>
					</div>
				</el-card>
			</el-col>
		</el-row>
		<el-row :gutter="20" style="margin-top: 20px">
			<el-col :span="12">
				<el-card>
					<template #header>
						<div class="card-header">
							<span>电价模型</span>
						</div>
					</template>
					<div class="form-item" style="margin-bottom: 14px">
						<label class="label">电价模型:</label>
						<el-tag type="success">{{ ChooseSpace.ceid }}</el-tag>
					</div>
				</el-card>
			</el-col>
			<el-col :span="12">
				<el-card>
					<template #header>
						<div class="card-header">
							<span>运营版本号</span>
						</div>
					</template>
					<div class="form-item" style="margin-bottom: 14px">
						<label class="label">运营版本号:</label>
						<el-tag type="success">{{ ChooseSpace.oid }}</el-tag>
					</div>
				</el-card>
			</el-col>
		</el-row>
		<el-row :gutter="20" style="margin-top: 20px">
			<!-- <el-col :span="12">
				<el-card>
					<template #header>
						<div class="card-header">
							<span>充电运营模式</span>
						</div>
					</template>
					<div class="form-item">
						<label class="label">充电运营模式:</label>
						<el-radio-group v-model="ChooseSpace.autoChargeEnabled">
							<el-radio :value="1">自动充电</el-radio>
							<el-radio :value="0">手动充电</el-radio>
						</el-radio-group>
					</div>
					<div style="margin-top: 10px">
						<el-popconfirm title="确定要设置充电运营模式吗？" @confirm="SetChooseSpace">
							<template #reference>
								<el-button type="primary" style="margin-left: 10px">保存</el-button>
							</template>
						</el-popconfirm>
					</div>
				</el-card>
			</el-col> -->
			<!-- <el-col :span="12">
				<el-card>
					<template #header>
						<div class="card-header">
							<span>选包策略： 充电结束时间大于</span>
						</div>
					</template>
					<div class="form-item" style="margin-bottom: 14px">
						<label class="label">分钟:</label>
						<el-input-number v-model="ChooseSpace.swapFinishChargeTime" />
					</div>
					<div style="margin-top: 10px">
						<el-popconfirm title="确定要设置选包策略吗？" @confirm="SetChooseSpace">
							<template #reference>
								<el-button type="primary" style="margin-left: 10px">保存</el-button>
							</template>
						</el-popconfirm>
					</div>
				</el-card>
			</el-col> -->
			<el-col :span="12">
				<el-card>
					<template #header>
						<div class="card-header">
							<span>换电运营模式</span>
						</div>
					</template>
					<div class="form-item">
						<label class="label"> 运营状态变换模式:</label>
						<el-radio-group v-model="ChooseSpace.stationWay">
							<el-radio :value="1">自动</el-radio>
							<el-radio :value="2">手动</el-radio>
						</el-radio-group>
					</div>
					<div style="margin-top: 10px">
						<el-popconfirm title="确定要设置运营模式吗？" @confirm="SetChooseSpace">
							<template #reference>
								<el-button type="primary" style="margin-left: 10px">保存</el-button>
							</template>
						</el-popconfirm>
					</div>
				</el-card>
			</el-col>
		</el-row>

		<!-- <el-row :gutter="20" style="margin-top: 20px">
			<el-col :span="12">
				<el-card>
					<template #header>
						<div class="card-header">
							<span>营业时间段</span>
						</div>
					</template>
					<div class="form-item" style="margin-bottom: 14px">
						<label class="label">时间:</label>
						<el-time-picker use24-hours @change="onChange" format="HH:mm" v-model="ChooseSpace.businessStartHours" valueFormat="HH:mm" />
						<label class="label">—</label>
						<el-time-picker format="HH:mm" use24-hours @change="onChange" v-model="ChooseSpace.businessEndHours" valueFormat="HH:mm" />
					</div>
					<div style="margin-top: 10px">
						<el-popconfirm title="确定要设置营业时间段吗？" @confirm="SetBusinessTime">
							<template #reference>
								<el-button type="primary" style="margin-left: 10px">保存</el-button>
							</template>
						</el-popconfirm>
					</div>
				</el-card>
			</el-col>
		</el-row> -->
		<el-card style="margin-top: 20px">
			<template #header>
				<div class="card-header">
					<span>电价配置</span>
				</div>
			</template>
			<div class="form-item">
				<el-button type="danger" style="margin-left: 10px" @click="post_array">新增</el-button>
				<el-popconfirm title="确定要设置下发吗？" @confirm="ElecPriceForCharge">
					<template #reference>
						<el-button type="success" style="margin-left: 10px">下发</el-button>
					</template>
				</el-popconfirm>
			</div>

			<div v-for="(item, index) in priceArray" class="form-item" :key="index" style="margin-top: 10px">
				<label class="label">区间时间：</label>
				<el-time-picker use24-hours @change="onChange" format="HH:mm:ss" v-model="item.startTime" valueFormat="HH:mm:ss" />
				<label class="label">—</label>
				<el-time-picker format="HH:mm:ss" use24-hours @change="onChange" v-model="item.endTime" valueFormat="HH:mm:ss" />
				<label class="label">电价类型：</label>
				<el-select v-model="item.type" placeholder="请选择" style="width: 120px">
					<el-option v-for="(item, index) in fElecType_list" :key="index" :label="item.label" :value="item.value"></el-option>
				</el-select>
				<label class="label">电价：</label>
				<el-input-number v-model="item.price" />
				<el-button type="primary" style="margin-left: 10px" @click="SetElectPrice_every(item)">保存</el-button>
				<el-popconfirm title="确定要删除此条数据吗？" @confirm="Delete_apiGetRemovePriceConfig(item)">
					<template #reference>
						<el-button type="danger" style="margin-left: 10px">删除</el-button>
					</template>
				</el-popconfirm>
			</div>

			<div></div>
		</el-card>
		<!--  -->
		<el-card style="margin-top: 20px">
			<template #header>
				<div class="card-header">
					<span>区间时间电池设置</span>
				</div>
			</template>
			<div class="form-item">
				<el-button type="danger" style="margin-left: 10px" @click="post_array_battery">新增</el-button>
			</div>

			<div v-for="(item, index) in battery_list" class="form-item" :key="index" style="margin-top: 10px">
				<label class="label">区间时间：</label>
				<el-time-picker use24-hours @change="onChange" format="HH:mm:ss" v-model="item.startTime" valueFormat="HH:mm:ss" />
				<label class="label">—</label>
				<el-time-picker format="HH:mm:ss" use24-hours @change="onChange" v-model="item.endTime" valueFormat="HH:mm:ss" />
				<label class="label">模型ID：</label>
				<el-input-number v-model="item.modelId" />
				<label class="label">电池数量：</label>
				<el-input-number v-model="item.batteryCount" />
				<el-button type="primary" style="margin-left: 10px" @click="SetElectBattery_every(item)">保存</el-button>
				<el-popconfirm title="确定要删除此条数据吗？" @confirm="Delete_ElectBattery_every(item)">
					<template #reference>
						<el-button type="danger" style="margin-left: 10px">删除</el-button>
					</template>
				</el-popconfirm>
			</div>

			<div></div>
		</el-card>
		<!-- 电价弹框 -->
		<el-dialog title="新增区间电价" v-model="batterdialogVisible" width="20%" :close-on-click-modal="false">
			<el-form :model="Electricity" ref="ruleFormRef" label-width="auto">
				<el-row :gutter="35">
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item label="区间开始时间：" prop="startTime" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-time-picker v-model="Electricity.startTime" format="HH:mm:ss" value-format="HH:mm:ss" placeholder="开始时间" style="width: 100%"> </el-time-picker>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item label="区间结束时间：" prop="endTime" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-time-picker v-model="Electricity.endTime" format="HH:mm:ss" value-format="HH:mm:ss" placeholder="结束时间" style="width: 100%"> </el-time-picker>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item
							label="区间电价："
							prop="price"
							:rules="[
								{ required: true, message: '不能为空', trigger: 'blur' },
								{ pattern: /^(\d+|\d*\.\d{1,10})$/, message: '**为正整数', trigger: 'blur' },
							]"
						>
							<el-input-number v-model="Electricity.price" style="width: 100%" min="0" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item label="电价类型：" prop="type" :rules="[{ required: true, message: '不能为空', trigger: 'change' }]">
							<el-select v-model="Electricity.type" placeholder="请选择" style="width: 100%">
								<el-option v-for="(item, index) in fElecType_list" :key="index" :label="item.label" :value="item.value"></el-option>
							</el-select>
						</el-form-item>
					</el-col>
				</el-row>
			</el-form>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="resest_price">取 消</el-button>
					<el-button type="primary" @click="SetElectPrice">确 定</el-button>
				</span>
			</template>
		</el-dialog>
		<!-- 电池弹框 -->
		<el-dialog title="新增区间电池" v-model="batterdialogVisible_battery" width="20%" :close-on-click-modal="false">
			<el-form :model="batter_form" ref="ruleFormRef_battery" label-width="auto">
				<el-row :gutter="35">
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item label="区间开始时间：" prop="startTime" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-time-picker v-model="batter_form.startTime" format="HH:mm:ss" value-format="HH:mm:ss" placeholder="开始时间" style="width: 100%"> </el-time-picker>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item label="区间结束时间：" prop="endTime" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-time-picker v-model="batter_form.endTime" format="HH:mm:ss" value-format="HH:mm:ss" placeholder="结束时间" style="width: 100%"> </el-time-picker>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item
							label="模型ID："
							prop="modelId"
							:rules="[
								{ required: true, message: '不能为空', trigger: 'blur' },
								{ pattern: /^(\d+|\d*\.\d{1,10})$/, message: '**为正整数', trigger: 'blur' },
							]"
						>
							<el-input-number v-model="batter_form.modelId" style="width: 100%" min="0" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item
							label="电池数量："
							prop="batteryCount"
							:rules="[
								{ required: true, message: '不能为空', trigger: 'blur' },
								{ pattern: /^(\d+|\d*\.\d{1,10})$/, message: '**为正整数', trigger: 'blur' },
							]"
						>
							<el-input-number v-model="batter_form.batteryCount" style="width: 100%" min="0" />
						</el-form-item>
					</el-col>
				</el-row>
			</el-form>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="resest_battery">取 消</el-button>
					<el-button type="primary" @click="SetElectBattery">确 定</el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { ElMessageBox, ElMessage } from 'element-plus';
import { SysSystemBaseconfigApi, SysChargeMonitorApi } from '/@/api-services/api';

import { onMounted, reactive, ref } from 'vue';

const ChooseSpace = ref({
	swapSoc: null,
	chargeSoc: null,
	autoChargeEnabled: null,
	stationWay: null,
	ceid: null,
	oid: 0,
	swapFinishChargeTime: null,
	stationStatus: null,
});
const fElecType_list = ref([
	{
		label: '尖',
		value: 1,
	},
	{
		label: '峰',
		value: 2,
	},
	{
		label: '平',
		value: 3,
	},
	{
		label: '谷',
		value: 4,
	},
]);
const priceArray = ref([]);
const batterdialogVisible = ref(false);
const batterdialogVisible_battery = ref(false);
const Electricity = ref({
	startTime: undefined,
	endTime: undefined,
	type: undefined,
	price: undefined,
	version: 0,
});

const batter_form = ref({
	startTime: undefined,
	endTime: undefined,
	batteryCount: undefined,
	modelId: undefined,
	batteryType: '18',
});

onMounted(async () => {
	handle_getdata();
	handle_apiBatteryOpModelDetailPost();
});
const ruleFormRef = ref(null);
const SetElectPrice = async () => {
	ruleFormRef.value.validate(async (valid) => {
		if (!valid) return;
		Electricity.value.version = ChooseSpace.value.ceid;
		let array = [];
		array.push(Electricity.value);
		const response = await getAPI(SysSystemBaseconfigApi).apiAddStationElecPriceInfoListPost(array);
		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error('操作失败');
		}
		resest_price();
		handle_price();
	});
};
const battery_list = ref([]);
const handle_apiBatteryOpModelDetailPost = async () => {
	const response = await getAPI(SysSystemBaseconfigApi).apiBatteryOpModelDetailPost();
	// console.log(response, 'response');
	battery_list.value = response?.data;
};

const ruleFormRef_battery = ref(null);

const SetElectBattery = async () => {
	ruleFormRef_battery.value.validate(async (valid) => {
		if (!valid) return;
		const response = await getAPI(SysSystemBaseconfigApi).apiBatteryOpModelDetailAddPost(batter_form.value);
		if (response.data.isSuccess) {
			ElMessage.success('新增成功');
		} else {
			ElMessage.error('新增失败');
		}
		handle_apiBatteryOpModelDetailPost();
		resest_battery();
	});
};
const resest_battery = async () => {
	batter_form.value.batteryCount = undefined;
	batter_form.value.startTime = undefined;
	batter_form.value.endTime = undefined;
	batter_form.value.modelId = undefined;
	batterdialogVisible_battery.value = false;
};
const resest_price = async () => {
	Electricity.value.startTime = undefined;
	Electricity.value.endTime = undefined;
	Electricity.value.type = undefined;
	Electricity.value.price = undefined;
	Electricity.value.version = undefined;
	batterdialogVisible.value = false;
};
const handle_price = async () => {
	const response = await getAPI(SysSystemBaseconfigApi).apiGetStationElecPriceInfoList(ChooseSpace.value.ceid);
	priceArray.value = response.data?.data;
};
const SetChooseSpace = async () => {
	let data = {
		swapSoc: ChooseSpace.value.setSwapSoc,
		chargeSoc: ChooseSpace.value.chargeSoc,
	};
	const response = await getAPI(SysSystemBaseconfigApi).apiSetReplacementStrategyPost(ChooseSpace.value);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_getdata();
};
const onChange = async () => {};
const SetLightTime = async () => {
	let data = {
		lightDayStartTime: ChooseSpace.value.ligthStartTime,
		lightDayEndTime: ChooseSpace.value.ligthEndTime,
	};
	const response = await getAPI(SysSystemBaseconfigApi).apiSetDaytimePost(data);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_getdata();
};
const SetChangeOperate = async () => {
	let data = {
		chargeType: ChooseSpace.value.chargeType,
	};
	const response = await getAPI(SysSystemBaseconfigApi).apiSetChargingOperationModePost(data);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_getdata();
};
const SetBusinessTime = async () => {
	let data = {
		businessStartHours: ChooseSpace.value.businessStartHours,
		businessEndHours: ChooseSpace.value.businessEndHours,
	};
	const response = await getAPI(SysSystemBaseconfigApi).apiSetBusinessHoursPost(data);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_getdata();
};
const ElecPriceForCharge = async () => {
	const response = await getAPI(SysChargeMonitorApi).apiDistributeElecPriceForChargeGet(ChooseSpace.value.ceid);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
};

const post_array = async () => {
	batterdialogVisible.value = true;
};
const post_array_battery = async () => {
	batterdialogVisible_battery.value = true;
};
const SetElectPrice_every = async (item) => {
	// console.log(item, '点击');
	if (item.price < 0 || item.price == null) {
		return ElMessage.error('电价不得小于0,或者为空,请重新输入');
	} else {
		const response = await getAPI(SysSystemBaseconfigApi).apiUpdateStationElecPriceInfoPost(priceArray.value);
		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error(response.data?.msg || '操作失败');
		}
		handle_price();
	}
};
const SetElectBattery_every = async (item) => {
	if (item.batteryCount < 0 || item.batteryCount == null) {
		return ElMessage.error('电池不得小于0,或者为空,请重新输入');
	} else {
		const response = await getAPI(SysSystemBaseconfigApi).apiBatteryOpModelDetailUpdatePost(item);
		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error(response.data?.msg || '操作失败');
		}
		handle_apiBatteryOpModelDetailPost();
	}
};

const Delete_ElectBattery_every = async (item) => {
	let params = {
		id: item.id,
	};
	const response = await getAPI(SysSystemBaseconfigApi).apiBatteryOpModelDetailDeletePost(params);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data?.msg || '操作失败');
	}
	handle_apiBatteryOpModelDetailPost();
};

const Delete_apiGetRemovePriceConfig = async (item) => {
	const response = await getAPI(SysSystemBaseconfigApi).apiGetRemovePriceConfig(item.id);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data?.msg || '操作失败');
	}
	handle_price();
};
const SetChangePattern = async () => {
	let data = {
		swapType: ChooseSpace.value.swapType,
	};
	const response = await getAPI(SysSystemBaseconfigApi).apiSetSwitchingOperaModeReqPost(data);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_getdata();
};
//
const handle_getdata = async () => {
	const response = await getAPI(SysSystemBaseconfigApi).apiBaseSetStationConfigInfoPost();
	// console.log(response,'response');
	ChooseSpace.value = response.data?.data;
	handle_price();
};
const SetHandoverStationStatus = async () => {
	let data = {
		swapType: ChooseSpace.value.swapType,
	};
	const response = await getAPI(SysSystemBaseconfigApi).apiSetSwitchingOperaModeReqPost(data);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handle_getdata();
};
</script>

<style scoped lang="less">
.content {
	overflow: hidden;
	overflow-y: scroll;
	display: unset !important;
}
.public_flex {
	display: flex;
	flex-direction: column;
	align-items: start;

	> div {
		margin-top: 10px;
	}
}
label {
	font-size: 12px;
	margin: 0 10px;
}
:deep(.el-dialog__title) {
	font-size: 12px;
	color: #fff;
}
</style>
