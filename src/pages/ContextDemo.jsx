import { useState, createContext, useContext, useMemo } from 'react'
import { 
  Box, Typography, Button, Card, CardContent, Grid, 
  TextField, Select, MenuItem, FormControl, InputLabel,
  Paper, Divider, ThemeProvider, createTheme
} from '@mui/material'
import { Settings, Home } from '@mui/icons-material'

// 创建主题上下文
const ThemeContext = createContext()

// 创建用户上下文
const UserContext = createContext()

// 创建语言上下文
const LanguageContext = createContext()

// 自定义Hook - 使用主题
const useThemeContext = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider')
  }
  return context
}

// 自定义Hook - 使用用户
const useUserContext = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUserContext must be used within a UserProvider')
  }
  return context
}

// 自定义Hook - 使用语言
const useLanguageContext = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguageContext must be used within a LanguageProvider')
  }
  return context
}

// 主题提供者组件
const ThemeProviderComponent = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false)
  
  const theme = useMemo(() => 
    createTheme({
      palette: {
        mode: darkMode ? 'dark' : 'light',
        primary: {
          main: '#667eea',
        },
        secondary: {
          main: '#764ba2',
        },
      },
    }),
    [darkMode]
  )
  
  const toggleTheme = () => setDarkMode(!darkMode)
  
  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  )
}

// 用户提供者组件
const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: '游客',
    role: 'guest',
    isLoggedIn: false
  })
  
  const login = (userData) => {
    setUser({
      ...userData,
      isLoggedIn: true
    })
  }
  
  const logout = () => {
    setUser({
      name: '游客',
      role: 'guest',
      isLoggedIn: false
    })
  }
  
  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  )
}

// 语言提供者组件
const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('zh')
  
  const translations = {
    zh: {
      welcome: '欢迎使用React Context API',
      theme: '主题设置',
      darkMode: '深色模式',
      user: '用户信息',
      login: '登录',
      logout: '登出',
      name: '姓名',
      role: '角色',
      language: '语言设置',
      chinese: '中文',
      english: '英文',
      profile: '个人资料',
      dashboard: '仪表盘'
    },
    en: {
      welcome: 'Welcome to React Context API',
      theme: 'Theme Settings',
      darkMode: 'Dark Mode',
      user: 'User Information',
      login: 'Login',
      logout: 'Logout',
      name: 'Name',
      role: 'Role',
      language: 'Language Settings',
      chinese: 'Chinese',
      english: 'English',
      profile: 'Profile',
      dashboard: 'Dashboard'
    }
  }
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

// 使用已导入的图标

