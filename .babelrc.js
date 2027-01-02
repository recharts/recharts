const env = process.env.NODE_ENV;

const plugins = [
  'babel-plugin-dev-expression',
  // Compile object spread to Object.assign. Otherwise Babel adds its own helper functions to every file
  // that spreads an object, which makes bundles larger and charts slower.
  // preset-env includes this plugin too, but does not let us set useBuiltIns on it.
  ['@babel/plugin-transform-object-rest-spread', { useBuiltIns: true }],
];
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
  assumptions: {
    // Object.assign assigns properties, while the spec says that object spread defines them.
    // The difference shows only when an object literal has a getter or a setter before the spread,
    // or when the spread object has a key named __proto__. Do not write such spreads in src.
    setSpreadProperties: true,
  },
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
    // The same for spread props in JSX
    ['@babel/preset-react', { useBuiltIns: true }],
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
