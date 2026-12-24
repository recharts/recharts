import{u as n,j as e}from"./index-XbjKrljM.js";import{M as o,C as h}from"./blocks-euKA9mgj.js";import{C as d,W as s}from"./dimensions.stories-pVWYv6wh.js";import"./iframe-DyFetW5w.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BQ3Rz-tG.js";import"./index-BvtZ_X-6.js";import"./index-Cb8suMd7.js";import"./ChartSizeDimensions-B8Xlcn9A.js";import"./zIndexSlice-Ddc6C3q0.js";import"./resolveDefaultProps-CfRCJV1q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B1IpTwdU.js";import"./ComposedChart-OKxZ65Mm.js";import"./RechartsWrapper-BvSwpmqt.js";import"./axisSelectors-B0_5qVWY.js";import"./polarAxisSelectors-BHm-uozl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cfz7Gbn2.js";import"./renderedTicksSlice-Bp82PSWx.js";import"./index-DFBoAGe5.js";import"./fillDefinitions-DE_A2Ax9.js";import"./CartesianChart-Dz_TJMaw.js";import"./chartDataContext-Cznh_SgX.js";import"./CategoricalChart-Dpx4AEX7.js";import"./Page-Cj8EiXz7.js";import"./Line-PqTYCF-B.js";import"./useIsDotOffScreen-BjDM4I8G.js";import"./dataEntryStyles-BwPkk0U4.js";import"./Label-DLByBd9m.js";import"./Text-B6qlCO7O.js";import"./ZIndexLayer-DrJMaxo1.js";import"./Layer-CPamdrbh.js";import"./Curve-D4ux9yCy.js";import"./types-D9nOFvk5.js";import"./step-CWnz5FNz.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ygHi6mF3.js";import"./ActivePoints-BBBtG2oC.js";import"./Dot-DD8vlKik.js";import"./Symbols-C3UFJadN.js";import"./symbol-BowC6ugy.js";import"./activeStyles-7VSGqtIQ.js";import"./ErrorBarContext-St-dJY5v.js";import"./SetGraphicalItem-XUjEkQZI.js";import"./ActiveShapeUtils-BYuE45s0.js";import"./useEffectiveDataKey-BINaR3Xe.js";import"./XAxis-2VtJb8pP.js";import"./CartesianAxis-BmUBhi8Y.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BU9brIbF.js";import"./Legend-CN0TZ7qp.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
`,e.jsxs(i.h1,{id:"usechartwidth-usechartheight",children:[e.jsx(i.code,{children:"useChartWidth"}),", ",e.jsx(i.code,{children:"useChartHeight"})]}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"useChartWidth"})," hook returns the width of the chart in pixels. ",e.jsx(i.code,{children:"useChartHeight"})," returns the height of the chart in pixels."]}),`
`,e.jsxs(i.p,{children:["If you are using chart with hardcoded ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` props, then the width returned will be the same
as the `,e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"})," prop on the main chart element."]}),`
`,e.jsxs(i.p,{children:["If you are using a chart with a ",e.jsx(i.code,{children:"ResponsiveContainer"}),`, the width and height will be the size of the chart
as the ResponsiveContainer has decided it would be.`]}),`
`,e.jsxs(i.p,{children:["If the chart has any axes or legend, the ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` will be the size of the chart
including the axes and legend.`]}),`
`,e.jsx(i.p,{children:`The dimensions do not scale, meaning as user zoom in and out, the width/height number will not change
as the chart gets visually larger or smaller.`}),`
`,e.jsx(h,{of:s,layout:"padded"}),`
`,e.jsx(i.h2,{id:"parent-component",children:"Parent Component"}),`
`,e.jsx(i.p,{children:"The hooks can be used within any chart:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<AreaChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<BarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ComposedChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<FunnelChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<LineChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<PieChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadialBarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Sankey/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ScatterChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<SunburstChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Treemap/>"})}),`
`]})]})}function ae(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{ae as default};
