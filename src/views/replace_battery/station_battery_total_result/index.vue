<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="出仓仓位号">
					<el-input v-model="state.queryParams.upBinNo" placeholder="出仓仓位号" clearable />
				</el-form-item>
				<el-form-item label="出仓电池编号">
					<el-input v-model="state.queryParams.upBatteryNo" placeholder="出仓电池编号" clearable />
				</el-form-item>
				<el-form-item label="出仓soc">
					<el-input v-model="state.queryParams.upBatterySoc" placeholder="出仓soc" clearable />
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
				<el-table-column prop="inBinNo" label="入仓仓位号" align="center" show-overflow-tooltip />
				<el-table-column prop="createdTime" label="创建时间" align="center" show-overflow-tooltip />
				<el-table-column prop="updatedTime" label="更新时间" align="center" show-overflow-tooltip />
				<el-table-column prop="upBinNo" label="出仓仓位号" align="center" show-overflow-tooltip />
				<el-table-column prop="upBatteryNo" label="出仓电池编号" align="center" show-overflow-tooltip />
				<el-table-column label="出仓soc" align="center" show-overflow-tooltip>
					<template #default="scope"> {{ parseInt(scope.row.upBatterySoc).toFixed(2) }}% </template>
				</el-table-column>
				<el-table-column label="状态" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.status === 0"> 初始化 </el-tag>
						<el-tag v-if="scope.row.status === 1"> 进行中 </el-tag>
						<el-tag v-if="scope.row.status === 2"> 成功 </el-tag>
						<el-tag v-if="scope.row.status === 3"> 失败 </el-tag>
					</template>
				</el-table-column>
				<el-table-column label="类型" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.type === 0"> 自动 </el-tag>
						<el-tag v-if="scope.row.type === 1" type="info"> 手动 </el-tag>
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
		upBinNo: undefined,
		upBatteryNo: undefined,
		upBatterySoc: undefined,
	},
	tableParams: {
		pageNum: 1,
		pageSize: 10,
	},
	toTal: 0 as any,
	editTenantTitle: '',
});

onMounted(async () => {
	handleQuery();
});

// 查询操作
const handleQuery = async () => {
	state.loading = true;
	let params = Object.assign(state.queryParams, state.tableParams);
	var res = await getAPI(SysReplaceStatusLogApi).apiMoveBinRecordPost(params);
	state.tenantData = res.data.data?.rows ?? [];
	state.toTal = res.data.data?.toTal;
	state.loading = false;
};

// 重置操作
const resetQuery = () => {
	(state.queryParams.upBinNo = undefined), (state.queryParams.upBatteryNo = undefined), (state.queryParams.upBatterySoc = undefined), handleQuery();
};

// 改变页面容量
const handleSizeChange = (val: number) => {
	state.tableParams.pageSize.to = val;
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
</script>
