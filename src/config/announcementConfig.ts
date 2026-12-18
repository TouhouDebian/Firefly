import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "",

	// 公告内容
	content: "这里是 THDeb。想听东方交响乐的话，点开「音乐」选一张专辑吧。",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "音乐室",
		// 链接 URL
		url: "/music/",
		// 内部链接
		external: false,
	},
};
