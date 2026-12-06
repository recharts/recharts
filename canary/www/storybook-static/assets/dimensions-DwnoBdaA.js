import{u as n,j as e}from"./index-DN-pRPH-.js";import{M as o,C as h}from"./blocks-BXk3DzDB.js";import{C as d,W as s}from"./dimensions.stories-Bqf99LyX.js";import"./iframe-DpS3XIa1.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DFre0jXn.js";import"./index-BbdNjvdy.js";import"./index-D2_0cV-w.js";import"./ChartSizeDimensions-DTMexC8U.js";import"./zIndexSlice-CrMGitA1.js";import"./resolveDefaultProps-BhbWHPaF.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-NNXlac70.js";import"./ComposedChart-Crgjp8kS.js";import"./RechartsWrapper-BAzzZZIb.js";import"./axisSelectors-Cee0owg6.js";import"./polarAxisSelectors-e6PPOggB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DVp9JGZG.js";import"./index-B_i1-b6d.js";import"./renderedTicksSlice-Cv3fL2TH.js";import"./index-DFEF8VO_.js";import"./fillDefinitions-DW4_678Z.js";import"./CartesianChart-DMBhZGun.js";import"./chartDataContext-sJ5cXnNz.js";import"./CategoricalChart-BiyYGMvu.js";import"./Page-Cj8EiXz7.js";import"./Line-CEMs191H.js";import"./getRadiusAndStrokeWidthFromDot-DEf3HBUl.js";import"./Layer-BPBFMzVt.js";import"./Curve-CHaleHdT.js";import"./types-CtU59SB9.js";import"./step-ECtKkmmU.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DCB8RM-f.js";import"./dataEntryStyles-BYtwgndr.js";import"./Label-COg6Zxy9.js";import"./Text-B1QuarAK.js";import"./ZIndexLayer-CJgu-2q3.js";import"./ActivePoints-B0heuRPB.js";import"./Dot-Co9_Ew48.js";import"./activeStyles-bzQP3HgQ.js";import"./useAnimationId-Cp5unSKh.js";import"./Symbols-qDn6m_8_.js";import"./symbol-D9LA9mZV.js";import"./ErrorBarContext-D1oFTrHl.js";import"./SetGraphicalItem-DqzeNQpX.js";import"./ActiveShapeUtils-CV1uIIrY.js";import"./useEffectiveDataKey-C4AlZnry.js";import"./XAxis-88bYRJpa.js";import"./CartesianAxis-Cd6uIUQr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-v58ZWsUJ.js";import"./Legend-C6aWK7g3.js";import"./getUniqPayload-DqMbIaRj.js";import"./uniqBy-DyhAb69V.js";import"./iteratee-BjvPJp3y.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
