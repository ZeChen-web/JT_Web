<template>
	<div class="sys-tenant-container">
		<el-row :gutter="8" style="width: 100%; height: 100%; flex: 1">
			<el-col :span="24" :xs="40" style="display: flex; height: 100%; flex: 1">
				<el-card class="full-table" shadow="hover" style="margin-top: 5px" :body-style="{ height: 'calc(100% - 51px)' }">
					<el-form :model="state.queryParams" ref="queryForm" :inline="true">
						<el-form-item label="电池编码">
							<el-input v-model="state.queryParams.batteryNo" placeholder="电池编码" clearable />
						</el-form-item>
						<el-form-item label="电池分组编号">
							<el-input v-model="state.queryParams.group" placeholder="电池分组编号" clearable />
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
						<el-table-column type="index" label="序号" width="55" align="center" fixed />
						<el-table-column prop="batteryNo" label="电池编码" align="center" show-overflow-tooltip />
						<el-table-column prop="group" label="电池分组编号" align="center" show-overflow-tooltip />
						<el-table-column prop="groupCount" label="电池分组数量" align="center" show-overflow-tooltip />
						<el-table-column label="操作" width="250" fixed="right" align="center" show-overflow-tooltip>
							<template #default="scope">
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
		</el-row>
		<EditReplace ref="editReplaceRef" :title="state.editTenantTitle" @handleQuery="handleQuery" />
		<!-- <GrantMenu ref="grantMenuRef" /> -->
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import EditReplace from '/@/views/charge_battery/charge_manual/component/editreplace.vue';
import { downloadByData, getFileName } from '/@/utils/download';

import { getAPI } from '/@/utils/axios-utils';
import { SysChargManualOnlyApi } from '/@/api-services/api';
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
		batteryNo: undefined,
		group: undefined,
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

onMounted(async () => {
	handleQuery();
});

const handleExport = async () => {
	// let params = {};
	let params = Object.assign(state.queryParams, state.tableParams);
	const response = await getAPI(SysChargManualOnlyApi).apiSwapOrderExportPost(params, { responseType: 'blob' });
	// var fileName = getFileName(response.headers);
	var fileName = '换电订单.xlsx';
	downloadByData(response.data as any, fileName);
};

// 查询操作
const handleQuery = async () => {
	state.loading = true;
	let params = Object.assign(state.queryParams, state.tableParams);
	var res = await getAPI(SysChargManualOnlyApi).apiSwapOrderQueryPagePost(params);
	// console.log(res, '+++++++++');
	state.tenantData = res.data.data?.rows ?? [];
	if (state.tenantData.length > 0) {
		state.steplist = res.data.data?.rows[0].stepList;
		state.sn = res.data.data?.rows[0].sn;
		state.total = res.data.data?.toTal;
	}
	state.loading = false;
	// console.log(typeof res.data.data.rows.batteryList, '类型');

	if (res.data.data.rows.batteryList != undefined) {
		state.downBatteryNo = res.data.data.rows.batteryList[0].downBatteryNo;
		state.downBatteryBinNo = res.data.data.rows.batteryList[0].downBatteryBinNo;
		state.downBatterySoc = res.data.data.rows.batteryList[0].downBatterySoc;
		state.upBatteryNo = res.data.data.rows.batteryList[0].upBatteryNo;
		state.upBatteryBinNo = res.data.data.rows.batteryList[0].upBatteryBinNo;
		state.upBatterySoc = res.data.data.rows.batteryList[0].upBatterySoc;
		// state.vtm = res.data.data.rows.batteryList[0].vtm;//
	}
};

// 点击表格
const handleDictType = (row: any, event: any, column: any) => {
	openDictDataDialog(row);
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
	editReplaceRef.value?.openDialog();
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
const delReplace = (row: any) => {
	// console.log(row, 'row');

	ElMessageBox.confirm(`确定删除订单号为：【${row.sn}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			let params = { id: row.id };
			const response = await getAPI(SysChargManualOnlyApi).apiSysReplaceLogDeleteByIdsPost(params);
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
			var response = await getAPI(SysChargManualOnlyApi).apiSysReplaceLogDeleteByIdsPost(ids);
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
			var response = await getAPI(SysChargManualOnlyApi).apiUploadCloudGet(row.id);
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
