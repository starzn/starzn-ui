import { CodeBlock } from "./CodeBlock";
import { apiConventions, type ComponentName, componentApi } from "./component-api";

export function ApiReference({ name }: { name: ComponentName }) {
  const api = componentApi[name];
  return (
    <div className="api-reference">
      <div className="api-intro">
        <h2>{name} API</h2>
        <p>{api.summary}</p>
        <p>未标注为必填的属性均可省略。默认值「—」表示组件没有设置该属性。</p>
      </div>
      {api.parts.map((part) => (
        <section className="api-part" key={part.name} aria-label={`${part.name} 属性`}>
          {api.parts.length > 1 && <h3>{part.name}</h3>}
          <p>{part.description}</p>
          <p className="api-inherits">
            继承：<code>{part.inherits}</code>
          </p>
          <p className="api-scroll-hint">横向滚动表格可查看默认值和说明。</p>
          <section
            className="api-table-scroll"
            aria-label={`${part.name} 属性表，可横向滚动`}
            // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users must be able to scroll the property table on narrow screens.
            tabIndex={0}
          >
            <table className="api-table">
              <caption className="sr-only">{part.name} 的属性、类型、默认值和说明</caption>
              <thead>
                <tr>
                  <th scope="col">属性</th>
                  <th scope="col">类型</th>
                  <th scope="col">默认值</th>
                  <th scope="col">说明</th>
                </tr>
              </thead>
              <tbody>
                {part.properties.map((prop) => (
                  <tr key={prop.name}>
                    <th scope="row">
                      <code>{prop.name}</code>
                    </th>
                    <td>
                      <code>{prop.type}</code>
                    </td>
                    <td>
                      <code>{prop.defaultValue}</code>
                    </td>
                    <td>{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          {part.notes && (
            <ul className="api-notes">
              {part.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <section className="api-guidance" aria-label={`${name} 使用说明`}>
        <h3>使用说明</h3>
        <ul className="api-notes">
          {api.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <CodeBlock className="api-example" code={api.example} />
      </section>
      <details className="api-conventions">
        <summary>通用属性与类型说明</summary>
        <ul className="api-notes">
          {apiConventions.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </details>
      {api.references.length > 0 && (
        <div className="api-references">
          <span>继承属性参考</span>
          {api.references.map((reference) => (
            <a key={reference.href} href={reference.href} target="_blank" rel="noreferrer">
              {reference.label} ↗
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
