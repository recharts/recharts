import{u as n,j as e}from"./index-ByEfmm_C.js";import{M as o,C as h}from"./blocks-5al1VX5I.js";import{C as d,W as s}from"./dimensions.stories-DwjqjUMY.js";import"./iframe-DVKB1Cvi.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CqBNpOyg.js";import"./index-ytvIF__v.js";import"./index-B4vvq0GJ.js";import"./ChartSizeDimensions-qgds18SP.js";import"./zIndexSlice-BQOz6z2v.js";import"./resolveDefaultProps-COZWk0IP.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-ChdzBqnx.js";import"./ComposedChart-Co76Y9p-.js";import"./RechartsWrapper-6qwXUNH_.js";import"./axisSelectors-BzKH_6xp.js";import"./polarAxisSelectors-DpBWcm-P.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DnGITasq.js";import"./index-C-X8Pb32.js";import"./renderedTicksSlice-B7wX7E2a.js";import"./index-D6GGByAU.js";import"./fillDefinitions-CDudqjwF.js";import"./CartesianChart-D9kEwLql.js";import"./chartDataContext-vQEgm9up.js";import"./CategoricalChart-BMC5MBq4.js";import"./Page-Cj8EiXz7.js";import"./Line-CljbBlif.js";import"./getRadiusAndStrokeWidthFromDot-t3csaFxz.js";import"./Layer-CvzdCOZ-.js";import"./Curve-DdIaMTBv.js";import"./types-CXZZ3_Fj.js";import"./step-DZJDQr90.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DkyH4yaA.js";import"./dataEntryStyles-CrKLSj-U.js";import"./Label-DRd7kwT3.js";import"./Text-SuEoga3D.js";import"./ZIndexLayer-lk15BKmV.js";import"./ActivePoints-CaahKIEf.js";import"./Dot-CRgitebC.js";import"./activeStyles-BH16cxpJ.js";import"./useAnimationId-BaNDHDHm.js";import"./Symbols-CWqyXPlD.js";import"./symbol-B3wagsk3.js";import"./ErrorBarContext-DJPh77Ex.js";import"./SetGraphicalItem-CgAJsrB8.js";import"./ActiveShapeUtils-DFE_3tiw.js";import"./useEffectiveDataKey-C9HS4eMi.js";import"./XAxis-DOvsSkDS.js";import"./CartesianAxis-wU3xU0md.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-Y9BzyWGM.js";import"./Legend-BL9FSbp2.js";import"./getUniqPayload-B-RmqOKk.js";import"./uniqBy-CRtBRWW_.js";import"./iteratee-CY05I6kt.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
