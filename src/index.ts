import extensionConfig from '../extension.json' with { type: 'json' };

const PLUGIN_TAG = '[立创EDA 器件助手]';
const FRAME_ID = 'lcsc-stock-popup';
const FRAME_FILE = '/iframe/index.html';

export function activate(): void {
	console.log(`${PLUGIN_TAG} extension activated`);
}

/**
 * Open (or reveal) the floating stock/price panel.
 */
export async function openPanel(): Promise<void> {
	try {
		const iframeApi = eda.sys_IFrame;
		if (typeof iframeApi.isIFrameAlreadyExist === 'function' && await iframeApi.isIFrameAlreadyExist(FRAME_ID)) {
			await iframeApi.showIFrame(FRAME_ID);
			return;
		}
		const opened = await iframeApi.openIFrame(FRAME_FILE, 410, 620, FRAME_ID, {
			title: `立创EDA 器件助手 v${extensionConfig.version}`,
			minimizeButton: true,
			maximizeButton: false,
			minimizeStyle: 'collapsed',
			grayscaleMask: false,
			x: Math.max(40, (typeof window !== 'undefined' ? window.innerWidth : 1600) - 470),
			y: 160,
		});
		if (!opened) {
			throw new Error('openIFrame returned false');
		}
	}
	catch (error) {
		eda.sys_Dialog.showInformationMessage(
			`无法打开浮窗：${error instanceof Error ? error.message : String(error)}`,
			'立创EDA 器件助手',
		);
	}
}

export function about(): void {
	eda.sys_Dialog.showInformationMessage(
		`立创EDA 器件助手 v${extensionConfig.version}\n选中器件后自动查询库存、价格与规格，并识别基础库 / 扩展库。`,
		'关于',
	);
}
