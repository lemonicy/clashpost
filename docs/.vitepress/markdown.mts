import type MarkdownIt from "markdown-it";
import { ASSET_HOST, ASSET_TOKEN } from "./mirror.config.mts";

/**
 * markdown-it 插件：把页面内容里的 `@assets/` 占位符替换为 mirror.config.mts 中的 ASSET_HOST。
 *
 * 在 markdown 解析（inline/tokenize）之前对整个页面的源码做一次纯文本替换，
 * 因此无论是 ![](…) 、<img src="…"> 还是 <a href="…"> 里的写法都会生效。
 */
export function assetHostPlugin(md: MarkdownIt) {
    md.core.ruler.before("normalize", "cp-asset-host", (state) => {
        if (state.src.includes(ASSET_TOKEN)) {
            state.src = state.src.replaceAll(ASSET_TOKEN, ASSET_HOST);
        }
    });
}
