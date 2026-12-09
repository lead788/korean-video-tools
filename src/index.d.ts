export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface VideoToMp3Input {
	/** video_url */
	video_url?: string;
}
/** 동영상 MP3 추출 */
export function videoToMp3(input: VideoToMp3Input, options?: ApickOptions): Promise<ApickResponse>;

export interface ExtractVideoThumbnailInput {
	/** 이미지 가로 길이 (범위: 100 ~ 2000, 기본값 480). 세로 길이는 가로 비율에 따라 자동 계산 */
	width?: string;
	/** 추출할 이미지 개수 (범위: 0 ~ 200, 기본값 100) */
	count?: string;
	/** video_url */
	video_url?: string;
}
/** 동영상 미리보기 이미지 추출 */
export function extractVideoThumbnail(input: ExtractVideoThumbnailInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CreateWordCloudInput {
	/** 워드클라우드를 생성할 텍스트 */
	text: string;
}
/** 워드클라우드 생성 */
export function createWordCloud(input: CreateWordCloudInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	videoToMp3(input: VideoToMp3Input, options?: ApickOptions): Promise<ApickResponse>;
	extractVideoThumbnail(input: ExtractVideoThumbnailInput, options?: ApickOptions): Promise<ApickResponse>;
	createWordCloud(input: CreateWordCloudInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof videoToMp3;
export default main;
