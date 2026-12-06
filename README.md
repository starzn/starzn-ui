# Starzn UI

用于个人项目的 React 基础组件库。使用 Radix 处理交互、Tailwind CSS 4 编写样式，随包提供编译好的 CSS。运行时依赖为 `radix-ui`、`class-variance-authority` 和 `cn`，不依赖 shadcn。

首版包含 **Button、Input、Label、Dialog**，支持应用级明暗主题、品牌色、原生属性、ref 和 `className`。当前为本地验证版本，尚未发布 npm。

完整的属性、类型、默认值、事件与使用限制见 **[组件 API 文档](docs/API.md)**。本地展示页的每个组件也提供「API」章节；Dialog 的所有子组件分组说明。

## 本地开发

使用 Node.js 24 和仓库指定的 pnpm 11：

```sh
pnpm install
pnpm dev
```

打开终端显示的本地地址。展示页提供组件状态、可复制用法、主题切换，以及使用演示数据的「编辑资料」表单。演示中的保存仅更新页面状态。

| 命令 | 用途 |
| --- | --- |
| `pnpm build` | 生成 ESM、TypeScript 声明和预编译 CSS |
| `pnpm build:playground` | 构建组件展示页；先运行 `pnpm build` |
| `pnpm preview` | 预览已构建的展示页 |
| `pnpm check` | Biome 格式与 lint 检查 |
| `pnpm typecheck` | 库、展示页及公开 API 类型检查 |
| `pnpm docs:api` | 从展示页共用的说明生成 `docs/API.md`；`pnpm check` 会检查是否同步 |
| `pnpm test` | 桌面和移动视口的浏览器交互、无障碍检查 |
| `pnpm verify:package` | 打包并安装到独立 Vite / Next.js App Router 项目，检查类型和生产构建 |
| `pnpm test:consumers` | 验证安装后组件的 SSR、水合、交互与样式覆盖 |

首次执行浏览器检查需运行 `pnpm exec playwright install chromium`。`pnpm test` 使用已构建的展示页；`pnpm test:consumers` 使用 `pnpm verify:package` 生成的消费项目。验证产物在被 Git 忽略的 `.artifacts/` 下。

## 安装本地包

```sh
# 组件库仓库
pnpm build
pnpm pack --pack-destination .artifacts

# 消费项目：替换为实际的 tarball 路径
pnpm add /path/to/starzn-ui-0.1.0.tgz
```

消费项目需要 React / React DOM 19。包仅提供 ESM，不内置 React。现代浏览器基线为 Chrome 111、Safari 16.4、Firefox 128。

在应用入口引入一次样式，然后引入应用自己的样式：

```tsx
import "starzn-ui/styles.css";
import "./app.css";
import { Button, Input, Label } from "starzn-ui";

export function NameField() {
  return (
    <form>
      <Label htmlFor="name">名称</Label>
      <Input id="name" name="name" autoComplete="name" required />
      <Button type="submit">保存</Button>
    </form>
  );
}
```

Next.js App Router 在根 `app/layout.tsx` 引入 CSS。需要状态或事件处理的使用方文件加 `"use client"`；包的组件入口已保留该声明，可以从 Server Component 导入并进行服务端渲染。

## 组件

### Button

| 属性 | 可选值 / 行为 |
| --- | --- |
| `variant` | `primary`（默认）、`secondary`、`outline`、`ghost`、`destructive`、`link` |
| `size` | `sm`、`md`（默认）、`lg`、`icon` |
| `loading` | 原生按钮显示加载图标，设置 `aria-busy` 并禁用点击 |
| `asChild` | 使用唯一子元素作为实际 DOM 节点 |
| `type` | 原生按钮默认为 `button`；提交表单需显式传 `submit` |

```tsx
<Button variant="outline" size="sm">取消</Button>
<Button loading={saving} type="submit">保存</Button>
<Button asChild variant="link"><a href="/settings">设置</a></Button>
<Button size="icon" aria-label="新建项目"><PlusIcon /></Button>
```

`asChild` 模式不接受包装层的 `loading` / `disabled`，避免把按钮语义错误地套在链接上。子组件须透传 props 和 ref，并负责自己的禁用、加载和事件行为。图标按钮须提供可访问名称。

### Input 与 Label

`Input` 透传原生 input 属性与 ref，支持受控和非受控值。`Label` 基于 Radix Label，使用 `htmlFor` 关联输入框。验证与表单状态由消费项目维护：

```tsx
<Label htmlFor="email">邮箱</Label>
<Input
  id="email"
  type="email"
  name="email"
  aria-invalid={Boolean(error)}
  aria-describedby={error ? "email-error" : undefined}
/>
{error && <p id="email-error" role="alert">{error}</p>}
```

### Dialog

基于 Radix Dialog 的组合接口，支持受控和非受控状态；默认是模态对话框，打开时管理焦点，关闭后把焦点还给触发器，支持 Escape 和点击遮罩关闭。

