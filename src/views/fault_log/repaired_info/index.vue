<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item label="设备编码">
					<el-input v-model="state.queryParams.equipCode" placeholder="请输入" clearable />
				</el-form-item>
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
				<el-table-column type="index" label="序号" width="55" align="center" fixed />
				<el-table-column label="设备类型编码" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.equipTypeCode === 0"> 充电机 </el-tag>
						<el-tag v-if="scope.row.equipTypeCode === 3"> PLC </el-tag>
						<el-tag v-if="scope.row.equipTypeCode === 4"> BMS电池 </el-tag>
					</template>
				</el-table-column>
				<el-table-column prop="equipCode" label="设备编码" align="center" show-overflow-tooltip />
				<el-table-column prop="errorCode" label="报警编码" align="center" show-overflow-tooltip />
				<el-table-column prop="errorLevel" label="报警等级" align="center" header-align="center" show-overflow-tooltip />
				<el-table-column prop="errorMsg" label="报警描述" align="center" header-align="center" show-overflow-tooltip />
				<el-table-column prop="processMethod" label="处理方法" align="center" show-overflow-tooltip />
				<el-table-column prop="startTime" label="开始时间" align="center" show-overflow-tooltip />
				<el-table-column prop="processTime" label="处理时间" align="center" show-overflow-tooltip />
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
import { downloadByData, getFileName } from '/@/utils/download';

import { getAPI } from '/@/utils/axios-utils';

import { SysEquipAlarmLogApi } from '/@/api-services/api'; //zz

const tableRef = ref<RefType>();

const state = reactive({
	loading: false,
	selectlist: [] as EmptyObjectType[],
	// tenantData: [] as Array<TenantOutput>,
	tenantData: [],
	queryParams: {
		equipCode: undefined,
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
	var res = await getAPI(SysEquipAlarmLogApi).apiQueryEquipAlarmProcessPagePost(params);
	// console.log(res, 'res');
	state.tenantData = res.data.data?.rows ?? [];
	state.toTal = res.data.data?.toTal;
	state.loading = false;
};

// 重置操作
const resetQuery = () => {
	state.queryParams.equipCode = undefined;
	(state.queryParams.equipCode = undefined), handleQuery();
};

const handleExport = async () => {
	let params = {};
	const response = await getAPI(SysEquipAlarmLogApi).apiExportEquipAlarmProcessRecordPost(params, { responseType: 'blob' });
	// var fileName = getFileName(response.headers);
	var fileName = '设备已处理故障日志表.xlsx';
	downloadByData(response.data as any, fileName);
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
</script>
