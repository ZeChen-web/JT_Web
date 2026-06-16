<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="仓位编号">
					<el-input v-model="state.queryParams.no" placeholder="仓位编号" clearable />
				</el-form-item>
				<el-form-item label="仓位名称">
					<el-input v-model="state.queryParams.name" placeholder="仓位名称" clearable />
				</el-form-item>
				<el-form-item>
					<el-button-group>
						<el-button type="primary" icon="ele-Search" @click="handleQuery"> 查询 </el-button>
						<el-button icon="ele-Refresh" @click="resetQuery"> 重置 </el-button>
					</el-button-group>
				</el-form-item>
			</el-form>
		</el-card>

		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<el-table :data="state.tenantData" style="width: 100%" v-loading="state.loading" border ref="tableRef" @selection-change="handleSelectionChange">
				<el-table-column type="selection" width="55" fixed> </el-table-column>
				<el-table-column type="index" label="序号" width="55" align="center" fixed />
				<el-table-column prop="no" label="仓位编号" align="center" show-overflow-tooltip />
				<el-table-column prop="code" label="仓位编码" align="center" show-overflow-tooltip />
				<el-table-column prop="name" label="仓位名称" align="center" show-overflow-tooltip />
				<el-table-column prop="batteryNo" label="电池编号" align="center" show-overflow-tooltip />
				<!-- <el-table-column prop="chargerNo" label="充电机编号" header-align="center" show-overflow-tooltip /> -->
				<!-- <el-table-column prop="chargerGunNo" label="充电枪编号" header-align="center" show-overflow-tooltip /> -->
				<!-- <el-table-column prop="waterCoolNo" label="水冷编号" align="center" show-overflow-tooltip /> -->
				<!-- <el-table-column label="是否有电插头" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.elecPluginFlag === 0"> 无电插头 </el-tag>
						<el-tag v-else> 有电插头 </el-tag>
					</template>
				</el-table-column> -->
				<!-- <el-table-column prop="" label="电插头状态" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.elecPluginStatus === 0"> 未知 </el-tag>
						<el-tag v-else-if="scope.row.elecPluginStatus === 1"> 已经连接 </el-tag>
						<el-tag v-else> 未连接 </el-tag>
					</template>
				</el-table-column> -->
				<!-- <el-table-column prop="" label="是否有水插头" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.waterPluginFlag === 0"> 无水插头 </el-tag>
						<el-tag v-else> 有水插头 </el-tag>
					</template>
				</el-table-column> -->
				<el-table-column prop="" label="预约锁定" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.amtLock === 0" type="success"> 未锁定 </el-tag>
						<el-tag v-else type="info"> 锁定 </el-tag>
					</template>
				</el-table-column>
				<!-- <el-table-column prop="soc" label="soc" align="center" show-overflow-tooltip /> -->
				<!-- <el-table-column prop="soe" label="soe" align="center" show-overflow-tooltip /> -->
				<!-- <el-table-column prop="soh" label="soh" align="center" show-overflow-tooltip /> -->
				<!-- <el-table-column prop="batteryEnterSeq" label="电池入仓顺序" align="center" show-overflow-tooltip /> -->
				<el-table-column prop="inTime" label="入仓时间" align="center" show-overflow-tooltip />
				<el-table-column prop="" label="充电状态" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.chargeStatus === 0"> 未知 </el-tag>
						<el-tag v-else-if="scope.row.chargeStatus === 1"> 正在充电 </el-tag>
						<el-tag v-else-if="scope.row.chargeStatus === 2" type="info"> 无电池 </el-tag>
						<el-tag v-else-if="scope.row.chargeStatus === 3" type="danger"> 故障 </el-tag>
						<el-tag v-else-if="scope.row.chargeStatus === 4" type="success"> 充电完成 </el-tag>
						<!-- <el-tag v-else> 禁用 </el-tag> -->
					</template>
				</el-table-column>
				<!-- <el-table-column prop="" label="仓位状态" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.status === 0"> 禁用 </el-tag>
						<el-tag v-else> 启用 </el-tag>
					</template>
				</el-table-column> -->
				<el-table-column prop="exists" label="电池是否在" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.exists === 0" type="info"> 不在位 </el-tag>
						<el-tag v-else-if="scope.row.exists === 1" type="success"> 在位 </el-tag>
						<el-tag v-else type="danger"> 无效 </el-tag>
					</template>
				</el-table-column>
				<el-table-column prop="lastChargeFinishTime" label="最后结束充电的时间" align="center" show-overflow-tooltip />
				<el-table-column label="操作" width="350" fixed="right" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-button icon="ele-Edit" size="small" text @click="uploadcloud(scope.row)"> 编辑 </el-button>
						<!-- <el-button icon="ele-Edit" size="small" text type="success" @click="delReplace(scope.row)" v-else> 启用仓位 </el-button> -->
						<el-popconfirm title="确定要设置换电启用吗？" @confirm="getapiUpdateCanSwapFlagGet(scope.row.id, 1)" v-if="scope.row.canSwapFlag == 0">
							<template #reference>
								<el-button size="small" type="danger" text>换电启用</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置换电禁用吗？" @confirm="getapiUpdateCanSwapFlagGet(scope.row.id, 0)" v-if="scope.row.canSwapFlag == 1">
							<template #reference>
								<el-button size="small" type="success" text>换电禁用</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置充电启用吗？" @confirm="getUpdateCanChargeFlagGet(scope.row.id, 1)" v-if="scope.row.canChargeFlag == 0">
							<template #reference>
								<el-button size="small" type="danger" text>充电启用</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置充电禁用吗？" @confirm="getUpdateCanChargeFlagGet(scope.row.id, 0)" v-if="scope.row.canChargeFlag == 1">
							<template #reference>
								<el-button size="small" type="success" text>充电禁用</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置预约锁定吗？" @confirm="getapiSetBinInfoMakeAnAppointmentPost(scope.row.no, 1)" v-if="scope.row.amtLock == 0">
							<template #reference>
								<el-button size="small" type="success" text>预约锁定</el-button>
							</template>
						</el-popconfirm>
						<el-popconfirm title="确定要设置预约解锁吗？" @confirm="getapiSetBinInfoMakeAnAppointmentPost(scope.row.no, 0)" v-if="scope.row.amtLock == 1">
							<template #reference>
								<el-button size="small" type="danger" text>预约解锁</el-button>
							</template>
						</el-popconfirm>
					</template>
				</el-table-column>
			</el-table>
			<el-pagination
				v-model:currentPage="state.tableParams.pageNum"
				v-model:page-size="state.tableParams.pageSize"
				:total="state.toTal"
				:page-sizes="[10, 20, 50, 100]"
				small
				background
				@size-change="handleSizeChange"
				@current-change="handleCurrentChange"
				layout="total, sizes, prev, pager, next, jumper"
			/>
		</el-card>
		<el-dialog v-model="state.dialogFormVisible_charg" title="编辑" width="500">
			<el-form :model="state.form_charg" ref="ruleFormRef_charg">
				<el-form-item label="电池编号：" prop="batteryNo" :rules="[{ required: true, message: '不能为空', trigger: 'blur' }]">
					<el-input v-model="state.form_charg.batteryNo" autocomplete="off" />
				</el-form-item>
			</el-form>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="reset_dialog_charg">取消</el-button>
					<el-button type="primary" @click="submit_dialog_charg"> 确认 </el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';

