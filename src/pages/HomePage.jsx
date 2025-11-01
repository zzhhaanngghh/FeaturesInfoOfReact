import { useState, useEffect } from 'react'
import { 
  Box, Typography, Card, CardContent, Grid, useMediaQuery, 
  useTheme, CircularProgress, Fade
} from '@mui/material'
import { Code, Settings, Refresh, CheckCircle, Info, ArrowRight } from '@mui/icons-material'
import { Link } from 'react-router-dom'

const HomePage = () => {
  const [isLoaded, setIsLoaded] = useState(false)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const isMedium = useMediaQuery(theme.breakpoints.down('md'))

  useEffect(() => {
    // 模拟加载效果
    const timer = setTimeout(() => setIsLoaded(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const features = [
    {
      title: 'React 特性',
      description: '了解React的核心概念和最新特性，包括JSX、组件、props、state等',
      icon: <Code sx={{ fontSize: 32, color: '#61dafb' }} />,
      path: '/features',
      color: 'primary'
    },
    {
      title: 'Hooks 演示',
      description: '探索React Hooks的强大功能，如useState、useEffect、useCallback等',
      icon: <Info sx={{ fontSize: 32, color: '#00d46a' }} />,
      path: '/hooks',
      color: 'success'
    },
    {
      title: 'Context API',
      description: '使用Context API实现跨组件状态管理，避免props drilling',
      icon: <ArrowRight sx={{ fontSize: 32, color: '#f59e0b' }} />,
      path: '/context',
      color: 'warning'
    },
    {
      title: '性能优化',
      description: '学习React应用性能优化技巧，包括memo、useMemo、虚拟列表等',
      icon: <Settings sx={{ fontSize: 32, color: '#ef4444' }} />,
      path: '/performance',
      color: 'error'
    }
  ]

  const latestFeatures = [
    {
      name: 'React 19 新特性',
      description: '自动批处理、服务器组件集成、Actions等'
    },
    {
      name: '并发渲染',
      description: '时间切片、Suspense、优先级调度'
    },
    {
      name: '自动化测试',
      description: 'Jest、React Testing Library最佳实践'
    },
    {
      name: 'TypeScript 支持',
      description: '类型安全的React开发体验'
    }
  ]

  if (!isLoaded) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress size={80} color="primary" />
      </Box>
    )
  }

  return (
    <Fade in={isLoaded} timeout={1000}>
      <Box>
        {/* 英雄区域 */}
        <Box 
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            py: { xs: 8, md: 12 },
            px: 2,
            borderRadius: 4,
            mb: 8,
            textAlign: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}
        >
          <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 4 }}>
            React 现代架构特性展示
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 800, mx: 'auto', opacity: 0.9 }}>
            探索React最新技术栈和架构模式，从基础概念到高级特性，打造高性能响应式应用
          </Typography>
          <Box sx={{ mt: 6 }}>
            <Link to="/features" style={{ textDecoration: 'none' }}>
              <Box 
                sx={{
                  display: 'inline-block',
                  bgcolor: 'white',
                  color: '#667eea',
                  px: 4,
                  py: 2,
                  borderRadius: 2,
                  fontWeight: 'bold',
                  '&:hover': {
                    bgcolor: '#f0f0f0',
                    transition: 'all 0.3s ease'
                  }
                }}
              >
                开始探索
              </Box>
            </Link>
          </Box>
        </Box>

        {/* 特性卡片 */}
        <Typography variant="h4" component="h2" sx={{ mb: 6, fontWeight: 'bold', textAlign: 'center' }}>
          探索 React 技术栈
        </Typography>
        
        <Grid container spacing={isMobile ? 2 : 4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Link to={feature.path} style={{ textDecoration: 'none' }}>
                <Card 
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 15px 30px rgba(0,0,0,0.1)'
                    },
                    borderRadius: 3
                  }}
                >
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" component="h3" sx={{ mb: 2, textAlign: 'center', fontWeight: 'bold' }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>

        {/* 最新特性 */}
        <Box sx={{ mt: 12, py: 8, bgcolor: '#f9fafb', borderRadius: 4 }}>
          <Typography variant="h4" component="h2" sx={{ mb: 6, fontWeight: 'bold', textAlign: 'center' }}>
            React 最新特性
          </Typography>
          
          <Grid container spacing={4} sx={{ maxWidth: 1000, mx: 'auto' }}>
            {latestFeatures.map((feature, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  p: 3,
                  bgcolor: 'white',
                  borderRadius: 2,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                }}>
                  <CheckCircle sx={{ color: '#10b981', mr: 3, mt: 0.5 }} />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                      {feature.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Fade>
  )
}

export default HomePage