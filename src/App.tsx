import React, { useState } from 'react';

// 定义 Props 接口
interface AppProps {
  initialCount?: number;
}

// 使用 React.FC 或直接在函数参数中指定类型
// React.FC<AppProps> 是一种更明确的写法
const App: React.FC<AppProps> = ({ initialCount = 0 }) => { 
  const [count, setCount] = useState(initialCount);

  return (
    <div>
      <h1>基于 Webpack 的 React TSX 项目</h1>
      <p>当前计数: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        点击我 (+1)
      </button>
    </div>
  );
};

export default App;