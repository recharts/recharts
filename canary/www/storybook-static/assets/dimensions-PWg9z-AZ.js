import{u as n,j as e}from"./index-Dk8E3mDG.js";import{M as o,C as h}from"./blocks-Cn3PsmqQ.js";import{C as d,W as s}from"./dimensions.stories-BWn_vGvD.js";import"./iframe-de_iHg7s.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DVX_qNoT.js";import"./index-DSF_1H5X.js";import"./index-CW8QIe0z.js";import"./ChartSizeDimensions-BrAsBvmq.js";import"./zIndexSlice-BxYYqZ07.js";import"./resolveDefaultProps-B3y8yVXc.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D33U7jXK.js";import"./ComposedChart-EO92AtHg.js";import"./RechartsWrapper-Bq99EamB.js";import"./axisSelectors-CNVKbFNz.js";import"./polarAxisSelectors-1GuFaS2O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DK4LpQ2Y.js";import"./index-DYoePCKx.js";import"./renderedTicksSlice-AjKaEQMd.js";import"./index-Ck8bdvFQ.js";import"./fillDefinitions-CPXFx2mX.js";import"./CartesianChart-9gDdvWTT.js";import"./chartDataContext-CAsA25n0.js";import"./CategoricalChart-DAms0fKp.js";import"./Page-Cj8EiXz7.js";import"./Line-YuHl-Tke.js";import"./getRadiusAndStrokeWidthFromDot-C1S3NjuI.js";import"./Layer-D47fj02h.js";import"./Curve-BXFWVWVT.js";import"./types-DjcqQXp1.js";import"./step-BNKaQq0S.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CpHDTsTc.js";import"./dataEntryStyles-B2IS8F-8.js";import"./Label-CVnnmEII.js";import"./Text-CRBpC81N.js";import"./ZIndexLayer-DR-wNcjM.js";import"./ActivePoints-Bi29oxuk.js";import"./Dot-CHRS3fO4.js";import"./activeStyles-C0nKBMtR.js";import"./useAnimationId-DG6sRNYx.js";import"./Symbols-BDOrpCEX.js";import"./symbol-CvFcjDT6.js";import"./ErrorBarContext-DAmuLl83.js";import"./SetGraphicalItem-DnfpyR3Q.js";import"./ActiveShapeUtils-BT3KYPD3.js";import"./useEffectiveDataKey-C2sXqLJq.js";import"./XAxis-CaU4Jfox.js";import"./CartesianAxis-Bj6NpR-L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-BAUXbMMh.js";import"./Legend-Bs6g9VCR.js";import"./getUniqPayload-CXQKupgw.js";import"./uniqBy-B4c4IAOS.js";import"./iteratee-CHWOz5-R.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