import { getAPI } from '/@/utils/axios-utils';
import { SysChargeMonitorApi } from '/@/api-services/api';

const tableRef = ref<RefType>();

// const grantMenuRef = ref<InstanceType<typeof GrantMenu>>();
const state = reactive({
	loading: false,
	selectlist: [] as EmptyObjectType[],
	// tenantData: [] as Array<TenantOutput>,
	tenantData: [
		{
			id: 20,
			sn: '1',
			vehicleNo: '1',
			vehicleMac: '1',
			vehicleVin: '1',
			vehicleEnterTime: '2024-05-20T07:42:15.314Z',
			vehicleLeaveTime: '2024-05-20T07:42:15.314Z',
			swapBeginTime: '2024-05-20T07:42:15.314Z',
			swapEndTime: '2024-05-20T07:42:15.314Z',
			swapResult: 1,
			failReason: '1',
			cloudReportStatus: 1,
		},
		{
			id: 21,
			sn: '1',
			vehicleNo: '1',
			vehicleMac: '1',
			vehicleVin: '1',
			vehicleEnterTime: '2024-05-20T07:42:15.314Z',
			vehicleLeaveTime: '2024-05-20T07:42:15.314Z',
			swapBeginTime: '2024-05-20T07:42:15.314Z',
			swapEndTime: '2024-05-20T07:42:15.314Z',
			swapResult: 1,
			failReason: '1',
			cloudReportStatus: 1,
		},
	],
	queryParams: {
		no: undefined,
		name: undefined,
	},
	tableParams: {
		pageNum: 1,
		pageSize: 10,
	},
	toTal: 0 as any,
	editTenantTitle: '',
	dialogFormVisible_charg: false,
	form_charg: {
		batteryNo: '',
		no: '',
	},
});

