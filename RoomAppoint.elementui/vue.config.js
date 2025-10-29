const { defineConfig } = require('@vue/cli-service')
const webpack = require('webpack'); //导入 webpack 模块

module.exports = {
  transpileDependencies: true,
  lintOnSave: false,
  //在模块中加入
  configureWebpack: {
    plugins: [
      new webpack.ProvidePlugin({
        'window.Quill': 'quill/dist/quill.js',
        'Quill': 'quill/dist/quill.js'
      })
    ],
  },
}
