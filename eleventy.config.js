module.exports = function (eleventyConfig) {
  // Statik dosyaları _site klasörüne kopyala
  eleventyConfig.addPassthroughCopy({
    "assets/css/modern.css": "assets/css/modern.css",
    "assets/js/modern.js": "assets/js/modern.js",
    "assets/img": "assets/img",
    "files": "files",
    "favicon.ico": "favicon.ico"
  });

  // CSS ve JS değişikliklerinde geliştirme sunucusunu yenile
  eleventyConfig.addWatchTarget("./assets/css/modern.css");
  eleventyConfig.addWatchTarget("./assets/js/modern.js");

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    templateFormats: ["njk", "html", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
