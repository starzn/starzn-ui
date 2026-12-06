# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

在个人 React 项目中复用基础界面的开发者。通过展示页理解组件用法，再把版本化的组件包接入消费项目。

## Product Purpose

集中维护 Button、Input、Label、Dialog 的交互与外观，通过升级依赖在多个项目间传播改进。

## Capabilities and Constraints

- React 19、TypeScript、Radix、Tailwind CSS 4；CVA 与独立 cn 包处理视觉变体和类名。
- 组件与编译好的 CSS 一同分发，基础使用不要求消费项目配置 Tailwind。
- 应用级明暗主题与品牌色；消费项目管理业务状态、校验及主题选择。
- 最终代码、样式和构建不依赖 shadcn 包。
- 首版通过本地打包安装验收；npm 公开发布另行执行。

## Brand Commitments

Starzn UI。用户已确认中性、简洁的默认外观，参考熟悉的基础组件交互，展示页直接呈现组件、状态和用法。

## Evidence on Hand

展示页中的表单内容为明确标注的演示数据；组件数量与能力以实际实现为准。

## Product Principles

- 原生语义与可组合接口优先。
- 样式接入简单，并保护消费项目已有界面。
- 通过真实组件和打包产物展示、验证能力。

## Accessibility & Inclusion

键盘操作、明确的表单标签、可访问的弹窗名称、焦点约束及归还、减少动态效果偏好，均纳入验收。
