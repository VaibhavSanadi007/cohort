export default [
  {
    files: ["**/*.js"], //only checks js files in back directory
    rules:{
      semi: "error", //force semicolons
      "no-unused-vars": "warn",
    },
  },
];