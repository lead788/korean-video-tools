'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	videoToMp3: { path: "/rest/video_to_mp3", method: "POST" },
	extractVideoThumbnail: { path: "/rest/extract_video_thumbnail", method: "POST" },
	createWordCloud: { path: "/rest/word_cloud", method: "POST" },
};

/** 동영상 MP3 추출 */
function videoToMp3(input, options) {
	return request(OPS.videoToMp3, input, options);
}

/** 동영상 미리보기 이미지 추출 */
function extractVideoThumbnail(input, options) {
	return request(OPS.extractVideoThumbnail, input, options);
}

/** 워드클라우드 생성 */
function createWordCloud(input, options) {
	return request(OPS.createWordCloud, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		videoToMp3: bind(videoToMp3),
		extractVideoThumbnail: bind(extractVideoThumbnail),
		createWordCloud: bind(createWordCloud),
	};
}

module.exports = videoToMp3;
module.exports.default = videoToMp3;
Object.assign(module.exports, { videoToMp3, extractVideoThumbnail, createWordCloud, createClient, ApickError });
