<template>
	<div class="sys-tenant-container">
		<el-dialog v-model="state.isShowDialog" draggable :close-on-click-modal="false" width="650px">
			<template #header>
				<div style="color: #fff">
					<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"> <ele-Edit /> </el-icon>
					<span> {{ props.title }} </span>
				</div>
			</template>
			<el-form :model="state.ruleForm" ref="ruleFormRef" label-width="auto">
				<el-row :gutter="35">
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="车辆VIN" prop="vehicleVin" :rules="[{ required: true, message: '车辆VIN不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.vehicleVin" placeholder="请输入车辆VIN" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="车牌号" prop="vehicleNo">
							<el-input v-model="state.ruleForm.vehicleNo" placeholder="请输入车牌号" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="车辆MAC" prop="vehicleMac">
							<el-input v-model="state.ruleForm.vehicleMac" placeholder="请输入车辆MAC" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="电池容量" prop="batteryCapacity">
							<el-input v-model="state.ruleForm.batteryCapacity" placeholder="请输入电池容量" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="电池编码" prop="batteryNo">
							<el-input v-model="state.ruleForm.batteryNo" placeholder="请输入电池编码" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="车辆型号" prop="carModel">
							<el-input-number v-model="state.ruleForm.carModel" :min="0" :max="65535" :precision="0" :step="1" placeholder="请输入车辆型号" class="w100" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="状态" prop="status">
							<el-select v-model="state.ruleForm.status" placeholder="请选择状态" clearable class="w100">
								<el-option label="正常" :value="0" />
								<el-option label="黑名单" :value="1" />
							</el-select>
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

<script lang="ts" setup name="EditCar">
import { reactive, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { getAPI } from '/@/utils/axios-utils';
import { SysCarInfoApi } from '/@/api-services/api';

const props = defineProps({
	title: String,
});
const emits = defineEmits(['handleQuery']);
const ruleFormRef = ref();
const state = reactive({
	isShowDialog: false,
	ruleForm: {} as any,
});

const openDialog = (row: any, num: number) => {
	state.isShowDialog = true;
	ruleFormRef.value?.resetFields();
	state.ruleForm = JSON.parse(JSON.stringify(row));
	state.ruleForm.carModel = state.ruleForm.carModel === undefined || state.ruleForm.carModel === null || state.ruleForm.carModel === ''
		? undefined
		: Number(state.ruleForm.carModel);
};

const closeDialog = () => {
	emits('handleQuery');
	state.isShowDialog = false;
};

const cancel = () => {
	state.isShowDialog = false;
};

const submit = () => {
	ruleFormRef.value.validate(async (valid: boolean) => {
		if (!valid) return;
		const payload = {
			...state.ruleForm,
			carModel: state.ruleForm.carModel === undefined || state.ruleForm.carModel === null ? null : String(state.ruleForm.carModel),
		};

		if (state.ruleForm.id != undefined && state.ruleForm.id > 0) {
			const response = await getAPI(SysCarInfoApi).apiCarInfoUpdatePost(payload);
			if (response.data.isSuccess) {
				ElMessage.success('修改成功');
			} else {
				ElMessage.error(response.data.msg || '修改失败');
			}
		} else if (props.title == '添加') {
			const response = await getAPI(SysCarInfoApi).apiCarInfoAddPost(payload);
			if (response.data.isSuccess) {
				ElMessage.success('添加成功');
			} else {
				ElMessage.error(response.data.msg || '添加失败');
			}
		}
		closeDialog();
	});
};

defineExpose({ openDialog });
</script>
