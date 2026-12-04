import{u as n,j as e}from"./index-C9x4FnGA.js";import{M as o,C as h}from"./blocks-DlhaU81Y.js";import{C as d,W as s}from"./dimensions.stories-BpiDreDE.js";import"./iframe-BZvJ1PM7.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BtXYmnGB.js";import"./index-BUuvhhVH.js";import"./index-Dn9O9r4e.js";import"./ChartSizeDimensions-CRxsOD0w.js";import"./zIndexSlice-C-GiFEVG.js";import"./resolveDefaultProps-DGmd7J6b.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BDtH1X8R.js";import"./ComposedChart-DJ6gHs6P.js";import"./RechartsWrapper-Dk-HdjXm.js";import"./axisSelectors-DSTvNXje.js";import"./polarAxisSelectors-B7OhplEi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DH-Qleto.js";import"./index-DlsOTnqa.js";import"./renderedTicksSlice-qxrocVJv.js";import"./index-Bax8DsWb.js";import"./fillDefinitions-B2BAUBhN.js";import"./CartesianChart-Dvkb8LSg.js";import"./chartDataContext-DO502E5z.js";import"./CategoricalChart-BKvy85zs.js";import"./Page-Cj8EiXz7.js";import"./Line-Cwx5u5_x.js";import"./getRadiusAndStrokeWidthFromDot-BoIK2xZ1.js";import"./Layer-Dnf8nPwn.js";import"./Curve-CrIk8KNx.js";import"./types-WVK27M0H.js";import"./step-DMsw7KKb.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BF8isBFK.js";import"./dataEntryStyles-oXX26DHp.js";import"./Label-BoVTj495.js";import"./Text-FmpLt8Cr.js";import"./ZIndexLayer-hL0SmK00.js";import"./ActivePoints-Buy9VTzA.js";import"./Dot-Df-7l-O2.js";import"./activeStyles-DsjY3PjB.js";import"./useAnimationId-Dbyj16JX.js";import"./Symbols-C1xQBc83.js";import"./symbol-D_Ma09Cd.js";import"./ErrorBarContext-CzHdDCLf.js";import"./SetGraphicalItem-BnmO-A6A.js";import"./ActiveShapeUtils-BJGYi4fc.js";import"./useEffectiveDataKey-C1IiMlcY.js";import"./XAxis-TRIdngzh.js";import"./CartesianAxis-DPvYgiCW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-BZqH_ii5.js";import"./Legend-BSBqx1qM.js";import"./getUniqPayload-Bh8OwQM6.js";import"./uniqBy-CbH-PTF7.js";import"./iteratee-CI_qFSmI.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
