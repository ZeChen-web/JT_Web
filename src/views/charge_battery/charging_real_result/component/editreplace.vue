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
						<el-form-item label="订单号" prop="sn" :rules="[{ required: true, message: '订单号', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.sn" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="电池编号" prop="batteryNo" :rules="[{ required: true, message: '电池编号', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.batteryNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="启动报文状态" prop="cmdStatus" >
							<el-select v-model="state.ruleForm.cmdStatus" placeholder="启动报文状态" clearable class="w100" >
								<el-option label="初始化" :value="0" />
								<el-option label="启动成功" :value="1" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电机编号" prop="chargerNo" :rules="[{ required: true, message: '充电机编号', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.chargerNo" placeholder="充电机编号" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电枪编号" prop="chargerGunNo" :rules="[{ required: true, message: '充电枪编号', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.chargerGunNo" placeholder="充电枪编号" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电开始时间"  prop="startTime"  :rules="[{ required: true, message: '充电开始时间', trigger: 'blur' }]">
							<el-date-picker v-model="state.ruleForm.startTime" placeholder="充电开始时间" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电结束时间" prop="endTime" :rules="[{ required: true, message: '充电结束时间', trigger: 'blur' }]">
							<el-date-picker  v-model="state.ruleForm.endTime" placeholder="充电结束时间" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss" class="w100" />
						</el-form-item>
					</el-col>
					
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电开始soc" prop="startSoc" :rules="[{ required: true, message: '充电开始soc', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.startSoc" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电结束soc"  prop="stopSoc" :rules="[{ required: true, message: '充电开始soc', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stopSoc" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电时长"  prop="chargeTimeCount" :rules="[{ required: true, message: '充电时长', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.chargeTimeCount" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电电量"  prop="elecCount" :rules="[{ required: true, message: '充电电量', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.elecCount" type="number" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电开始交流表电量"  prop="startAcElec" :rules="[{ required: true, message: '充电开始交流表电量', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.startAcElec" type="number" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电结束交流表电量"  prop="stopAcElec" :rules="[{ required: true, message: '充电结束交流表电量', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stopAcElec" type="number" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电开始直流表电量" prop="startDcElec" :rules="[{ required: true, message: '充电开始直流表电量', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.startDcElec" type="number" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电结束直流表电量" prop="stopDcElec" :rules="[{ required: true, message: '充电结束直流表电量', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stopDcElec" type="number" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="停止原因">
							<el-select v-model="state.ruleForm.stopReason" placeholder="停止原因" clearable class="w100" >
								<el-option label="满电自动停止" :value="0" />
								<el-option label="人工停止" :value="1" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="尖时段电量">
							<el-input v-model="state.ruleForm.sharpElecCount" type="number" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="峰时段电量">
							<el-input v-model="state.ruleForm.peakElecCount" type="number" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="平时段电量">
							<el-input v-model="state.ruleForm.flatElecCount" type="number" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="谷时段电量"  >
							<el-input v-model="state.ruleForm.valleyElecCount" type="number" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="电价版本号" prop="elecPriceModelVersion" :rules="[{ required: true, message: '电价版本号', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.elecPriceModelVersion" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电订单编号" prop="swapOrderSn" :rules="[{ required: true, message: '换电订单编号', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.swapOrderSn" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="上传云平台状态" prop="cloudReportStatus" :rules="[{ required: true, message: '上传云平台状态', trigger: 'blur' }]">
							<el-select v-model="state.ruleForm.cloudReportStatus" placeholder="上传云平台状态" clearable class="w100" >
								<el-option label="未上传" :value="0" />
								<el-option label="已上传" :value="1" />
							</el-select>
						</el-form-item>
					</el-col>
					<!-- <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="数据库类型">
							<el-select v-model="state.ruleForm.dbType" placeholder="数据库类型" clearable class="w100" :disabled="state.ruleForm.tenantType == 0 && state.ruleForm.tenantType != undefined">
								<el-option label="MySql" :value="0" />
								<el-option label="SqlServer" :value="1" />
								<el-option label="Sqlite" :value="2" />
								<el-option label="Oracle" :value="3" />
								<el-option label="PostgreSQL" :value="4" />
								<el-option label="Dm" :value="5" />
								<el-option label="Kdbndp" :value="6" />
								<el-option label="Oscar" :value="7" />
								<el-option label="MySqlConnector" :value="8" />
								<el-option label="Access" :value="9" />
								<el-option label="OpenGauss" :value="10" />
								<el-option label="QuestDB" :value="11" />
								<el-option label="HG" :value="12" />
								<el-option label="ClickHouse" :value="13" />
								<el-option label="GBase" :value="14" />
								<el-option label="Custom" :value="900" />
							</el-select>
						</el-form-item>
					</el-col> -->
<!-- 模板 -->
						<!-- <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="运营状态">
							<el-radio-group v-model="state.ruleForm.status">
								<el-radio :value="1">营业状态</el-radio>
								<el-radio :value="2">暂停营业</el-radio>
                                <el-radio :value="3">设备维护</el-radio>
                                <el-radio :value="4">歇业状态</el-radio>
							</el-radio-group>
						</el-form-item>
					</el-col> -->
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

import { getAPI } from '/@/utils/axios-utils';
import { UpdateChargingRealResultInput } from '/@/api-services/models';
import { SysChargingRealReaultApi } from '/@/api-services/api';
const props = defineProps({
	title: String,
});
const emits = defineEmits(['handleQuery']);
const ruleFormRef = ref();
const state = reactive({
	isShowDialog: false,
	ruleForm: {} as UpdateChargingRealResultInput,
});

// 打开弹窗
const openDialog = (row: any) => {
	state.ruleForm = JSON.parse(JSON.stringify(row));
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
			await getAPI(SysChargingRealReaultApi).apiSysReplaceLogUpdatePost(state.ruleForm);
		} else {
			// await getAPI(SysChargingRealReaultApi).apiSysTenantAddPost(state.ruleForm);
		}
		closeDialog();
	});
};

// 导出对象
defineExpose({ openDialog });
</script>
