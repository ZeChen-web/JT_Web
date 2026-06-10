<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="电池编码">
					<el-input v-model="state.queryParams.batteryNo" placeholder="电池编码" clearable />
				</el-form-item>
				<el-form-item label="电池型号">
					<el-select v-model="state.queryParams.batteryModel" placeholder="电池型号" clearable class="w100">
						<el-option label="电池型号单一" :value="0" />
						<el-option label="电池容量76" :value="76" />
						<el-option label="电池容量86" :value="86" />
						<el-option label="电池容量89" :value="89" />
						<el-option label="电池容量112" :value="112" />
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-button-group>
						<el-button type="primary" icon="ele-Search" @click="handleQuery"> 查询 </el-button>
						<el-button icon="ele-Refresh" @click="resetQuery"> 重置 </el-button>
					</el-button-group>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" icon="ele-Plus" @click="openAddDialog"> 新增 </el-button>
				</el-form-item>
			</el-form>
		</el-card>

		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<el-table :data="state.tenantData" style="width: 100%" v-loading="state.loading" border ref="tableRef">
				<el-table-column type="selection" width="55" fixed> </el-table-column>
				<el-table-column type="index" label="序号" width="55" align="center" fixed />
				<el-table-column prop="batteryNo" label="电池编码" align="center" show-overflow-tooltip />
				<el-table-column label="电池型号" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.batteryModel == 0">电池型号单一</el-tag>
						<el-tag v-else-if="scope.row.batteryModel == 76" type="success">电池容量76</el-tag>
						<el-tag v-else-if="scope.row.batteryModel == 86" type="success">电池容量86</el-tag>
						<el-tag v-else-if="scope.row.batteryModel == 89" type="success">电池容量89</el-tag>
						<el-tag v-else-if="scope.row.batteryModel == 112" type="success">电池容量112</el-tag>
						<el-tag v-else type="info">{{ scope.row.batteryModel }}</el-tag>
					</template>
				</el-table-column>
				<el-table-column prop="createdTime" label="创建时间" align="center" show-overflow-tooltip />
				<el-table-column prop="updatedTime" label="更新时间" align="center" show-overflow-tooltip />
				<el-table-column label="操作" width="180" fixed="right" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-button icon="ele-Edit" size="small" text type="primary" @click="openEditDialog(scope.row)"> 编辑 </el-button>
						<el-button icon="ele-Delete" size="small" text type="danger" @click="delRow(scope.row)"> 删除 </el-button>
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
			<EditBattery ref="editRef" :title="state.editTitle" @handleQuery="handleQuery" />
		</el-card>
	</div>
</template>

<script lang="ts" setup name="sysBatteryInfo">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import { getAPI } from '/@/utils/axios-utils';
import { SysBatteryInfoApi } from '/@/api-services/api';
import EditBattery from '/@/views/base_config/battery_main/component/edit.vue';

const editRef = ref<InstanceType<typeof EditBattery>>();
const tableRef = ref<RefType>();

const state = reactive({
	loading: false,
	tenantData: [] as any[],
	queryParams: {
		batteryNo: undefined,
		batteryModel: undefined,
	} as any,
	tableParams: {
		pageNum: 1,
		pageSize: 10,
	},
	toTal: 0 as any,
	editTitle: '',
});

onMounted(async () => {
	handleQuery();
});

const openAddDialog = () => {
	state.editTitle = '添加';
	editRef.value?.openDialog({}, 1);
};

const openEditDialog = (row: any) => {
	state.editTitle = '编辑';
	editRef.value?.openDialog(row, 2);
};

const handleQuery = async () => {
	state.loading = true;
	let params = Object.assign({}, state.queryParams, state.tableParams);
	var res = await getAPI(SysBatteryInfoApi).apiBatteryInfoGetBatteryInfoPost(params);
	state.tenantData = res.data?.data?.rows ?? [];
	state.toTal = res.data?.data?.toTal ?? 0;
	state.loading = false;
};

const resetQuery = () => {
	state.queryParams.batteryNo = undefined;
	state.queryParams.batteryModel = undefined;
	handleQuery();
};

const handleSizeChange = (val: number) => {
	state.tableParams.pageSize = val;
	handleQuery();
};

const handleCurrentChange = (val: number) => {
	state.tableParams.pageNum = val;
	handleQuery();
};

const delRow = (row: any) => {
	ElMessageBox.confirm(`确定删除电池编码为【${row.batteryNo}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			const response = await getAPI(SysBatteryInfoApi).apiBatteryInfoDeleteByIdsPost([row.id]);
			if (response.data.isSuccess) {
				ElMessage.success('删除成功');
			} else {
				ElMessage.error('删除失败');
			}
			handleQuery();
		})
		.catch(() => {});
};
</script>
