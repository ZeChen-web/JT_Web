<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="订单号">
					<el-input v-model="state.queryParams.sn" placeholder="订单号" clearable />
				</el-form-item>
				<el-form-item label="电池编号">
					<el-input v-model="state.queryParams.batteryNo" placeholder="电池编号" clearable />
				</el-form-item>
				<el-form-item label="充电机编号">
					<el-input v-model="state.queryParams.chargerNo" placeholder="充电机编号" clearable />
				</el-form-item>
				<el-form-item label="换电订单编号">
					<el-input v-model="state.queryParams.swapOrderSn" placeholder="换电订单编号" clearable />
				</el-form-item>
				<!-- <el-form-item label="充电枪编号">
					<el-input v-model="state.queryParams.chargerGunNo" placeholder="充电枪编号" clearable />
				</el-form-item> -->
				<el-form-item>
					<el-button-group>
						<el-button type="primary" icon="ele-Search" @click="handleQuery"> 查询 </el-button>
						<el-button icon="ele-Refresh" @click="resetQuery"> 重置 </el-button>
						<el-button icon="ele-FolderOpened" @click="handleExport"> 导出 </el-button>
					</el-button-group>
				</el-form-item>
				<el-form-item>
					<!-- <el-button type="primary" icon="ele-Plus" @click="openAddTenant"> 新增 </el-button> -->
					<!-- <el-button v-if="state.selectlist.length > 0" type="danger" icon="ele-Delete" @click="bacthDelete"> 批量删除 </el-button> -->
				</el-form-item>
			</el-form>
		</el-card>

		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<el-table :data="state.tenantData" style="width: 100%" v-loading="state.loading" border ref="tableRef" @selection-change="handleSelectionChange">
				<el-table-column type="selection" width="55" fixed> </el-table-column>
				<el-table-column type="index" label="序号" width="55" align="center" fixed />
				<el-table-column prop="sn" label="订单号" align="center" show-overflow-tooltip />
				<el-table-column prop="batteryNo" label="电池编号" align="center" show-overflow-tooltip />
				<el-table-column prop="cmdStatus" label="启动报文状态" width="100" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.cmdStatus === 0"> 初始化 </el-tag>
						<el-tag v-if="scope.row.cmdStatus === 1"> 启动成功 </el-tag>
					</template>
				</el-table-column>

				<el-table-column prop="chargerNo" label="充电机编号" align="center" show-overflow-tooltip />
				<!-- <el-table-column prop="chargerGunNo" label="充电枪编号" align="center" show-overflow-tooltip /> -->
				<!-- <el-table-column prop="tenantType" label="租户类型" width="100" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.tenantType === 0"> ID隔离 </el-tag>
						<el-tag type="danger" v-else> 库隔离 </el-tag>
					</template>
				</el-table-column> -->
				<el-table-column prop="startTime" label="充电开始时间" width="150" align="center" header-align="center" show-overflow-tooltip />
				<el-table-column prop="endTime" label="充电结束时间" width="150" align="center" header-align="center" show-overflow-tooltip />
				<el-table-column prop="startSoc" label="充电开始soc" align="center" show-overflow-tooltip />
				<el-table-column prop="stopSoc" label="充电结束soc" align="center" show-overflow-tooltip />
				<el-table-column prop="chargeTimeCount" label="充电时长(分钟)" align="center" show-overflow-tooltip />
				<el-table-column prop="elecCount" label="充电电量(kwh)" align="center" show-overflow-tooltip />
				<el-table-column prop="acElecCount" label="交流电表量(kwh)" align="center" show-overflow-tooltip />
				<el-table-column prop="startAcElec" label="充电开始交流表电量(kwh)" align="center" show-overflow-tooltip />
				<el-table-column prop="stopAcElec" label="充电结束交流表电量(kwh)" align="center" show-overflow-tooltip />
				<el-table-column prop="startDcElec" label="充电开始直流表电量(kwh)" align="center" show-overflow-tooltip />
				<el-table-column prop="stopDcElec" label="充电结束直流表电量(kwh)" align="center" show-overflow-tooltip />
				<el-table-column label="启动类型" align="center" show-overflow-tooltip width="120">
					<template #default="scope">
						<el-tag v-if="scope.row.startType === 0"> 站控自启 </el-tag>
						<el-tag v-if="scope.row.startType === 1"> 站控手动启动 </el-tag>
						<el-tag v-if="scope.row.startType === 2"> 充电机自启 </el-tag>
					</template>
				</el-table-column>
				<el-table-column prop="stopReason" label="停止原因" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.stopReason === 0"> 满电自动停止 </el-tag>
						<el-tag v-if="scope.row.stopReason === 1"> 人工停止 </el-tag>2
					</template>
				</el-table-column>
				<el-table-column prop="sharpElecCount" label="尖时段电量" align="center" show-overflow-tooltip />
				<el-table-column prop="peakElecCount" label="峰时段电量" align="center" show-overflow-tooltip />
				<el-table-column prop="flatElecCount" label="平时段电量" align="center" show-overflow-tooltip />
				<el-table-column prop="valleyElecCount" label="谷时段电量" align="center" show-overflow-tooltip />
				<el-table-column prop="elecPriceModelVersion" label="电价版本号" align="center" show-overflow-tooltip />
				<el-table-column prop="swapOrderSn" label="换电订单编号" width="100" align="center" show-overflow-tooltip />
				<el-table-column prop="cloudReportStatus" label="上传云平台状态" width="130" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.cloudReportStatus === 0"> 未上传 </el-tag>
						<el-tag v-if="scope.row.cloudReportStatus === 1"> 已上传 </el-tag>
					</template>
				</el-table-column>

				<el-table-column label="操作" width="150" fixed="right" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-button icon="ele-Edit" size="small" text type="primary" @click="uploadcloud(scope.row)" :disabled="scope.row.cmdStatus != 1 && scope.row.cloudReportStatus == 0"> 上报云端 </el-button>
						<!-- <el-button icon="ele-Edit" size="small" text type="primary" @click="openEditTenant(scope.row)"> 编辑 </el-button> -->
						<!-- <el-button icon="el-icon-delete" size="small" text type="primary" @click="delReplace(scope.row)"> 删除 </el-button> -->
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
				layout="toTal, sizes, prev, pager, next, jumper"
			/>
		</el-card>

		<EditReplace ref="editReplaceRef" :title="state.editTenantTitle" @handleQuery="handleQuery" />
		<!-- <GrantMenu ref="grantMenuRef" /> -->
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import EditReplace from '/@/views/charge_battery/charging_real_result/component/editreplace.vue';
import { downloadByData, getFileName } from '/@/utils/download';

