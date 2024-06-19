import { defineStore } from 'pinia';

/**
 * TagsView 路由列表
 * @methods setTagsViewRoutes 设置 TagsView 路由列表
 * @methods setCurrenFullscreen 设置开启/关闭全屏时的 boolean 状态
 */
export const swappingInfo = defineStore('swappingInfo', {
    state: (): SwappingState => ({
        wind_content_list: [
            {
                lable: '1'
            }
        ],
    }),
    actions: {
        async setwind_content_list(data: Array<string>) {
            this.wind_content_list = data;
        },
    },
});
