export default function (eleventyConfig) {
  for (const path of ["src/css", "src/js", "src/assets", "src/favicon.ico", "src/favicon.svg","src/CNAME", "src/robots.txt"]) {
    eleventyConfig.addPassthroughCopy(path);
  }
  eleventyConfig.addGlobalData("year", new Date().getFullYear());
  eleventyConfig.addFilter("isoDate", (d) => d.toISOString().slice(0, 10));
  eleventyConfig.addFilter("longDate", (d) =>
    d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })
  );

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}
