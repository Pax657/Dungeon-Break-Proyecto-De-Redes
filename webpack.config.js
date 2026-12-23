import path from 'path';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import CopyWebpackPlugin from'copy-webpack-plugin';

export default {
  // Application entry point
  entry: './src/client/index.js',

  // Where the generated bundle is saved
  output: {
    path: path.resolve(import.meta.dirname, 'dist'),
    filename: 'bundle.js',
    clean: true // Cleans the 'dist' folder before each build
  },

  module: {
    rules: [
      {
        test: /\.js$/,
        include: path.resolve(import.meta.dirname, 'src/client'),
        type: 'javascript/auto',
        resolve: {fullySpecified: false}
      }
    ]
  },

  // Generates the HTML from the template and injects the bundle
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
      filename: 'index.html'
    }),
    // Copies the assets (audio, images...) to dist/assets
    new CopyWebpackPlugin({
      patterns: [{ from: 'public/assets', to: 'assets' }]
    })
  ],

   // Development server with live reload
  devServer: {
    static: {
      directory: path.join(import.meta.dirname, 'dist')
    },
    compress: true,
    port: 3000,
    open: true, // Opens the browser automatically
    hot: true,
    // Reenvía las peticiones /api al servidor Express
    proxy: [
      {
        context: ['/api'],
        target: 'http://localhost:8000'
      }
    ]
  },

  // Use polling to detect changes (virtualized environments don't emit file events)
  watchOptions: {
    poll: 1000,
    ignored: /node_modules/
  },

  // Phaser exceeds the recommended size limit; hide that warning
  performance: { hints: false },

  mode: 'development'
};
