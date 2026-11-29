import{u as n,j as e}from"./index-DEbF9tuX.js";import{M as o,C as h}from"./blocks-BzgZ9nFG.js";import{C as d,W as s}from"./dimensions.stories-BsvQIm6g.js";import"./iframe-B1rh26qW.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BkLny695.js";import"./index-MACeGViL.js";import"./index-CwrkLW2j.js";import"./ChartSizeDimensions-BPvLAN3S.js";import"./zIndexSlice-mDaYgFlZ.js";import"./resolveDefaultProps-Ddv0H6ka.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CStM7vcm.js";import"./ComposedChart-DpymSh0L.js";import"./RechartsWrapper-C7_2bUi3.js";import"./axisSelectors-DBxyQiC8.js";import"./polarAxisSelectors-CNE2gBU_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ofJedHDY.js";import"./index-DlcTQlGm.js";import"./renderedTicksSlice-C5FwlGON.js";import"./index-lGbgSyl6.js";import"./fillDefinitions-CB6ODKpU.js";import"./CartesianChart-BoO7uN4R.js";import"./chartDataContext-B2Ghfr9a.js";import"./CategoricalChart-BoRiGxtj.js";import"./Page-Cj8EiXz7.js";import"./Line-CWItODRm.js";import"./getRadiusAndStrokeWidthFromDot-BEdMPbom.js";import"./Layer-Cv8DtRp2.js";import"./Curve--ePLOkjK.js";import"./types-CAdpgzKq.js";import"./step-CJynUSv_.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CWEXq3fG.js";import"./Label-fbl5B6nE.js";import"./Text-DCOL0BFE.js";import"./ZIndexLayer-BrFJwXPf.js";import"./ActivePoints-G8HUSxQX.js";import"./Dot-DoLapO-Q.js";import"./activeStyles-DKf40fOA.js";import"./useAnimationId-BR5hZ7pm.js";import"./Symbols-CJlmdDUA.js";import"./symbol-Pp9KhHFU.js";import"./ErrorBarContext-rb27wD4A.js";import"./SetGraphicalItem-DFewucHT.js";import"./ActiveShapeUtils-Cfi_X05V.js";import"./useEffectiveDataKey-CKAeLjpW.js";import"./XAxis-DyUQVZRu.js";import"./CartesianAxis-BMOxvPm7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-CjnKEFA4.js";import"./Legend-DK4Q0Hrb.js";import"./getUniqPayload-CGWZxqQo.js";import"./uniqBy-B7G4NB7d.js";import"./iteratee-DNjZ1U1z.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
