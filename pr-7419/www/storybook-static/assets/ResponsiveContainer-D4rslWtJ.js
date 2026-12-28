import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,i,n as o,s}from"./blocks-BViKnXML.js";import{n as a,r}from"./lib-ktIJx0Gg.js";import{t as e}from"./jsx-runtime-C_Dv-CC9.js";import{n as c,r as l,t as u}from"./ResponsiveContainer.stories-D3FKRcHg.js";function d(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...r(),...n.components};return p.jsxs(p.Fragment,{children:[p.jsx(t.h1,{id:`responsivecontainer`,children:`ResponsiveContainer`}),`
`,p.jsx(s,{of:c}),`
`,p.jsx(o,{of:u,layout:`padded`}),`
`,p.jsx(t.h2,{id:`description`,children:`Description`}),`
`,p.jsx(`p`,{children:p.jsxs(t.p,{children:[`The `,p.jsx(`code`,{children:`ResponsiveContainer`}),` component is a container that adjusts its width and height based on the size of
its parent element. It is used to create responsive charts that adapt to different screen sizes.`]})}),`
`,p.jsx(`p`,{children:p.jsx(t.p,{children:`This component uses the ResizeObserver API to monitor changes to the size of its parent element. If you need to
support older browsers that do not support this API, you may need to include a polyfill.`})}),`
`,p.jsx(`p`,{children:p.jsx(t.p,{children:`The parent element must have a size of its own: the container measures itself and passes that size to the chart, so a
parent whose height comes from its content leaves the chart with nothing to measure.`})}),`
`,p.jsx(t.h2,{id:`child-components`,children:`Child Components`}),`
`,p.jsx(t.p,{children:`The ResponsiveContainer can be used with the following child components:`}),`
`,p.jsxs(t.ul,{children:[`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<AreaChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<BarChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<ComposedChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<FunnelChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<LineChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<PieChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<RadarChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<RadialBarChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<Sankey/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<ScatterChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<SunburstChart/>`})}),`
`,p.jsx(t.li,{children:p.jsx(t.code,{children:`<Treemap/>`})}),`
`]}),`
`,p.jsx(t.h2,{id:`props`,children:`Props`}),`
`,p.jsx(i,{of:u})]})}function f(n={}){let{wrapper:t}={...r(),...n.components};return t?p.jsx(t,{...n,children:p.jsx(d,{...n})}):d(n)}var p;function m(){return(m=n((()=>{p=e(),a(),t(),l()})))()}m();export{f as default};