import path from "node:path";
import { HtmlBasePlugin } from "@11ty/eleventy";
import Image from "@11ty/eleventy-img";

const IMAGE_SRC_DIR = "src/assets/images";
const IMAGE_OUT_DIR = "_site/assets/img/";
const IMAGE_URL_PATH = "/assets/img/";

const FONT_FILES = {
  "node_modules/@fontsource/poppins/files": [
    "poppins-latin-400-normal.woff2",
    "poppins-latin-ext-400-normal.woff2",
    "poppins-latin-600-normal.woff2",
    "poppins-latin-ext-600-normal.woff2",
    "poppins-latin-600-italic.woff2",
    "poppins-latin-ext-600-italic.woff2",
  ],
  "node_modules/@fontsource-variable/nunito-sans/files": [
    "nunito-sans-latin-wght-normal.woff2",
    "nunito-sans-latin-ext-wght-normal.woff2",
    "nunito-sans-latin-wght-italic.woff2",
    "nunito-sans-latin-ext-wght-italic.woff2",
  ],
};

/** Společné nastavení optimalizace pro všechny obrázky. */
function processImage(src, widths, formats) {
  return Image(path.join(IMAGE_SRC_DIR, src), {
    widths,
    formats,
    outputDir: IMAGE_OUT_DIR,
    urlPath: IMAGE_URL_PATH,
    sharpAvifOptions: { quality: 55 },
    sharpWebpOptions: { quality: 78 },
    sharpJpegOptions: { quality: 80, mozjpeg: true, progressive: true },
    sharpPngOptions: { compressionLevel: 9 },
  });
}

/** Obrázky s průhledností potřebují PNG fallback, fotky JPEG. */
function fallbackFormat(src) {
  return src.endsWith(".png") ? "png" : "jpeg";
}

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // CSS se skládá ze src/styles/*.css do jednoho souboru (src/assets/main-css.11ty.js).
  eleventyConfig.addWatchTarget("src/styles/");
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/icons": "assets/icons" });
  for (const [dir, files] of Object.entries(FONT_FILES)) {
    for (const file of files) {
      eleventyConfig.addPassthroughCopy({ [`${dir}/${file}`]: `assets/fonts/${file}` });
    }
  }

  /**
   * Responzivní <picture> s AVIF/WebP a fallbackem.
   * {% image "hero.jpg", "Popis", "100vw", { widths: [640, 1280], loading: "eager" } %}
   */
  eleventyConfig.addAsyncShortcode("image", async (src, alt, sizes, options = {}) => {
    const {
      widths = [480, 960, 1440],
      loading = "lazy",
      fetchpriority,
      class: className,
    } = options;
    const metadata = await processImage(src, widths, ["avif", "webp", fallbackFormat(src)]);
    const attributes = { alt, sizes, loading, decoding: "async" };
    if (className) attributes.class = className;
    if (fetchpriority) attributes.fetchpriority = fetchpriority;
    return Image.generateHTML(metadata, attributes);
  });

  /** Meta značky obrázku pro sdílení na sociálních sítích (og:image, twitter:image). */
  eleventyConfig.addAsyncShortcode("socialImageMeta", async (src, siteUrl) => {
    const [image] = (await processImage(src, [1200], ["jpeg"])).jpeg;
    const url = new URL(image.url.replace(/^\//, ""), `${siteUrl}/`).href;
    return [
      `<meta property="og:image" content="${url}">`,
      `<meta property="og:image:width" content="${image.width}">`,
      `<meta property="og:image:height" content="${image.height}">`,
      `<meta name="twitter:image" content="${url}">`,
    ].join("\n  ");
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html", "11ty.js"],
  };
}
