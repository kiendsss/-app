# Bookkeeping App

轻量级个人记账应用，基于 React、TypeScript、Vite 和 Tailwind CSS。

## 开发命令

```bash
npm install
npm run dev
npm run build
npm run lint
```

## 项目结构

```text
src/
  components/     # 通用组件和布局
  pages/          # 页面
  hooks/          # 自定义 Hooks
  utils/          # 工具函数、统计和本地存储
  types/          # 类型定义
```

## 当前能力

- 新增、编辑、删除收入和支出记录
- 按月份查看记录列表
- 查看本月收入、支出、结余
- 查看支出分类统计
- 使用 LocalStorage 本地保存数据
