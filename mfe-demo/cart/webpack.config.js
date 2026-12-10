// REMOTE: builds its own app AND publishes ./CartButton through remoteEntry.js.
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const deps = require('../package.json').dependencies;

module.exports = {
  mode: 'development',
  entry: path.resolve(__dirname, 'src/index.js'),
  output: { path: path.resolve(__dirname, 'dist'), publicPath: 'auto', clean: true },
  devServer: { port: 3001, headers: { 'Access-Control-Allow-Origin': '*' } },
  module: { rules: [{ test: /\.jsx?$/, exclude: /node_modules/, loader: 'babel-loader',
    options: { presets: [['@babel/preset-react', { runtime: 'automatic' }]] } }] },
  resolve: { extensions: ['.js', '.jsx'] },
  plugins: [
    new ModuleFederationPlugin({
      name: 'cart',                    // global container name the host refers to
      filename: 'remoteEntry.js',      // the manifest/entry file the host downloads
      exposes: { './CartButton': './cart/src/CartButton' },
      shared: {                        // one React for the whole page, or hooks break
        react: { singleton: true, requiredVersion: deps.react },
        'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
      },
    }),
    new HtmlWebpackPlugin({ templateContent: '<div id="root"></div>' }),
  ],
};
