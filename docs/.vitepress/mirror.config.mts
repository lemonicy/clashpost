/**
 * 镜像站配置
 *
 * 这个文件是整个站点所有“对外绝对地址”的唯一来源。
 * 搭建 / 迁移镜像站时，只需要改这里，然后重新构建即可，无需改动任何页面内容。
 *
 * ASSET_HOST
 *   图片、视频、安装包、附件等静态资源所在域名（原站为 https://static.clashpost.com）。
 *   页面上形如 @assets/p/1001/xxx.jpg 的占位符、以及组件里的 /p/... 相对路径都会拼接这个域名。
 *
 * CANONICAL_HOST
 *   站点的对外域名，用于 <link rel="canonical">、sitemap 的 hostname 和 robots.txt 里的 Sitemap 地址。
 *   默认指向原站 https://clashpost.com（即把 SEO 权重让给原站）。
 *   如果镜像站希望自成一站、不与原站重复收录冲突，把它改成自己的域名即可。
 *
 * ASSET_TOKEN
 *   markdown 内容中代表 ASSET_HOST 的占位符前缀，由 docs/.vitepress/markdown.mts 在构建时替换。
 *   写内容时统一用 `@assets/...`，不要直接写资源域名。
 */
export const ASSET_HOST = "https://static.coc.ksroido.art";
export const CANONICAL_HOST = "https://clashpost.com";
export const ASSET_TOKEN = "@assets";

/**
 * robots.txt 里用于代表 CANONICAL_HOST 的占位符，构建结束时替换为实际域名
 * （docs/public/robots.txt 写的是 `@canonical/sitemap.xml`）。
 */
export const CANONICAL_TOKEN = "@canonical";
