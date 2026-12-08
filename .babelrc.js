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
        targets: {
          browsers: 'supports es6-module',
        },
      },
    ],
    '@babel/preset-react',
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
