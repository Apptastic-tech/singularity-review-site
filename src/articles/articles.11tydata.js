// Defaults applied to every article in src/articles.
const authorSlug = (s) =>
  String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
// A named author is any `author` value other than the house name (site.defaultAuthor).
const isPerson = (data) => Boolean(data.author) && data.author !== data.site.defaultAuthor;
// URL: /articles/<slug>/ where <slug> is the filename without the YYYY-MM-DD- prefix.
export default {
  layout: "layouts/article.njk",
  ogType: "article",
  eleventyComputed: {
    permalink: (data) =>
      data.draft ? false : `/articles/${data.page.fileSlug.replace(/^\d{4}-\d{2}-\d{2}-/, "")}/`,
    author: (data) => data.author || data.site.defaultAuthor,
    authorUrl: (data) => (isPerson(data) ? `/authors/${authorSlug(data.author)}/` : ""),
    // Name and link shown in the byline. House articles (author: Singularity Review) are signed by the editor.
    // data.author itself is left unchanged because sections and feeds use it.
    bylineName: (data) => (isPerson(data) ? data.author : data.site.editor.name),
    bylineUrl: (data) => (isPerson(data) ? `/authors/${authorSlug(data.author)}/` : data.site.editor.url),
  },
};
