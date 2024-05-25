module.exports = {
  plugins: [
    require("tailwindcss"),
    require("autoprefixer"),

    require("cssnano")({ preset: "default" }), // CSS minification
    require("@fullhuman/postcss-purgecss")({
      content: ["./src/**/*.html"],
    }),
  ],
};
