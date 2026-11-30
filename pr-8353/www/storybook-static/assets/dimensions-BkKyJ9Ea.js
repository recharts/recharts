import{u as n,j as e}from"./index-DLW5KUe9.js";import{M as o,C as h}from"./blocks-DPKOUiEA.js";import{C as d,W as s}from"./dimensions.stories-CssdsHsK.js";import"./iframe-Bk2FBlBy.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Brn0fDV-.js";import"./index-Dl6OZ8wd.js";import"./index-Dhu7JZ85.js";import"./ChartSizeDimensions-C5vTg_rc.js";import"./zIndexSlice-tCGZcXQA.js";import"./resolveDefaultProps-DFh6EgsU.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DAEps62D.js";import"./ComposedChart-BU6isc7_.js";import"./RechartsWrapper-DQKq1xY_.js";import"./axisSelectors-DBBdI7-R.js";import"./polarAxisSelectors-GfAITIDl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vbCcIHW7.js";import"./index-DC5iq4Ck.js";import"./renderedTicksSlice-C71eb6yW.js";import"./index-BoS9pkYc.js";import"./fillDefinitions-BIvmW3H-.js";import"./CartesianChart-B7YMzi3b.js";import"./chartDataContext-B2uQtcqR.js";import"./CategoricalChart-D1qGgNKu.js";import"./Page-Cj8EiXz7.js";import"./Line-DWi00_Ou.js";import"./getRadiusAndStrokeWidthFromDot-DUpnWkkr.js";import"./Layer-ENrpujxh.js";import"./Curve-BzoFAxw2.js";import"./types-D1nXLJSd.js";import"./step-DfX3Ea8K.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BtlvDkz2.js";import"./Label-DfN9jVPU.js";import"./Text-CvXm66kV.js";import"./ZIndexLayer-wWIZ3VAd.js";import"./ActivePoints-AMOp_uLg.js";import"./Dot-C1VC8vBE.js";import"./activeStyles-DZGUfmOO.js";import"./useAnimationId-C3bFKbx1.js";import"./Symbols-CxWsvbir.js";import"./symbol-D9wHgR8M.js";import"./ErrorBarContext-O05jMPK8.js";import"./SetGraphicalItem-DBfhrUx9.js";import"./ActiveShapeUtils-BTzHk83r.js";import"./useEffectiveDataKey-B6FamOhR.js";import"./XAxis-ClGWNf0X.js";import"./CartesianAxis-B5eioDlB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-CrBTz1cM.js";import"./Legend-CIoSioBm.js";import"./getUniqPayload-TLUz65Qy.js";import"./uniqBy-C0r1xD3w.js";import"./iteratee-B4KXBB42.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
