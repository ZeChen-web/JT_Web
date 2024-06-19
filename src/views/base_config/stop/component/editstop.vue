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
				<el-row :gutter="10">
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电站编码" prop="stationNo" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stationNo" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电站名称" prop="stationName" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stationName" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="站类型" prop="stationType" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stationType" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电站识别号" prop="stationSn" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stationSn" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="地理位置">
							<el-input v-model="state.ruleForm.stationLocation" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="经度">
							<el-input v-model="state.ruleForm.longitude" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="纬度">
							<el-input v-model="state.ruleForm.latitude" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="区域编号">
							<el-input v-model="state.ruleForm.areaCode" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="区域名称">
							<el-input v-model="state.ruleForm.areaName" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="营运开始时间" prop="operatetionstime" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-date-picker v-model="state.ruleForm.operatetionstime" type="date" placeholder="营运开始时间" format="YYYY-MM-DD" value-format="YYYY-MM-DD" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="营运结束时间" prop="operatetionetime" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-date-picker v-model="state.ruleForm.operatetionetime" type="date" placeholder="营运结束时间" format="YYYY-MM-DD" value-format="YYYY-MM-DD" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="服务状态" prop="sevstatus" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.sevstatus" placeholder="" type="number" max="127" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="运营状态" prop="stationStatus" :rules="[{ required: true, message: '不能为空', trigger: 'change' }]">
							<el-select v-model="state.ruleForm.stationStatus" placeholder="运营状态" clearable class="w100">
								<el-option label="营业中" :value="1" />
								<el-option label="歇业中" :value="2" />
								<el-option label="设备维护" :value="3" />
								<el-option label="暂停营业" :value="4" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="投放时间">
							<el-date-picker v-model="state.ruleForm.launchTime" type="date" placeholder="投放时间" format="YYYY-MM-DD" value-format="YYYY-MM-DD" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="联系方式" prop="contactWay" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.contactWay" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="负责人" prop="principal" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.principal" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="所属运营企业">
							<el-input v-model="state.ruleForm.stationCompany" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="所属运营企业统一社会信用代码">
							<el-input v-model="state.ruleForm.socialCreditCode" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="站控主机软件版本号" prop="stationSftVer" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stationSftVer" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="供应商代码" prop="supplierCode" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.supplierCode" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电站基础信息版本号" prop="stationVersion" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stationVersion" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="换电站硬件版本">
							<el-input v-model="state.ruleForm.hardwareVersion" placeholder="" type="number" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="总体故障等级">
							<el-input v-model="state.ruleForm.faultlevel" placeholder="" type="number" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="加解锁方式">
							<el-input v-model="state.ruleForm.lockType" placeholder="" type="number" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="进入方式">
							<el-input v-model="state.ruleForm.accessType" placeholder="" type="number" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="举升方式">
							<el-input v-model="state.ruleForm.riseType" placeholder="" type="number" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="配电容量(kVA)">
							<el-input v-model="state.ruleForm.distributionCapacity" placeholder="" type="number" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="修改时间">
							<el-date-picker v-model="state.ruleForm.modifyTime" type="date" placeholder="修改时间" disabled format="YYYY-MM-DD" value-format="YYYY-MM-DD" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="总功率(kw)">
							<el-input v-model="state.ruleForm.totalPower" placeholder="" type="number" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="省份" prop="stationProvince" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stationProvince" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="城市" prop="stationCity" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stationCity" placeholder="" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="组织机构ID">
							<el-input v-model="state.ruleForm.organizationId" placeholder="" type="number" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="站控电脑MAC地址" prop="stationMac" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.stationMac" placeholder="" class="w100" />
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
import { SysSideBasisApi } from '/@/api-services/api';
import { UpdateStopSideInput } from '/@/api-services/models';

const props = defineProps({
	title: String,
});
const emits = defineEmits(['handleQuery']);
const ruleFormRef = ref();
const state = reactive({
	isShowDialog: false,
	ruleForm: {} as UpdateStopSideInput,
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
		// console.log(valid, '验证');

		if (!valid) return;
		const response = await getAPI(SysSideBasisApi).apiSysStationInfoEditorUpdatePost(state.ruleForm);
		// console.log(response, '----');
		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error('操作失败');
		}
		closeDialog();
	});
};

// 导出对象
defineExpose({ openDialog });
</script>
