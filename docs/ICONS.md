# Starzn Icons

Starzn UI 独立维护的 React SVG 动效图标。首批 12 个，通过 `starzn-ui/icons` 子路径按名称导入。图形、动效、类型和文档均由本仓库维护，不增加图标库或动画库依赖。

## 接入

```tsx
import { CopyIcon, DownloadIcon, LoaderIcon } from "starzn-ui/icons";
import "starzn-ui/icons.css";

<button type="button" data-starzn-icon-trigger>
  <DownloadIcon size={18} /> 下载
</button>
```

只用图标时引入 `icons.css`。如果已经引入 `starzn-ui/styles.css`，它已包含图标样式，不需要重复导入。无需安装或配置 Tailwind。SVG 默认大小为 24 × 24、线宽 1.75、圆角端点，使用 `currentColor` 跟随文字颜色。

```tsx
<CopyIcon size={20} color="#08766b" strokeWidth={2} />
<CopyIcon size="1.25em" className="my-icon" />
```

公开属性表见 [API 文档的 Icons 部分](API.md#icons)。所有图标支持原生 SVG 属性、事件和 `SVGSVGElement` ref；不接受自定义 children 或 innerHTML。

## 图标清单

| 导出 | 用途 | 交互动作 |
| --- | --- | --- |
| `ArrowUpRightIcon` | 外链、前往 | 向右上短距离移动后归位 |
| `CopyIcon` | 复制 | 前层纸张错开后归位 |
| `CheckIcon` | 成功、确认 | 勾线描绘 |
| `PlusIcon` | 添加 | 十字旋转 |
| `CloseIcon` | 关闭 | 收拢、轻微旋转后归位 |
| `SunIcon` | 浅色模式 | 光线旋转 |
| `MoonIcon` | 深色模式 | 月牙轻摆 |
| `LoaderIcon` | 加载 | 旋转；可显式持续播放 |
| `SearchIcon` | 搜索 | 镜片向外探索后归位 |
| `SettingsIcon` | 设置 | 齿轮旋转 |
| `DownloadIcon` | 下载 | 箭头下落后归位 |
| `HeartIcon` | 收藏 | 一次轻微心跳 |

## 触发与状态

- 不传 `animate`：图标本身悬停或聚焦时播放一次。给父控件添加 `data-starzn-icon-trigger`，也能由父控件的悬停和 `:focus-visible` 触发；Starzn UI 的 `Button` 和 Dialog 内置关闭按钮已接入。
- `animate={true}`：播放一次。需要重播时，先设为 `false`，在后续一次渲染再设为 `true`，或者更改 React `key`。一直保持 `true` 不会无限重播。
- `animate={false}`：禁止动画，包括 hover、focus 和 Loader 的持续旋转。
- `LoaderIcon spin`：仅在需要表达持续加载时开启，完成后关闭或卸载。默认 `spin={false}`；与 `animate={false}` 同时传入时静止。
- 自动交互动效在父控件 `disabled` 或 `aria-disabled="true"` 时关闭。显式状态动画仍能用于禁用且正在保存的按钮。

```tsx
// Button 会将悬停与键盘聚焦反馈传给内部图标。
<Button><CopyIcon size={18} />复制</Button>

// 点击或业务结果可驱动一次状态反馈。
<Button aria-pressed={liked} onClick={() => setLiked(!liked)}>
  <HeartIcon animate={liked} fill={liked ? "currentColor" : "none"} />
  {liked ? "已收藏" : "收藏"}
</Button>

// aria-busy 表达状态，图标只负责呈现。
<button type="button" disabled={saving} aria-busy={saving}>
  {saving && <LoaderIcon size={16} spin />}保存
</button>
```

动画定义在 CSS `components` 层，类名、变量、关键帧均使用 `starzn` 前缀。普通动作持续 480ms；加载循环为 900ms。系统开启 `prefers-reduced-motion: reduce` 时，所有动作（包括加载循环）停止，图形保持可见。

## 无障碍

默认图标是装饰，设置 `aria-hidden="true"`，不会进入键盘焦点顺序。只有图标的按钮在按钮上提供可访问名称；不要同时把相同名称加到装饰图标上。

```tsx
<Button size="icon" aria-label="搜索"><SearchIcon size={18} /></Button>

// 独立表达信息时提供名称，自动设置 role="img"。
<CheckIcon label="同步完成" />
```

也支持 `aria-label`、`aria-labelledby` 及显式语义覆盖。SVG 本身不提供按钮行为。移动端由业务按钮点击更新状态驱动动画，不依赖悬停。

## 维护约定

1. 在 `src/icons/` 新增一个独立组件，使用 `IconBase` 和 `IconProps`；保持 24 × 24 坐标系。复杂图形可拆成多个 path，但公开入口保持一致。
2. 给运动部分添加 `starzn-icon-motion`，在 `src/styles/icons.css` 添加命名空间内的关键帧与图标映射。静态态必须是完整、可识别的图形；避免默认循环和布局位移。
3. 从 `src/icons/index.ts` 导出，加入展示页目录、API 说明和本页清单。只用于站点的品牌标识（例如 GitHub）不自动成为库图标。
4. 验证鼠标、键盘、点击重播、受控关闭、减少动态效果、ref、语义与颜色继承。保持未引用图标可被消费项目的构建工具移除。
5. 运行 `pnpm docs:api`、`pnpm check`、`pnpm typecheck`、库/展示页构建、`pnpm test`、`pnpm verify:package`、`pnpm test:consumers`。

## 参考与来源

核验日期：2026-09-19。

- 交互理念参考 [Its Hover](https://www.itshover.com/icons)：图标在用户操作时给出短暂、有含义的反馈。
- 阅读过其 [CopyIcon 实现](https://github.com/itshover/itshover/blob/master/icons/copy-icon.tsx) 和 [类型定义](https://github.com/itshover/itshover/blob/master/icons/types.ts)，其实现使用 Motion 和命令式动画句柄。
- 上游 [LICENSE](https://github.com/itshover/itshover/blob/master/LICENSE) 为 Apache-2.0；README 部分内容仍写 MIT，以 LICENSE 为核验依据。

本批图标使用本仓库编写的 SVG 几何与 CSS 动画，没有复制上游组件代码、Motion 序列或类型定义。公共接口采用原生 SVG ref 和声明式状态，不依赖 Its Hover、Motion 或 shadcn。后续若直接移植第三方图标，应单独记录来源、版本和修改，并保留其要求的许可证与声明。
