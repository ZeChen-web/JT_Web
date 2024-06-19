<template>
	<div class="content">
		<div class="title_rfid">RFID检测</div>
		<!--  -->
		<div class="left_read">
			<span></span>
			<span>RFID写值</span>
		</div>
		<div class="main_info">
			<div>
				<el-form :model="ruleForm_vin" :rules="rules_vin" ref="ruleForm_vin" label-width="150px">
					<el-form-item label="VIN码" prop="strVelVin">
						<el-input v-model="ruleForm_vin.strVelVin" size="large" placeholder="请输入合法的VIN码" style="width: 300px; margin-left: 30px" clearable></el-input>
					</el-form-item>
					<el-form-item label="车型" prop="strVelType">
						<el-select v-model="ruleForm_vin.strVelType" size="large" placeholder="请选择车型" style="width: 300px; margin-left: 30px">
							<el-option v-for="item in car_type_list" :key="item.fTruckTypeCode" :label="item.fTruckTypeCode" :value="item.fTruckTypeCode"> </el-option>
						</el-select>
					</el-form-item>
					<el-form-item label="车牌" prop="strVelNo">
						<el-input v-model="ruleForm_vin.strVelNo" size="large" placeholder="请输入车牌" style="width: 300px; margin-left: 30px" clearable></el-input>
					</el-form-item>
					<!-- <el-form-item label="蓝牙MAC地址" prop="strVelMac">
						<el-input v-model="ruleForm_vin.strVelMac" size="large" placeholder="请输入合法的MAC地址" style="width: 300px; margin-left: 30px" clearable></el-input>
					</el-form-item> -->
				</el-form>
			</div>
		</div>
		<!--  -->
		<div class="Preview">预览</div>
		<div class="main_info">
			<div>
				<el-form :model="ruleForm_Preview" :rules="rules_vin" ref="ruleForm_Preview" label-width="150px">
					<el-form-item label="ASCll" prop="ASCll">
						<el-input v-model="ruleForm_Preview.ASCll" size="large" placeholder="请输入合法的VIN码" style="width: 300px; margin-left: 30px" clearable></el-input>
					</el-form-item>
					<el-form-item label="解析后" prop="analysis">
						<el-input type="textarea" v-model="ruleForm_Preview.analysis" size="large" clearable style="width: 300px; margin-left: 30px"></el-input>
					</el-form-item>
					<el-form-item class="bot_right_item">
						<el-button class="repart_btn" size="large" @click="beginToIdentify" style="margin-left: 30px;">字符生成</el-button>
						<el-button class="start_read" size="large" @click="write_dates">开始写值</el-button>
					</el-form-item>
				</el-form>
			</div>
		</div>
		<!--  -->
		<div class="left_read">
			<span></span>
			<span>RFID识别</span>
		</div>
		<div class="main_info">
			<div>
				<el-form :model="ruleForm_identify" :rules="rules_vin" ref="ruleForm_identify" label-width="150px">
					<el-form-item label="解析后" prop="car_type">
						<el-input type="textarea" v-model="ruleForm_identify.car_type" size="large" style="width: 600px"></el-input>
					</el-form-item>
					<el-form-item class="bot_right_item">
						<el-button class="start_read" size="large" @click="getrfidtaginfo_handle">开始识别</el-button>
					</el-form-item>
				</el-form>
			</div>
		</div>
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { ElMessageBox, ElMessage } from 'element-plus';
// import CreateForm from './form';

import { onMounted, reactive, ref } from 'vue';

const ruleForm_vin = ref({
	strVelVin: null,
	strVelType: null,
	strVelNo: null,
	strVelMac: null,
});
const ruleForm_Preview = ref({
	ASCll: null,
	analysis: null,
});
const ruleForm_identify = ref({
	car_type: null,
});
const rules_vin = ref({
	strVelVin: [{ required: true, message: '请输入VIN码', trigger: 'blur' }],
	strVelType: [{ required: true, message: '请输入车型', trigger: 'blur' }],
	strVelNo: [{ required: true, message: '请输入车牌', trigger: 'blur' }],
	strVelMac: [{ required: true, message: '请输入蓝牙MAC地址', trigger: 'blur' }],
	ASCll: [{ required: true, message: '请输入', trigger: 'blur' }],
	analysis: [{ required: true, message: '请输入', trigger: 'blur' }],
});
const car_type_list = ref([]);

onMounted(async () => {});
const beginToIdentify = async () => {};
const write_dates = async () => {};
const getrfidtaginfo_handle = async () => {};
</script>

<style lang="less" scoped>
:deep(.el-form-item) {
	align-items: center;
}
.content {
	height: 100vh;
	padding: 10px 0;
	box-sizing: border-box;
	font-size: 12px;
	background: #fff;
}

.title_rfid {
	line-height: 45px;
	padding-left: 10px;
	font-size: 18px;
	font-weight: bold;
	// border-bottom: 2px solid #ccc;
	box-shadow: 2px 2px 2px #ccc;
	background: #fff;
}

.left_read {
	display: flex;
	align-items: center;
	height: 40px;
	color: #0d0477;
	font-size: 16px;
	font-weight: 700;
	padding-left: 15px;

	span:first-child {
		width: 3px;
		height: 20px;
		background: #0d0477;
		margin-right: 5px;
	}
}

.Preview {
	margin: 20px 0;
	height: 40px;
	color: black;
	font-size: 16px;
	font-weight: 700;
	padding-left: 15px;
}

.main_info {
	// margin-top: 20px;
	display: flex;
	justify-content: space-between;
	align-items: center;

	> div:first-child {
	}

	.qrcode {
		padding-right: 30px;
		display: flex;
		flex-direction: column;
		align-items: center;

		.el-image {
			width: 80%;
			height: 200px;
		}

		.demonstration {
			margin-top: 5px;
			display: flex;
			flex-direction: column;
			align-items: start;
		}
	}
}

.start_read {
	background: #050080;
	color: white;
}

.repart_btn {
	background: #f0ab44;
	color: #fff;
}

.bot_right_item {
	display: flex;
	justify-content: flex-end;
}

/deep/ .el-form-item__label {
	font-size: 16px;
	font-weight: 800;
	color: black;
	font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
}
</style>
