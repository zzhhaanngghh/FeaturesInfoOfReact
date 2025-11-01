import { useState, useEffect, useCallback, useMemo, memo, useRef } from 'react'
import { 
  Box, Typography, Button, Card, CardContent, Grid, 
  List, ListItem, ListItemText, Slider, Divider,
  Paper, Tooltip, Chip
} from '@mui/material'
import { Zap, Clock, Refresh, Code, Layers, CheckCircle } from '@mui/icons-material'

// 模拟大型列表项组件
const ListItemComponent = memo(({ item, index }) => {
  // 模拟一个昂贵的渲染操作
  const expensiveOperation = () => {
    let result = 0
    for (let i = 0; i < 10000; i++) {
      result += i * Math.random()
    }
    return result
  }
  
  // 只在组件首次渲染或依赖项变化时执行昂贵操作
  const expensiveValue = useMemo(() => {
    console.log(`执行列表项 ${index} 的昂贵计算`)
    return expensiveOperation()
  }, [index])
  
  return (
    <ListItem sx={{ borderBottom: '1px solid #f0f0f0' }}>
      <ListItemText 
        primary={`列表项 ${index + 1}: ${item}`} 
        secondary={`计算结果: ${expensiveValue.toFixed(2)}`}
      />
    </ListItem>
  )
})

// 模拟计数器组件
const CounterComponent = memo(({ count, onIncrement }) => {
  console.log('计数器组件重新渲染')
  
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Typography variant="h6">计数: {count}</Typography>
      <Button variant="contained" onClick={onIncrement}>
        增加
      </Button>
    </Box>
  )
})

// 模拟详情组件
const DetailComponent = memo(({ data, onUpdate }) => {
  console.log('详情组件重新渲染')
  
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
          详情信息
        </Typography>
        <Typography paragraph>
          {data.text}
        </Typography>
        <Typography paragraph>
          数值: {data.value}
        </Typography>
        <Button variant="outlined" onClick={onUpdate}>
          更新详情
        </Button>
      </CardContent>
    </Card>
  )
})

// 虚拟列表组件（简化版）
const VirtualList = ({ items, itemHeight = 60, containerHeight = 400 }) => {
  const [scrollTop, setScrollTop] = useState(0)
  const containerRef = useRef(null)
  
  const handleScroll = useCallback((e) => {
    setScrollTop(e.target.scrollTop)
  }, [])
  
  // 计算可见的起始和结束索引
  const startIndex = Math.floor(scrollTop / itemHeight)
  const visibleCount = Math.ceil(containerHeight / itemHeight) + 1
  const endIndex = Math.min(startIndex + visibleCount, items.length)
  
  // 计算偏移量
  const offsetY = startIndex * itemHeight
  
  // 只渲染可见的项
  const visibleItems = useMemo(() => {
    return items.slice(startIndex, endIndex).map((item, index) => (
      <ListItemComponent 
        key={startIndex + index} 
        item={item} 
        index={startIndex + index} 
      />
    ))
  }, [items, startIndex, endIndex])
  
  return (
    <Box
      ref={containerRef}
      sx={{ 
        height: containerHeight, 
        overflow: 'auto',
        border: '1px solid #e0e0e0',
        borderRadius: 1,
        position: 'relative'
      }}
      onScroll={handleScroll}
    >
      <Box sx={{ height: items.length * itemHeight, position: 'relative' }}>
        <Box sx={{ transform: `translateY(${offsetY}px)`, position: 'absolute', width: '100%' }}>
          {visibleItems}
        </Box>
      </Box>
    </Box>
  )
}

