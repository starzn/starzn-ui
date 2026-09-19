export type ApiProperty = {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
};

export type ApiPart = {
  name: string;
  description: string;
  inherits: string;
  properties: ApiProperty[];
  notes?: string[];
};

export type ComponentApi = {
  summary: string;
  parts: ApiPart[];
  notes: string[];
  example: string;
  references: { label: string; href: string }[];
};

export type ComponentName = "Button" | "Input" | "Label" | "Dialog" | "Icons";

const property = (
  name: string,
  type: string,
  defaultValue: string,
  description: string,
): ApiProperty => ({ name, type, defaultValue, description });

const appearance = [
  property("className", "string", "—", "合并到组件的默认类名中；新增类名的 CSS 由消费项目提供。"),
  property("style", "React.CSSProperties", "—", "传给实际 DOM 元素的内联样式。"),
];
const asChild = property(
  "asChild",
  "boolean",
  "false",
  "把属性与行为合并到唯一子元素；自定义子组件必须透传 props 和 ref。",
);

export const apiConventions = [
  "以下列出库自定义属性、Radix 专有属性和常用原生属性；继承类型涵盖其余标准 DOM 属性与事件。除特别说明外，属性均为可选。",
  "默认值为 — 表示组件未设置该属性；浏览器或 Radix 的默认行为会在说明中注明。",
  "渲染 DOM 的组件支持 className、style、id、aria-* 和 data-*。Dialog 与 DialogPortal 不渲染自身 DOM，不接受 className、style 或 DOM ref。库会设置自身的 data-slot 标记。",
  "命名类型从 starzn-ui 导入：ButtonProps、InputProps、LabelProps、DialogContentProps。IconProps、LoaderIconProps 从 starzn-ui/icons 导入。其他组件可通过 React.ComponentProps<typeof Component> 获取属性类型，通过 React.ComponentRef<typeof Component> 获取 ref 元素类型。",
];

