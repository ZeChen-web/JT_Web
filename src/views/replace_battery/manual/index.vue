<template>
	<div>
		<el-card title="换电状态">
			<table class="gridtable">
				<tr>
					<td class="key" v-for="(item, index) in cool_list" :key="index">
						<span>{{ index + 1 }}号充电机</span>
						<el-tag type="info" v-if="item.fChargeStatus == 0">未知</el-tag>
						<el-tag type="success" v-if="item.fChargeStatus == 1">正在充电</el-tag>
						<el-tag type="warning" v-if="item.fChargeStatus == 2">无电池</el-tag>
						<el-tag type="danger" v-if="item.fChargeStatus == 3">故障</el-tag>
						<el-tag v-if="item.fChargeStatus == 4">充电完成</el-tag>
					</td>
				</tr>
			</table>

			<el-card>
				<table class="gridtable">
					<tr>
						<td class="key">车到位</td>
						<td>
							<label>{{ getcar_status(mStationTBoxRealDataField.f_bms_swap_sts) }}</label>
						</td>
						<td class="key">车型</td>
						<td>
							<label>{{ mStationSwapTruckField.f_veltype }}</label>
						</td>
					</tr>
				</table>
			</el-card>
		</el-card>
		<el-card title="换电步骤" style="margin-top: 20px; position: relative;padding-top: 20px">
			<div class="posi_swap_clas">
				<div>
					<el-button type="info" @click="handlelocalset" :disabled="issetstatus_loc_re == 2">本地换电</el-button>
					<el-button type="info" @click="handleremoteset" :disabled="issetstatus_loc_re == 1">远程换电</el-button>
				</div>
				<div style="margin-left: 20px">
					设置换电方式:
					<el-radio-group v-model="isgetswapway" @change="handlewaychange">
						<el-radio :value="1">无感换电</el-radio>
						<el-radio :value="2">本地按钮</el-radio>
						<el-radio :value="3">云平台确认</el-radio>
					</el-radio-group>
				</div>
			</div>
			<table class="gridtable">
				<tr>
					<th>步骤</th>
					<th>操作</th>
				</tr>
				<tr>
					<td>读取数据</td>
					<td>
						<el-button type="primary" @click="readrfid">读取RFID</el-button>
						<!-- <el-input v-model="rfid_num" clearable style="width:200px; margin-left:10px;"></el-input> -->
						<span class="label">MAC地址:</span>
						<el-input v-model="mac_address" clearable style="width: 200px"></el-input>
						<el-button type="primary" style="margin-left: 10px" @click="handlegetSetVelMac">发送MAC</el-button>
					</td>
				</tr>

				<tr>
					<td>当前换电状态</td>
					<td class="public_flex">
						<div>
							<span class="label"
								>蓝牙连接状态:

								<i style="color: #409eff">{{ mStationTBoxRealDataField.f_m2t_connect_sts == 0 ? '未连接' : '已连接' }}</i>
							</span>
						</div>
						<div>
							<span class="label"
								>车辆加解锁状态:

								<i style="color: #409eff">{{ mStationTBoxRealDataField.f_pack_lock_sts == 1 ? '上锁' : '解锁' }}</i>
							</span>
						</div>
					</td>
				</tr>

				<tr>
					<td>车辆解锁</td>
					<td>
						<el-button type="primary" @click="ChannelAUnLock" style="margin-left: 10px"> 解锁 </el-button>
					</td>
				</tr>

				<tr>
					<td>取放电池</td>
					<td>
						<el-select style="width: 100px" placeholder="请选择" v-model="take_batter">
							<el-option value="1"> 1 </el-option>
							<el-option value="2"> 2</el-option>
							<el-option value="3"> 3 </el-option>
							<el-option value="4"> 4</el-option>
							<el-option value="5"> 5 </el-option>
							<el-option value="6"> 6</el-option>
							<el-option value="7"> 7</el-option>
							<el-option value="8"> 8</el-option>
						</el-select>
						<span class="label">取电池仓</span>
						<el-select style="width: 100px; margin-left: 20px" placeholder="请选择" v-model="put_batter">
							<el-option value="1"> 1 </el-option>
							<el-option value="2"> 2</el-option>
							<el-option value="3"> 3 </el-option>
							<el-option value="4"> 4</el-option>
							<el-option value="5"> 5 </el-option>
							<el-option value="6"> 6</el-option>
							<el-option value="7"> 7</el-option>
							<el-option value="8"> 8</el-option>
						</el-select>
						<span class="label">放电池仓</span>
						<el-button type="primary" @click="ChannelATakeDownBattery" style="margin-left: 20px"> 确定选择执行 </el-button>
					</td>
				</tr>
				<tr>
					<td>换电初始化</td>
					<td>
						<el-button type="primary" @click="StartSwapBattery" style="margin-left: 10px"> 启动 </el-button>
					</td>
				</tr>

				<tr>
					<td>结束操作</td>
					<td>
						<el-button type="primary" @click="ChannelALock"> 加锁 </el-button>
						<el-button type="primary" @click="FaultRemove" style="margin-left: 10px"> 锁清零 </el-button>
					</td>
				</tr>
			</table>
		</el-card>
	</div>
</template>

<script setup>
import { getAPI } from '/@/utils/axios-utils';
import { ElMessageBox, ElMessage } from 'element-plus';
// import CreateForm from './form';

import { onMounted, reactive, ref } from 'vue';

const cool_list = ref([]);
const mStationTBoxRealDataField = ref({
	f_bms_swap_sts: null,
	f_m2t_connect_sts: null,
	f_pack_lock_sts: null,
});
const mStationSwapTruckField = ref({
	f_veltype: null,
});
const issetstatus_loc_re = ref(1);
const isgetswapway = ref(1);
const mac_address = ref(1);
const take_batter = ref(1);
const put_batter = ref(1);

onMounted(async () => {});

const getcar_status = () => {};
const handlelocalset = () => {};
const handleremoteset = () => {};
const handlewaychange = () => {};
const readrfid = () => {};
const handlegetSetVelMac = () => {};
const ChannelAUnLock = () => {};
const ChannelATakeDownBattery = () => {};
const StartSwapBattery = () => {};
const ChannelALock = () => {};
const FaultRemove = () => {};
</script>

<style lang="less" scoped>
@import url('./index.less');
</style>
