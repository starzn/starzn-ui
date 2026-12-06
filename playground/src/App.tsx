import type { FormEvent, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "starzn-ui";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MoonIcon,
  PlusIcon,
  SunIcon,
} from "starzn-ui/icons";
import { ApiReference } from "./ApiReference";
import { CodeBlock } from "./CodeBlock";
import type { ComponentName } from "./component-api";
import { IconGallery } from "./IconGallery";

const sections = ["Icons", "Button", "Input", "Label", "Dialog"];
const palette = {
  blue: {
    name: "蓝色",
    light: ["#265bc7", "#194aa9", "#ffffff"],
    dark: ["#9abbff", "#b6cdff", "#142346"],
  },
  teal: {
    name: "青色",
    light: ["#08766b", "#065e55", "#ffffff"],
    dark: ["#78d6c5", "#a0e5d9", "#073b33"],
  },
  plum: {
    name: "紫色",
    light: ["#7847b2", "#62358f", "#ffffff"],
    dark: ["#d2b1f8", "#e0c9fa", "#341951"],
  },
};
type Brand = keyof typeof palette;

function GithubMark() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 19c-4 1-4-2-5-2m10 5v-4a3.5 3.5 0 0 0-1-3c3.3-.4 6.5-1.6 6.5-7A5.4 5.4 0 0 0 18 4c.1-1-.1-2-.4-3 0 0-1.2-.4-3.6 1a13 13 0 0 0-6 0C5.6.6 4.4 1 4.4 1 4.1 2 3.9 3 4 4a5.4 5.4 0 0 0-1.5 4c0 5.4 3.2 6.6 6.5 7a3.5 3.5 0 0 0-1 3v4" />
    </svg>
  );
}

function CopyButton({ value, label = "复制代码" }: { value: string; label?: string }) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("已复制");
    } catch {
      setMessage("复制失败，请选中代码复制");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 2400);
  }
  return (
    <span className="copy-control">
      <Button variant="ghost" size="sm" onClick={copy} aria-label={label}>
        {message === "已复制" ? <CheckIcon size={16} animate /> : <CopyIcon size={16} />}
        <span>{message === "已复制" ? "已复制" : message ? "请手动复制" : "复制"}</span>
      </Button>
      <span className="sr-only" role="status">
        {message}
      </span>
    </span>
  );
}

function Specimen({
  name,
  description,
  code,
  children,
  note,
  active,
  controls,
}: {
  name: ComponentName;
  description: string;
  code: string;
  children: ReactNode;
  note: string;
  active: boolean;
  controls: ReactNode;
}) {
  const [codeOpen, setCodeOpen] = useState(false);
  const id = useId();
  if (!active) return null;
  const slug = name.toLowerCase();
  return (
    <article id={slug} className="specimen" aria-labelledby={`${id}-heading`}>
      <div className="section-heading">
        <div>
          <h1 id={`${id}-heading`} tabIndex={-1} data-doc-heading>
            {name}
          </h1>
          <p>{description}</p>
        </div>
      </div>
      {controls}
      <div className="document-layout">
        <nav className="document-toc" aria-label={`${name} 页内目录`}>
          <span>本页内容</span>
          <a href={`#${slug}-examples`}>代码演示</a>
          <a href={`#${slug}-api`}>API</a>
        </nav>
        <div className="document-body">
          <section
            id={`${slug}-examples`}
            className="document-examples"
            aria-labelledby={`${id}-examples-heading`}
          >
            <h2 id={`${id}-examples-heading`}>代码演示</h2>
            <div className="demo-box">
              <div className="specimen-stage">{children}</div>
              <div className="demo-description">
                <h3>{name} 示例</h3>
                <p>{note}</p>
              </div>
              <div className="specimen-toolbar">
                <span className="demo-language">React / TypeScript</span>
                <div className="demo-actions">
                  <CopyButton value={code} label={`复制 ${name} 用法`} />
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-expanded={codeOpen}
                    aria-controls={`${id}-code`}
                    onClick={() => setCodeOpen(!codeOpen)}
                  >
                    <span aria-hidden="true">&lt;/&gt;</span>
                    {codeOpen ? `收起 ${name} 代码` : `展开 ${name} 代码`}
                  </Button>
                </div>
              </div>
              <div id={`${id}-code`} className="specimen-code" hidden={!codeOpen}>
                {codeOpen && <CodeBlock code={code} />}
              </div>
            </div>
          </section>
          <section id={`${slug}-api`} className="specimen-api" aria-label={`${name} API 文档`}>
            <ApiReference name={name} />
          </section>
        </div>
      </div>
    </article>
  );
}

function documentFromHash() {
  const slug = window.location.hash.slice(1).split("-")[0];
  return [...sections.map((name) => name.toLowerCase()), "usage"].includes(slug) ? slug : "icons";
}

