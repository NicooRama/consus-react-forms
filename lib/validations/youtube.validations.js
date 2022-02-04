"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.youtubeRegexValidation = exports.youtubeNormalizeUrl = void 0;
var youtubeNormalizeUrl = function (url) { return url.replace("watch?v=", "embed/"); };
exports.youtubeNormalizeUrl = youtubeNormalizeUrl;
exports.youtubeRegexValidation = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})(?:\S+)?$/;
//# sourceMappingURL=youtube.validations.js.map