import{u as n,j as e}from"./index-CZG9h7Kc.js";import{M as o,C as h}from"./blocks-DAFwV4RU.js";import{C as d,W as s}from"./dimensions.stories-Cg1Al4n7.js";import"./iframe-E7CPHPzi.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Mc2R2vQ0.js";import"./index-eSHdMtDd.js";import"./index-DaT_dwJ0.js";import"./ChartSizeDimensions-Bt5f35f4.js";import"./zIndexSlice-D33mr6wa.js";import"./resolveDefaultProps-BY-4rdQu.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BsKrRe0Y.js";import"./ComposedChart-CG7IGXQ9.js";import"./RechartsWrapper-BfPIHLsp.js";import"./axisSelectors-kh6NpiQf.js";import"./polarAxisSelectors-ba8MXh5w.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B00-9rTI.js";import"./index-Ersdtiir.js";import"./renderedTicksSlice-BN7yMAMp.js";import"./index-C8AzqKgz.js";import"./fillDefinitions-CySmHl0X.js";import"./CartesianChart-CmJms_m0.js";import"./chartDataContext-DJQsZZKn.js";import"./CategoricalChart-g-v2f5xc.js";import"./Page-Cj8EiXz7.js";import"./Line-O4hZxI4X.js";import"./getRadiusAndStrokeWidthFromDot-Du4RR4LM.js";import"./Layer-DRsF9OJ4.js";import"./Curve-CMAibyOv.js";import"./types-Bh_xuzQz.js";import"./step-CFTWbcat.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dl6s3NgS.js";import"./dataEntryStyles-Bks_dNSd.js";import"./Label-I0u_bH3p.js";import"./Text-CQn60lMg.js";import"./ZIndexLayer-B_A6_mzS.js";import"./ActivePoints-AMdvzbFA.js";import"./Dot-sGn3uIcA.js";import"./activeStyles-CqqOrfUT.js";import"./useAnimationId-Cd8whVDW.js";import"./Symbols-BoHi-78h.js";import"./symbol-Dj-f3OIN.js";import"./ErrorBarContext-D1OkKx2v.js";import"./SetGraphicalItem-vhEhcK7R.js";import"./ActiveShapeUtils-DpnAluFx.js";import"./useEffectiveDataKey-Bz9DT4DO.js";import"./XAxis-CW0sap9A.js";import"./CartesianAxis-DLDVjEHT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-DKjcMIYt.js";import"./Legend-DflQlOSV.js";import"./getUniqPayload-iFaijQw0.js";import"./uniqBy-CkYi8waI.js";import"./iteratee-G8MuyFOC.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
