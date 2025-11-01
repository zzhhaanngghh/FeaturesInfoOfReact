import { useState, useEffect, useCallback, useMemo, useRef, useReducer } from 'react'
import { 
  Box, Typography, Button, Card, CardContent, Grid, 
  TextField, Slider, Switch, Paper, Divider, Chip
} from '@mui/material'
import { Code, Settings, Info, Refresh } from '@mui/icons-material'

const HooksDemo = () => {
  // useState 示例
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [darkMode, setDarkMode] = useState(false)
  
  // useRef 示例
  const countRef = useRef(0)
  const inputRef = useRef(null)
  
  // useEffect 示例
  useEffect(() => {
    document.title = `计数: ${count}`
    
    // 清理函数
    return () => {
      // 组件卸载时执行清理
    }
  }, [count]) // 依赖项数组
  
  // useCallback 示例
  const handleIncrement = useCallback(() => {
    setCount(prevCount => prevCount + 1)
    countRef.current += 1
  }, []) // 空依赖数组，表示函数不会重新创建
  
  // useMemo 示例
  const expensiveCalculation = useMemo(() => {
    console.log('执行昂贵计算...')
    return count * 2
  }, [count]) // 仅当 count 变化时重新计算
  
  // useReducer 示例
  const initialState = { count: 0 }
  function reducer(state, action) {
    switch (action.type) {
      case 'increment':
        return { count: state.count + 1 }
      case 'decrement':
        return { count: state.count - 1 }
      case 'reset':
        return initialState
      default:
        throw new Error()
    }
  }
  const [state, dispatch] = useReducer(reducer, initialState)
  
  // 自定义Hook示例 (内部实现，不导出)
  function useCounter(initialValue = 0) {
    const [value, setValue] = useState(initialValue)
    
    const increment = useCallback(() => setValue(v => v + 1), [])
    const decrement = useCallback(() => setValue(v => v - 1), [])
    const reset = useCallback(() => setValue(initialValue), [initialValue])
    
    return { value, increment, decrement, reset }
  }
  
  const { value: customCount, increment: incrementCustom, reset: resetCustom } = useCounter(10)
  
  // 模拟数据获取的Hook使用示例
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  
  const fetchData = useCallback(() => {
    setLoading(true)
    // 模拟API请求
    setTimeout(() => {
      setData(`模拟数据 - ${new Date().toLocaleTimeString()}`)
      setLoading(false)
    }, 1000)
  }, [])
  
  useEffect(() => {
    fetchData()
  }, [fetchData])
  
  return (
    <Box>
      <Typography variant="h3" component="h1" sx={{ mb: 6, fontWeight: 'bold' }}>
        React Hooks 演示
      </Typography>
      
      <Typography paragraph sx={{ fontSize: '1.1rem', mb: 6 }}>
        React Hooks 允许你在不编写 class 的情况下使用 state 以及其他的 React 特性。
        下面是各种常用 Hooks 的实际使用示例。
      </Typography>
      
      <Grid container spacing={4}>
        {/* useState Hook */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Code sx={{ color: '#61dafb', mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                  useState
                </Typography>
              </Box>
              
              <Typography paragraph>
                useState 是一个让你在函数组件中添加状态的 Hook。
              </Typography>
              
              <Box sx={{ mb: 4 }}>
                <Typography paragraph>计数: {count}</Typography>
                <Button 
                  variant="contained" 
                  onClick={handleIncrement}
                  sx={{ mr: 2 }}
                >
                  增加计数
                </Button>
                <Button 
                  variant="outlined" 
                  onClick={() => setCount(0)}
                >
                  重置计数
                </Button>
              </Box>
              
              <Box sx={{ mb: 4 }}>
                <Typography paragraph>输入你的名字:</Typography>
                <TextField
                  fullWidth
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="请输入名字"
                  variant="outlined"
                  inputRef={inputRef}
                />
                {name && (
                  <Typography paragraph sx={{ mt: 2 }}>
                    你好, {name}!
                  </Typography>
                )}
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Typography sx={{ mr: 2 }}>深色模式</Typography>
                <Switch
                  checked={darkMode}
                  onChange={() => setDarkMode(!darkMode)}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* useEffect Hook */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Clock sx={{ color: '#00d46a', mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                  useEffect
                </Typography>
              </Box>
              
              <Typography paragraph>
                useEffect Hook 使你可以在函数组件中执行副作用操作（如数据获取、订阅或手动更改 DOM）。
              </Typography>
              
              <Paper elevation={2} sx={{ p: 3, mb: 4, bgcolor: '#f8f9fa' }}>
                <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'medium' }}>
                  示例: 数据获取
                </Typography>
                <Button 
                  variant="contained" 
                  color="info"
                  onClick={fetchData}
                  disabled={loading}
                  sx={{ mb: 2 }}
                >
                  {loading ? '加载中...' : '获取数据'}
                </Button>
                {data && (
                  <Typography paragraph>
                    数据: {data}
                  </Typography>
                )}
              </Paper>
              
              <Typography variant="body2" color="text.secondary">
                注意: 观察浏览器标签页标题的变化，它会随着计数的变化而更新。
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        {/* useMemo & useCallback Hooks */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Zap sx={{ color: '#f59e0b', mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                  useMemo & useCallback
                </Typography>
              </Box>
              
              <Typography paragraph>
                这两个 Hook 用于性能优化，避免不必要的重新计算和重新渲染。
              </Typography>
              
              <Box sx={{ mb: 4 }}>
                <Typography paragraph>计数: {count}</Typography>
                <Typography paragraph>
                  计算结果 (count * 2): {expensiveCalculation}
                </Typography>
                <Button 
                  variant="contained" 
                  onClick={handleIncrement}
                >
                  增加计数
                </Button>
              </Box>
              
              <Paper elevation={1} sx={{ p: 2, bgcolor: '#e3f2fd' }}>
                <Typography variant="subtitle2">
                  useMemo 缓存计算结果，仅当依赖项变化时重新计算。
                  useCallback 缓存函数实例，避免子组件不必要的重新渲染。
                </Typography>
              </Paper>
            </CardContent>
          </Card>
        </Grid>
        
        {/* useRef & useReducer Hooks */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Refresh sx={{ color: '#ef4444', mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                  useRef & useReducer
                </Typography>
              </Box>
              
              <Box sx={{ mb: 4 }}>
                <Typography paragraph>
                  useRef: 访问 DOM 或保持可变值
                </Typography>
                <Typography paragraph>
                  Ref 计数: {countRef.current} (不会触发重新渲染)
                </Typography>
                <Button 
                  variant="outlined" 
                  onClick={() => inputRef.current?.focus()}
                >
                  聚焦到输入框
                </Button>
              </Box>
              
              <Divider sx={{ my: 3 }} />
              
              <Box>
                <Typography paragraph>
                  useReducer: 复杂状态逻辑管理
                </Typography>
                <Typography paragraph>
                  Reducer 计数: {state.count}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button 
                    variant="contained" 
                    onClick={() => dispatch({ type: 'increment' })}
                  >
                    +
                  </Button>
                  <Button 
                    variant="contained" 
                    onClick={() => dispatch({ type: 'decrement' })}
                  >
                    -
                  </Button>
                  <Button 
                    variant="outlined" 
                    onClick={() => dispatch({ type: 'reset' })}
                  >
                    重置
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* 自定义 Hook 示例 */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 3 }}>
                自定义 Hook 示例
              </Typography>
              
              <Typography paragraph>
                自定义 Hook 允许你重用状态逻辑。下面是一个自定义计数器 Hook 的示例。
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
                <Typography variant="h6">
                  自定义计数器: {customCount}
                </Typography>
                <Button 
                  variant="contained" 
                  onClick={incrementCustom}
                >
                  增加
                </Button>
                <Button 
                  variant="outlined" 
                  onClick={resetCustom}
                >
                  重置
                </Button>
              </Box>
              
              <Box sx={{ bgcolor: '#f5f5f5', p: 3, borderRadius: 1, fontFamily: 'monospace' }}>
                <Typography variant="body2">
                  {`function useCounter(initialValue = 0) {
  const [value, setValue] = useState(initialValue)
  
  const increment = useCallback(() => setValue(v => v + 1), [])
  const decrement = useCallback(() => setValue(v => v - 1), [])
  const reset = useCallback(() => setValue(initialValue), [initialValue])
  
  return { value, increment, decrement, reset }
}`}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      <Box sx={{ mt: 8, p: 4, bgcolor: '#f9fafb', borderRadius: 4 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
          Hooks 使用规则
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          <Chip label="只在函数组件中调用 Hook" color="primary" />
          <Chip label="只在组件顶层调用 Hook" color="primary" />
          <Chip label="不要在循环、条件或嵌套函数中调用 Hook" color="warning" />
          <Chip label="自定义 Hook 必须以 'use' 开头" color="info" />
        </Box>
      </Box>
    </Box>
  )
}

export default HooksDemo