function ButtonExamples() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function save() {
    setLoading(true);
    setStatus("正在保存示例…");
    timer.current = setTimeout(() => {
      setLoading(false);
      setStatus("示例已保存");
    }, 1200);
  }
  return (
    <div className="button-examples">
      <div className="example-line">
        <span className="example-caption">外观</span>
        <div className="button-row">
          <Button onClick={() => setStatus("已触发主要操作")}>主要操作</Button>
          <Button variant="secondary" onClick={() => setStatus("已触发次要操作")}>
            次要操作
          </Button>
          <Button variant="outline" onClick={() => setStatus("已触发描边按钮")}>
            描边按钮
          </Button>
          <Button variant="ghost" onClick={() => setStatus("已触发轻量操作")}>
            轻量操作
          </Button>
          <Button
            variant="destructive"
            onClick={() => setStatus("已触发危险操作示例，未删除任何内容")}
          >
            危险操作
          </Button>
          <Button variant="link" asChild>
            <a href="#usage">
              文本链接
              <ArrowUpRightIcon size={16} />
            </a>
          </Button>
        </div>
      </div>
      <div className="example-line">
        <span className="example-caption">尺寸与状态</span>
        <div className="button-row">
          <Button size="sm" variant="outline" onClick={() => setStatus("小尺寸按钮")}>
            小尺寸
          </Button>
          <Button size="lg" variant="outline" onClick={() => setStatus("大尺寸按钮")}>
            大尺寸
          </Button>
          <Button
            size="icon"
            variant="outline"
            aria-label="添加示例"
            onClick={() => setStatus("已添加一个示例")}
          >
            <PlusIcon size={16} />
          </Button>
          <Button disabled>不可用</Button>
          <Button loading={loading} onClick={save}>
            保存示例
          </Button>
        </div>
      </div>
      <p className="example-status" role="status">
        {status || "点击任一按钮，体验反馈。"}
      </p>
    </div>
  );
}

function InputExamples() {
  const [value, setValue] = useState("");
  return (
    <div className="input-examples">
      <div className="field">
        <Label htmlFor="name-example">项目名称</Label>
        <Input
          id="name-example"
          placeholder="例如：我的个人网站"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-describedby="name-hint"
        />
        <p className="field-hint" id="name-hint">
          {value ? `当前输入：${value}` : "输入即更新，表单状态由应用控制。"}
        </p>
      </div>
      <div className="field">
        <Label htmlFor="invalid-example">联系邮箱</Label>
        <Input
          id="invalid-example"
          type="email"
          defaultValue="hello@"
          aria-invalid="true"
          aria-describedby="email-error"
        />
        <p className="field-error" id="email-error">
          请填写完整的邮箱地址。
        </p>
      </div>
      <div className="field">
        <Label htmlFor="disabled-example">只读演示</Label>
        <Input id="disabled-example" disabled value="暂不可编辑" readOnly />
        <p className="field-hint">禁用状态仍保留清晰的内容。</p>
      </div>
    </div>
  );
}

