const env = process.env.NODE_ENV;

const plugins = [
  'babel-plugin-dev-expression',
  // Compile object spread to Object.assign. Otherwise Babel adds its own helper functions to every file
  // that spreads an object, which makes bundles larger and charts slower.
  // preset-env includes this plugin too, but does not let us set useBuiltIns on it.
  ['@babel/plugin-transform-object-rest-spread', { useBuiltIns: true }],
];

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
