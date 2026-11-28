import { uiText } from "../utils/site-config-utils";
import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "",

	// 公告内容
	content: uiText("欢迎来到我的博客！", "Welcome to my blog!"),

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: uiText("了解更多", "Learn more"),
		// 链接 URL
		url: "/about/",
		// 内部链接
		external: false,
	},
};
