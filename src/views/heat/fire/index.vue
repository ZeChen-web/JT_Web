<template>
	<div v-loading="loading">
		<!-- 消防设备状态 -->
		<el-row class="ac-list" :gutter="40" type="flex" justify="center">
			<el-col :span="24">
				<div class="ac">
					<div class="ac-title">
						<h2>消防设备状态监控</h2>
						<el-tag v-if="dataValid" type="success">数据正常</el-tag>
						<el-tag v-else type="danger">数据超时/无效</el-tag>
					</div>

					<!-- 设备基本信息 -->
					<el-card class="section-card" shadow="hover">
						<template #header>
							<span class="card-header">设备基本信息</span>
						</template>
						<el-descriptions :column="3" border>
							<!-- <el-descriptions-item label="原始状态字 (40001)">
								{{ deviceStatus ? '0x' + deviceStatus.rawDeviceStatus?.toString(16)?.toUpperCase()?.padStart(4, '0') : '--' }}
							</el-descriptions-item> -->
							<el-descriptions-item label="设备类型">
								<el-tag>{{ deviceStatus?.deviceTypeName || '--' }}</el-tag>
								<span class="ml-2">(类型代码: {{ deviceStatus?.deviceType ?? '--' }})</span>
							</el-descriptions-item>
							<el-descriptions-item label="设备类别">
								<el-tag v-if="deviceStatus?.isBusDevice" type="warning">总线设备</el-tag>
								<el-tag v-else-if="deviceStatus?.isLoopDevice" type="primary">回路设备</el-tag>
								<el-tag v-else type="info">未知</el-tag>
							</el-descriptions-item>
							<el-descriptions-item label="是否有探测器">
								<el-tag v-if="deviceStatus?.hasDetector" type="success">有</el-tag>
								<el-tag v-else type="info">无</el-tag>
							</el-descriptions-item>
						</el-descriptions>
					</el-card>

					<!-- 回路设备状态 (bit10=0) -->
					<el-card class="section-card" shadow="hover" v-if="deviceStatus?.isLoopDevice">
						<template #header>
							<span class="card-header">回路设备报警状态</span>
						</template>
						<el-row :gutter="20">
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.fireAlarm }">
									<div class="status-icon">
										<i class="fa fa-fire" style="font-size: 32px;"></i>
									</div>
									<div class="status-label">火警</div>
									<el-tag :type="deviceStatus?.fireAlarm ? 'danger' : 'success'">
										{{ deviceStatus?.fireAlarm ? '⚠ 报警' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.start }">
									<div class="status-icon">
										<i class="fa fa-play-circle" style="font-size: 32px;"></i>
									</div>
									<div class="status-label">启动</div>
									<el-tag :type="deviceStatus?.start ? 'danger' : 'success'">
										{{ deviceStatus?.start ? '⚠ 启动' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.feedback }">
									<div class="status-icon">
										<i class="fa fa-reply" style="font-size: 32px;"></i>
									</div>
									<div class="status-label">反馈</div>
									<el-tag :type="deviceStatus?.feedback ? 'warning' : 'success'">
										{{ deviceStatus?.feedback ? '⚠ 反馈' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.loopFault }">
									<div class="status-icon">
										<i class="fa fa-exclamation-triangle" style="font-size: 32px;"></i>
									</div>
									<div class="status-label">回路故障</div>
									<el-tag :type="deviceStatus?.loopFault ? 'danger' : 'success'">
										{{ deviceStatus?.loopFault ? '⚠ 故障' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
						</el-row>
					</el-card>

					<!-- 总线设备状态 (bit10=1) -->
					<el-card class="section-card" shadow="hover" v-if="deviceStatus?.isBusDevice">
						<template #header>
							<span class="card-header">总线设备报警状态</span>
						</template>
						<el-row :gutter="20">
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.temperatureAlarm }">
									<div class="status-label">温度报警</div>
									<el-tag :type="deviceStatus?.temperatureAlarm ? 'danger' : 'success'">
										{{ deviceStatus?.temperatureAlarm ? '⚠ 报警' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.smokeAlarm }">
									<div class="status-label">烟雾报警</div>
									<el-tag :type="deviceStatus?.smokeAlarm ? 'danger' : 'success'">
										{{ deviceStatus?.smokeAlarm ? '⚠ 报警' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.liquidLevelAlarm }">
									<div class="status-label">液位报警</div>
									<el-tag :type="deviceStatus?.liquidLevelAlarm ? 'danger' : 'success'">
										{{ deviceStatus?.liquidLevelAlarm ? '⚠ 报警' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.coAlarm }">
									<div class="status-label">CO报警</div>
									<el-tag :type="deviceStatus?.coAlarm ? 'danger' : 'success'">
										{{ deviceStatus?.coAlarm ? '⚠ 报警' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
						</el-row>
						<el-row :gutter="20" style="margin-top: 16px;">
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.h2Alarm }">
									<div class="status-label">H2报警</div>
									<el-tag :type="deviceStatus?.h2Alarm ? 'danger' : 'success'">
										{{ deviceStatus?.h2Alarm ? '⚠ 报警' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.vocAlarm }">
									<div class="status-label">VOC报警</div>
									<el-tag :type="deviceStatus?.vocAlarm ? 'danger' : 'success'">
										{{ deviceStatus?.vocAlarm ? '⚠ 报警' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.compositeLevel1 }">
									<div class="status-label">复合一级报警</div>
									<el-tag :type="deviceStatus?.compositeLevel1 ? 'danger' : 'success'">
										{{ deviceStatus?.compositeLevel1 ? '⚠ 报警' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.compositeLevel2 }">
									<div class="status-label">复合二级报警</div>
									<el-tag :type="deviceStatus?.compositeLevel2 ? 'warning' : 'success'">
										{{ deviceStatus?.compositeLevel2 ? '⚠ 报警' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
						</el-row>
						<el-row :gutter="20" style="margin-top: 16px;">
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.busFault }">
									<div class="status-label">总线故障</div>
									<el-tag :type="deviceStatus?.busFault ? 'danger' : 'success'">
										{{ deviceStatus?.busFault ? '⚠ 故障' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
							<el-col :span="6">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.hasFault }">
									<div class="status-label">综合故障</div>
									<el-tag :type="deviceStatus?.hasFault ? 'danger' : 'success'">
										{{ deviceStatus?.hasFault ? '⚠ 故障' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
						</el-row>
					</el-card>

					<!-- 回路/电源状态 (40193) -->
					<el-card class="section-card" shadow="hover">
						<template #header>
							<span class="card-header">
								回路/电源状态
								<span class="sub-header" v-if="deviceStatus">(寄存器 40193: 0x{{ deviceStatus.rawLoopStatus?.toString(16)?.toUpperCase()?.padStart(4, '0') }})</span>
							</span>
						</template>
						<el-row :gutter="20">
							<el-col :span="8">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.mainPowerFault }">
									<div class="status-label">主电状态</div>
									<el-tag :type="deviceStatus?.mainPowerFault ? 'danger' : 'success'">
										{{ deviceStatus?.mainPowerFault ? '⚠ 故障' : '✓ 正常' }}
									</el-tag>
									<div class="status-code">状态码: {{ deviceStatus?.mainPowerStatus ?? '--' }}</div>
								</div>
							</el-col>
							<el-col :span="8">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.backupPowerFault }">
									<div class="status-label">备电状态</div>
									<el-tag :type="deviceStatus?.backupPowerFault ? 'danger' : 'success'">
										{{ deviceStatus?.backupPowerFault ? '⚠ 故障' : '✓ 正常' }}
									</el-tag>
									<div class="status-code">状态码: {{ deviceStatus?.backupPowerStatus ?? '--' }}</div>
								</div>
							</el-col>
							<el-col :span="8">
								<div class="status-item" :class="{ 'alarm-active': deviceStatus?.loopShortOrCommFault }">
									<div class="status-label">回路短路/通讯故障</div>
									<el-tag :type="deviceStatus?.loopShortOrCommFault ? 'danger' : 'success'">
										{{ deviceStatus?.loopShortOrCommFault ? '⚠ 故障' : '✓ 正常' }}
									</el-tag>
								</div>
							</el-col>
						</el-row>
					</el-card>
				</div>
			</el-col>
		</el-row>

		<!-- 刷新按钮 -->
		<el-row type="flex" justify="center" style="margin-top: 20px;">
			<el-button type="primary" @click="handleQuery" :loading="loading">刷新数据</el-button>
		</el-row>
	</div>
</template>

<script setup lang="ts" name="heatFireJt">
import { onMounted, ref } from 'vue';
import { ElMessage } from 'element-plus';
import { getAPI } from '/@/utils/axios-utils';
import { SysFireJtApi } from '/@/api-services/api';

const loading = ref(true);
const deviceStatus = ref(null);
const dataValid = ref(false);

onMounted(async () => {
	await handleQuery();
});


const handleQuery = async () => {
	loading.value = true;
	try {
		const res = await getAPI(SysFireJtApi).apiFireJtGetDeviceStatusGet();
		console.log('[FireJt] API响应:', JSON.stringify(res.data));
		if (res.data?.isSuccess) {
			deviceStatus.value = res.data.data;
			dataValid.value = true;
			console.log('[FireJt] 数据已加载, deviceStatus:', deviceStatus.value);
			ElMessage.success('消防数据刷新成功');
		} else {
			dataValid.value = false;
			console.warn('[FireJt] isSuccess=false:', res.data?.msg);
			ElMessage.warning(res.data?.msg ?? '消防数据无效');
		}
	} catch (e) {
		dataValid.value = false;
		console.error('[FireJt] 请求异常:', e);
		ElMessage.error('获取消防数据失败: ' + (e.message ?? '网络错误'));
	}
	loading.value = false;
};
</script>

<style scoped lang="less">
.ac-list {
	margin-top: 20px;
}

.ac {
	border: 1px solid #e8e8e8;
	border-radius: 10px;
	margin-bottom: 30px;
	background-color: white;
	padding: 20px 30px;
}

.ac-title {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 20px;

	h2 {
		margin: 0;
		font-size: 20px;
		font-weight: 600;
		color: #303133;
	}
}

.section-card {
	margin-bottom: 16px;

	.card-header {
		font-weight: 600;
		font-size: 15px;
	}

	.sub-header {
		font-weight: normal;
		font-size: 13px;
		color: #909399;
		margin-left: 8px;
	}
}

.status-item {
	text-align: center;
	padding: 16px 8px;
	border-radius: 8px;
	border: 1px solid #e8e8e8;
	transition: all 0.3s;
	min-height: 90px;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;

	.status-icon {
		margin-bottom: 8px;
		color: #67c23a;
	}

	.status-label {
		font-weight: 600;
		font-size: 14px;
		margin-bottom: 8px;
		color: #606266;
	}

	.status-code {
		font-size: 12px;
		color: #c0c4cc;
		margin-top: 4px;
	}

	&.alarm-active {
		border-color: #f56c6c;
		background-color: #fef0f0;

		.status-icon {
			color: #f56c6c;
		}

		.status-label {
			color: #f56c6c;
		}
	}
}

.ml-2 {
	margin-left: 8px;
}
</style>
