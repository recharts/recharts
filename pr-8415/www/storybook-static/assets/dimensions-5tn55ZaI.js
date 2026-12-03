import{u as n,j as e}from"./index-BpzMGOf2.js";import{M as o,C as h}from"./blocks-CWA0V1cD.js";import{C as d,W as s}from"./dimensions.stories-BDBXkO7_.js";import"./iframe-YES2Ckz3.js";import"./preload-helper-Dp1pzeXC.js";import"./index-0mbndSKq.js";import"./index-Bbc2dnkx.js";import"./index-BgHyqKbf.js";import"./ChartSizeDimensions-BQzz79_2.js";import"./zIndexSlice-C5d_cOtr.js";import"./resolveDefaultProps-2GmAlAKa.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DQJpilqE.js";import"./ComposedChart-BhSd27yf.js";import"./RechartsWrapper-I1DhdpQj.js";import"./axisSelectors-DUTGQ1iL.js";import"./polarAxisSelectors-Dg0UIG7h.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bv6kkPpe.js";import"./index-B1I4JYMt.js";import"./renderedTicksSlice-B6ecnPoX.js";import"./index-DHILt8A8.js";import"./fillDefinitions-C4EKro_k.js";import"./CartesianChart-clapyJz8.js";import"./chartDataContext-NkinOLo6.js";import"./CategoricalChart-BNX_4yzd.js";import"./Page-Cj8EiXz7.js";import"./Line-aqYXVGhj.js";import"./getRadiusAndStrokeWidthFromDot-D7i5BLUL.js";import"./Layer-BF9H629b.js";import"./Curve-B2J3Li1S.js";import"./types-CuouPOH9.js";import"./step-lAqUi-fr.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-zO9XGZHR.js";import"./dataEntryStyles-Brzb6BmP.js";import"./Label-kUxlwAH4.js";import"./Text-s3P3s4ya.js";import"./ZIndexLayer-CsNWDCff.js";import"./ActivePoints-Dmx0vxo7.js";import"./Dot-BwA6kO6q.js";import"./activeStyles-DAi2um31.js";import"./useAnimationId-3zORUpbE.js";import"./Symbols-DozNVu49.js";import"./symbol-Dtrbk_4t.js";import"./ErrorBarContext-DcUzibLm.js";import"./SetGraphicalItem-D5kETFZy.js";import"./ActiveShapeUtils-CoDkLHPZ.js";import"./useEffectiveDataKey-DF_6F6w4.js";import"./XAxis-D5ToUURY.js";import"./CartesianAxis-CypXyGaK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-Tl6FPEN-.js";import"./Legend-B1OJMB0M.js";import"./getUniqPayload-DNRmoPCl.js";import"./uniqBy-BKBx2lGT.js";import"./iteratee-DbNTRSMO.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