function ProfileExample() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Starzn");
  const [email, setEmail] = useState("hello@example.com");
  const [draftName, setDraftName] = useState(name);
  const [draftEmail, setDraftEmail] = useState(email);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const nameRef = useRef<HTMLInputElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  function changeOpen(next: boolean) {
    if (saving) return;
    if (next) {
      setDraftName(name);
      setDraftEmail(email);
      setError("");
    }
    setOpen(next);
  }
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draftName.trim()) {
      setError("请填写展示名称。");
      nameRef.current?.focus();
      return;
    }
    setSaving(true);
    setMessage("");
    timer.current = setTimeout(() => {
      setName(draftName.trim());
      setEmail(draftEmail);
      setSaving(false);
      setOpen(false);
      setMessage("资料已更新，仅保存在当前演示页面。");
    }, 1300);
  }
  return (
    <div className="profile-example">
      <div className="profile-summary">
        <div className="profile-avatar" aria-hidden="true">
          {name.slice(0, 1).toUpperCase()}
        </div>
        <div>
          <strong data-testid="profile-name">{name}</strong>
          <span>{email}</span>
        </div>
        <span className="demo-tag">演示资料</span>
      </div>
      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">
            编辑资料
            <ArrowUpRightIcon size={16} />
          </Button>
        </DialogTrigger>
        <DialogContent
          showCloseButton={!saving}
          onEscapeKeyDown={(event) => {
            if (saving) event.preventDefault();
          }}
          onPointerDownOutside={(event) => {
            if (saving) event.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle>编辑资料</DialogTitle>
            <DialogDescription>修改演示资料，体验完整的表单与弹窗交互。</DialogDescription>
          </DialogHeader>
          <form className="profile-form" onSubmit={save}>
            <div className="field">
              <Label htmlFor="profile-name">展示名称</Label>
              <Input
                ref={nameRef}
                id="profile-name"
                name="displayName"
                value={draftName}
                onChange={(event) => {
                  setDraftName(event.target.value);
                  setError("");
                }}
                aria-invalid={!!error}
                aria-describedby={error ? "profile-error" : undefined}
                disabled={saving}
              />
              {error && (
                <p id="profile-error" className="field-error" role="alert">
                  {error}
                </p>
              )}
            </div>
            <div className="field">
              <Label htmlFor="profile-email">联系邮箱</Label>
              <Input
                id="profile-email"
                name="email"
                type="email"
                required
                value={draftEmail}
                onChange={(event) => setDraftEmail(event.target.value)}
                disabled={saving}
              />
            </div>
            <p className="field-hint">仅在此页面中演示，不会发送到服务器。</p>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" disabled={saving}>
                  取消
                </Button>
              </DialogClose>
              <Button type="submit" loading={saving}>
                保存修改
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p className="profile-status" role="status">
        {message || "打开弹窗，试试键盘操作与异步保存。"}
      </p>
    </div>
  );
}

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [brand, setBrand] = useState<Brand>("blue");
  const [active, setActive] = useState(documentFromHash);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const colors = palette[brand][theme];
    ["--starzn-primary", "--starzn-primary-hover", "--starzn-primary-foreground"].forEach(
      (property, index) => {
        document.documentElement.style.setProperty(property, colors[index]);
      },
    );
    document.documentElement.style.setProperty("--starzn-ring", colors[0]);
  }, [theme, brand]);
  useEffect(() => {
    let frame = 0;
    function navigate() {
      const hash = window.location.hash.slice(1);
      if (hash !== "main") setActive(documentFromHash());
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(hash) ?? document.getElementById(documentFromHash());
        target?.scrollIntoView({ block: "start", behavior: "instant" });
        const heading = target?.querySelector<HTMLElement>("[data-doc-heading]");
        if (hash === "main") document.getElementById("main")?.focus({ preventScroll: true });
        else heading?.focus({ preventScroll: true });
      });
    }
    window.addEventListener("hashchange", navigate);
    navigate();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", navigate);
    };
  }, []);
  useEffect(() => {
    document.title = `${active === "usage" ? "开始使用" : sections.find((name) => name.toLowerCase() === active)} · Starzn UI`;
  }, [active]);
  const themeControls = (
    <div className="theme-toolbar">
      <span>看看你的品牌色</span>
      <fieldset className="brand-options" aria-label="品牌色">
        {(Object.keys(palette) as Brand[]).map((color) => (
          <button
            type="button"
            key={color}
            className={`brand-option ${color}`}
            aria-label={`品牌色：${palette[color].name}`}
            aria-pressed={brand === color}
            onClick={() => setBrand(color)}
          >
            <span className="swatch" />
            <span>{palette[color].name}</span>
            {brand === color && <CheckIcon size={12} animate />}
          </button>
        ))}
      </fieldset>
      <span className="theme-note">主题同步到所有组件</span>
    </div>
  );
  return (
    <>
      <a className="skip-link" href="#main">
        跳至内容
      </a>
      <header className="topbar">
        <a href="#icons" className="wordmark" aria-label="Starzn UI 首页">
          <span className="brand-mark" aria-hidden="true">
            ✳
          </span>
          Starzn UI<span className="version">0.1.0</span>
        </a>
        <div className="topbar-actions">
          <a
            className="github-link"
            aria-label="Starzn UI 的 GitHub 仓库"
            href="https://github.com/starzn/starzn-ui"
            target="_blank"
            rel="noreferrer"
          >
            <GithubMark />
            <span>GitHub</span>
            <ArrowUpRightIcon size={16} />
          </a>
          <span className="toolbar-divider" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={theme === "light" ? "切换深色主题" : "切换浅色主题"}
          >
            {theme === "light" ? <MoonIcon size={16} /> : <SunIcon size={16} />}
            <span>{theme === "light" ? "深色" : "浅色"}</span>
          </Button>
        </div>
      </header>
      <div className="page-shell">
        <aside className="sidebar">
          <a
            href="#usage"
            className="start-link"
            aria-current={active === "usage" ? "page" : undefined}
          >
            开始使用
            <ArrowUpRightIcon size={16} />
          </a>
          <p className="nav-label">组件</p>
          <nav aria-label="组件导航">
            <a
              href="#usage"
              className="mobile-start-link"
              aria-current={active === "usage" ? "page" : undefined}
            >
              开始使用
            </a>
            {sections.map((name) => (
              <a
                key={name}
                href={`#${name.toLowerCase()}`}
                aria-current={active === name.toLowerCase() ? "location" : undefined}
                className={active === name.toLowerCase() ? "active" : ""}
              >
                {name}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
          <div className="sidebar-note">
            <span className="status-dot" />
            本地开发版<p>小而完整，保持可组合。</p>
          </div>
        </aside>
        <main id="main" tabIndex={-1}>
          {active === "usage" && (
            <div className="intro">
              <div>
                <h1>基础组件</h1>
                <p>
                  熟悉的交互，一致的细节。
                  <br />
                  为你的下一个 React 项目，准备好四个起点。
                </p>
              </div>
              <span className="component-count">
                4 个组件<span>持续构建中</span>
              </span>
            </div>
          )}
          <Specimen
            name="Icons"
            active={active === "icons"}
            controls={themeControls}
            description="让操作有回应。独立维护的 SVG 动效图标，跟随你的主题。"
            note="悬停或键盘聚焦可预览，点击图标重播并查看用法。系统减少动态效果时保留静态图形。"
            code={
              'import { DownloadIcon } from "starzn-ui/icons";\nimport "starzn-ui/styles.css";\n\n<Button><DownloadIcon size={18} />下载</Button>'
            }
          >
            <IconGallery />
          </Specimen>
          <Specimen
            name="Button"
            active={active === "button"}
            controls={themeControls}
            description="清晰的操作入口，适应不同的层级与状态。"
            note="支持原生属性、ref 与 asChild。链接保留链接语义；loading 用于原生按钮。"
            code={
              '<Button>主要操作</Button>\n<Button variant="outline">描边按钮</Button>\n<Button loading={saving} type="submit">保存修改</Button>\n<Button asChild variant="link"><a href="/docs">查看文档</a></Button>'
            }
          >
            <ButtonExamples />
          </Specimen>
          <Specimen
            name="Input"
            active={active === "input"}
            controls={themeControls}
            description="轻量的输入框，把表单逻辑留在你的应用里。"
            note="原生输入属性完整传递。使用 aria-invalid 与 aria-describedby 关联错误状态。"
            code={
              '<Label htmlFor="project">项目名称</Label>\n<Input\n  id="project"\n  value={name}\n  onChange={(event) => setName(event.target.value)}\n  placeholder="例如：我的个人网站"\n/>'
            }
          >
            <InputExamples />
          </Specimen>
          <Specimen
            name="Label"
            active={active === "label"}
            controls={themeControls}
            description="一个明确的标签，让每次输入都有所指向。"
            note="通过 htmlFor 与输入框 id 关联。点击标签也能让对应输入框获得焦点。"
            code={
              '<Label htmlFor="workspace">工作空间</Label>\n<Input id="workspace" defaultValue="个人项目" />'
            }
          >
            <div className="label-example field">
              <Label htmlFor="workspace">
                工作空间<span className="optional-label">选填</span>
              </Label>
              <Input id="workspace" defaultValue="个人项目" />
              <p className="field-hint">点击“工作空间”，试试标签关联。</p>
            </div>
          </Specimen>
          <Specimen
            name="Dialog"
            active={active === "dialog"}
            controls={themeControls}
            description="需要专注时打开，让每一步都有清晰的开始与结束。"
            note="由 Radix 管理焦点与键盘。默认支持 Esc 和遮罩关闭，业务可以阻止关闭。"
            code={
              "<Dialog open={open} onOpenChange={setOpen}>\n  <DialogTrigger asChild><Button>编辑资料</Button></DialogTrigger>\n  <DialogContent>\n    <DialogHeader>\n      <DialogTitle>编辑资料</DialogTitle>\n      <DialogDescription>更新你的展示信息。</DialogDescription>\n    </DialogHeader>\n    {/* 在这里组合你的表单 */}\n  </DialogContent>\n</Dialog>"
            }
          >
            <ProfileExample />
          </Specimen>
          {active === "usage" && (
            <section id="usage" className="usage-section" aria-labelledby="usage-title">
              <div>
                <h2 id="usage-title">接入你的项目</h2>
                <p>安装本地打包产物，再引入组件和样式。基础使用无需配置 Tailwind。</p>
              </div>
              <div className="usage-code">
                <CopyButton
                  label="复制接入代码"
                  value={
                    'import { Button, Input, Label } from "starzn-ui";\nimport "starzn-ui/styles.css";'
                  }
                />
                <CodeBlock
                  code={
                    'import { Button, Input, Label } from "starzn-ui";\nimport "starzn-ui/styles.css";'
                  }
                />
              </div>
              <p className="field-hint">
                当前版本尚未发布到 npm。构建与本地安装步骤见仓库 README。
              </p>
            </section>
          )}
          <footer className="page-footer">
            <span>Starzn UI</span>
            <p>交互交给 Radix，样式与节奏由你掌握。</p>
            <a href="#main">回到顶部 ↑</a>
          </footer>
        </main>
      </div>
    </>
  );
}
