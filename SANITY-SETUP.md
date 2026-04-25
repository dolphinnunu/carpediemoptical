# Sanity CMS 设置指南

## 1. 创建 Sanity 项目

1. 访问 [sanity.io/manage](https://www.sanity.io/manage)
2. 使用 GitHub/Google/Email 登录
3. 点击 **Create new project**
4. 输入项目名称：`mars-eyewear`
5. 选择 **Blank** 模板
6. 记录 **Project ID**（格式：`xxxxxxxx`）

## 2. 配置环境变量

编辑 `.env.local` 文件：

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=你的项目ID
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=你的读取令牌
```

### 获取 API Read Token

1. 在 [sanity.io/manage](https://www.sanity.io/manage) 打开你的项目
2. 进入 **API** 标签
3. 点击 **Add API token**
4. 名称：`mars-eyewear-read`
5. 权限：选择 **Viewer**（只读）
6. 复制生成的 token 到 `.env.local`

## 3. CORS 设置

在 Sanity 管理面板：

1. 进入 **API** 标签
2. 找到 **CORS Origins**
3. 添加：
   - `http://localhost:3000`（开发环境）
   - `http://localhost:3005`（开发环境备用端口）
   - `https://你的域名.vercel.app`（生产环境）

## 4. 访问 Sanity Studio

启动开发服务器：

```bash
npm run dev
```

访问：[http://localhost:3000/studio](http://localhost:3000/studio)

## 5. 添加产品数据

在 Sanity Studio 中：

1. 点击 **Product**
2. 点击 **Create new**
3. 填写字段：
   - **Slug**：自动生成或手动输入（如 `aviator-classic`）
   - **Name**：English 和 Spanish 名称
   - **Description**：产品描述（可选）
   - **Category**：选择分类
   - **Material**：选择材质
   - **Colors**：添加颜色
   - **Style**：选择款式
   - **Image**：上传产品图片
   - **Featured**：是否为特色产品

4. 点击 **Publish**

## 6. 迁移 Mock 数据到 Sanity

运行以下命令将现有 mock 数据导入 Sanity：

```bash
# 安装 Sanity CLI
npm install -g @sanity/cli

# 登录 Sanity
sanity login

# 导入数据（需要创建迁移脚本）
sanity dataset import production backup.tar.gz
```

## 7. 部署到 Vercel

1. 在 Vercel 添加环境变量：
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `SANITY_API_READ_TOKEN`

2. 添加 CORS Origin：
   - 在 Sanity 管理面板添加 Vercel 域名

## 故障排除

### Studio 页面空白

- 检查 `NEXT_PUBLIC_SANITY_PROJECT_ID` 是否正确
- 确认 Sanity 项目已创建

### 无法获取产品数据

- 检查 `SANITY_API_READ_TOKEN` 是否有效
- 确认 CORS 设置包含你的域名

### 图片无法显示

- 确认图片已上传到 Sanity
- 检查 `@sanity/image-url` 配置

## 数据模型

### Product Schema

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| slug | slug | ✅ | URL 标识符 |
| name | object | ✅ | en/es 名称 |
| description | object | ❌ | en/es 描述 |
| category | string | ✅ | sunglasses/optical/reading |
| material | string | ✅ | Metal/Acetate/TR90/Titanium |
| colors | array | ❌ | 颜色列表 |
| style | string | ❌ | 款式 |
| image | image | ❌ | 产品图片 |
| featured | boolean | ❌ | 是否特色产品 |
