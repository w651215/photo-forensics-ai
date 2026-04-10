# AI 照片鉴定师

基于阿里云通义千问 VL 模型的 AI 图像真伪检测工具。

## 功能特点

- 🔍 检测 AI 生成图像
- 💆 识别美颜/修图痕迹
- 📍 标注异常区域
- 📱 移动端适配

## 部署到 Vercel（推荐）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/photo-forensics-ai)

1. 点击上方按钮或访问 [vercel.com](https://vercel.com)
2. 使用 GitHub 登录
3. 导入此项目
4. 点击 Deploy
5. 完成！获得免费域名

## 本地运行

```bash
# 安装依赖
npm install

# 运行开发服务器
npm run dev
```

## 配置

用户需要自行配置阿里云 DashScope API Key：
1. 访问 [阿里云百炼控制台](https://bailian.console.aliyun.com/)
2. 开通服务并获取 API Key
3. 在应用中输入 API Key

## 技术栈

- React 18
- Tailwind CSS
- Lucide Icons
- Markdown-it
- 阿里云 DashScope API
