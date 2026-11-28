const env = process.env.NODE_ENV;

module.exports = {
  plugins: [
    'babel-plugin-dev-expression',
    [
      'transform-define',
      {
        'process.env.NODE_ENV': env,
      },
    ],
  ],
  presets: [
    [
      '@babel/preset-env',
      {
        modules: false,
        /*
         * Pinned to a Baseline year rather than "widely available" so the build output does not
         * change whenever the browserslist database updates. These browsers support object
         * rest/spread and class fields natively, so Babel inlines no helpers into the output.
         */
        targets: {
          browsers: 'baseline 2022',
        },
      },
    ],
    // Compile JSX spread props to native object spread instead of an inlined `_extends` helper.
    ['@babel/preset-react', { useSpread: true }],
    '@babel/preset-typescript',
  ],
  env: {
    commonjs: {
      plugins: [
        [
          '@babel/plugin-transform-modules-commonjs',
          {
            loose: false,
          },
        ],
      ],
    },
  },
};
