import React from 'react';
import ReactDOM from 'react-dom/client'; // 使用 React 18 的新 API
import App from './App';

// 获取根 DOM 元素
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement!);

// 渲染 App 组件
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);