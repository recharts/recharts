import{u as n,j as e}from"./index-CyHKWRKf.js";import{M as o,C as h}from"./blocks-qfICzYF9.js";import{C as d,W as s}from"./dimensions.stories-B_SD_p5A.js";import"./iframe-BaYJx1MN.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BDXd3Fph.js";import"./index-BP5AlJBz.js";import"./index-4nzt0tdo.js";import"./ChartSizeDimensions--qtoqVEZ.js";import"./zIndexSlice-C_8TXGGF.js";import"./resolveDefaultProps-4h9DXR8m.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DSG5goBG.js";import"./ComposedChart-BAW4mTOb.js";import"./RechartsWrapper-CIAYeDMC.js";import"./axisSelectors-DgZOqvvO.js";import"./polarAxisSelectors-Bg2SOjeJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3YKohUA.js";import"./index-6NR78tZR.js";import"./renderedTicksSlice-BYr-OZk1.js";import"./index-P_yhpUNR.js";import"./fillDefinitions-Ahp2Bd22.js";import"./CartesianChart-GMxhAJoC.js";import"./chartDataContext-DTIIYxs6.js";import"./CategoricalChart-DlQd5OFG.js";import"./Page-Cj8EiXz7.js";import"./Line-BH35wj7U.js";import"./getRadiusAndStrokeWidthFromDot-DqkvAwbN.js";import"./Layer-_O9Bp6nY.js";import"./Curve-FdqNosqW.js";import"./types-lsSlN2qx.js";import"./step-CvP1niW3.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CqMhKY1Q.js";import"./dataEntryStyles-DetW9Iov.js";import"./Label-iorzfIP_.js";import"./Text-DqWSOCFS.js";import"./ZIndexLayer-B5ECna8q.js";import"./ActivePoints-E-gE5fKD.js";import"./Dot-BLYiP3I1.js";import"./activeStyles-Chc45t2_.js";import"./useAnimationId-CxgSBn0H.js";import"./Symbols-nBWjqsHZ.js";import"./symbol-BCafST5C.js";import"./ErrorBarContext-BoikVv-J.js";import"./SetGraphicalItem-DJvoUFS4.js";import"./ActiveShapeUtils-DhWrFlLr.js";import"./useEffectiveDataKey-cYwL_QdQ.js";import"./XAxis-Cc-C8TEq.js";import"./CartesianAxis-CpFMre2R.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-C1N7zIs2.js";import"./Legend-CYFUQb0L.js";import"./getUniqPayload-D-eW9o-0.js";import"./uniqBy-sKxZ-NeZ.js";import"./iteratee-D4zkJ7ds.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