// 主题设置组件
const ThemeSettings = () => {
  const { darkMode, toggleTheme } = useThemeContext()
  const { translations } = useLanguageContext()
  
  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Settings sx={{ color: '#667eea', mr: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            {translations.theme}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography sx={{ mr: 2 }}>{translations.darkMode}</Typography>
          <Button
            variant="contained"
            onClick={toggleTheme}
            color={darkMode ? 'primary' : 'secondary'}
          >
            {darkMode ? '切换为浅色' : '切换为深色'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}

// 用户信息组件
const UserProfile = () => {
  const { user, login, logout } = useUserContext()
  const { translations } = useLanguageContext()
  const [newUserName, setNewUserName] = useState('')
  const [newUserRole, setNewUserRole] = useState('user')
  
  const handleLogin = () => {
    if (newUserName.trim()) {
      login({ name: newUserName, role: newUserRole })
      setNewUserName('')
    }
  }
  
  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Home sx={{ color: '#764ba2', mr: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            {translations.user}
          </Typography>
        </Box>
        
        {user.isLoggedIn ? (
          <Box>
            <Typography paragraph>
              <strong>{translations.name}:</strong> {user.name}
            </Typography>
            <Typography paragraph>
              <strong>{translations.role}:</strong> {user.role}
            </Typography>
            <Button variant="contained" color="error" onClick={logout}>
              {translations.logout}
            </Button>
          </Box>
        ) : (
          <Box sx={{ maxWidth: 400 }}>
            <TextField
              fullWidth
              label={translations.name}
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
              sx={{ mb: 2 }}
            />
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>{translations.role}</InputLabel>
              <Select
                value={newUserRole}
                label={translations.role}
                onChange={(e) => setNewUserRole(e.target.value)}
              >
                <MenuItem value="admin">管理员</MenuItem>
                <MenuItem value="user">用户</MenuItem>
                <MenuItem value="editor">编辑</MenuItem>
              </Select>
            </FormControl>
            <Button 
              variant="contained" 
              onClick={handleLogin}
              disabled={!newUserName.trim()}
            >
              {translations.login}
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

// 语言设置组件
const LanguageSettings = () => {
  const { language, setLanguage, translations } = useLanguageContext()
  
  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Home sx={{ color: '#f59e0b', mr: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            {translations.language}
          </Typography>
        </Box>
        
        <FormControl fullWidth>
          <InputLabel>{translations.language}</InputLabel>
          <Select
            value={language}
            label={translations.language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <MenuItem value="zh">{translations.chinese}</MenuItem>
            <MenuItem value="en">{translations.english}</MenuItem>
          </Select>
        </FormControl>
      </CardContent>
    </Card>
  )
}

// 嵌套组件示例
const NestedComponent = () => {
  const { user } = useUserContext()
  const { language, translations } = useLanguageContext()
  const { darkMode } = useThemeContext()
  
  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
        嵌套组件（多层组件树中访问上下文）
      </Typography>
      <Typography paragraph>
        从嵌套组件中可以直接访问所有上下文数据，无需通过 props 层层传递。
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography>
          <strong>用户状态:</strong> {user.isLoggedIn ? '已登录' : '未登录'}
        </Typography>
        <Typography>
          <strong>当前用户:</strong> {user.name}
        </Typography>
        <Typography>
          <strong>主题模式:</strong> {darkMode ? '深色' : '浅色'}
        </Typography>
        <Typography>
          <strong>当前语言:</strong> {language === 'zh' ? '中文' : '英文'}
        </Typography>
      </Box>
    </Paper>
  )
}

// 主组件
const ContextDemo = () => {
  return (
    <ThemeProviderComponent>
      <UserProvider>
        <LanguageProvider>
          <Content />
        </LanguageProvider>
      </UserProvider>
    </ThemeProviderComponent>
  )
}

// 内容组件
const Content = () => {
  const { translations } = useLanguageContext()
  const { darkMode } = useThemeContext()
  
  return (
    <Box sx={{ bgcolor: darkMode ? 'background.default' : 'white', color: darkMode ? 'text.primary' : 'black', minHeight: '100vh', py: 2 }}>
      <Typography variant="h3" component="h1" sx={{ mb: 6, fontWeight: 'bold' }}>
        {translations.welcome}
      </Typography>
      
      <Typography paragraph sx={{ fontSize: '1.1rem', mb: 6 }}>
        React Context API 提供了一种在组件之间共享值的方式，无需显式地通过组件树的逐层 props 传递。
        下面是多上下文示例，展示了如何管理主题、用户信息和语言设置。
      </Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <ThemeSettings />
          <UserProfile />
        </Grid>
        <Grid item xs={12} md={6}>
          <LanguageSettings />
          <NestedComponent />
        </Grid>
      </Grid>
      
      <Divider sx={{ my: 6 }} />
      
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Context API 最佳实践
          </Typography>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
              <Settings size={20} color="primary" sx={{ mr: 2, mt: 0.5 }} />
              <Typography>
                <strong>合理拆分上下文：</strong> 将不同类型的状态分离到不同的 Context 中，避免不必要的重渲染
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
              <Settings size={20} color="primary" sx={{ mr: 2, mt: 0.5 }} />
              <Typography>
                <strong>使用 useMemo 优化：</strong> 对 Context 的值使用 useMemo，避免每次渲染都创建新对象
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
              <Settings size={20} color="primary" sx={{ mr: 2, mt: 0.5 }} />
              <Typography>
                <strong>创建自定义 Hooks：</strong> 为每个 Context 创建对应的自定义 Hook，简化使用并提供更好的错误提示
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
              <Settings size={20} color="primary" sx={{ mr: 2, mt: 0.5 }} />
              <Typography>
                <strong>避免过度使用：</strong> 对于简单的状态传递，props 仍然是更直接的选择
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default ContextDemo