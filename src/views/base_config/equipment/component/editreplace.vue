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
						<el-form-item label="设备编码" prop="code" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.code" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="设备名称" prop="name" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.name" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="设备类型编码" prop="typeCode" :rules="[{ required: true, message: '不能为空', trigger: 'change' }]">
							<el-select v-model="state.ruleForm.typeCode" placeholder="设备类型编码" clearable class="w100">
								<el-option label="直流" :value="0" />
								<el-option label="交流" :value="1" />
							</el-select>
						</el-form-item>
					</el-col>
					<!-- <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电模式" prop="autoCharge" :rules="[{ required: true, message: '不能为空', trigger: 'change' }]">
							<el-select v-model="state.ruleForm.autoCharge" placeholder="充电模式" clearable class="w100">
								<el-option label="手动" :value="0" />
								<el-option label="自动" :value="1" />
							</el-select>
						</el-form-item>
					</el-col> -->
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="设备状态" prop="status" :rules="[{ required: true, message: '不能为空', trigger: 'change' }]">
							<el-select v-model="state.ruleForm.status" placeholder="设备状态" clearable class="w100">
								<el-option label="未知" :value="0" />
								<el-option label="正常" :value="1" />
								<el-option label="报警" :value="2" />
								<el-option label="停用" :value="3" />
							</el-select>
						</el-form-item>
					</el-col>
					<!-- <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="充电功率" prop="chargePower" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.chargePower" placeholder="" clearable />
						</el-form-item>
					</el-col> -->
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="连接地址" prop="netAddr" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.netAddr" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="连接端口" prop="netPort" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.netPort" placeholder="" clearable />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="目的地址" prop="destAddr" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
							<el-input v-model="state.ruleForm.destAddr" placeholder="" clearable />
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
import { SysEquipInfoApi } from '/@/api-services/api';
import { UpdateEquipInfoInput } from '/@/api-services/models';

const props = defineProps({
	title: String,
});
const emits = defineEmits(['handleQuery']);
const ruleFormRef = ref();
const state = reactive({
	isShowDialog: false,
	ruleForm: {} as UpdateEquipInfoInput,
});

// 打开弹窗
const openDialog = (row: any, num: number) => {
	// console.log(num, '---');
	state.isShowDialog = true;
	ruleFormRef.value?.resetFields();
	state.ruleForm = JSON.parse(JSON.stringify(row));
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
			const response = await getAPI(SysEquipInfoApi).apiSysEquipInfoUpdatePost(state.ruleForm);
			if (response.data.isSuccess) {
				ElMessage.success('修改成功');
			} else {
				ElMessage.error('修改失败');
			}
		} else if (props.title == '添加') {
			const response = await getAPI(SysEquipInfoApi).apiEquipInfoAddPost(state.ruleForm);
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
