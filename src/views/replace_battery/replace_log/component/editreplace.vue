<template>
	<div class="sys-tenant-container">
		<el-dialog v-model="state.isShowDialog" draggable :close-on-click-modal="false" width="700px">
			<template #header>
				<div style="color: #fff">
					<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"> <ele-Edit /> </el-icon>
					<span> {{ props.title }} </span>
				</div>
			</template>
			<el-form :model="state.ruleForm" ref="ruleFormRef" label-width="auto">
				<el-row :gutter="35">
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="订单号" prop="sn">
							<el-input v-model="state.ruleForm.sn" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="云平台订单号" prop="cloudSn">
							<el-input v-model="state.ruleForm.cloudSn" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="车牌号" prop="vehicleNo">
							<el-input v-model="state.ruleForm.vehicleNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<!-- <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="车辆MAC" prop="vehicleMac" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.vehicleMac" placeholder="" clearable />
						</el-form-item>
					</el-col> -->
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="车辆Vin码" prop="vehicleVin">
							<el-input v-model="state.ruleForm.vehicleVin" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电开始时间" prop="swapBeginTime">
							<el-date-picker v-model="state.ruleForm.swapBeginTime" type="datetime" placeholder="换电开始时间" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电结束时间" prop="swapEndTime">
							<el-date-picker v-model="state.ruleForm.swapEndTime" type="datetime" placeholder="换电结束时间" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="车辆进场时间" prop="vehicleEnterTime">
							<el-date-picker v-model="state.ruleForm.vehicleEnterTime" type="datetime" placeholder="车辆进场时间" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="车辆离场时间" prop="vehicleLeaveTime">
							<el-date-picker v-model="state.ruleForm.vehicleLeaveTime" type="datetime" placeholder="车辆离场时间" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电结果">
							<el-select v-model="state.ruleForm.swapResult" placeholder="失败原因" clearable class="w100">
								<el-option label="未知" :value="0" />
								<el-option label="成功" :value="1" />
								<el-option label="失败" :value="2" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="失败原因">
							<el-input v-model="state.ruleForm.failReason" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="上传云平台状态">
							<el-select v-model="state.ruleForm.cloudReportStatus" placeholder="上传云平台状态" clearable class="w100">
								<el-option label="未上传" :value="0" />
								<el-option label="已上传" :value="1" />
							</el-select>
						</el-form-item>
					</el-col>
					<!--  -->
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电类型">
							<el-select v-model="state.ruleForm.swapWay" placeholder="请选择" clearable class="w100">
								<el-option label="手动" :value="0" />
								<el-option label="自动" :value="1" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<h4>电池1</h4>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="亏电池包编码" prop="downBatteryNo">
							<el-input v-model="state.ruleForm.batteryList[0].downBatteryNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="入仓仓位" prop="downBatteryBinNo">
							<el-input v-model="state.ruleForm.batteryList[0].downBatteryBinNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="亏电池包soc" prop="downBatterySoc">
							<el-input v-model="state.ruleForm.batteryList[0].downBatterySoc" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="满电池包编码" prop="upBatteryNo">
							<el-input v-model="state.ruleForm.batteryList[0].upBatteryNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="出仓仓位" prop="upBatteryBinNo">
							<el-input v-model="state.ruleForm.batteryList[0].upBatteryBinNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="满电池包soc" prop="upBatterySoc">
							<el-input v-model="state.ruleForm.batteryList[0].upBatterySoc" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<h4>电池2</h4>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="亏电池包编码" prop="downBatteryNo">
							<el-input v-model="state.ruleForm.batteryList[1].downBatteryNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="入仓仓位" prop="downBatteryBinNo">
							<el-input v-model="state.ruleForm.batteryList[1].downBatteryBinNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="亏电池包soc" prop="downBatterySoc">
							<el-input v-model="state.ruleForm.batteryList[1].downBatterySoc" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="满电池包编码" prop="upBatteryNo">
							<el-input v-model="state.ruleForm.batteryList[1].upBatteryNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="出仓仓位" prop="upBatteryBinNo">
							<el-input v-model="state.ruleForm.batteryList[1].upBatteryBinNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="满电池包soc" prop="upBatterySoc">
							<el-input v-model="state.ruleForm.batteryList[1].upBatterySoc" placeholder="" clearable />
						</el-form-item>
					</el-col>
				</el-row>
			</el-form>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="cancel">取 消</el-button>
					<el-button type="primary" @click="submit">确 定</el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>

