import{u as n,j as e}from"./index-IkZnlgx7.js";import{M as o,C as h}from"./blocks-BB4duFi2.js";import{C as d,W as s}from"./dimensions.stories-BixjZeAU.js";import"./iframe-hdPFbcY-.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BIaM1cDm.js";import"./index-CZdupm__.js";import"./index-BWiPjUqd.js";import"./ChartSizeDimensions-Cq2hYIyV.js";import"./zIndexSlice-Bh5N__tO.js";import"./resolveDefaultProps-C5uyN-bE.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BDg71OV-.js";import"./ComposedChart-CUkqdBZ1.js";import"./RechartsWrapper-BfTNNKhg.js";import"./axisSelectors-6GK3XYV-.js";import"./polarAxisSelectors-UCNXAzys.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Btz_Hf3i.js";import"./index-DP7_Q-Pd.js";import"./renderedTicksSlice-H9VnonxZ.js";import"./index-CDpE2rpC.js";import"./fillDefinitions-7JvgxEND.js";import"./CartesianChart-Byy-6dng.js";import"./chartDataContext-BI7yjgN3.js";import"./CategoricalChart-RA_tuGMJ.js";import"./Page-Cj8EiXz7.js";import"./Line-BTBeVu8Y.js";import"./getRadiusAndStrokeWidthFromDot-Dky0Pvrl.js";import"./Layer-tHmLPCnL.js";import"./Curve-Chzq4-yk.js";import"./types-HAyPB9rN.js";import"./step-BLOkCHVt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-AE2F2wja.js";import"./dataEntryStyles-Dfdo-0Al.js";import"./Label-B-AkeMMZ.js";import"./Text-DHa1uW05.js";import"./ZIndexLayer-BZgEGgcy.js";import"./ActivePoints-nzXz7stq.js";import"./Dot-zkRuD7Do.js";import"./activeStyles-Cugm1cdB.js";import"./useAnimationId-PRDkV3wl.js";import"./Symbols-C_IETYVz.js";import"./symbol-CYDG1pH8.js";import"./ErrorBarContext-JPUoc8O8.js";import"./SetGraphicalItem-Uj7ML84N.js";import"./ActiveShapeUtils-CJjqVPJr.js";import"./useEffectiveDataKey-sL1FNxgG.js";import"./XAxis-CJ-TJ5cy.js";import"./CartesianAxis-BYZmyhE2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-0IIPip05.js";import"./Legend-Dne39BxQ.js";import"./getUniqPayload-AbyvhC8l.js";import"./uniqBy-XF2TLSxm.js";import"./iteratee-B7o_evH6.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
