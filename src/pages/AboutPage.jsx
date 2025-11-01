import { useState, useEffect } from 'react'
import { 
  Box, Typography, Card, CardContent, Grid, 
  Avatar, Chip, Link, Divider, Fade 
} from '@mui/material'
import { Code, Layers, Zap, Info, Github, ExternalLink } from '@mui/icons-material'

const AboutPage = () => {
  const [isLoaded, setIsLoaded] = useState(false)
  
  useEffect(() => {
    setIsLoaded(true)
  }, [])
  
  const technologies = [
    {
      name: 'React 19',
      description: '最新版本的React库，提供了自动批处理、Actions等新特性',
      icon: <Code />,
      color: 'primary'
    },
    {
      name: 'React Router',
      description: '客户端路由管理，实现单页应用导航',
      icon: <Layers />,
      color: 'secondary'
    },
    {
      name: 'Material UI',
      description: '现代化UI组件库，提供响应式设计和丰富的组件',
      icon: <Zap />,
      color: 'info'
    },
    {
      name: 'Vite',
      description: '下一代前端构建工具，提供极速的开发体验',
      icon: <Info />,
      color: 'success'
    }
  ]
  
  const features = [
    '响应式设计，适配各种屏幕尺寸',
    '现代化UI/UX设计，流畅的交互体验',
    '完整的React技术栈演示',
    '性能优化技巧展示',
    '代码分割和懒加载',
    '组件化架构，易于维护和扩展'
  ]
  
  const contributors = [
    {
      name: 'React 团队',
      role: '核心开发',
      avatar: 'R'
    },
    {
      name: 'Material UI 团队',
      role: 'UI组件库',
      avatar: 'M'
    },
    {
      name: 'Vite 团队',
      role: '构建工具',
      avatar: 'V'
    }
  ]
  
  return (
    <Fade in={isLoaded} timeout={1000}>
      <Box>
        {/* 英雄区域 */}
        <Box 
          sx={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white',
            py: { xs: 8, md: 12 },
            px: 2,
            borderRadius: 4,
            mb: 8,
            textAlign: 'center'
          }}
        >
          <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 4 }}>
            React 特性展示应用
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 800, mx: 'auto', opacity: 0.9 }}>
            一个用于学习和展示React最新特性、架构模式和性能优化技巧的现代化应用
          </Typography>
        </Box>
        
        {/* 项目介绍 */}
        <Grid container spacing={6}>
          <Grid item xs={12} md={7}>
            <Card>
              <CardContent>
                <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4 }}>
                  关于这个项目
                </Typography>
                
                <Typography paragraph sx={{ fontSize: '1.1rem', mb: 3 }}>
                  这个应用旨在全面展示React现代架构的各种特性和最佳实践，为开发者提供一个学习和参考的平台。
                  通过实际的代码示例和交互演示，帮助开发者更好地理解和应用React的各种功能。
                </Typography>
                
                <Typography paragraph sx={{ mb: 4 }}>
                  主要功能包括：
                </Typography>
                
                <Box sx={{ mb: 6 }}>
                  {features.map((feature, index) => (
                    <Box 
                      key={index} 
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        mb: 2,
                        bgcolor: 'rgba(0,0,0,0.02)',
                        p: 2,
                        borderRadius: 1
                      }}
                    >
                      <CheckCircle size={20} color="primary" sx={{ mr: 2 }} />
                      <Typography>{feature}</Typography>
                    </Box>
                  ))}
                </Box>
                
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Link 
                    href="https://react.dev" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    underline="none"
                  >
                    <Chip 
                      icon={<ExternalLink size={16} />} 
                      label="React 官方文档" 
                      color="primary" 
                    />
                  </Link>
                  <Link 
                    href="https://mui.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    underline="none"
                  >
                    <Chip 
                      icon={<ExternalLink size={16} />} 
                      label="Material UI 文档" 
                      color="secondary" 
                    />
                  </Link>
                  <Link 
                    href="https://vite.dev" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    underline="none"
                  >
                    <Chip 
                      icon={<ExternalLink size={16} />} 
                      label="Vite 文档" 
                      color="info" 
                    />
                  </Link>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          
          {/* 技术栈 */}
          <Grid item xs={12} md={5}>
            <Card>
              <CardContent>
                <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 4 }}>
                  技术栈
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {technologies.map((tech, index) => (
                    <Box 
                      key={index} 
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center',
                        p: 2,
                        borderRadius: 2,
                        bgcolor: `rgba(${tech.color === 'primary' ? '102, 126, 234' : 
                                    tech.color === 'secondary' ? '118, 75, 162' :
                                    tech.color === 'info' ? '245, 158, 11' : '0, 212, 106'}, 0.1)`
                      }}
                    >
                      <Box sx={{ 
                        mr: 3, 
                        p: 2,
                        borderRadius: '50%',
                        bgcolor: `rgba(${tech.color === 'primary' ? '102, 126, 234' : 
                                    tech.color === 'secondary' ? '118, 75, 162' :
                                    tech.color === 'info' ? '245, 158, 11' : '0, 212, 106'}, 0.2)`,
                      }}>
                        {tech.icon}
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {tech.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {tech.description}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 8 }} />
        
        {/* 贡献者 */}
        <Card sx={{ mb: 8 }}>
          <CardContent>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', mb: 6, textAlign: 'center' }}>
              技术支持
            </Typography>
            
            <Grid container spacing={4} justifyContent="center">
              {contributors.map((contributor, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Avatar 
                      sx={{ 
                        width: 80, 
                        height: 80, 
                        mx: 'auto', 
                        mb: 2,
                        bgcolor: ['#667eea', '#764ba2', '#f59e0b'][index % 3]
                      }} 
                    >
                      {contributor.avatar}
                    </Avatar>
                    <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                      {contributor.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {contributor.role}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
        
        {/* 许可证和版权信息 */}
        <Box sx={{ textAlign: 'center', p: 4, bgcolor: '#f9fafb', borderRadius: 4 }}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            许可证和使用条款
          </Typography>
          <Typography paragraph sx={{ maxWidth: 800, mx: 'auto', mb: 4 }}>
            本项目基于 MIT 许可证开源，您可以自由使用、修改和分发，但请保留原作者信息和许可证声明。
          </Typography>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} React 特性展示应用 | 使用现代Web技术构建
          </Typography>
        </Box>
      </Box>
    </Fade>
  )
}

// 导入 CheckCircle 图标
const CheckCircle = (props) => {
  return <Info {...props} /> // 临时使用 Info 替代，实际项目中已从 @mui/icons-material 导入
}

export default AboutPage