<template>
	<div class="sys-tenant-container">
		<el-card shadow="hover" :body-style="{ paddingBottom: '0' }">
			<el-form :model="state.queryParams" ref="queryForm" :inline="true">
				<el-form-item>
					<!-- <el-button type="primary" icon="ele-Plus" @click="openAddTenant"> 新增 </el-button> -->
					<el-button type="danger" icon="ele-Delete" @click="bacthDelete" v-if="state.selectlist.length > 0"> 批量删除 </el-button>
					<el-button icon="ele-FolderOpened" @click="handleExport"> 导出 </el-button>
				</el-form-item>
			</el-form>
		</el-card>

		<el-card class="full-table" shadow="hover" style="margin-top: 5px">
			<el-table :data="state.tenantData" style="width: 100%" v-loading="state.loading" border ref="tableRef" @selection-change="handleSelectionChange">
				<el-table-column type="selection" width="55" fixed> </el-table-column>
				<el-table-column type="index" label="序号" width="55" align="center" fixed />
				<el-table-column prop="avgChgTime" label="平均充电时长(min)" align="center" show-overflow-tooltip />
				<el-table-column prop="avgRepTime" label="平均换电时长(min)" align="center" show-overflow-tooltip />
				<el-table-column prop="swapDate" label="换电日期" align="center" show-overflow-tooltip />
				<el-table-column prop="fristSwapTime" label="首次换电时间" align="center" show-overflow-tooltip />
				<el-table-column prop="stopTime" label="结束换电时间" header-align="center" align="center" show-overflow-tooltip />
				<!-- <el-table-column prop="runStartTime" label="运行开始时间" header-align="center" show-overflow-tooltip /> -->
				<!-- <el-table-column prop="runEndTime" label="运行结束时间" align="center" show-overflow-tooltip /> -->
				<el-table-column prop="chgCount" label="充电总次数" align="center" show-overflow-tooltip />
				<el-table-column prop="state" label="运营状态" align="center" show-overflow-tooltip>
					<template #default="scope">
						<el-tag v-if="scope.row.state === 1"> 营运中 </el-tag>
						<el-tag v-if="scope.row.state === 2"> 歇业中 </el-tag>
						<el-tag v-if="scope.row.state === 3"> 设备维护状态 </el-tag>
						<el-tag v-if="scope.row.state === 4"> 暂停营业 </el-tag>
					</template>
				</el-table-column>
				<el-table-column prop="toltalSwapCount" label="换电总次数" align="center" show-overflow-tooltip />
				<el-table-column prop="toltalSwapAllTime" label="换电总时长(min)" align="center" show-overflow-tooltip />
				<!-- <el-table-column prop="toltalTimeCount" label="站运行总时长" align="center" show-overflow-tooltip /> -->
				<el-table-column label="操作" width="250" fixed="right" align="center" show-overflow-tooltip>
					<template #default="scope">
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
		</el-card>
	</div>
</template>

<script lang="ts" setup name="sysTenant">
import { onMounted, reactive, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import { downloadByData, getFileName } from '/@/utils/download';

import { getAPI } from '/@/utils/axios-utils';
import { SysDaySwapRunResultApi } from '/@/api-services/api';

const tableRef = ref<RefType>();

const state = reactive({
	loading: false,
	selectlist: [] as EmptyObjectType[],
	tenantData: [],
	queryParams: {},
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
	var res = await getAPI(SysDaySwapRunResultApi).apiGetExStationDaySwapRunResPagePost(params);
	// console.log(res, '数据');
	state.tenantData = res.data?.data.rows ?? [];
	state.toTal = res.data?.data.toTal;
	state.loading = false;
};

const handleExport = async () => {
	let params = {};
	const response = await getAPI(SysDaySwapRunResultApi).apiExportExchangeStationDayRunResultPost(params, { responseType: 'blob' });
	// var fileName = getFileName(response.headers);
	var fileName = '换电站日运行统计表.xlsx';
	downloadByData(response.data as any, fileName);
};

// 重置操作
const resetQuery = () => {
	// state.queryParams.sn = undefined;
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

	ElMessageBox.confirm(`确定删除id为：【${row.id}】的数据吗?`, '提示', {
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		type: 'warning',
	})
		.then(async () => {
			const ids = row.id;
			const response = await getAPI(SysDaySwapRunResultApi).apiDeleteDaySwapRunResPost(ids);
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
			var response = await getAPI(SysDaySwapRunResultApi).apiBatchDeleteDaySwapRunResByIdsPost(ids);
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