<script lang="ts" setup name="EditReplace">
import { reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';

import { getAPI } from '/@/utils/axios-utils';
import { SysReplaceLogOnlyApi } from '/@/api-services/api';
import { UpdateReplaceLogInput } from '/@/api-services/models';

const props = defineProps({
	title: String,
});
const emits = defineEmits(['handleQuery']);
const ruleFormRef = ref();
const state = reactive({
	isShowDialog: false,
	ruleForm: {} as UpdateReplaceLogInput,
});

// 打开弹窗
const openDialog = (row: any, num: number) => {
	// console.log(num, '---');
	let str = JSON.parse(JSON.stringify(row));

	if (num == 2) {
		// if (str.batteryList.length > 0) {
		// 	str.downBatteryNo = str.batteryList[0].downBatteryNo;
		// 	str.downBatteryBinNo = str.batteryList[0].downBatteryBinNo;
		// 	str.downBatterySoc = str.batteryList[0].downBatterySoc;
		// 	str.upBatteryNo = str.batteryList[0].upBatteryNo;
		// 	str.upBatteryBinNo = str.batteryList[0].upBatteryBinNo;
		// 	str.upBatterySoc = str.batteryList[0].upBatterySoc;
		// } else {
		// 	str.downBatteryNo = null;
		// 	str.downBatteryBinNo = null;
		// 	str.downBatterySoc = null;
		// 	str.upBatteryNo = null;
		// 	str.upBatteryBinNo = null;
		// 	str.upBatterySoc = null;
		// }
		state.ruleForm = str;
	} else {
		let item = {
			downBatteryNo: 0,
			downBatteryBinNo: 0,
			downBatterySoc: 0,
			upBatteryNo: 0,
			upBatteryBinNo: 0,
			upBatterySoc: 0,
		};
		console.log(str, 'str');
		let array = [item, item];
		state.ruleForm['batteryList'] = array;
		// state.ruleForm = str;
	}
	state.isShowDialog = true;
	ruleFormRef.value?.resetFields();
};

// 关闭弹窗
const closeDialog = () => {
	emits('handleQuery');
	state.isShowDialog = false;
};

// 取消
const cancel = () => {
	state.isShowDialog = false;
};

// 提交
const submit = () => {
	ruleFormRef.value.validate(async (valid: boolean) => {
		if (!valid) return;

		if (state.ruleForm.id != undefined && state.ruleForm.id > 0) {
			// if (state.ruleForm.hasOwnProperty('downBatteryNo')) {
			// 	state.ruleForm.batteryList[0].downBatteryNo = state.ruleForm.downBatteryNo == '' ? null : state.ruleForm.downBatteryNo;
			// 	state.ruleForm.batteryList[0].downBatteryBinNo = state.ruleForm.downBatteryBinNo == '' ? null : state.ruleForm.downBatteryBinNo;
			// 	state.ruleForm.batteryList[0].downBatterySoc = state.ruleForm.downBatterySoc == '' ? null : state.ruleForm.downBatterySoc;
			// 	state.ruleForm.batteryList[0].upBatteryNo = state.ruleForm.upBatteryNo == '' ? null : state.ruleForm.upBatteryNo;
			// 	state.ruleForm.batteryList[0].upBatteryBinNo = state.ruleForm.upBatteryBinNo == '' ? null : state.ruleForm.upBatteryBinNo;
			// 	state.ruleForm.batteryList[0].upBatterySoc = state.ruleForm.upBatterySoc == '' ? null : state.ruleForm.upBatterySoc;
			// 	delete state.ruleForm['downBatteryNo'];
			// 	delete state.ruleForm['downBatteryBinNo'];
			// 	delete state.ruleForm['downBatterySoc'];
			// 	delete state.ruleForm['upBatteryNo'];
			// 	delete state.ruleForm['upBatteryBinNo'];
			// 	delete state.ruleForm['upBatterySoc'];
			// }
			const response = await getAPI(SysReplaceLogOnlyApi).apiSysReplaceLogUpdatePost(state.ruleForm);
			if (response.data.isSuccess) {
				ElMessage.success('修改成功');
			} else {
				ElMessage.error('修改失败');
			}
		} else if (props.title == '添加') {
			// await getAPI(SysReplaceLogApi).apiSysTenantAddPost(state.ruleForm);
			// console.log(state.ruleForm, 'state.ruleForm');

			// let params = {
			// 	sn: state.ruleForm.sn,
			// 	cloudSn: state.ruleForm.cloudSn,
			// 	vehicleNo: state.ruleForm.vehicleNo,
			// 	vehicleVin: state.ruleForm.vehicleVin,
			// 	swapBeginTime: state.ruleForm.swapBeginTime,
			// 	swapEndTime: state.ruleForm.swapEndTime,
			// 	vehicleEnterTime: state.ruleForm.vehicleEnterTime,
			// 	vehicleLeaveTime: state.ruleForm.vehicleLeaveTime,
			// 	swapResult: state.ruleForm.swapResult,
			// 	failReason: state.ruleForm.failReason,
			// 	cloudReportStatus: state.ruleForm.cloudReportStatus,
			// 	swapWay: state.ruleForm.swapWay,
			// 	batteryList: [
			// 		{
			// 			downBatteryNo: state.ruleForm.downBatteryNo,
			// 			downBatteryBinNo: state.ruleForm.downBatteryBinNo,
			// 			downBatterySoc: state.ruleForm.downBatterySoc,
			// 			upBatteryNo: state.ruleForm.upBatteryNo,
			// 			upBatteryBinNo: state.ruleForm.upBatteryBinNo,
			// 			upBatterySoc: state.ruleForm.upBatterySoc,
			// 		},
			// 	],
			// };
			const response = await getAPI(SysReplaceLogOnlyApi).apiSwapOrderAddPost(state.ruleForm);
			if (response.data.isSuccess) {
				ElMessage.success('添加成功');
			} else {
				ElMessage.error('添加失败');
			}
		}
		closeDialog();
	});
};

// 导出对象
defineExpose({ openDialog });
</script>
