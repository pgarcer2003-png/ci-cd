export default [
    {
        ignores: ["node_modules/**", ".idea/**", "coverage/**"],
    },
    {
        files: ["**/*.js"],
        rules: {
            "no-unused-vars": "error",
            "no-undef": "error",
        },
    },
];