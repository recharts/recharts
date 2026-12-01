import{u as n,j as e}from"./index-B_YYxfOs.js";import{M as o,C as h}from"./blocks-BX45mGC0.js";import{C as d,W as s}from"./dimensions.stories-D6QTR8Q5.js";import"./iframe-BX2ZD4mp.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C47SkiGv.js";import"./index-hYho0v__.js";import"./index-BMcMwIld.js";import"./ChartSizeDimensions-Dug_7FLO.js";import"./zIndexSlice-BN_gi9xu.js";import"./resolveDefaultProps-Ckl2gF3b.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C9HE3hkZ.js";import"./ComposedChart-LV9K_67P.js";import"./RechartsWrapper-CMQCIS6y.js";import"./axisSelectors-CsQZrfvO.js";import"./polarAxisSelectors-B5kAouOf.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D-s8eyQz.js";import"./index-IPKqMXHS.js";import"./renderedTicksSlice-DBQCfy28.js";import"./index-OagmzZf1.js";import"./fillDefinitions-ohKfjuOk.js";import"./CartesianChart-DveLmlw2.js";import"./chartDataContext-hFWYaYXT.js";import"./CategoricalChart-Bpvhs88v.js";import"./Page-Cj8EiXz7.js";import"./Line-CvZOIeym.js";import"./getRadiusAndStrokeWidthFromDot-CmNqd63L.js";import"./Layer-DxbfBdLE.js";import"./Curve-DH8ZhUR-.js";import"./types-l7yq1VH0.js";import"./step-Dmrw4-MQ.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DwbjZ91O.js";import"./dataEntryStyles-DN-Vy3P0.js";import"./Label-BWPuvbdi.js";import"./Text-CkBQQ9Kt.js";import"./ZIndexLayer-bYmQLB8R.js";import"./ActivePoints-ByUxeMjM.js";import"./Dot-D_rfGgo4.js";import"./activeStyles-DC-ctnWv.js";import"./useAnimationId-DO_e1tEN.js";import"./Symbols-DDMwFGVT.js";import"./symbol-CVo0cdSP.js";import"./ErrorBarContext-z39xy89E.js";import"./SetGraphicalItem-7po3ahPB.js";import"./ActiveShapeUtils-j8mKaFGe.js";import"./useEffectiveDataKey-c90hFtLc.js";import"./XAxis-AmWBgLB1.js";import"./CartesianAxis-Cc1rPqN_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-BU9PATHF.js";import"./Legend-CRqim3Z7.js";import"./getUniqPayload-CqmiDJKS.js";import"./uniqBy-UzWOPNRT.js";import"./iteratee-CL3BYdNt.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