const PerformanceDemo = () => {
  // 基础状态
  const [count, setCount] = useState(0)
  const [data, setData] = useState({
    text: '初始详情文本',
    value: 100
  })
  
  // 列表数据
  const [listItems, setListItems] = useState([])
  const [listSize, setListSize] = useState(100)
  
  // 计时状态
  const [startTime, setStartTime] = useState(0)
  const [renderTime, setRenderTime] = useState(0)
  
  // 生成列表数据
  useEffect(() => {
    const items = []
    for (let i = 0; i < listSize; i++) {
      items.push(`项目内容 ${i + 1}`)
    }
    setListItems(items)
  }, [listSize])
  
  // 模拟渲染计时
  useEffect(() => {
    setStartTime(performance.now())
    
    return () => {
      const endTime = performance.now()
      setRenderTime(endTime - startTime)
    }
  }, [count, data, listSize])
  
  // 使用 useCallback 缓存函数引用
  const handleIncrement = useCallback(() => {
    setCount(prevCount => prevCount + 1)
  }, [])
  
  // 使用 useCallback 缓存更新详情的函数
  const handleUpdateDetail = useCallback(() => {
    setData(prev => ({
      ...prev,
      text: `更新后的详情 - ${new Date().toLocaleTimeString()}`,
      value: prev.value + 10
    }))
  }, [])
  
  // 使用 useMemo 缓存计算结果
  const expensiveCalculation = useMemo(() => {
    console.log('执行昂贵计算')
    let result = 0
    for (let i = 0; i < 1000000; i++) {
      result += Math.sin(i) * Math.cos(i)
    }
    return result
  }, []) // 空依赖数组，只计算一次
  
  return (
    <Box>
      <Typography variant="h3" component="h1" sx={{ mb: 6, fontWeight: 'bold' }}>
        React 性能优化
      </Typography>
      
      <Typography paragraph sx={{ fontSize: '1.1rem', mb: 6 }}>
        React 应用的性能优化对于提供流畅的用户体验至关重要。
        以下是几种常用的性能优化技术和最佳实践的演示。
      </Typography>
      
      {/* 渲染计时信息 */}
      <Paper elevation={2} sx={{ p: 3, mb: 6, bgcolor: '#e3f2fd' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Clock sx={{ color: '#1976d2' }} />
          <Typography variant="subtitle1">
            渲染时间: {renderTime.toFixed(2)} ms
          </Typography>
        </Box>
      </Paper>
      
      <Grid container spacing={4}>
        {/* React.memo 和 useCallback 示例 */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Refresh sx={{ color: '#667eea', mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                  React.memo & useCallback
                </Typography>
              </Box>
              
              <Typography paragraph sx={{ mb: 4 }}>
                使用 React.memo 避免不必要的组件重新渲染，使用 useCallback 缓存函数引用。
                观察控制台，看看组件何时重新渲染。
              </Typography>
              
              <CounterComponent count={count} onIncrement={handleIncrement} />
              
              <DetailComponent data={data} onUpdate={handleUpdateDetail} />
              
              <Button 
                variant="contained" 
                onClick={() => setCount(count + 1)}
                sx={{ mt: 2 }}
              >
                只更新计数（不使用 useCallback）
              </Button>
            </CardContent>
          </Card>
        </Grid>
        
        {/* useMemo 示例 */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Zap sx={{ color: '#764ba2', mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                  useMemo 优化
                </Typography>
              </Box>
              
              <Typography paragraph sx={{ mb: 4 }}>
                使用 useMemo 缓存昂贵计算的结果，避免在每次渲染时重复计算。
                打开控制台查看计算日志。
              </Typography>
              
              <Typography paragraph>
                计算结果: {expensiveCalculation.toFixed(2)}
              </Typography>
              
              <Button 
                variant="outlined" 
                onClick={handleIncrement}
              >
                更新计数（不会触发重新计算）
              </Button>
              
              <Paper elevation={1} sx={{ p: 2, mt: 3, bgcolor: '#f0f4ff' }}>
                <Typography variant="subtitle2">
                  注意: 即使组件重新渲染，useMemo 缓存的计算结果也不会重新计算，
                  因为它的依赖项数组为空。
                </Typography>
              </Paper>
            </CardContent>
          </Card>
        </Grid>
        
        {/* 虚拟列表示例 */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Layers sx={{ color: '#f59e0b', mr: 2 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                  虚拟列表优化
                </Typography>
              </Box>
              
              <Typography paragraph sx={{ mb: 4 }}>
                虚拟列表技术用于高效渲染大型列表，只渲染当前可见区域的项目，大大提升性能。
                调整列表大小，体验虚拟滚动的效果。
              </Typography>
              
              <Box sx={{ mb: 4 }}>
                <Typography paragraph>列表大小: {listSize}</Typography>
                <Slider
                  min={10}
                  max={1000}
                  step={10}
                  value={listSize}
                  onChange={(_, value) => setListSize(value)}
                  marks
                  valueLabelDisplay="auto"
                />
              </Box>
              
              <Typography paragraph sx={{ mb: 2 }}>
                虚拟列表（可滚动）:
              </Typography>
              <VirtualList items={listItems} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      <Divider sx={{ my: 6 }} />
      
      {/* 性能优化最佳实践 */}
      <Card>
        <CardContent>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 4 }}>
            React 性能优化最佳实践
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>使用 React.memo、useMemo 和 useCallback</strong> 避免不必要的重新渲染
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>合理使用 key 属性</strong> 在列表渲染中，避免使用索引作为 key
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>使用虚拟列表</strong> 处理大型数据集，只渲染可见项
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>代码分割和懒加载</strong> 使用 React.lazy() 和 Suspense
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>避免在渲染期间执行昂贵操作</strong> 移至 useEffect 或使用 useMemo
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>优化 Context 使用</strong> 拆分多个 Context，使用 useMemo 缓存值
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>使用 Production 构建</strong> 启用代码压缩和优化
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>使用性能分析工具</strong> React DevTools Profiler 识别性能瓶颈
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}

export default PerformanceDemo