export const componentApi: Record<ComponentName, ComponentApi> = {
  Icons: {
    summary: "从 starzn-ui/icons 按名称导入的 12 个 SVG 动效图标；无额外运行时依赖。",
    parts: [
      {
        name: "IconProps",
        description: "所有图标共用 IconProps；LoaderIcon 额外支持 spin。ref 指向 SVGSVGElement。",
        inherits: 'React.ComponentPropsWithRef<"svg">，排除 children 和 dangerouslySetInnerHTML。',
        properties: [
          property(
            "size",
            "number | string",
            "24",
            "同时设置宽高；原生 width / height 可以分别覆盖。",
          ),
          property("color", "string", "继承", "图标默认使用 currentColor，跟随父元素文字颜色。"),
          property("strokeWidth", "number | string", "1.75", "SVG 线宽，基于 24 × 24 坐标系。"),
          property(
            "animate",
            "boolean",
            "—",
            "省略：悬停或聚焦触发；true：播放一次；false：关闭。再次播放需先设 false 再设 true，或更改 key。",
          ),
          property(
            "label",
            "string",
            "—",
            "独立传达含义时提供可访问名称，自动设置 role=img；默认作为装饰隐藏。也支持 aria-label / aria-labelledby。",
          ),
          property(
            "spin（仅 LoaderIcon）",
            "boolean",
            "false",
            "持续旋转以表达加载中；animate=false 或系统减少动态效果时停止。",
          ),
          ...appearance,
          property("ref", "React.Ref<SVGSVGElement>", "—", "原生 SVG ref；不是动画控制句柄。"),
        ],
      },
    ],
    notes: [
      "导出：ArrowUpRightIcon、CopyIcon、CheckIcon、PlusIcon、CloseIcon、SunIcon、MoonIcon、LoaderIcon、SearchIcon、SettingsIcon、DownloadIcon、HeartIcon。",
      "引入 starzn-ui/icons.css 即可独立使用。组件库的 styles.css 已包含图标样式，二选一即可。",
      "Button 自动触发其内部图标。原生 button / a 加 data-starzn-icon-trigger 后，悬停或键盘聚焦也会触发子图标；禁用控件不触发自动动画。",
      "所有图标尊重 prefers-reduced-motion。默认动画只播放一次；仅 LoaderIcon 的 spin 表示持续加载状态。",
      "图标本身不是按钮。只有图标的按钮应在按钮上设置 aria-label，图标保持装饰语义。",
    ],
    example:
      'import { DownloadIcon, LoaderIcon } from "starzn-ui/icons";\nimport "starzn-ui/icons.css";\n\n<button type="button" data-starzn-icon-trigger>\n  <DownloadIcon size={18} /> 下载\n</button>\n<LoaderIcon spin={loading} label="加载状态" />',
    references: [],
  },
  Button: {
    summary: "默认渲染原生 button，提供外观变体、尺寸、加载状态和 asChild 组合。",
    parts: [
      {
        name: "Button",
        description: "导出类型：ButtonProps。默认模式的 ref 指向 HTMLButtonElement。",
        inherits: 'React.ComponentPropsWithRef<"button">；asChild 模式继承 Radix Slot.Root 属性。',
        properties: [
          property(
            "variant",
            '"primary" | "secondary" | "outline" | "ghost" | "destructive" | "link" | null',
            '"primary"',
            "视觉变体。显式传 null 会移除该组变体类，不会使用默认变体。",
          ),
          property(
            "size",
            '"sm" | "md" | "lg" | "icon" | null',
            '"md"',
            "sm 高 32px、md 高 40px、lg 高 44px，icon 为 40px 正方形（根字号 16px 时）。null 移除尺寸类。",
          ),
          asChild,
          property(
            "loading",
            "boolean",
            "false",
            "仅原生按钮可用。显示加载图标、保留 children、设置 aria-busy，并禁用按钮。",
          ),
          property(
            "disabled",
            "boolean",
            "—（未禁用）",
            "仅原生按钮可用。实际禁用条件为 disabled 或 loading。",
          ),
          property(
            "type",
            '"button" | "submit" | "reset"',
            '"button"',
            "默认不会提交表单。asChild 模式由子元素决定自己的 type。",
          ),
          property(
            "children",
            "React.ReactNode；asChild 时为 React.ReactElement",
            "—",
            "按钮内容。asChild 时必须提供唯一 React 元素，不能使用多个节点或 Fragment 代替目标元素。",
          ),
          property(
            "onClick",
            "React.MouseEventHandler<HTMLButtonElement>",
            "—",
            "原生按钮的点击回调；asChild 模式使用目标元素的事件语义。",
          ),
          property(
            "ref",
            "React.Ref<HTMLButtonElement>；asChild 时为 React.Ref<HTMLElement>",
            "—",
            "获取实际按钮或子元素；链接可传 HTMLAnchorElement ref。",
          ),
          ...appearance,
        ],
      },
    ],
    notes: [
      "asChild 模式在类型上禁止包装层的 loading 和 disabled。链接的禁用与加载行为由子元素自己实现；给链接设置 aria-disabled 不会自动阻止导航。",
      "原生按钮还支持 name、value、form、formAction、autoFocus 等属性。asChild 链接的 href、target 等应写在子链接上。",
      "只有图标的按钮需要 aria-label；variant=link 只改变外观，链接语义需要配合 asChild 和 a 元素。",
    ],
    example:
      '<Button type="submit" loading={saving}>保存</Button>\n<Button variant="outline" size="sm">取消</Button>\n<Button asChild variant="link">\n  <a href="/settings">打开设置</a>\n</Button>',
    references: [
      {
        label: "React 原生元素属性",
        href: "https://react.dev/reference/react-dom/components/common",
      },
      {
        label: "Radix asChild 组合约定",
        href: "https://www.radix-ui.com/primitives/docs/guides/composition",
      },
    ],
  },
  Input: {
    summary: "原生 input 的样式封装，值、验证规则与表单状态都由消费项目维护。",
    parts: [
      {
        name: "Input",
        description: "导出类型：InputProps。始终渲染 input，不提供 asChild 或自定义 variant。",
        inherits: 'React.ComponentPropsWithRef<"input">',
        properties: [
          property(
            "type",
            "React.HTMLInputTypeAttribute",
            '—（浏览器默认为 "text"）',
            "透传原生类型。默认外观面向文本类输入，如 text、email、password、search、number；不提供 Checkbox、Radio 等专用外观。",
          ),
          property(
            "value",
            "string | number | readonly string[]",
            "—",
            "受控值。文本输入通常传 string，并通过 onChange 同步更新。",
          ),
          property(
            "defaultValue",
            "string | number | readonly string[]",
            "—",
            "非受控初始值；不要与 value 同时使用。",
          ),
          property(
            "onChange",
            "React.ChangeEventHandler<HTMLInputElement>",
            "—",
            "值变化回调，通过 event.target.value 读取文本。",
          ),
          property("id", "string", "—", "与 Label.htmlFor 对应，建立可访问的名称关联。"),
          property("name", "string", "—", "表单提交字段名。"),
          property("placeholder", "string", "—", "空值提示，不能替代 Label。"),
          property(
            "disabled",
            "boolean",
            "—（未禁用）",
            "禁用交互、使用禁用外观；原生表单提交不会包含此字段。",
          ),
          property(
            "readOnly",
            "boolean",
            "—（可编辑）",
            "禁止修改，仍可聚焦和提交值；与 disabled 不同。",
          ),
          property(
            "required",
            "boolean",
            "—（非必填）",
            "启用浏览器的必填校验，不生成错误说明文字。",
          ),
          property(
            "aria-invalid",
            'boolean | "true" | "false" | "grammar" | "spelling"',
            "—",
            "声明错误状态；true 或字符串 true 会启用库的错误边框。",
          ),
          property(
            "aria-describedby",
            "string",
            "—",
            "提示或错误说明元素的 id，多个 id 用空格分隔。",
          ),
          property(
            "autoComplete",
            'React.InputHTMLAttributes<HTMLInputElement>["autoComplete"]',
            "—",
            "如 name、email、current-password，沿用浏览器自动填充规则。",
          ),
          property("ref", "React.Ref<HTMLInputElement>", "—", "访问输入元素，例如调用 focus()。"),
          ...appearance,
        ],
      },
    ],
    notes: [
      "同时透传 min、max、step、minLength、maxLength、pattern、inputMode、autoFocus、onBlur、onFocus 等原生属性和事件。size 是原生 input 的字符数属性，不是库的视觉尺寸变体。",
      "库不接受 error、status、variant 等业务属性。使用 aria-invalid 标记错误，再由消费项目渲染错误说明。",
      "受控输入应保持同一种控制方式；初始空文本使用空字符串，避免从 undefined 切换到字符串。",
    ],
    example:
      '<Label htmlFor="email">邮箱</Label>\n<Input\n  id="email"\n  name="email"\n  type="email"\n  value={email}\n  onChange={(event) => setEmail(event.target.value)}\n  aria-invalid={Boolean(error)}\n  aria-describedby={error ? "email-error" : undefined}\n/>\n{error && <p id="email-error" role="alert">{error}</p>}',
    references: [
      {
        label: "React input 完整原生属性",
        href: "https://react.dev/reference/react-dom/components/input",
      },
    ],
  },
  Label: {
    summary: "基于 Radix Label，默认渲染 label，用于关联可访问的表单字段名称。",
    parts: [
      {
        name: "Label",
        description: "导出类型：LabelProps。",
        inherits: "React.ComponentPropsWithRef<typeof RadixLabel.Root>",
        properties: [
          property("htmlFor", "string", "—", "目标输入元素的 id。点击标签可聚焦关联字段。"),
          asChild,
          property("children", "React.ReactNode", "—", "可见的字段名称；asChild 时使用唯一元素。"),
          property(
            "ref",
            "React.Ref<HTMLLabelElement>",
            "—",
            "默认指向 label；asChild 改变元素时要注意继承类型仍以 label 为基准。",
          ),
          ...appearance,
        ],
      },
    ],
    notes: [
      "也可以用 Label 包裹输入元素完成关联。使用 asChild 改成其他标签时，由消费项目保证标签语义和关联仍然正确。",
      "Label 没有 required 或 disabled 属性来驱动样式，也不会自动生成必填星号；在字段上设置 required，并自行组合说明文字。",
    ],
    example:
      '<Label htmlFor="project-name">项目名称</Label>\n<Input id="project-name" name="projectName" required />',
    references: [
      {
        label: "Radix Label 属性与语义",
        href: "https://www.radix-ui.com/primitives/docs/components/label",
      },
    ],
  },
  Dialog: {
    summary: "组合式对话框。状态放在 Dialog，内容、样式和关闭拦截放在 DialogContent。",
    parts: [
      {
        name: "Dialog",
        description: "对应 Radix Dialog.Root。只提供上下文，不渲染额外 DOM。",
        inherits: "React.ComponentProps<typeof RadixDialog.Root>",
        properties: [
          property("open", "boolean", "—", "受控打开状态，与 onOpenChange 配合使用。"),
          property("defaultOpen", "boolean", "—（初始关闭）", "非受控模式的初始状态。"),
          property(
            "onOpenChange",
            "(open: boolean) => void",
            "—",
            "请求改变状态时调用，不接收可取消的事件。受控模式可决定是否采纳新状态。",
          ),
          property(
            "modal",
            "boolean",
            "true",
            "模态模式约束焦点和外部交互；false 时不渲染模态遮罩、不约束焦点。",
          ),
          property("children", "React.ReactNode", "—", "组合 Trigger、Content 等子组件。"),
        ],
      },
      {
        name: "DialogContent",
        description:
          "导出类型：DialogContentProps。内置 Portal、遮罩和可选的右上角关闭按钮，无需重复包裹 DialogPortal。",
        inherits: "React.ComponentPropsWithRef<typeof RadixDialog.Content> + Starzn UI 扩展属性",
        properties: [
          property(
            "showCloseButton",
            "boolean",
            "true",
            "显示内置关闭按钮。隐藏后仍默认允许 Escape 和外部点击关闭。",
          ),
          property("closeLabel", "string", '"关闭"', "内置关闭按钮的可访问名称，可用于本地化。"),
          property(
            "overlayClassName",
            "string",
            "—",
            "合并到内置遮罩的类名。内容样式使用 className。",
          ),
          property(
            "container",
            "Element | DocumentFragment | null",
            "document.body（挂载后）",
            "内部 Portal 的挂载容器；主题仍采用应用根主题。",
          ),
          property(
            "onOpenAutoFocus",
            "(event: Event) => void",
            "—",
            "打开时自动聚焦前调用；preventDefault() 可接管初始焦点。",
          ),
          property(
            "onCloseAutoFocus",
            "(event: Event) => void",
            "—",
            "关闭时恢复焦点前调用；preventDefault() 可接管焦点恢复。",
          ),
          property(
            "onEscapeKeyDown",
            "(event: KeyboardEvent) => void",
            "—",
            "按 Escape 时调用；preventDefault() 阻止本次 Escape 关闭。",
          ),
          property(
            "onPointerDownOutside",
            "(event: CustomEvent<{ originalEvent: PointerEvent }>) => void",
            "—",
            "内容外指针交互时调用；preventDefault() 阻止该次外部点击关闭。",
          ),
          property(
            "onFocusOutside",
            "(event: CustomEvent<{ originalEvent: FocusEvent }>) => void",
            "—",
            "焦点移到内容外时调用；可通过 preventDefault() 阻止相应默认处理。",
          ),
          property(
            "onInteractOutside",
            "(event: CustomEvent<{ originalEvent: PointerEvent | FocusEvent }>) => void",
            "—",
            "外部指针或焦点交互的统一回调；可取消默认处理。",
          ),
          property(
            "deferPointerDownOutside",
            "boolean",
            "—",
            "继承自当前 Radix 版本：把外部 pointerdown 的处理延迟到 click，供第三方交互取消使用。",
          ),
          property(
            "aria-describedby",
            "string | undefined",
            "自动关联 DialogDescription",
            "无说明文本时，省略 DialogDescription 并显式传 undefined。",
          ),
          property(
            "asChild",
            "boolean",
            "false",
            "合并到子元素时必须 showCloseButton={false}，并提供唯一能透传 props/ref 的子元素。",
          ),
          property(
            "forceMount",
            "true",
            "—",
            "继承属性，仅传到内部 Radix Content；当前包装不强制挂载内部 Portal / Overlay，不应据此让关闭的整个弹层保持挂载。",
          ),
          property(
            "ref",
            "React.Ref<HTMLDivElement>",
            "—",
            "默认指向内容节点，不是遮罩或 Portal 容器。",
          ),
          ...appearance,
        ],
        notes: [
          "关闭拦截需按行为设置；隐藏关闭图标并不会禁用其他关闭方式。涉及保存流程时，建议同时使用受控 open 和可取消事件。",
        ],
      },
      {
        name: "DialogTrigger / DialogClose",
        description:
          "分别请求打开和关闭 Dialog，默认渲染原生 button；常用 asChild 复用 Button 的外观。",
        inherits: "Radix Trigger / Close 的原生 button 属性与 ref",
        properties: [
          asChild,
          property(
            "type",
            '"button" | "submit" | "reset"',
            '"button"',
            "原生触发器和关闭按钮的类型；asChild 时检查实际子元素的类型。",
          ),
          property(
            "disabled",
            "boolean",
            "—",
            "默认 button 的禁用状态。asChild 时由实际子元素负责禁用语义。",
          ),
          property(
            "onClick",
            "React.MouseEventHandler<HTMLButtonElement>",
            "—",
            "可执行自己的行为；preventDefault() 可阻止这次默认开关动作。",
          ),
          property("children", "React.ReactNode", "—", "触发器内容；asChild 时为唯一元素。"),
          property(
            "ref",
            "React.Ref<HTMLButtonElement>",
            "—",
            "默认指向 button；Radix 类型以默认元素为基准。",
          ),
          ...appearance,
        ],
      },
      {
        name: "DialogTitle / DialogDescription",
        description: "分别默认渲染 h2 与 p，为对话框提供可访问名称和描述。",
        inherits: "Radix Title / Description 的原生 h2 / p 属性与 ref",
        properties: [
          asChild,
          property("children", "React.ReactNode", "—", "标题或说明内容；asChild 时使用唯一元素。"),
          property(
            "ref",
            "React.Ref<HTMLHeadingElement> / React.Ref<HTMLParagraphElement>",
            "—",
            "对应标题或说明元素。",
          ),
          ...appearance,
        ],
        notes: ["应提供 DialogTitle；省略说明时在 Content 上设置 aria-describedby={undefined}。"],
      },
      {
        name: "DialogHeader / DialogFooter",
        description: "内容布局容器，默认渲染 div；Header 组织标题与说明，Footer 排列操作按钮。",
        inherits: 'React.ComponentPropsWithRef<"div">',
        properties: [
          property("children", "React.ReactNode", "—", "要排版的内容。"),
          property("ref", "React.Ref<HTMLDivElement>", "—", "获取布局容器元素。"),
          ...appearance,
        ],
        notes: ["这两个布局组件不提供 asChild，也不负责提交或关闭逻辑。"],
      },
      {
        name: "DialogPortal",
        description: "直接导出的 Radix Portal。DialogContent 已内置该组件，通常无需单独使用。",
        inherits: "React.ComponentProps<typeof RadixDialog.Portal>",
        properties: [
          property(
            "container",
            "Element | DocumentFragment | null",
            "document.body（挂载后）",
            "自定义挂载位置。",
          ),
          property("forceMount", "true", "—", "保留此 Portal 的子节点，供自行组合的动画使用。"),
          property(
            "children",
            "React.ReactNode",
            "—",
            "要传送到容器中的内容；不支持 DOM ref、className 或 asChild。",
          ),
        ],
      },
      {
        name: "DialogOverlay",
        description:
          "带默认遮罩样式的 Radix Overlay。DialogContent 已内置遮罩；通常使用 overlayClassName 定制。",
        inherits: "React.ComponentPropsWithRef<typeof RadixDialog.Overlay>",
        properties: [
          asChild,
          property(
            "forceMount",
            "true",
            "—",
            "控制此 Overlay 挂载，仍需保证外层 Portal 已挂载；modal=false 时不渲染。",
          ),
          property("ref", "React.Ref<HTMLDivElement>", "—", "默认指向遮罩元素。"),
          ...appearance,
        ],
      },
    ],
    notes: [
      "事件中的 Event、KeyboardEvent、PointerEvent 和 FocusEvent 为浏览器原生事件类型；outside 回调通过 event.detail.originalEvent 读取原事件。",
      "Trigger、Content、Overlay 输出 data-state=open/closed，可用于状态样式。DialogContent 已处理 Portal、Overlay 和关闭按钮，不要照搬 Radix 示例再添加一套。",
      "首版没有 title、description、onConfirm、onCancel 等业务简写属性；使用 Title、Description、Footer 和自己的事件处理器组合。",
    ],
    example:
      '<Dialog open={open} onOpenChange={(next) => { if (!saving) setOpen(next); }}>\n  <DialogTrigger asChild><Button>编辑资料</Button></DialogTrigger>\n  <DialogContent\n    showCloseButton={!saving}\n    onEscapeKeyDown={(event) => { if (saving) event.preventDefault(); }}\n    onInteractOutside={(event) => { if (saving) event.preventDefault(); }}\n  >\n    <DialogHeader>\n      <DialogTitle>编辑资料</DialogTitle>\n      <DialogDescription>保存完成后关闭对话框。</DialogDescription>\n    </DialogHeader>\n    <DialogFooter>\n      <DialogClose asChild><Button variant="outline" disabled={saving}>取消</Button></DialogClose>\n      <Button loading={saving} onClick={save}>保存</Button>\n    </DialogFooter>\n  </DialogContent>\n</Dialog>',
    references: [
      {
        label: "Radix Dialog 完整原始 API",
        href: "https://www.radix-ui.com/primitives/docs/components/dialog",
      },
    ],
  },
};
