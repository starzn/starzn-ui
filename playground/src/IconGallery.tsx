import { useEffect, useRef, useState } from "react";
import { Button, Input, Label } from "starzn-ui";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  HeartIcon,
  LoaderIcon,
  MoonIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  SunIcon,
} from "starzn-ui/icons";
import { CodeBlock } from "./CodeBlock";

const icons = [
  { name: "ArrowUpRightIcon", label: "箭头", component: ArrowUpRightIcon },
  { name: "CopyIcon", label: "复制", component: CopyIcon },
  { name: "CheckIcon", label: "勾选", component: CheckIcon },
  { name: "PlusIcon", label: "新增", component: PlusIcon },
  { name: "CloseIcon", label: "关闭", component: CloseIcon },
  { name: "SunIcon", label: "太阳", component: SunIcon },
  { name: "MoonIcon", label: "月亮", component: MoonIcon },
  { name: "LoaderIcon", label: "加载", component: LoaderIcon },
  { name: "SearchIcon", label: "搜索", component: SearchIcon },
  { name: "SettingsIcon", label: "设置", component: SettingsIcon },
  { name: "DownloadIcon", label: "下载", component: DownloadIcon },
  { name: "HeartIcon", label: "心形 收藏", component: HeartIcon },
];

export function IconGallery() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("DownloadIcon");
  const [replay, setReplay] = useState(0);
  const [copied, setCopied] = useState("");
  const [liked, setLiked] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const filtered = icons.filter(({ name, label }) =>
    `${name} ${label}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const code = `import { ${selected} } from "starzn-ui/icons";\nimport "starzn-ui/icons.css";\n\n<${selected} size={24} />`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied("图标用法已复制");
    } catch {
      setCopied("复制失败，请选中下方代码复制。");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(""), 2400);
  }

  return (
    <div className="icon-gallery">
      <div className="icon-gallery-toolbar">
        <div className="field icon-search">
          <Label htmlFor="icon-search">查找图标</Label>
          <Input
            id="icon-search"
            type="search"
            value={query}
            placeholder="搜索名称，例如：复制、heart"
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <span className="field-hint" role="status">
          {filtered.length} / {icons.length} 个图标
        </span>
      </div>
      <fieldset className="icon-grid" aria-label="图标预览">
        {filtered.map(({ name, label, component: Glyph }) => (
          <button
            key={name}
            type="button"
            className="icon-tile"
            data-starzn-icon-trigger=""
            aria-label={`预览 ${name}`}
            aria-pressed={selected === name}
            onClick={() => {
              setSelected(name);
              setReplay((value) => value + 1);
              setCopied("");
            }}
          >
            <Glyph
              key={selected === name ? replay : 0}
              size={28}
              animate={selected === name && replay > 0 ? true : undefined}
            />
            <span>{name.replace("Icon", "")}</span>
            <span className="sr-only">{label}</span>
          </button>
        ))}
      </fieldset>
      {filtered.length === 0 && (
        <div className="icon-empty">
          <p>没有找到匹配的图标，试试中文用途或英文名称。</p>
          <Button variant="outline" size="sm" onClick={() => setQuery("")}>
            清空搜索
          </Button>
        </div>
      )}
      <div className="icon-selected">
        <div className="icon-selected-heading">
          <h3>{selected}</h3>
          <Button variant="ghost" size="sm" onClick={copy} aria-label="复制当前图标用法">
            <CopyIcon size={16} />
            复制用法
          </Button>
        </div>
        <CodeBlock className="api-example" code={code} />
        <p className="field-hint">已引入 starzn-ui/styles.css 时，无需再引入 icons.css。</p>
        <span className="sr-only" role="status">
          {copied}
        </span>
      </div>
      <div className="icon-composition">
        <div>
          <h3>在操作中使用</h3>
          <p className="field-hint">试试悬停、Tab 聚焦和点击收藏。图标继承文字颜色。</p>
        </div>
        <Button
          variant="outline"
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
          aria-label="收藏示例"
        >
          <HeartIcon size={18} animate={liked} fill={liked ? "currentColor" : "none"} />
          {liked ? "已收藏" : "收藏"}
        </Button>
      </div>
    </div>
  );
}
