import axios from 'axios';
import { readonly, ref } from 'vue';

interface LicenseStatus {
	isAuthorized: boolean;
	expireTime?: string;
	remainingDays?: number;
	message?: string;
}

const api = axios.create({ baseURL: window.__env__.VITE_API_URL, timeout: 10000 });
const status = ref<LicenseStatus | null>(null);
const statusReadFailed = ref(false);
let pendingStatus: Promise<void> | undefined;
let appliedVersion = 0;

export const LICENSE_SETUP_PATH = '/license-setup';
export const licenseStatus = readonly(status);
export const licenseStatusReadFailed = readonly(statusReadFailed);

export function refreshLicenseStatus() {
	if (!pendingStatus) {
		const version = appliedVersion;
		pendingStatus = api.get<LicenseStatus>('/api/license/status')
			.then(({ data }) => {
				if (version !== appliedVersion) return;
				status.value = data;
				statusReadFailed.value = false;
			})
			.catch(() => {
				if (version === appliedVersion) statusReadFailed.value = true;
			})
			.finally(() => { pendingStatus = undefined; });
	}
	return pendingStatus;
}

export async function submitLicenseCode(licenseCode: string) {
	const { data } = await api.post<LicenseStatus>('/api/license/apply', { licenseCode });
	appliedVersion++;
	status.value = data;
	statusReadFailed.value = false;
	return data;
}
