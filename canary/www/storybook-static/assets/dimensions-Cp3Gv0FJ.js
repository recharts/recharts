import{u as n,j as e}from"./index-4R7SXHiJ.js";import{M as o,C as h}from"./blocks-D0vaFc_C.js";import{C as d,W as s}from"./dimensions.stories-Dv34ZGp8.js";import"./iframe-BqD3Cz8S.js";import"./preload-helper-Dp1pzeXC.js";import"./index-u2O-U2Xr.js";import"./index-B27iQVil.js";import"./index-B_bybSND.js";import"./ChartSizeDimensions-D9G_UQN-.js";import"./zIndexSlice-BT736LKD.js";import"./resolveDefaultProps-Mr45pHNS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DO9D7BNY.js";import"./ComposedChart-BwLxXBsu.js";import"./RechartsWrapper-4xxS5bJ0.js";import"./axisSelectors-CmVkt0mI.js";import"./polarAxisSelectors-HVCoTB7z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CypDg7ML.js";import"./renderedTicksSlice-DPWfFxKT.js";import"./index-CEGRpl4A.js";import"./fillDefinitions-7zB1LkLp.js";import"./CartesianChart-CC9aIdRz.js";import"./chartDataContext-lBal18WC.js";import"./CategoricalChart-2xeSgUqj.js";import"./Page-Cj8EiXz7.js";import"./Line-luPjNLN0.js";import"./getRadiusAndStrokeWidthFromDot-wuyH9rO8.js";import"./Layer-CKuN6Fus.js";import"./Curve-g_0_Zj04.js";import"./types-CsNTLv8Z.js";import"./step-Ccjtrk_G.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CYHLg0Ve.js";import"./dataEntryStyles-yqrzoCmw.js";import"./Label-BAiFco2W.js";import"./Text-mt3nj6pY.js";import"./ZIndexLayer-UdrwQaYC.js";import"./ActivePoints-D6rLy6Bx.js";import"./Dot-D68BuMdz.js";import"./activeStyles-D16icDjG.js";import"./Symbols-CPwe2z-R.js";import"./symbol-BTNMckjk.js";import"./ErrorBarContext-BYuZXFa2.js";import"./SetGraphicalItem-BPmvVYBw.js";import"./ActiveShapeUtils-CiBDMWWe.js";import"./useEffectiveDataKey-DNqSrBdt.js";import"./XAxis-CvOJbXGo.js";import"./CartesianAxis-DzfA8ijp.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DzKJmZZp.js";import"./Legend--eGo8dbW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
