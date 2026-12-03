import{u as n,j as e}from"./index-DBCwNOH_.js";import{M as o,C as h}from"./blocks-JmyKfSW8.js";import{C as d,W as s}from"./dimensions.stories-CSRJL4wt.js";import"./iframe-DWikqvmp.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DpnpWnJi.js";import"./index-txE16xgG.js";import"./index-oJHWqKnp.js";import"./ChartSizeDimensions-BEdT9uiT.js";import"./zIndexSlice-DTNGBHVI.js";import"./resolveDefaultProps-ClJ3kOxQ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-UewDMam7.js";import"./ComposedChart-B-CiJ02F.js";import"./RechartsWrapper-BuKqe1bu.js";import"./axisSelectors-DZj-33KK.js";import"./polarAxisSelectors-DAwbBHQ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CX9D6-2W.js";import"./index-CxzLPvWJ.js";import"./renderedTicksSlice-CRAjagEd.js";import"./index-Bnte_b5g.js";import"./fillDefinitions-CbDasDhG.js";import"./CartesianChart-vEbMLi9z.js";import"./chartDataContext-BxqmzaHj.js";import"./CategoricalChart-D8T47uEZ.js";import"./Page-Cj8EiXz7.js";import"./Line-BrSlw_xB.js";import"./getRadiusAndStrokeWidthFromDot-BkPsH2to.js";import"./Layer-vd2ArqB9.js";import"./Curve-EnMgUOBp.js";import"./types-DIDYRyH8.js";import"./step-0sUE2A1A.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-zwK7HmdI.js";import"./dataEntryStyles-YWzxg0X7.js";import"./Label-CUnUZJzX.js";import"./Text-DE2WDKWu.js";import"./ZIndexLayer-Dl8-v2M1.js";import"./ActivePoints-Bi7YhoLZ.js";import"./Dot-kSqdu4eh.js";import"./activeStyles-DrPRUpKO.js";import"./useAnimationId-DB5S-xQy.js";import"./Symbols-CUoyEaoD.js";import"./symbol-CaHCjlsF.js";import"./ErrorBarContext-Df0aJK2F.js";import"./SetGraphicalItem-CwVOcWVL.js";import"./ActiveShapeUtils-vYkIrlZq.js";import"./useEffectiveDataKey-Bl8AueY1.js";import"./XAxis-A2qswzEs.js";import"./CartesianAxis-DUGVrRdo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-DtKWdtWg.js";import"./Legend-DQL8AOWB.js";import"./getUniqPayload-CqgERjH4.js";import"./uniqBy-Ba6O1dPx.js";import"./iteratee-ANRC2gm5.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
