import{u as n,j as e}from"./index-C5XAPC02.js";import{M as o,C as h}from"./blocks-B-pxCzg4.js";import{C as d,W as s}from"./dimensions.stories-Bi_BAecu.js";import"./iframe-CKzpIcaA.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BZHCDgPF.js";import"./index-C6IfummJ.js";import"./index-DSrXLYXD.js";import"./ChartSizeDimensions-BP0UZy9U.js";import"./zIndexSlice-BFFvrBEM.js";import"./resolveDefaultProps-C80Vs8Qx.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BteBST18.js";import"./ComposedChart-CpbhPNgD.js";import"./RechartsWrapper-Bta207QB.js";import"./axisSelectors-4uuCgAHd.js";import"./polarAxisSelectors-D2dMCdvi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B9zk4HP5.js";import"./index-c2HGr-uU.js";import"./renderedTicksSlice-C4Kq3qDt.js";import"./index-SnkriB8B.js";import"./fillDefinitions-DfGtLTtT.js";import"./CartesianChart-CVyQCBLw.js";import"./chartDataContext-B6E4yQd8.js";import"./CategoricalChart-Ccv8h0HF.js";import"./Page-Cj8EiXz7.js";import"./Line-C1puzY8A.js";import"./getRadiusAndStrokeWidthFromDot-DtvhZ3gq.js";import"./Layer-BrjAzaMC.js";import"./Curve-BXsRFBMP.js";import"./types-Du8LyIVi.js";import"./step-AkxXsWGC.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DnGGN54g.js";import"./dataEntryStyles-CnrOLu9_.js";import"./Label-jDe5xnIx.js";import"./Text-FNxvR9n-.js";import"./ZIndexLayer-xJ_rTZjk.js";import"./ActivePoints-Cu7yE7ke.js";import"./Dot-8YBRLO2M.js";import"./activeStyles-Dd1FTbNU.js";import"./useAnimationId-CSsyanRF.js";import"./Symbols-urKgSk_C.js";import"./symbol-B1_mjVY4.js";import"./ErrorBarContext-DTPM2tkl.js";import"./SetGraphicalItem-CxHAAqFH.js";import"./ActiveShapeUtils-CzjgSYrX.js";import"./useEffectiveDataKey-opxeNu_m.js";import"./XAxis-CM15sz2l.js";import"./CartesianAxis-2qrL6_3C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-Q81Vk6Q4.js";import"./Legend-DQOeWmxe.js";import"./getUniqPayload-CWleXd-1.js";import"./uniqBy-Djmc-4Kz.js";import"./iteratee-BZtvES_T.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
