<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="设备编码">
					<el-input v-model="state.queryParams.code" placeholder="设备编码" clearable />
				</el-form-item>
				<el-form-item label="设备名称">
					<el-input v-model="state.queryParams.name" placeholder="设备名称" clearable />
				</el-form-item>
				<el-form-item>
					<el-button-group>
						<el-button type="primary" icon="ele-Search" @click="handleQuery"> 查询 </el-button>
						<el-button icon="ele-Refresh" @click="resetQuery"> 重置 </el-button>
					</el-button-group>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" icon="ele-Plus" @click="openAddTenant"> 新增 </el-button>
				</el-form-item>
			</el-form>
		</el-card>

		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<el-table :data="state.tenantData" style="width: 100%" v-loading="state.loading" border ref="tableRef">
				<el-table-column type="selection" width="55" fixed> </el-table-column>
				<el-table-column type="index" label="序号" width="55" align="center" fixed />
				<el-table-column prop="code" label="设备编码" align="center" show-overflow-tooltip />
				<el-table-column prop="name" label="设备名称" align="center" show-overflow-tooltip />
				<el-table-column label="设备类型编码" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.typeCode == 0">充电机</el-tag>
						<el-tag v-if="scope.row.typeCode == 1">电表</el-tag>
						<el-tag v-if="scope.row.typeCode == 2">水冷</el-tag>
						<el-tag v-if="scope.row.typeCode == 3">PLC</el-tag>
						<el-tag v-if="scope.row.typeCode == 4">BMS</el-tag>
						<el-tag v-if="scope.row.typeCode == 5">温湿度</el-tag>
						<el-tag v-if="scope.row.typeCode == 7">电表</el-tag>
						<el-tag v-if="scope.row.typeCode == 8">消防</el-tag>
					</template>
				</el-table-column>
				<!-- <el-table-column label="充电模式" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.autoCharge == 0" type="info">手动</el-tag>
						<el-tag v-if="scope.row.autoCharge == 1" type="success">自动</el-tag>
					</template>
				</el-table-column> -->
				<el-table-column label="设备状态" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.status == 0" type="info">未知</el-tag>
						<el-tag v-if="scope.row.status == 1" type="success">正常</el-tag>
						<el-tag v-if="scope.row.status == 2" type="danger">报警</el-tag>
						<el-tag v-if="scope.row.status == 3">停用</el-tag>
					</template>
				</el-table-column>
				<!-- <el-table-column prop="chargePower" label="充电功率(kwh)" align="center" show-overflow-tooltip /> -->
				<el-table-column prop="netAddr" label="连接地址" align="center" show-overflow-tooltip />
				<el-table-column prop="netPort" label="连接端口" align="center" show-overflow-tooltip />
				<el-table-column prop="destAddr" label="目的地址" align="center" show-overflow-tooltip />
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
				:total="state.toTal"
				:page-sizes="[10, 20, 50, 100]"
				small
				background
				@size-change="handleSizeChange"
				@current-change="handleCurrentChange"
				layout="total, sizes, prev, pager, next, jumper"
			/>
			<EditReplace ref="editReplaceRef" :title="state.editTenantTitle" @handleQuery="handleQuery" />
		</el-card>
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';

import { getAPI } from '/@/utils/axios-utils';
import { SysEquipInfoApi } from '/@/api-services/api';
import EditReplace from '/@/views/base_config/equipment/component/editreplace.vue';

const editReplaceRef = ref<InstanceType<typeof EditReplace>>();

const tableRef = ref<RefType>();

// const grantMenuRef = ref<InstanceType<typeof GrantMenu>>();
const state = reactive({
	loading: false,
	selectlist: [] as EmptyObjectType[],
	// tenantData: [] as Array<TenantOutput>,
	tenantData: [],
	queryParams: {
		code: undefined,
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
// 打开新增页面
const openAddTenant = () => {
	state.editTenantTitle = '添加';
	let str = {};
	let num = 1;
	editReplaceRef.value?.openDialog(str, num);
};

// 打开编辑页面
const openEditTenant = (row: any) => {
	state.editTenantTitle = '编辑';
	let num = 2;
	editReplaceRef.value?.openDialog(row, num);
};
// 查询操作
const handleQuery = async () => {
	state.loading = true;
	let params = Object.assign(state.queryParams, state.tableParams);
	var res = await getAPI(SysEquipInfoApi).apiEquipInfoPagePost(params);
	// console.log(res, '数据');
	state.tenantData = res.data.data?.rows ?? [];
	state.toTal = res.data.data?.toTal;
	state.loading = false;
};

// 重置操作
const resetQuery = () => {
	state.queryParams.code = undefined;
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
// 删除
const delReplace = (row: any) => {
	// console.log(row, 'row');

	ElMessageBox.confirm(`确定删除序号为：【${row.id}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			let params = {
				id: row.id,
			};
			const response = await getAPI(SysEquipInfoApi).apiSysEquipInfoDeleteByIdsPost(params);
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
</script>
