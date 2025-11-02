const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // 模式：开发模式，可以加快构建速度并提供更好的调试信息
  mode: 'development', 

  // 入口文件：指定 React 应用的起点
  entry: path.resolve(__dirname, 'src/index.tsx'), 

  // 输出配置：指定打包后的文件放在哪里
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js', // 打包后的文件名
    clean: true, // 每次构建前清空 dist 文件夹
  },

  // 模块处理：配置各种 Loader 来处理不同类型的文件
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, // 匹配 .js 和 .jsx 文件
        exclude: /node_modules/, // 排除 node_modules 目录
        use: {
          loader: 'babel-loader', // 使用 babel-loader 进行转译
        },
      },
      // 可以在这里添加处理 CSS、图片等文件的 Loader
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      // === 新增的 TS/TSX 规则 ===
      {
        test: /\.(ts|tsx)$/, 
        exclude: /node_modules/,
        use: 'ts-loader', // 使用 ts-loader
      },
    ],
  },

  // 解析：允许在导入时省略 .js 和 .jsx 扩展名
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
  },

  // 插件：执行更广泛的任务，如生成 HTML 文件
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'public/index.html'), // 模板 HTML 文件路径
      filename: 'index.html', // 输出到 dist 目录的文件名
    }),
  ],

  // 开发服务器配置
  devServer: {
    static: path.resolve(__dirname, 'dist'), // 服务器从 dist 文件夹提供文件
    compress: true,
    port: 3000,
    open: true, // 启动后自动打开浏览器
  },
  stats: 'none'
};