import{u as n,j as e}from"./index-QYtVEVca.js";import{M as o,C as h}from"./blocks-CuFkOoxC.js";import{C as d,W as s}from"./dimensions.stories-lbV62QSJ.js";import"./iframe-B4e8_k8Z.js";import"./preload-helper-Dp1pzeXC.js";import"./index-iIR_zHwd.js";import"./index-DpFMyQ87.js";import"./index-D96XhJbk.js";import"./ChartSizeDimensions-D-HBC0r_.js";import"./zIndexSlice-CdlBxSeW.js";import"./resolveDefaultProps-BgemFMKB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dhm7iTLn.js";import"./ComposedChart-CHmLa6XG.js";import"./RechartsWrapper-CKHh1376.js";import"./axisSelectors-Br9S66F8.js";import"./polarAxisSelectors-6whLT6Mp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5NX7GHh.js";import"./index-CcYi9a6Y.js";import"./renderedTicksSlice-BCxo11J8.js";import"./index-D2WG-wpD.js";import"./fillDefinitions-D5qW5ZdU.js";import"./CartesianChart-HAClk8o5.js";import"./chartDataContext-CxatgtEH.js";import"./CategoricalChart-BE7flgFR.js";import"./Page-Cj8EiXz7.js";import"./Line-97PvnYVA.js";import"./getRadiusAndStrokeWidthFromDot-WPPXHgvB.js";import"./Layer-Ba4bblTP.js";import"./Curve-BpAXyjK6.js";import"./types-efI9PxDn.js";import"./step-BNvFNA-I.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B2_tsgt1.js";import"./dataEntryStyles-DYAHFhb6.js";import"./Label-DK8EA1j0.js";import"./Text-0crEHsOY.js";import"./ZIndexLayer-CBibagxX.js";import"./ActivePoints-Be-g7KLI.js";import"./Dot-AIh2C5oJ.js";import"./activeStyles-BzeVopT9.js";import"./useAnimationId-Dm8jPfkV.js";import"./Symbols-DQ_wxBQu.js";import"./symbol-Bkvv5tWw.js";import"./ErrorBarContext-CmEF10v0.js";import"./SetGraphicalItem-CE_nEu8n.js";import"./ActiveShapeUtils-D-JFQi7z.js";import"./useEffectiveDataKey-txqzgvTQ.js";import"./XAxis-BYsLajHC.js";import"./CartesianAxis-CqyG1uVc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-Dm54rH_o.js";import"./Legend-BylZXJfD.js";import"./getUniqPayload-C_16YJ9-.js";import"./uniqBy-CLE_7zQF.js";import"./iteratee-BEJbGocR.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
