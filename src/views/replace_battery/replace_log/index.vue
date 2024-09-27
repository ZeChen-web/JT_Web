<template>
	<div class="sys-tenant-container">
		<el-row :gutter="8" style="width: 100%; height: 100%; flex: 1">
			<el-col :span="18" :xs="40" style="display: flex; height: 100%; flex: 1">
				<el-card class="full-table" shadow="hover" style="margin-top: 5px" :body-style="{ height: 'calc(100% - 51px)' }">
					<el-form :model="state.queryParams" ref="queryForm" :inline="true">
						<el-form-item label="订单号">
							<el-input v-model="state.queryParams.sn" placeholder="订单号" clearable />
						</el-form-item>
						<el-form-item label="车牌号">
							<el-input v-model="state.queryParams.vehicleNo" placeholder="车牌号" clearable />
						</el-form-item>
						<el-form-item label="满电包编码">
							<el-input v-model="state.queryParams.upBatteryNo" placeholder="满电包编码" clearable />
						</el-form-item>
						<el-form-item label="亏电包编码">
							<el-input v-model="state.queryParams.downBatteryNo" placeholder="亏电包编码" clearable />
						</el-form-item>
						<el-form-item label="开始时间">
							<!-- <el-input v-model="state.queryParams.swapBeginTime" placeholder="换电开始时间" clearable /> -->
							<el-date-picker v-model="state.queryParams.swapBeginTime" type="datetime" placeholder="换电开始时间" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss" />
						</el-form-item>
						<el-form-item label="结束时间">
							<!-- <el-input v-model="state.queryParams.swapEndTime" placeholder="换电结束时间" clearable /> -->
							<el-date-picker v-model="state.queryParams.swapEndTime" type="datetime" placeholder="换电结束时间" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss" />
						</el-form-item>
						<el-form-item>
							<el-button-group>
								<el-button type="primary" icon="ele-Search" @click="handleQuery"> 查询 </el-button>
								<el-button icon="ele-Refresh" @click="resetQuery"> 重置 </el-button>
							</el-button-group>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" icon="ele-Plus" @click="openAddTenant"> 新增 </el-button>
							<el-button v-if="state.selectlist.length > 0" type="danger" icon="ele-Delete" @click="bacthDelete"> 批量删除 </el-button>
							<el-button icon="ele-FolderOpened" @click="handleExport"> 导出 </el-button>
						</el-form-item>
					</el-form>
					<el-table :data="state.tenantData" style="width: 100%" v-loading="state.loading" border ref="tableRef" @selection-change="handleSelectionChange" @row-click="handleDictType">
						<el-table-column type="selection" width="55" fixed> </el-table-column>
						<el-table-column type="index" label="序号" width="55" align="center" fixed />
						<el-table-column prop="sn" label="订单号" align="center" show-overflow-tooltip width="200" />
						<!-- <el-table-column prop="cloudSn" label="云平台订单号" align="center" show-overflow-tooltip width="200" /> -->
						<!-- <el-table-column prop="reportCloudNum" label="上报次数" align="center" show-overflow-tooltip /> -->
						<el-table-column prop="vehicleNo" label="车牌号" align="center" show-overflow-tooltip />
						<el-table-column prop="vehicleVin" label="车辆Vin码" align="center" show-overflow-tooltip width="200" />
						<el-table-column prop="vehicleEnterTime" label="车辆进场时间" header-align="center" align="center" width="200" show-overflow-tooltip />
						<el-table-column prop="vehicleLeaveTime" label="车辆离场时间" header-align="center" align="center" width="200" show-overflow-tooltip />
						<el-table-column prop="swapBeginTime" label="换电开始时间" align="center" width="200" show-overflow-tooltip />
						<el-table-column prop="swapEndTime" label="换电结束时间" align="center" width="200" show-overflow-tooltip />
						<el-table-column label="换电类型" align="center" show-overflow-tooltip>
							<template #default="scope">
								<el-tag v-if="scope.row.swapWay === 0"> 手动 </el-tag>
								<el-tag v-if="scope.row.swapWay === 1"> 自动 </el-tag>
							</template>
						</el-table-column>
						<el-table-column prop="swapResult" label="换电结果" align="center" show-overflow-tooltip>
							<template #default="scope">
								<el-tag v-if="scope.row.swapResult === 0"> 未知 </el-tag>
								<el-tag v-if="scope.row.swapResult === 1"> 成功 </el-tag>
								<el-tag v-if="scope.row.swapResult === 2"> 失败 </el-tag>
							</template>
						</el-table-column>
						<el-table-column prop="failReason" label="失败原因" align="center" show-overflow-tooltip />
						<!-- <el-table-column prop="cloudReportStatus" label="上传云平台状态" align="center" show-overflow-tooltip>
							<template #default="scope">
								<el-tag v-if="scope.row.cloudReportStatus === 0" type="danger"> 未上传 </el-tag>
								<el-tag v-if="scope.row.cloudReportStatus === 1"> 已上传 </el-tag>
							</template>
						</el-table-column> -->
						<el-table-column label="操作" width="250" fixed="right" align="center" show-overflow-tooltip>
							<template #default="scope">
								<!-- <el-button icon="ele-Edit" size="small" text type="primary" @click="uploadcloud(scope.row)" v-if="scope.row.cloudReportStatus == 0 && scope.row.swapResult == 1 && scope.row.reportCloudNum < 100"> 上报云端 </el-button> -->
								<el-button icon="ele-Edit" size="small" text type="primary" @click="openEditTenant(scope.row)"> 编辑 </el-button>
								<el-button icon="el-icon-delete" size="small" text type="primary" @click="delReplace(scope.row)"> 删除 </el-button>
							</template>
						</el-table-column>
					</el-table>
					<el-pagination
						v-model:currentPage="state.tableParams.pageNum"
						v-model:page-size="state.tableParams.pageSize"
						:total="state.total"
						:page-sizes="[10, 20, 50, 100]"
						small
						background
						@size-change="handleSizeChange"
						@current-change="handleCurrentChange"
						layout="total, sizes, prev, pager, next, jumper"
					/>
				</el-card>
			</el-col>
			<el-col :span="6" :xs="12" style="display: flex; height: 100%; width: 100%; flex: 1">
				<el-card class="full-table" shadow="hover" :body-style="{ height: 'calc(100% - 350px)' }">
					<template #header>
						<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>订单号:【{{ state.sn }}】
						<br />
						<h4 v-if="only_form.length > 0">电池1</h4>
						<div style="padding-left: 10px; box-sizing: border-box" v-if="only_form.length > 0">
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>亏电池包编码:【{{ only_form[0].downBatteryNo }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>入仓仓位:【{{ only_form[0].downBatteryBinNo }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>亏电池包soc:【{{ only_form[0].downBatterySoc }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>满电池包编码:【{{ only_form[0].upBatteryNo }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>出仓仓位:【{{ only_form[0].upBatteryBinNo }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>满电池包soc:【{{ only_form[0].upBatterySoc }}】
						</div>
						<h4 v-if="only_form.length > 1">电池2</h4>
						<div style="padding-left: 10px; box-sizing: border-box" v-if="only_form.length > 1">
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>亏电池包编码:【{{ only_form[1].downBatteryNo }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>入仓仓位:【{{ only_form[1].downBatteryBinNo }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>亏电池包soc:【{{ only_form[1].downBatterySoc }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>满电池包编码:【{{ only_form[1].upBatteryNo }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>出仓仓位:【{{ only_form[1].upBatteryBinNo }}】
							<br />
							<el-icon size="16" style="margin-right: 3px; display: inline; vertical-align: middle"><ele-Collection /></el-icon>满电池包soc:【{{ only_form[1].upBatterySoc }}】
						</div>
					</template>
					<el-steps direction="vertical" :active="state.steplist.length">
						<el-step v-for="(item, index) in state.steplist" :key="index" :title="`${index + 1}`" :description="item.stepName" />
					</el-steps>
				</el-card>
			</el-col>
		</el-row>
		<EditReplace ref="editReplaceRef" :title="state.editTenantTitle" @handleQuery="handleQuery" />
		<!-- <GrantMenu ref="grantMenuRef" /> -->
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import EditReplace from '/@/views/replace_battery/replace_log/component/editreplace.vue';
import { downloadByData, getFileName } from '/@/utils/download';

import { getAPI } from '/@/utils/axios-utils';
import { SysReplaceLogOnlyApi } from '/@/api-services/api';
import { number } from 'echarts';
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
		vehicleNo: undefined,
		downBatteryNo: undefined,
		upBatteryNo: undefined,
		swapBeginTime: undefined,
		swapEndTime: undefined,
	},
	tableParams: {
		pageNum: 1,
		pageSize: 10,
	},
	total: 0 as any,
	editTenantTitle: '',
	sn: '',
	steplist: [] as EmptyObjectType[],
	downBatteryNo: '暂无数据',
	downBatteryBinNo: '暂无数据',
	downBatterySoc: '暂无数据',
	upBatteryNo: '暂无数据',
	upBatteryBinNo: '暂无数据',
	upBatterySoc: '暂无数据',
	vtm: '暂无数据',
});

const only_form = ref([]);

onMounted(async () => {
	handleQuery();
});

const handleExport = async () => {
	// let params = {};
	let params = Object.assign(state.queryParams, state.tableParams);
	const response = await getAPI(SysReplaceLogOnlyApi).apiSwapOrderExportPost(params, { responseType: 'blob' });
	// var fileName = getFileName(response.headers);
	var fileName = '换电订单.xlsx';
	downloadByData(response.data as any, fileName);
};

// 查询操作
const handleQuery = async () => {
	state.loading = true;
	let params = Object.assign(state.queryParams, state.tableParams);
	var res = await getAPI(SysReplaceLogOnlyApi).apiSwapOrderQueryPagePost(params);
	// console.log(res, '+++++++++');
	state.tenantData = res.data.data?.rows ?? [];
	if (state.tenantData.length > 0) {
		state.steplist = res.data.data?.rows[0].stepList;
		state.sn = res.data.data?.rows[0].sn;
		state.total = res.data.data?.toTal;
	}
	only_form.value = res.data.data.rows[0].batteryList;

	state.loading = false;
};

// 点击表格
const handleDictType = (row: any, event: any, column: any) => {
	state.sn = row.sn;
	only_form.value = row.batteryList;
	// openDictDataDialog(row);
};
// 打开字典值页面
const openDictDataDialog = (row: any) => {
	state.sn = row.sn;
	state.steplist = JSON.parse(JSON.stringify(row.stepList));
	state.downBatteryNo = row.batteryList[0].downBatteryNo;
	state.downBatteryBinNo = row.batteryList[0].downBatteryBinNo;
	state.downBatterySoc = row.batteryList[0].downBatterySoc;
	state.upBatteryNo = row.batteryList[0].upBatteryNo;
	state.upBatteryBinNo = row.batteryList[0].upBatteryBinNo;
	state.upBatterySoc = row.batteryList[0].upBatterySoc;
	// state.vtm = row.batteryList[0].vtm;
};
// 重置操作
const resetQuery = () => {
	state.queryParams.sn = undefined;
	(state.queryParams.vehicleNo = undefined),
		(state.queryParams.downBatteryNo = undefined),
		(state.queryParams.upBatteryNo = undefined),
		(state.queryParams.swapBeginTime = undefined),
		(state.queryParams.swapEndTime = undefined),
		handleQuery();
};

// 打开新增页面
const openAddTenant = () => {
	state.editTenantTitle = '添加';
	let num = 1;
	editReplaceRef.value?.openDialog({ tenantType: 0, orderNo: 100 }, num);
};

// 打开编辑页面
const openEditTenant = (row: any) => {
	state.editTenantTitle = '编辑';
	let num = 2;
	editReplaceRef.value?.openDialog(row, num);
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
const delReplace = (row: any) => {
	// console.log(row, 'row');

	ElMessageBox.confirm(`确定删除id为：【${row.id}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			const ids = [row.id];
			const response = await getAPI(SysReplaceLogOnlyApi).apiSysReplaceLogDeleteByIdsPost(ids);
			if (response.data.isSuccess) {
				ElMessage.success('删除成功');
			} else {
				ElMessage.error('删除失败');
			}
			// tableRef.value.handleList();
			handleQuery();
		})
		.catch(() => {});
};
//批量删除
const bacthDelete = () => {
	if (state.selectlist.length == 0) return false;
	ElMessageBox.confirm(`确定批量删除id为【${state.selectlist[0].id}】等${state.selectlist.length}个配置?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			const ids = state.selectlist.map((item) => {
				return item.id;
			});
			var response = await getAPI(SysReplaceLogOnlyApi).apiSysReplaceLogDeleteByIdsPost(ids);
			if (response.data.isSuccess) {
				ElMessage.success('删除成功');
			} else {
				ElMessage.error('删除失败');
			}
			handleQuery();
		})
		.catch(() => {});
};

// 上报云端
const uploadcloud = (row: any) => {
	ElMessageBox.confirm(`确定上报云端id为【${row.id}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			var response = await getAPI(SysReplaceLogOnlyApi).apiUploadCloudGet(row.id);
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
<style scoped lang="less">
:deep(.el-step__icon-inner) {
	font-size: 12px !important;
}
</style>
