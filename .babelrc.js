const env = process.env.NODE_ENV;

const plugins = ['babel-plugin-dev-expression'];

if (env !== 'es6' && env !== 'commonjs') {
  plugins.push([
    'transform-define',
    {
      'process.env.NODE_ENV': env,
    },
  ]);
}

module.exports = {
  plugins,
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
