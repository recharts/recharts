import{u as n,j as e}from"./index-CJXdNRrK.js";import{M as o,C as h}from"./blocks-Bh8YlboA.js";import{C as d,W as s}from"./dimensions.stories-eFcjWlH-.js";import"./iframe-CLjaqnAT.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DSqBgRR7.js";import"./index-BzMIk4bo.js";import"./index-Biy1PN88.js";import"./ChartSizeDimensions-DXOsOF87.js";import"./zIndexSlice-Dra26Hz0.js";import"./resolveDefaultProps-Lvi5Iykm.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BYptY1BX.js";import"./ComposedChart-Ctl9Wm53.js";import"./RechartsWrapper-DbAl2Zkb.js";import"./axisSelectors-CbA1e5AV.js";import"./polarAxisSelectors-9gmyP701.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B4bULup_.js";import"./index-DwXnB6pk.js";import"./renderedTicksSlice-DmRXyKXb.js";import"./index-ZIgDt0Id.js";import"./fillDefinitions-B25O32J1.js";import"./CartesianChart-4zN_UbFc.js";import"./chartDataContext-wCGiV28k.js";import"./CategoricalChart-Cer-QsSV.js";import"./Page-Cj8EiXz7.js";import"./Line-BjxGVe4h.js";import"./getRadiusAndStrokeWidthFromDot-BuLtKiA0.js";import"./Layer-B7FeTkw6.js";import"./Curve-BhXiVv0R.js";import"./types-qiEr4_MB.js";import"./step-DTSnA1fx.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CkzJm758.js";import"./Label-BuiUWea9.js";import"./Text-Dur9aTzz.js";import"./ZIndexLayer-CeWgx6zC.js";import"./ActivePoints-DjXDHGG0.js";import"./Dot-CR6xtcnf.js";import"./activeStyles-Cae7fMkT.js";import"./useAnimationId-ZyhEvp6G.js";import"./Symbols-XJvHSiku.js";import"./symbol-BUKB-QhU.js";import"./ErrorBarContext-DjPiDKP0.js";import"./SetGraphicalItem-98S_hhj_.js";import"./ActiveShapeUtils-CVq8VLLv.js";import"./useEffectiveDataKey-DItjP70_.js";import"./XAxis-fQnBjS6F.js";import"./CartesianAxis-tyJfwNtV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-B6ffazkQ.js";import"./Legend-KDpizNMT.js";import"./getUniqPayload-B2-1BPv-.js";import"./uniqBy-vpKdZ28D.js";import"./iteratee-BPZWAqXo.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function me(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{me as default};
