<template>
	<main v-if="!licenseStatus?.isAuthorized" class="license-setup">
		<header class="license-setup-header">
			<h1>基础设置</h1>
			<el-button @click="signOut">退出登录</el-button>
		</header>
		<LicenseCard open-when-unauthorized />
	</main>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { licenseStatus } from '/@/api/license';
import { clearTokens } from '/@/utils/axios-utils';
import { NextLoading } from '/@/utils/loading';
import LicenseCard from './LicenseCard.vue';

const router = useRouter();
onMounted(() => NextLoading.done());
watch(() => licenseStatus.value?.isAuthorized, (isAuthorized) => {
	if (isAuthorized) void router.replace('/');
}, { immediate: true });

function signOut() {
	clearTokens();
	void router.replace('/login');
}
</script>

<style scoped>
.license-setup {
	max-width: 640px;
	margin: 32px auto;
	padding: 0 16px;
}
.license-setup-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 16px;
}
</style>