```tsx
import {
  Button, Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogTitle, DialogDescription, DialogFooter, DialogClose,
} from "starzn-ui";

<Dialog>
  <DialogTrigger asChild><Button>打开对话框</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>编辑资料</DialogTitle>
      <DialogDescription>修改完成后保存。</DialogDescription>
    </DialogHeader>
    {/* 表单内容由消费项目组合 */}
    <DialogFooter>
      <DialogClose asChild><Button variant="outline">取消</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

`DialogContent` 自带 Portal、遮罩与关闭按钮。额外属性包括 `showCloseButton`、`closeLabel`（默认「关闭」）、`overlayClassName`、`container`，其余事件和 ref 透传给 Radix Content。标题必须有可访问名称；没有说明文本时可显式传 `aria-describedby={undefined}`。同时导出 `DialogPortal` 与 `DialogOverlay`，供独立组合使用。

异步保存时，消费项目决定是否阻止关闭；`onOpenChange` 本身不提供可取消事件：

```tsx
<Dialog open={open} onOpenChange={(next) => { if (!saving) setOpen(next); }}>
  <DialogTrigger asChild><Button>编辑</Button></DialogTrigger>
  <DialogContent
    showCloseButton={!saving}
    onEscapeKeyDown={(event) => { if (saving) event.preventDefault(); }}
    onPointerDownOutside={(event) => { if (saving) event.preventDefault(); }}
    onInteractOutside={(event) => { if (saving) event.preventDefault(); }}
  >
    {/* 组合标题、说明、表单和保存按钮 */}
  </DialogContent>
</Dialog>
```

## 动效图标

通过 `starzn-ui/icons` 独立导入 12 个常用图标，支持悬停、键盘聚焦、状态触发和减少动态效果。

```tsx
import { DownloadIcon } from "starzn-ui/icons";
import "starzn-ui/styles.css";

<Button><DownloadIcon size={18} />下载</Button>
```

只使用图标时可引入更小的 `starzn-ui/icons.css`。图标继承文字颜色，不需要额外动画依赖。图标清单、API、无障碍与新增图标规范见 [图标文档](docs/ICONS.md)，展示页提供 Icons 的预览、代码和 API。

## 主题和样式覆盖

基础样式不要求消费项目安装 Tailwind。类名使用 `starzn:` 前缀，语义变量使用 `--starzn-*` 前缀，不附带全局 Preflight。组件样式位于 CSS `components` 层，消费项目的 Tailwind `utilities` 层或普通未分层 CSS 可覆盖它。

明暗主题设置在 `<html>` 上：

```html
<html data-theme="dark">
```

也支持 `<html class="dark">`。去掉两种标记即可回到浅色。首版采用应用级主题，Portal 弹窗跟随根主题；不支持页面内多个局部主题。

在应用 CSS 中同时定义亮暗主题的品牌色与前景色，保持文字对比度：

```css
:root {
  --starzn-primary: #08766b;
  --starzn-primary-hover: #065e55;
  --starzn-primary-foreground: #ffffff;
  --starzn-ring: #08766b;
}
:root[data-theme="dark"], :root.dark {
  --starzn-primary: #78d6c5;
  --starzn-primary-hover: #a0e5d9;
  --starzn-primary-foreground: #073b33;
  --starzn-ring: #78d6c5;
}
```

也可调整 `--starzn-surface`、`--starzn-foreground`、`--starzn-muted`、`--starzn-muted-foreground`、`--starzn-hover`、`--starzn-border`、`--starzn-danger`、`--starzn-danger-hover`、`--starzn-danger-foreground` 与 `--starzn-dialog-shadow`。

```tsx
<Input className="my-input" />
// 若消费项目自己使用 Tailwind，并已生成这些类：
<Input className="px-8 bg-fuchsia-200" />
```

库不生成消费项目新增类名的 CSS，也不要求消费项目扫描 `node_modules/starzn-ui`。内部使用 `cn/config` 的 `createCn({ prefix: "starzn" })` 合并类名；跨命名空间的覆盖由 CSS 层顺序决定。

## 项目结构

- `src/components/`：四个基础组件及公开类型。
- `src/icons/`：独立维护的 SVG 动效图标及共享接口。
- `src/styles/`：独立编译的主题与样式。
- `playground/`：Vite 展示页。
- `playground/src/component-api.ts`：展示页与 Markdown 共用的 API 说明；属性变更后同步修改并运行 `pnpm docs:api`。
- `docs/API.md`：完整属性文档，也包含在本地 tarball 中。
- `fixtures/`、`tests/`：真实 tarball 消费项目与浏览器验证。
- `docs/CONTEXT.md`、`docs/adr/`：领域用语及已确认的分发、样式决策。
- `docs/PRODUCT.md`、`docs/DESIGN.md`：产品定位与组件视觉规范。

包目前保留 `private: true`。npm 发布、许可选择及版本发布流程需在正式发布前另行确定。
