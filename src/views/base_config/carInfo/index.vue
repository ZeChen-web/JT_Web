<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="车辆VIN">
					<el-input v-model="state.queryParams.vehicleVin" placeholder="车辆VIN" clearable />
				</el-form-item>
				<el-form-item label="车牌号">
					<el-input v-model="state.queryParams.vehicleNo" placeholder="车牌号" clearable />
				</el-form-item>
				<el-form-item label="状态">
					<el-select v-model="state.queryParams.status" placeholder="状态" clearable class="w100">
						<el-option label="正常" :value="0" />
						<el-option label="黑名单" :value="1" />
					</el-select>
				</el-form-item>
				<el-form-item label="创建时间">
					<el-date-picker
						v-model="state.dateRange"
						type="daterange"
						range-separator="至"
						start-placeholder="开始时间"
						end-placeholder="结束时间"
						value-format="YYYY-MM-DD HH:mm:ss"
						:default-time="[new Date('2000-01-01 00:00:00'), new Date('2000-01-01 23:59:59')]"
					/>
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
				<el-table-column prop="vehicleVin" label="车辆VIN" align="center" show-overflow-tooltip min-width="160" />
				<el-table-column prop="vehicleNo" label="车牌号" align="center" show-overflow-tooltip min-width="120" />
				<el-table-column prop="vehicleMac" label="车辆MAC" align="center" show-overflow-tooltip min-width="140" />
				<el-table-column prop="batteryCapacity" label="电池容量" align="center" show-overflow-tooltip min-width="100" />
				<el-table-column prop="batteryNo" label="电池编码" align="center" show-overflow-tooltip min-width="140" />
				<el-table-column label="车辆型号" align="center" show-overflow-tooltip min-width="140">
					<template #default="scope">
						<el-tag v-if="scope.row.carModel == '1'" type="success">重汽王牌</el-tag>
						<el-tag v-else-if="scope.row.carModel == '2'" type="success">潍柴</el-tag>
						<el-tag v-else-if="scope.row.carModel == '3'" type="success">徐工</el-tag>
						<el-tag v-else-if="scope.row.carModel == '4'" type="success">重汽王牌气刹</el-tag>
						<el-tag v-else type="info">{{ scope.row.carModel }}</el-tag>
					</template>
				</el-table-column>
				<el-table-column label="状态" align="center" show-overflow-tooltip min-width="80">
					<template #default="scope">
						<el-tag v-if="scope.row.status == 0" type="success">正常</el-tag>
						<el-tag v-else-if="scope.row.status == 1" type="danger">黑名单</el-tag>
						<el-tag v-else type="info">{{ scope.row.status }}</el-tag>
					</template>
				</el-table-column>
				<el-table-column prop="createdTime" label="创建时间" align="center" show-overflow-tooltip min-width="160" />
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
			<EditCar ref="editRef" :title="state.editTitle" @handleQuery="handleQuery" />
		</el-card>
	</div>
</template>

<script lang="ts" setup name="sysCarInfo">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import { getAPI } from '/@/utils/axios-utils';
import { SysCarInfoApi } from '/@/api-services/api';
import EditCar from '/@/views/base_config/carInfo/component/edit.vue';

const editRef = ref<InstanceType<typeof EditCar>>();
const tableRef = ref<RefType>();

const state = reactive({
	loading: false,
	tenantData: [] as any[],
	dateRange: [] as string[],
	queryParams: {
		vehicleVin: undefined,
		vehicleNo: undefined,
		status: undefined,
		beginTime: undefined,
		endTime: undefined,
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
	if (state.dateRange && state.dateRange.length == 2) {
		state.queryParams.beginTime = state.dateRange[0];
		state.queryParams.endTime = state.dateRange[1];
	} else {
		state.queryParams.beginTime = undefined;
		state.queryParams.endTime = undefined;
	}
	let params = Object.assign({}, state.queryParams, state.tableParams);
	var res = await getAPI(SysCarInfoApi).apiCarInfoPagePost(params);
	state.tenantData = res.data?.data?.rows ?? [];
	state.toTal = res.data?.data?.toTal ?? 0;
	state.loading = false;
};

const resetQuery = () => {
	state.queryParams.vehicleVin = undefined;
	state.queryParams.vehicleNo = undefined;
	state.queryParams.status = undefined;
	state.queryParams.beginTime = undefined;
	state.queryParams.endTime = undefined;
	state.dateRange = [];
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
	ElMessageBox.confirm(`确定删除车牌号为【${row.vehicleNo || row.vehicleVin}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			const response = await getAPI(SysCarInfoApi).apiCarInfoDeleteByIdsPost([row.id]);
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
