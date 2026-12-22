import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,n,s as r}from"./blocks-C8Sm30xp.js";import{n as i,r as a}from"./lib-C4LIjvmG.js";import{t as o}from"./jsx-runtime-BFdZsQg7.js";import{n as s,r as c,t as l}from"./dimensions.stories-CVjY_k81.js";function u(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...a(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(r,{of:s}),`
`,f.jsxs(t.h1,{id:`usechartwidth-usechartheight`,children:[f.jsx(t.code,{children:`useChartWidth`}),`, `,f.jsx(t.code,{children:`useChartHeight`})]}),`
`,f.jsxs(t.p,{children:[`The `,f.jsx(t.code,{children:`useChartWidth`}),` hook returns the width of the chart in pixels. `,f.jsx(t.code,{children:`useChartHeight`}),` returns the height of the chart in pixels.`]}),`
`,f.jsxs(t.p,{children:[`If you are using chart with hardcoded `,f.jsx(t.code,{children:`width`}),` and `,f.jsx(t.code,{children:`height`}),` props, then the width returned will be the same
as the `,f.jsx(t.code,{children:`width`}),` and `,f.jsx(t.code,{children:`height`}),` prop on the main chart element.`]}),`
`,f.jsxs(t.p,{children:[`If you are using a chart with a `,f.jsx(t.code,{children:`ResponsiveContainer`}),`, the width and height will be the size of the chart
as the ResponsiveContainer has decided it would be.`]}),`
`,f.jsxs(t.p,{children:[`If the chart has any axes or legend, the `,f.jsx(t.code,{children:`width`}),` and `,f.jsx(t.code,{children:`height`}),` will be the size of the chart
including the axes and legend.`]}),`
`,f.jsx(t.p,{children:`The dimensions do not scale, meaning as user zoom in and out, the width/height number will not change
as the chart gets visually larger or smaller.`}),`
`,f.jsx(n,{of:l,layout:`padded`}),`
`,f.jsx(t.h2,{id:`parent-component`,children:`Parent Component`}),`
`,f.jsx(t.p,{children:`The hooks can be used within any chart:`}),`
`,f.jsxs(t.ul,{children:[`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<AreaChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<BarChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<ComposedChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<FunnelChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<LineChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<PieChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<RadarChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<RadialBarChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<Sankey/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<ScatterChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<SunburstChart/>`})}),`
`,f.jsx(t.li,{children:f.jsx(t.code,{children:`<Treemap/>`})}),`
`]})]})}function d(e={}){let{wrapper:t}={...a(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=o(),i(),t(),c()})))()}p();export{d as default};