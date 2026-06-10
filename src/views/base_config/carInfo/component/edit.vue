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
							<el-select v-model="state.ruleForm.batteryCapacity" placeholder="请选择电池容量" clearable class="w100">
								<el-option label="76" :value="76" />
								<el-option label="86" :value="86" />
								<el-option label="89" :value="89" />
								<el-option label="112" :value="112" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="电池型号" prop="batteryModel">
							<el-select v-model="state.ruleForm.batteryModel" placeholder="请选择电池型号" clearable class="w100">
								<el-option label="电池型号单一" :value="0" />
								<el-option label="电池容量76" :value="76" />
								<el-option label="电池容量86" :value="86" />
								<el-option label="电池容量89" :value="89" />
								<el-option label="电池容量112" :value="112" />
							</el-select>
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

		if (state.ruleForm.id != undefined && state.ruleForm.id > 0) {
			const response = await getAPI(SysCarInfoApi).apiCarInfoUpdatePost(state.ruleForm);
			if (response.data.isSuccess) {
				ElMessage.success('修改成功');
			} else {
				ElMessage.error('修改失败');
			}
		} else if (props.title == '添加') {
			const response = await getAPI(SysCarInfoApi).apiCarInfoAddPost(state.ruleForm);
			if (response.data.isSuccess) {
				ElMessage.success('添加成功');
			} else {
				ElMessage.error('添加失败');
			}
		}
		closeDialog();
	});
};

defineExpose({ openDialog });
</script>
