<template>
	<el-card>
		<div style="text-align: right">
			<a @click="handleEdit" style="color: #409eff">
				<el-icon type="edit" />
				编辑
			</a>
		</div>
		<el-row :gutter="20">
			<el-col :span="14">
				<h2>{{ info.stationName }}</h2>
				<el-image :src="imgs_url" style="width: 200px; height: 100px; box-shadow: 0 0 15px #ccc; margin-top: 10px" alt="换电站图片" />
				<div>
					<el-button type="primary" style="margin-top: 20px" @click="openCropperDialog"> 更换图片 </el-button>
				</div>
			</el-col>
		</el-row>
		<el-row :gutter="20" style="margin-top: 10px">
			<el-col :span="8">
				<div class="mar_demo">
					换电站编码:<span class="dataInfo"> {{ info.stationNo }}</span>
				</div>
				<div class="mar_demo">
					换电站名称:<span class="dataInfo">{{ info.stationName }}</span>
				</div>
				<div class="mar_demo">
					换电站类型:<span class="dataInfo">{{ info.stationType }}</span>
				</div>
				<div class="mar_demo">
					换电站识别号:<span class="dataInfo">{{ info.stationSn }}</span>
				</div>
				<div class="mar_demo">
					地理位置:<span class="dataInfo">{{ info.stationLocation }}</span>
				</div>
				<div class="mar_demo">
					经纬度:<span class="dataInfo">{{ info.longitude + '/' + info.latitude }}</span>
				</div>
				<div class="mar_demo">
					区域编号:<span class="dataInfo">{{ info.areaCode }}</span>
				</div>
				<div class="mar_demo">
					区域名称:<span class="dataInfo">{{ info.areaName }}</span>
				</div>
			</el-col>
			<el-col :span="8">
				<div class="mar_demo">
					运营开始时间:<span class="dataInfo">{{ info.operatetionstime }}</span>
				</div>
				<div class="mar_demo">
					运营结束时间:<span class="dataInfo">{{ info.operatetionetime }}</span>
				</div>
				<div class="mar_demo">
					服务状态:<span class="dataInfo">{{ info.sevstatus }}</span>
				</div>
				<div class="mar_demo">
					运营状态:
					<span class="dataInfo" v-if="info.stationStatus == 1">营业中</span>
					<span class="dataInfo" v-if="info.stationStatus == 2">歇业中</span>
					<span class="dataInfo" v-if="info.stationStatus == 3">设备维护</span>
					<span class="dataInfo" v-if="info.stationStatus == 4">暂停营业</span>
				</div>
				<div class="mar_demo">
					投放时间: <span class="dataInfo">{{ info.launchTime }}</span>
				</div>
				<div class="mar_demo">
					站点负责人:<span class="dataInfo">{{ info.principal }}</span>
				</div>
				<div class="mar_demo">
					联系方式:<span class="dataInfo">{{ info.contactWay }}</span>
				</div>
				<div class="mar_demo">
					换电站所属运营企业:<span class="dataInfo">{{ info.stationCompany }}</span>
				</div>
			</el-col>
			<el-col :span="8">
				<div class="mar_demo">
					所属运营企业统一社会信用代码:<span class="dataInfo">{{ info.socialCreditCode }}</span>
				</div>
				<div class="mar_demo">
					站控主机软件版本号:<span class="dataInfo">{{ info.stationSftVer }}</span>
				</div>
				<div class="mar_demo">
					供应商代码:<span class="dataInfo">{{ info.supplierCode }}</span>
				</div>
				<div class="mar_demo">
					换电站基础信息版本号:<span class="dataInfo">{{ info.stationVersion }}</span>
				</div>
				<div class="mar_demo">
					换电站硬件版本:<span class="dataInfo">{{ info.hardwareVersion }}</span>
				</div>
			</el-col>
		</el-row>

		<Editstop ref="editstopRef" title="编辑" @handleQuery="handleQuery" />
		<CropperDialog ref="cropperDialogRef" :title="cropperTitle" @uploadCropperImg="uploadCropperImg" />
	</el-card>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { SysSideBasisApi } from '/@/api-services/api';
import { ElMessageBox, ElMessage } from 'element-plus';
import Editstop from '/@/views/base_config/stop/component/editstop.vue';
import CropperDialog from './component/cropper.vue';
// import { BASE_PATH, COLLECTION_FORMATS, RequestArgs, BaseAPI, RequiredError } from '/@/api-services/base';

import { onMounted, reactive, ref } from 'vue';
const editstopRef = ref(Editstop);

const info = ref({
	stationNo: null,
	stationName: null,
	stationType: null,
	stationSn: null,
	stationSn: null,
	stationLocation: null,
	longitude: null,
	latitude: null,
	areaName: null,
	areaCode: null,
	operatetionstime: null,
	operatetionetime: null,
	sevstatus: null,
	stationStatus: null,
	launchTime: null,
	principal: null,
	contactWay: null,
	stationSftVer: null,
	socialCreditCode: null,
	supplierCode: null,
	stationVersion: null,
	hardwareVersion: null,
	stationCompany: null,
});
const fileList = ref([]);
const imgs_url = ref(null);
const cropperDialogRef = ref();
const cropperTitle = ref('更换背景');

onMounted(async () => {
	handleQuery();
});
const handleEdit = async () => {
	editstopRef.value?.openDialog(info.value);
};
const handleRemove = (file, uploadFiles) => {
	console.log(file, uploadFiles);
};

const handlePreview = (uploadFile) => {
	console.log(uploadFile);
};

const handleExceed = (files, uploadFiles) => {
	ElMessage.warning(`The limit is 3, you selected ${files.length} files this time, add up to ${files.length + uploadFiles.length} totally`);
};

const beforeRemove = (uploadFile, uploadFiles) => {
	return ElMessageBox.confirm(`Cancel the transfer of ${uploadFile.name} ?`).then(
		() => true,
		() => false
	);
};
const handleQuery = async () => {
	const response = await getAPI(SysSideBasisApi).apiStationBaseInfoPost();
	info.value = response.data?.data;
	imgs_url.value = window.__env__.VITE_API_URL + info.value.cover;
	// console.log(response, '数据');
};

// 打开裁剪弹窗
const openCropperDialog = () => {
	cropperTitle.value = '更换背景';
	cropperDialogRef.value?.openDialog(info.value.cover);
};
// 上传图片
const uploadCropperImg = async (e) => {
	var response = await getAPI(SysSideBasisApi).apiSysImgUpLoadPostForm(e.img);
	// console.log(res, '上传');
	if (response.data.isSuccess) {
		ElMessage.success('操作成功');
	} else {
		ElMessage.error('操作失败');
	}
	handleQuery();
	// userInfos.value.avatar = getFileUrl(res.data.result!);
};
</script>

<style scoped lang="less">
.dataInfo {
	margin-left: 15px;
	font-size: 15px;
	color: #409eff;
}
.mar_demo {
	margin: 10px 0;
}
</style>
