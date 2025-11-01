import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { 
  AppBar, Toolbar, Typography, Button, Box, Drawer, List, ListItem, 
  ListItemText, IconButton, useMediaQuery, useTheme
} from '@mui/material'
import { Menu, X, Home, Code, Layers, Zap, Settings, Info } from '@mui/icons-material'
import './App.css'

// 导入页面组件
import HomePage from './pages/HomePage'
import FeaturesPage from './pages/FeaturesPage'
import HooksDemo from './pages/HooksDemo'
import ContextDemo from './pages/ContextDemo'
import PerformanceDemo from './pages/PerformanceDemo'
import AboutPage from './pages/AboutPage'

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  // 监听滚动效果
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const menuItems = [
    { text: '首页', icon: <Home />, path: '/' },
    { text: 'React 特性', icon: <Code />, path: '/features' },
    { text: 'Hooks 演示', icon: <Layers />, path: '/hooks' },
    { text: 'Context API', icon: <Zap />, path: '/context' },
    { text: '性能优化', icon: <Settings />, path: '/performance' },
    { text: '关于', icon: <Info />, path: '/about' },
  ]

  const drawer = (
    <div>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', p: 1 }}>
        <IconButton onClick={handleDrawerToggle}>
          <X />
        </IconButton>
      </Box>
      <List>
        {menuItems.map((item) => (
          <ListItem 
            button 
            component={Link} 
            to={item.path} 
            key={item.text}
            onClick={() => setMobileOpen(false)}
            selected={location.pathname === item.path}
          >
            <IconButton sx={{ mr: 1 }}>{item.icon}</IconButton>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </div>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
      <AppBar 
        position="fixed" 
        elevation={scrolled ? 4 : 0}
        sx={{ 
          backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'white',
          color: scrolled ? 'black' : 'black',
          transition: 'all 0.3s ease'
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <Menu />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            React 特性展示
          </Typography>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            {menuItems.map((item) => (
              <Button
                key={item.text}
                component={Link}
                to={item.path}
                color="inherit"
                startIcon={item.icon}
                sx={{ 
                  mx: 1,
                  '&.Mui-selected': {
                    backgroundColor: 'rgba(0,0,0,0.05)'
                  }
                }}
                selected={location.pathname === item.path}
              >
                {item.text}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: 0 }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, pt: 8 }}>
        <Box sx={{ p: 3 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/hooks" element={<HooksDemo />} />
            <Route path="/context" element={<ContextDemo />} />
            <Route path="/performance" element={<PerformanceDemo />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Box>
      </Box>

      <Box component="footer" sx={{ bgcolor: 'background.paper', py: 3, mt: 'auto' }}>
        <Box sx={{ maxWidth: 1280, mx: 'auto', px: 2 }}>
          <Typography variant="body2" color="text.secondary" align="center">
            © {new Date().getFullYear()} React 特性展示应用 | 使用现代React架构构建
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default App
