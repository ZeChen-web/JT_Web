<template>
	<el-card>
		<template #header>授权信息</template>
		<el-alert v-if="notice" :title="notice" type="warning" :closable="false" show-icon class="license-notice" />
		<div class="license-fields">
			<el-descriptions :column="2" border>
				<el-descriptions-item label="到期时间">{{ expiry || '—' }}</el-descriptions-item>
				<el-descriptions-item label="剩余天数">{{ remainingDays }}</el-descriptions-item>
			</el-descriptions>
		</div>
		<el-button class="license-action" type="primary" @click="openDialog">输入授权码</el-button>

		<dialog ref="licenseDialog" class="license-dialog" aria-label="输入授权码" @cancel.prevent="closeDialog">
			<form @submit.prevent="applyLicense">
				<h2>输入授权码</h2>
				<el-alert v-if="notice" :title="notice" type="warning" :closable="false" show-icon class="license-notice" />
				<el-input v-model="licenseCode" type="textarea" :rows="5" :disabled="submitting" placeholder="粘贴授权码" aria-label="授权码" autofocus />
				<el-alert v-if="submitError" :title="submitError" type="error" :closable="false" show-icon class="license-error" />
				<div class="license-dialog-actions">
					<el-button :disabled="submitting" @click="closeDialog">取消</el-button>
					<el-button native-type="submit" type="primary" :disabled="!licenseCode.trim()" :loading="submitting">提交授权</el-button>
				</div>
			</form>
		</dialog>
	</el-card>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { ElMessage } from 'element-plus';
import { isAxiosError } from 'axios';
import { licenseStatus, licenseStatusReadFailed, refreshLicenseStatus, submitLicenseCode } from '/@/api/license';

const props = defineProps<{ openWhenUnauthorized?: boolean }>();
const licenseDialog = ref<HTMLDialogElement | null>(null);
const licenseCode = ref('');
const submitError = ref('');
const submitting = ref(false);
const expiry = computed(() => licenseStatus.value?.expireTime?.replace('T', ' ').slice(0, 19));
const remainingDays = computed(() => {
	const days = licenseStatus.value?.remainingDays;
	return days == null ? '—' : Math.max(0, days);
});
const notice = computed(() => {
	if (licenseStatusReadFailed.value) return '暂时无法读取授权信息，请检查后端连接。';
	const current = licenseStatus.value;
	if (current && !current.isAuthorized) return current.message || '当前未授权，请输入授权码。';
	return '';
});

function openDialog() {
	const dialog = licenseDialog.value;
	if (!dialog || dialog.open) return;
	submitError.value = '';
	dialog.showModal();
}

function closeDialog() {
	if (!submitting.value) licenseDialog.value?.close();
}

onMounted(() => {
	if (props.openWhenUnauthorized && licenseStatus.value?.isAuthorized === false) openDialog();
	void refreshLicenseStatus();
});
watch(() => licenseStatus.value?.isAuthorized, (isAuthorized) => {
	if (props.openWhenUnauthorized && isAuthorized === false) openDialog();
});

async function applyLicense() {
	const code = licenseCode.value.trim();
	if (!code || submitting.value) return;

	submitting.value = true;
	submitError.value = '';
	try {
		const result = await submitLicenseCode(code);
		if (!result.isAuthorized) {
			submitError.value = result.message || '授权未生效';
			return;
		}
		licenseCode.value = '';
		licenseDialog.value?.close();
		ElMessage.success('授权成功');
	} catch (error) {
		const message = isAxiosError<{ message?: string }>(error) ? error.response?.data?.message : undefined;
		submitError.value = message || '授权提交失败，请检查授权码或后端连接。';
	} finally {
		submitting.value = false;
	}
}
</script>

<style scoped>
.license-fields {
	overflow-x: auto;
	white-space: nowrap;
}
.license-dialog {
	width: min(560px, calc(100vw - 32px));
	max-height: calc(100vh - 32px);
	margin: auto;
	padding: 20px;
	border: 1px solid var(--el-border-color);
	border-radius: 6px;
	background: var(--el-bg-color);
	color: var(--el-text-color-primary);
}
.license-dialog::backdrop {
	background: rgb(0 0 0 / 45%);
}
.license-dialog h2 {
	margin: 0 0 16px;
	font-size: 18px;
}
.license-dialog-actions {
	display: flex;
	justify-content: flex-end;
	margin-top: 16px;
}
.license-error {
	margin-top: 12px;
}
.license-notice {
	margin-bottom: 12px;
}
.license-action {
	margin-top: 12px;
}
</style>
