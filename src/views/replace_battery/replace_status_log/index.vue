<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="换电订单编号">
					<el-input v-model="state.queryParams.swapOrderSn" placeholder="换电订单编号" clearable />
				</el-form-item>
				<el-form-item label="步序">
					<el-input v-model="state.queryParams.step" placeholder="步序" clearable />
				</el-form-item>
				<el-form-item label="步序名称">
					<el-input v-model="state.queryParams.stepName" placeholder="步序名称" clearable />
				</el-form-item>

				<el-form-item>
					<el-button-group>
						<el-button type="primary" icon="ele-Search" @click="handleQuery"> 查询 </el-button>
						<el-button icon="ele-Refresh" @click="resetQuery"> 重置 </el-button>
					</el-button-group>
				</el-form-item>
				<el-form-item>
					<!-- <el-button v-if="state.selectlist.length > 0" type="danger" icon="ele-Delete" @click="bacthDelete"> 批量删除 </el-button> -->
				</el-form-item>
			</el-form>
		</el-card>

		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<el-table :data="state.tenantData" style="width: 100%" v-loading="state.loading" border ref="tableRef" @selection-change="handleSelectionChange">
				<el-table-column type="selection" width="55" fixed> </el-table-column>
				<el-table-column type="index" label="序号" width="55" align="center" fixed />
				<el-table-column prop="swapOrderSn" label="换电订单编号" align="center" show-overflow-tooltip />
				<el-table-column prop="step" label="步序" align="center" show-overflow-tooltip width="100">
					<!-- <template #default="scope">
						<el-tag v-if="scope.row.step === 0"> 未知 </el-tag>
						<el-tag v-if="scope.row.step === 1"> 空闲 </el-tag>
						<el-tag v-if="scope.row.step === 200"> rfid扫描 </el-tag>
						<el-tag v-if="scope.row.step === 300"> 云平台验证 </el-tag>
					</template> -->
				</el-table-column>
				<el-table-column prop="stepName" label="步序名称"  align="center" show-overflow-tooltip />
				<el-table-column prop="createdTime" label="创建时间"  align="center" show-overflow-tooltip />
				<!-- <el-table-column label="操作" width="250" fixed="right" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-button icon="el-icon-delete" size="small" text type="primary" @click="delReplace(scope.row)"> 删除 </el-button>
					</template>
				</el-table-column> -->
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

		<!-- <EditReplace ref="editReplaceRef" :title="state.editTenantTitle" @handleQuery="handleQuery" /> -->
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
// import EditReplace from '/@/views/charge_battery/charging_real_result/component/editreplace.vue';

import { getAPI } from '/@/utils/axios-utils';

import { SysReplaceStatusLogApi } from '/@/api-services/api'; //zz
// replace_status_log

// const editReplaceRef = ref<InstanceType<typeof EditReplace>>();
const tableRef = ref<RefType>();

const state = reactive({
	loading: false,
	selectlist: [] as EmptyObjectType[],
	// tenantData: [] as Array<TenantOutput>,
	tenantData: [],
	queryParams: {
		swapOrderSn: undefined,
		step: undefined,
		stepName: undefined,
	},
	tableParams: {
		pageNum: 1,
		pageSize: 10,
	},
	total: 0 as any,
	editTenantTitle: '',
});

onMounted(async () => {
	handleQuery();
});

// 查询操作
const handleQuery = async () => {
	state.loading = true;
	let params = Object.assign(state.queryParams, state.tableParams);
	var res = await getAPI(SysReplaceStatusLogApi).apiSwapOrderQueryPagePost(params);
	state.tenantData = res.data.data?.rows ?? [];
	state.total = res.data.data?.toTal;
	state.loading = false;
};

// 重置操作
const resetQuery = () => {
	(state.queryParams.swapOrderSn = undefined), (state.queryParams.step = undefined), (state.queryParams.stepName = undefined), handleQuery();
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
	ElMessageBox.confirm(`确定删除换电订单号为：【${row.swapOrderSn}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			const ids = [row.id];
			const response = await getAPI(SysReplaceStatusLogApi).apiSysReplaceLogDeleteByIdsPost(ids);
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
// 			var response = await getAPI(SysReplaceStatusLogApi).apiSysReplaceLogDeleteByIdsPost(ids);
// 			if (response.data.isSuccess) {
// 				ElMessage.success('删除成功');
// 			} else {
// 				ElMessage.error('删除失败');
// 			}
// 			handleQuery();
// 		})
// 		.catch(() => {});
// };

</script>
