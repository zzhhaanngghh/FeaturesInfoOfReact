import { useState } from 'react'
import { 
  Box, Typography, Accordion, AccordionSummary, AccordionDetails,
  Chip, Divider, useMediaQuery, useTheme, Paper
} from '@mui/material'
import { ExpandMore, Code, CheckCircle, Info, Refresh, Settings, ArrowRight } from '@mui/icons-material'

const FeaturesPage = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [expandedSection, setExpandedSection] = useState('panel1')

  const handleChange = (panel) => (event, isExpanded) => {
    setExpandedSection(isExpanded ? panel : false)
  }

  const reactFeatures = [
    {
      id: 'panel1',
      title: '组件化开发',
      icon: <Code size={20} />,
      content: (
        <Box>
          <Typography paragraph sx={{ mb: 2 }}>
            React 的核心思想是组件化，将UI拆分为独立、可复用的组件，每个组件管理自己的状态和逻辑。
          </Typography>
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
              组件类型：
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              <Chip label="函数组件" color="primary" />
              <Chip label="类组件" color="secondary" />
              <Chip label="纯组件" color="success" />
              <Chip label="高阶组件" color="info" />
            </Box>
          </Box>
          <Box sx={{ bgcolor: '#f5f5f5', p: 2, borderRadius: 1 }}>
            <Typography variant="body2" fontFamily="monospace">
              {`// 函数组件示例
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}`}
            </Typography>
          </Box>
        </Box>
      )
    },
    {
      id: 'panel2', 
      title: 'JSX 语法',
      icon: <Code size={20} />,
      content: (
        <Box>
          <Typography paragraph>
            JSX 是 JavaScript 的语法扩展，允许在 JavaScript 中编写类似 HTML 的代码，使组件结构更加直观。
          </Typography>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
              主要特性：
            </Typography>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li>支持 JavaScript 表达式（使用 {} 包裹）</li>
              <li>支持条件渲染和列表渲染</li>
              <li>属性命名采用驼峰式（如 className 而非 class）</li>
              <li>支持事件处理（如 onClick, onChange 等）</li>
            </ul>
          </Box>
          <Box sx={{ bgcolor: '#f5f5f5', p: 2, borderRadius: 1 }}>
            <Typography variant="body2" fontFamily="monospace">
              {`// JSX 示例
function UserCard({ user }) {
  return (
    <div className="user-card">
      <h2>{user.name}</h2>
      <p>{user.bio}</p>
      {user.isActive && <span>活跃</span>}
    </div>
  );
}`}
            </Typography>
          </Box>
        </Box>
      )
    },
    {
      id: 'panel3',
      title: '虚拟 DOM',
      icon: <Layers size={20} />,
      content: (
        <Box>
          <Typography paragraph>
            React 使用虚拟 DOM（Virtual DOM）来提高渲染性能。虚拟 DOM 是真实 DOM 的轻量级 JavaScript 表示。
          </Typography>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
              工作原理：
            </Typography>
            <ol style={{ margin: 0, paddingLeft: 20 }}>
              <li>当组件状态变化时，React 创建新的虚拟 DOM 树</li>
              <li>与旧的虚拟 DOM 树进行差异对比（Diffing 算法）</li>
              <li>计算出最小的 DOM 操作集</li>
              <li>批量应用这些操作到真实 DOM</li>
            </ol>
          </Box>
          <Paper elevation={2} sx={{ p: 2, bgcolor: '#e3f2fd' }}>
            <Typography variant="subtitle2" color="primary.800">
              <Info size={16} sx={{ display: 'inline', mr: 1 }} /> 
              虚拟 DOM 的设计大大减少了浏览器重排重绘，显著提升了应用性能，特别是在复杂 UI 更新时。
            </Typography>
          </Paper>
        </Box>
      )
    },
    {
      id: 'panel4',
      title: '单向数据流',
      icon: <Refresh size={20} />,
      content: (
        <Box>
          <Typography paragraph>
            React 采用单向数据流模式，数据从父组件通过 props 流向子组件，保持应用状态的可预测性和可追踪性。
          </Typography>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
              核心原则：
            </Typography>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li>Props 是只读的，子组件不能直接修改 props</li>
              <li>状态（State）通常在需要它的组件及其子组件的最顶层定义</li>
              <li>通过回调函数实现子组件到父组件的通信</li>
              <li>避免直接操作 DOM，而是通过状态更新触发重新渲染</li>
            </ul>
          </Box>
          <Paper elevation={2} sx={{ p: 2, bgcolor: '#fff8e1' }}>
            <Typography variant="subtitle2" color="warning.800">
              <Info size={16} sx={{ display: 'inline', mr: 1 }} /> 
              严格遵循单向数据流可以使应用更容易调试和理解，减少状态管理的复杂性。
            </Typography>
          </Paper>
        </Box>
      )
    },
    {
      id: 'panel5',
      title: 'React 19 新特性',
      icon: <Zap size={20} />,
      content: (
        <Box>
          <Typography paragraph>
            React 19 带来了一系列重要更新，进一步提升了开发体验和应用性能。
          </Typography>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
              主要更新：
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>自动批处理</strong>：跨多个状态更新的自动批处理，减少不必要的渲染
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>Actions</strong>：简化表单处理和数据提交逻辑
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>Suspense SSR</strong>：服务器端渲染与 Suspense 更好地集成
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <CheckCircle size={20} color="success" sx={{ mr: 2, mt: 0.5 }} />
                <Typography>
                  <strong>服务器组件</strong>：支持在服务器上渲染组件，减少客户端 JavaScript
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      )
    }
  ]

  // 导入 Zap 图标
  const Zap = (props) => {
    return <Info {...props} /> // 临时使用 Info 替代，实际项目中已从 @mui/icons-material 导入
  }
  const Layers = (props) => {
    return <Info {...props} /> // 临时使用 Info 替代
  }

  return (
    <Box>
      <Typography variant="h3" component="h1" sx={{ mb: 6, fontWeight: 'bold' }}>
        React 核心特性
      </Typography>
      
      <Typography paragraph sx={{ fontSize: '1.1rem', mb: 6 }}>
        React 是一个用于构建用户界面的 JavaScript 库，具有声明式、组件化和高效的特性。
        以下是 React 最重要的核心概念和特性的详细介绍。
      </Typography>

      <Box sx={{ mb: 8 }}>
        {reactFeatures.map((feature) => (
          <Accordion 
            key={feature.id}
            expanded={expandedSection === feature.id}
            onChange={handleChange(feature.id)}
            sx={{
              mb: 2,
              borderRadius: 2,
              '&:before': {
                display: 'none', // 移除默认边框
              },
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore />}
              aria-controls={`${feature.id}-content`}
              id={`${feature.id}-header`}
              sx={{ 
                bgcolor: expandedSection === feature.id ? theme.palette.action.hover : 'transparent',
                borderRadius: 2
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', minWidth: '100%' }}>
                <Box sx={{ mr: 3, color: theme.palette.primary.main }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 'medium' }}>
                  {feature.title}
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              {feature.content}
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      <Divider sx={{ my: 6 }} />

      <Box sx={{ textAlign: 'center', p: 4, bgcolor: '#f5f5f5', borderRadius: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
          选择适合您项目的 React 版本
        </Typography>
        <Typography paragraph>
          根据项目需求和团队熟悉度，选择合适的 React 版本和生态系统工具。
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Chip label="React 19" color="primary" size="medium" />
          <Chip label="React 18" color="default" size="medium" />
          <Chip label="TypeScript" color="info" size="medium" />
          <Chip label="Next.js" color="success" size="medium" />
        </Box>
      </Box>
    </Box>
  )
}

export default FeaturesPage