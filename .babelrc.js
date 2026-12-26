const env = process.env.NODE_ENV;

const plugins = ['babel-plugin-dev-expression'];
const runtimeHelpers = ['@babel/plugin-transform-runtime', { version: '^7.26.10' }];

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
        // Apply targeted engine fixes instead of lowering entire syntax groups in published modules.
        bugfixes: env === 'es6' || env === 'commonjs',
        targets: {
          browsers: 'supports es6-module',
        },
      },
    ],
    '@babel/preset-react',
    '@babel/preset-typescript',
  ],
  env: {
    // Share helpers in the published modules without narrowing browser support.
    // Other Babel users, such as the source bundle reporter, manage their own helpers.
    es6: {
      plugins: [runtimeHelpers],
    },
    commonjs: {
      plugins: [
        runtimeHelpers,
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