onMounted(async () => {
	handleQuery();
});

// 查询操作
const handleQuery = async () => {
	state.loading = true;
	let params = Object.assign(state.queryParams, state.tableParams);
	var res = await getAPI(SysChargeMonitorApi).apiChargeChargePositionQueryPost(params);

	state.tenantData = res.data?.data.rows ?? [];
	state.toTal = res.data?.data.toTal;
	state.loading = false;
};

const getUpdateCanChargeFlagGet = async (id, flag) => {
	const response = await getAPI(SysChargeMonitorApi).apiUpdateCanChargeFlagGet(id, flag);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
	handleQuery();
};

const reset_dialog_charg = async () => {
	state.form_charg.batteryNo = '';
	state.form_charg.no = '';
	state.dialogFormVisible_charg = false;
};

const ruleFormRef_charg = ref(null);

const submit_dialog_charg = async () => {
	ruleFormRef_charg.value.validate(async (valid: any) => {
		if (!valid) return;
		const response = await getAPI(SysChargeMonitorApi).apiSetUpdateBatteryNoPost(state.form_charg.no, state.form_charg.batteryNo);
		if (response.data.isSuccess) {
			ElMessage.success('操作成功');
		} else {
			ElMessage.error(response.data.msg);
		}
		reset_dialog_charg();
		handleQuery()
	});
};

const getapiSetBinInfoMakeAnAppointmentPost = async (no, amtLock) => {
	const response = await getAPI(SysChargeMonitorApi).apiSetBinInfoMakeAnAppointmentPost(no, amtLock);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
	handleQuery();
};

const getapiUpdateCanSwapFlagGet = async (id, flag) => {
	const response = await getAPI(SysChargeMonitorApi).apiUpdateCanSwapFlagGet(id, flag);
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error(response.data.msg);
	}
	handleQuery();
};

// 重置操作
const resetQuery = () => {
	state.queryParams.no = undefined;
	state.queryParams.name = undefined;
	handleQuery();
};

// 改变页面容量
const handleSizeChange = (val: number) => {
	state.tableParams.pageSize = val;
	handleQuery();
};

// 改变页码序号
const handleCurrentChange = (val: number) => {
	state.tableParams.pageNum = val;
	handleQuery();
};
//表格多选事件
const handleSelectionChange = (data: EmptyObjectType[]) => {
	state.selectlist = data;
};
//
const delReplace = (row: any) => {
	// console.log(row, 'row');

	ElMessageBox.confirm(`确定启用id为：【${row.id}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			const ids = [row.id];
			const response = await getAPI(SysChargeMonitorApi).apiSetChargingBinStatusPost(row.no, 1);
			if (response.data.isSuccess) {
				ElMessage.success('启用成功');
			} else {
				ElMessage.error('启用失败');
			}
			// tableRef.value.handleList();
			handleQuery();
		})
		.catch(() => {});
};

//
const uploadcloud = (row: any) => {
	state.dialogFormVisible_charg = true;
	state.form_charg.batteryNo = row.batteryNo;
	state.form_charg.no = row.no;
};
</script>
<style lang="scss" scoped>
:deep(.el-dialog__title) {
	font-size: 12px;
	color: #fff;
}
</style>
