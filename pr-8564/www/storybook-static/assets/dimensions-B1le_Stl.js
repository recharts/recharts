import{u as n,j as e}from"./index-hAAAGMKB.js";import{M as o,C as h}from"./blocks-D3gpW8XJ.js";import{C as d,W as s}from"./dimensions.stories-DcE4Gp4z.js";import"./iframe-D40O-wjr.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Curkt-lX.js";import"./index-C9d8XSTY.js";import"./index-3HBkT2WV.js";import"./ChartSizeDimensions-CmBIM8kB.js";import"./zIndexSlice-BhUcgJ6J.js";import"./resolveDefaultProps-CXgBZ3CW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BkF9H2FT.js";import"./ComposedChart-Bozf8Vjv.js";import"./RechartsWrapper-BrfIaSOD.js";import"./axisSelectors-DlGrGC91.js";import"./polarAxisSelectors-B2oj8AA0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6BliaPd.js";import"./renderedTicksSlice-CG-tNfIN.js";import"./index-C21tSE_O.js";import"./fillDefinitions-DVDd3l2T.js";import"./CartesianChart-rLdqA2vX.js";import"./chartDataContext-BKJG-f9w.js";import"./CategoricalChart-dO4V8qkQ.js";import"./Page-Cj8EiXz7.js";import"./Line-DG01NDKD.js";import"./getRadiusAndStrokeWidthFromDot-Hs-h_RAD.js";import"./Layer-B1jguOSM.js";import"./Curve-QQANoJor.js";import"./types-D4l3rQ64.js";import"./step-CdfEJACR.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bry2zIu8.js";import"./dataEntryStyles-Cyd_n6j_.js";import"./Label-DvSJ1MAe.js";import"./Text-QPI2lbTJ.js";import"./ZIndexLayer-Dj1imSSw.js";import"./ActivePoints-C3zcWGxp.js";import"./Dot-CweAecLh.js";import"./activeStyles-CDAyN_jb.js";import"./Symbols-1Uepkjvq.js";import"./symbol-C6KzaWa9.js";import"./ErrorBarContext-Bo_UitSA.js";import"./SetGraphicalItem-Ca2afske.js";import"./ActiveShapeUtils-Jw_aQvyV.js";import"./useEffectiveDataKey-Bty1FuBK.js";import"./XAxis-DLuchv_V.js";import"./CartesianAxis-DLyx57xM.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CQHihiq2.js";import"./Legend-C2U22eID.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function ae(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{ae as default};