import { getAPI } from '/@/utils/axios-utils';
import { SysChargingRealReaultApi } from '/@/api-services/api';
// import { TenantOutput } from '/@/api-services/models';

const editReplaceRef = ref<InstanceType<typeof EditReplace>>();
const tableRef = ref<RefType>();

// const grantMenuRef = ref<InstanceType<typeof GrantMenu>>();
const state = reactive({
	loading: false,
	selectlist: [] as EmptyObjectType[],
	// tenantData: [] as Array<TenantOutput>,
	tenantData: [],
	queryParams: {
		sn: undefined,
		batteryNo: undefined,
		chargerNo: undefined,
		chargerGunNo: undefined,
		swapOrderSn: undefined,
	},
	tableParams: {
		pageNum: 1,
		pageSize: 10,
	},
	toTal: 0 as any,
	editTenantTitle: '',
});222

onMounted(async () => {
	handleQuery();
});

// 查询操作
const handleQuery = async () => {
	state.loading = true;22
	let params = Object.assign(state.queryParams, state.tableParams);
	var res = await getAPI(SysChargingRealReaultApi).apiSwapOrderQueryPagePost(params);
	// console.log(res,"zheshi res")
	state.tenantData = res.data.data?.rows ?? [];
	state.toTal = res.data.data?.toTal;
	state.loading = false;
};

// 重置操作
const resetQuery = () => {
	state.queryParams.sn = undefined;
	(state.queryParams.batteryNo = undefined), (state.queryParams.chargerNo = undefined), (state.queryParams.chargerGunNo = undefined), (state.queryParams.swapOrderSn = undefined), handleQuery();
};

const handleExport = async () => {
	// let params = {};
	let params = Object.assign(state.queryParams, state.tableParams);
	const response = await getAPI(SysChargingRealReaultApi).apiChargeOrderExportPost(params, { responseType: 'blob' });
	// var fileName = getFileName(response.headers);
	var fileName = '充电订单.xlsx';
	downloadByData(response.data as any, fileName);
};

// 打开新增页面
const openAddTenant = () => {
	state.editTenantTitle = '添加';
	editReplaceRef.value?.openDialog({ tenantType: 0, orderNo: 100 });
};

// 打开编辑页面
const openEditTenant = (row: any) => {
	state.editTenantTitle = '编辑';
	editReplaceRef.value?.openDialog(row);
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
// 删除
// const delReplace = (row: any) => {
// 	// console.log(row, 'row');

// 	ElMessageBox.confirm(`确定删除id为：【${row.id}】的数据吗?`, '提示', {
// 		confirmButtonText: '确定',
// 		cancelButtonText: '取消',
// 		type: 'warning',
// 	})
// 		.then(async () => {
// 			const ids = [row.id];
// 			const response = await getAPI(SysChargingRealReaultApi).apiSysReplaceLogDeleteByIdsPost(ids);
// 			if (response.data.isSuccess) {
// 				ElMessage.success('删除成功');
// 			} else {
// 				ElMessage.error('删除失败');
// 			}
// 			// tableRef.value.handleList();
// 			handleQuery();
// 		})
// 		.catch(() => {});
// };
//批量删除
// const bacthDelete = () => {
// 	if (state.selectlist.length == 0) return false;
// 	ElMessageBox.confirm(`确定批量删除id为【${state.selectlist[0].id}】等${state.selectlist.length}个配置?`, '提示', {
// 		confirmButtonText: '确定',
// 		cancelButtonText: '取消',
// 		type: 'warning',
// 	})
// 		.then(async () => {
// 			const ids = state.selectlist.map((item) => {
// 				return item.id;
// 			});
// 			var response = await getAPI(SysChargingRealReaultApi).apiSysReplaceLogDeleteByIdsPost(ids);
// 			if (response.data.isSuccess) {
// 				ElMessage.success('删除成功');
// 			} else {
// 				ElMessage.error('删除失败');
// 			}
// 			handleQuery();
// 		})
// 		.catch(() => {});
// };

// 上报云端
const uploadcloud = (row: any) => {
	ElMessageBox.confirm(`确定上报云端id为【${row.id}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			var response = await getAPI(SysChargingRealReaultApi).apiUploadCloudGet(row.id);
			if (response.data.isSuccess) {
				ElMessage.success('上报成功');
			} else {
				ElMessage.error('上报失败');
			}
			handleQuery();
		})
		.catch(() => {});
};
</script>
