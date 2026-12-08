import{u as n,j as e}from"./index-DITD65MJ.js";import{M as o,C as h}from"./blocks-CWXOHsmr.js";import{C as d,W as s}from"./dimensions.stories-CigXlhzK.js";import"./iframe-76lPRmCK.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B975qK5B.js";import"./index-BM6xXtsm.js";import"./index-D-zUaDrn.js";import"./ChartSizeDimensions-Cx0tlex7.js";import"./zIndexSlice-78B4sQUk.js";import"./resolveDefaultProps-BfyxItwW.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-yRU8SLY8.js";import"./ComposedChart-BvDzi_ml.js";import"./RechartsWrapper-BrK-Aryd.js";import"./axisSelectors-BxITNBiW.js";import"./polarAxisSelectors-KWIFXb9n.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLUY1ETt.js";import"./index-BMsBarW3.js";import"./renderedTicksSlice-75xhJAcv.js";import"./index-n2xnZ2a-.js";import"./fillDefinitions-BTZ0tgSM.js";import"./CartesianChart-armW5EbT.js";import"./chartDataContext-VntjW93M.js";import"./CategoricalChart-BjdNeZus.js";import"./Page-Cj8EiXz7.js";import"./Line-CV2iYeRo.js";import"./getRadiusAndStrokeWidthFromDot-BXb_S4M7.js";import"./Layer-Bl4_p7tQ.js";import"./Curve-CtLise9H.js";import"./types-DenrudN8.js";import"./step-j0z1Q9Df.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-COnylpsr.js";import"./dataEntryStyles-DRwXtOFr.js";import"./Label-ZBDNvnVA.js";import"./Text-BbpnDADx.js";import"./ZIndexLayer-nTtyjQ_y.js";import"./ActivePoints-C8PL7hwA.js";import"./Dot-SzxmAKW4.js";import"./activeStyles-D87wh8s_.js";import"./useAnimationId-zHM8H0JV.js";import"./Symbols-BgX9PhQk.js";import"./symbol-8CqJa3yJ.js";import"./ErrorBarContext-BQq0_Wa6.js";import"./SetGraphicalItem-4PKddJ8E.js";import"./ActiveShapeUtils-CdwKqwjG.js";import"./useEffectiveDataKey-lk57BKyR.js";import"./XAxis-CeHWZIfR.js";import"./CartesianAxis-CFIoFlQq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-Dc0j_Cz4.js";import"./Legend-CQZehyUB.js";import"./getUniqPayload-CrLxrl6s.js";import"./uniqBy-CMdL50NP.js";import"./iteratee-CXsqtLH9.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function xe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{xe as default};
