import{u as n,j as e}from"./index-C1i9d0ld.js";import{M as o,C as h}from"./blocks-DtMgAg-m.js";import{C as d,W as s}from"./dimensions.stories-BsGPumKx.js";import"./iframe-BAFUS_wY.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BkgM7F0J.js";import"./index-BeynaIMj.js";import"./index-DrpEaFPc.js";import"./ChartSizeDimensions-COBJfbOI.js";import"./zIndexSlice-QND-G94E.js";import"./resolveDefaultProps-C2-8ZxPn.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DLOG9G-B.js";import"./ComposedChart-yhAA7p_y.js";import"./RechartsWrapper-BndIalUN.js";import"./axisSelectors-C4qKTFyt.js";import"./polarAxisSelectors-DBD__i7_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B0xn4Vh7.js";import"./index-B0p6ovJJ.js";import"./renderedTicksSlice-Cf_ikFDr.js";import"./index-BPLyBFsH.js";import"./fillDefinitions-D_g28KAH.js";import"./CartesianChart-BnIlSx62.js";import"./chartDataContext-rPbmsiMB.js";import"./CategoricalChart-BJZzE8UQ.js";import"./Page-Cj8EiXz7.js";import"./Line-uyE1klTw.js";import"./getRadiusAndStrokeWidthFromDot-lFE0Sdiq.js";import"./Layer-B7K3XGPN.js";import"./Curve-D3izBD0v.js";import"./types-CjnTzCkV.js";import"./step-DCaKMN7e.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DCmaTrGd.js";import"./dataEntryStyles-6Hj-cOnp.js";import"./Label-mgzxH2ee.js";import"./Text-CGQ7RtGW.js";import"./ZIndexLayer-DL8i5Z4S.js";import"./ActivePoints-CPdV1BuE.js";import"./Dot-Bb0fXrp4.js";import"./activeStyles-BsQLe82X.js";import"./useAnimationId-BPrpuoVM.js";import"./Symbols-CNhBdW7-.js";import"./symbol-DJWyrykc.js";import"./ErrorBarContext-BtQiw6D0.js";import"./SetGraphicalItem-DSTcatri.js";import"./ActiveShapeUtils-B6G3x3nE.js";import"./useEffectiveDataKey-Dr1hm28L.js";import"./XAxis-DjSAi5Zm.js";import"./CartesianAxis-DZItNzMD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-VsVHOzgl.js";import"./Legend-D5vmJo_r.js";import"./getUniqPayload-DbJOODdT.js";import"./uniqBy-sLM6ejkz.js";import"./iteratee-D_UhJ8ST.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
