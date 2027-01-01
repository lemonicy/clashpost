import { defineConfig, HeadConfig } from "vitepress";
import { resolve, join } from 'node:path'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { ASSET_HOST, CANONICAL_HOST, CANONICAL_TOKEN } from "./mirror.config.mts";
import { assetHostPlugin } from "./markdown.mts";

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "部落驿站",
    description: "部落冲突玩家的必备助手，coc 的中文百科全书。",
    lang: "zh-Hans-CN",
    cleanUrls: true,
    ignoreDeadLinks: true,
    head: [
        ["meta", { name: "format-detection", content: "telephone=no"}],
        ["link", { rel: "icon", href: `${ASSET_HOST}/favicon.ico` }],
        ["link", { rel: "icon", href: `${ASSET_HOST}/favicon.svg`, type: "image/svg+xml" }],
        ["link", { rel: "apple-touch-icon", href: `${ASSET_HOST}/apple-touch-icon.png`}],
        ["link", { rel: "manifest", href: `${ASSET_HOST}/manifest.webmanifest`}],
        ['script', { defer: "", src: `${ASSET_HOST}/global/very-old-browser-check-v11.min.js`}],
    ],
    transformHead: ({ pageData }) => {
        const head: HeadConfig[] = [];
        if (pageData.frontmatter.robots) {
            head.push(["meta", { name: "robots", content: pageData.frontmatter.robots }]);
        }
        const canonical = pageData.frontmatter.canonical;
        if (canonical === "/") {
            head.push(["link", { rel: "canonical", content: CANONICAL_HOST }]);
        } else {
            head.push(["link", { rel: "canonical", content: CANONICAL_HOST + canonical }]);
        }
        return head;
    },
    markdown: {
        math: true,
        image: {
            lazyLoad: true
        },
        externalLinks: {
            target: "_blank",
            rel: "noopener noreferrer"
        },
        config: (md) => {
            md.use(assetHostPlugin);
        }
    },
    sitemap: {
        hostname: CANONICAL_HOST,
        transformItems: (items) => {
            const excludedUrls = [
                "/faq",
                "/settings",
                "p/260",
                "p/1828",
            ]
            const filteredItems = items.filter(item => {
                const itemUrl = item.url;
                const notExcluded = !excludedUrls.includes(itemUrl);
                const notPostCollection = !itemUrl.match(/(p\/category|p\/author|p\/page)/g);
                return notExcluded && notPostCollection;
            });
            return filteredItems;
        }
    },
    // robots.txt 是静态文件，构建时把其中的 @canonical 占位符替换为 CANONICAL_HOST
    buildEnd: (siteConfig) => {
        const robotsFile = join(siteConfig.outDir, "robots.txt");
        if (existsSync(robotsFile)) {
            const content = readFileSync(robotsFile, "utf-8");
            if (content.includes(CANONICAL_TOKEN)) {
                writeFileSync(robotsFile, content.replaceAll(CANONICAL_TOKEN, CANONICAL_HOST), "utf-8");
            }
        }
    },
    vite: {
        build: {
            target: ["es2020", "chrome71", "edge79", "firefox75", "safari13"]
        },
        resolve: {
            alias: {
                "@": resolve(import.meta.dirname, "./theme"),
                "#": resolve(import.meta.dirname, "../.."),
                "@cfg": resolve(import.meta.dirname, ".")
            }
        }
    }
});
