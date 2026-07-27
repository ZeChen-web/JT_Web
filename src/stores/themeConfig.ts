import { defineStore } from 'pinia';

/**
 * 布局配置
 * 修复：https://gitee.com/lyt-top/vue-next-admin/issues/I567R1，感谢@lanbao123
 * 2020.05.28 by lyt 优化。开发时配置不生效问题
 * 修改配置时：
 * 1、需要每次都清理 `window.localStorage` 浏览器永久缓存
 * 2、或者点击布局配置最底部 `一键恢复默认` 按钮即可看到效果
 */
export const useThemeConfig = defineStore('themeConfig', {
	state: (): ThemeConfigState => ({
		themeConfig: {
			"isDrawer": false,
			"primary": "#131a1f",
			"isIsDark": false,
			"topBar": "#28353f",
			"topBarColor": "#fff",
			"isTopBarColorGradual": false,
			"menuBar": "#131a1f",
			"menuBarColor": "#FFFFFF",
			"menuBarActiveColor": "var(--el-color-primary-light-7)",
			"isMenuBarColorGradual": false,
			"columnsMenuBar": "#2C3A49",
			"columnsMenuBarColor": "#F0F0F0",
			"isColumnsMenuBarColorGradual": false,
			"isColumnsMenuHoverPreload": false,
			"isCollapse": false,
			"isUniqueOpened": true,
			"isFixedHeader": true,
			"isFixedHeaderChange": false,
			"isClassicSplitMenu": false,
			"isLockScreen": false,
			"lockScreenTime": 300,
			"isShowLogo": true,
			"isShowLogoChange": false,
			"isBreadcrumb": true,
			"isTagsview": true,
			"isBreadcrumbIcon": false,
			"isTagsviewIcon": false,
			"isCacheTagsView": false,
			"isSortableTagsView": true,
			"isShareTagsView": false,
			"isFooter": false,
			"isGrayscale": false,
			"isInvert": false,
			"isWatermark": false,
			"watermarkText": "绿象智换",
			"tagsStyle": "tags-style-one",
			"animation": "fadeLeft",
			"columnsAsideStyle": "columns-round",
			"columnsAsideLayout": "columns-vertical",
			"layout": "defaults",
			"isRequestRoutes": true,
			"globalTitle": "绿象智换",
			"globalViceTitle": "绿象智换",
			"globalViceTitleMsg": "换电站",
			"copyright": "----",
			"globalI18n": "zh-cn",
			"globalComponentSize": "small"
		}
	}),
	actions: {
		setThemeConfig(data: ThemeConfigState) {
			this.themeConfig = data.themeConfig;
		},
	},
});
