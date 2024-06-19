<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="设备名称">
					<el-input v-model="state.queryParams.name" placeholder="请输入" clearable />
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
				<el-table-column prop="code" label="设备编码" align="center" show-overflow-tooltip />
				<el-table-column prop="name" label="设备名称" align="center" show-overflow-tooltip />
				<!-- <el-table-column prop="typeCode" label="设备类型编码" align="center" show-overflow-tooltip /> -->
				<el-table-column label="设备状态" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag type="info" v-if="scope.row.status == 0">未知</el-tag>
						<el-tag type="success" v-if="scope.row.status == 1">正常</el-tag>
						<el-tag type="danger" v-if="scope.row.status == 2">报警</el-tag>
						<el-tag type="warning" v-if="scope.row.status == 3">停用</el-tag>
					</template>
				</el-table-column>
				<el-table-column prop="autoCharge" label="充电模式" header-align="center" show-overflow-tooltip align="center">
					<template #default="scope">
						<el-tag type="danger" v-if="scope.row.autoCharge == 0">手动充电</el-tag>
						<el-tag type="success" v-if="scope.row.autoCharge == 1">自动充电</el-tag>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="250" fixed="right" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-button icon="ele-Edit" size="small" text type="primary" @click="uploadcloud(scope.row)" v-if="scope.row.autoCharge == 1"> 手动充电 </el-button>
						<el-button icon="ele-Edit" size="small" text type="primary" @click="delReplace(scope.row)" v-if="scope.row.autoCharge == 0"> 自动充电 </el-button>
						<el-button icon="ele-Edit" size="small" text type="primary" @click="eq_status_true(scope.row)" v-if="scope.row.status == 3"> 设备启用 </el-button>
						<el-button icon="ele-Edit" size="small" text type="danger" @click="eq_status_false(scope.row)" v-if="scope.row.status == 1"> 设备停用 </el-button>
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
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';

import { getAPI } from '/@/utils/axios-utils';
import { SysBatteryLogApi } from '/@/api-services/api';

const tableRef = ref<RefType>();

// const grantMenuRef = ref<InstanceType<typeof GrantMenu>>();
const state = reactive({
	loading: false,
	selectlist: [] as EmptyObjectType[],
	// tenantData: [] as Array<TenantOutput>,
	tenantData: [],
	queryParams: {
		name: undefined,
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
	var res = await getAPI(SysBatteryLogApi).apiequipInfoPost(params);
	state.tenantData = res.data?.data.rows ?? [];
	state.toTal = res.data?.data.toTal;
	state.loading = false;
};



// 重置操作
const resetQuery = () => {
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
	ElMessageBox.confirm(`确定切换自动充电吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			row.autoCharge = 1;
			var response = await getAPI(SysBatteryLogApi).apiSysEquipInfoUpdatePost(row);
			if (response.data.isSuccess) {
				ElMessage.success('操作成功');
			} else {
				ElMessage.error('操作失败');
			}
			handleQuery();
		})
		.catch(() => {});
};
//
const uploadcloud = (row: any) => {
	ElMessageBox.confirm(`确定切换手动充电吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			row.autoCharge = 0;
			var response = await getAPI(SysBatteryLogApi).apiSysEquipInfoUpdatePost(row);
			if (response.data.isSuccess) {
				ElMessage.success('操作成功');
			} else {
				ElMessage.error('操作失败');
			}
			handleQuery();
		})
		.catch(() => {});
};

const eq_status_true = (row: any) => {
	ElMessageBox.confirm(`确定设备启用吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			row.status = 1;
			var response = await getAPI(SysBatteryLogApi).apiSysEquipInfoUpdatePost(row);
			if (response.data.isSuccess) {
				ElMessage.success('操作成功');
			} else {
				ElMessage.error('操作失败');
			}
			handleQuery();
		})
		.catch(() => {});
};
//
const eq_status_false = (row: any) => {
	ElMessageBox.confirm(`确定设备禁用吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			row.status = 3;
			var response = await getAPI(SysBatteryLogApi).apiSysEquipInfoUpdatePost(row);
			if (response.data.isSuccess) {
				ElMessage.success('操作成功');
			} else {
				ElMessage.error('操作失败');
			}
			handleQuery();
		})
		.catch(() => {});
};
</script>
