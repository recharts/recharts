import{u as n,j as e}from"./index-DhfPCW8b.js";import{M as o,C as h}from"./blocks-DnKz2CiL.js";import{C as d,W as s}from"./dimensions.stories-eReE9BTt.js";import"./iframe-COvHCc2O.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Le_vEhfW.js";import"./index-C9ctbiCR.js";import"./index-CgHmQgLz.js";import"./ChartSizeDimensions-DEVNENzy.js";import"./zIndexSlice-CGwjEtv_.js";import"./resolveDefaultProps-C11nWdAW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ci3mg4j7.js";import"./ComposedChart-Ci-e5xQ6.js";import"./RechartsWrapper-CkxRprPD.js";import"./axisSelectors-DHSFPy4x.js";import"./polarAxisSelectors-CDUO1IaN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAl1ieAH.js";import"./renderedTicksSlice-BrXRBt02.js";import"./index-C11kW9z5.js";import"./fillDefinitions-DerFioMM.js";import"./CartesianChart-DfyTwsjJ.js";import"./chartDataContext-BxtHrCAN.js";import"./CategoricalChart-BQSpzubN.js";import"./Page-Cj8EiXz7.js";import"./Line-CDAZUHDg.js";import"./getRadiusAndStrokeWidthFromDot-5qd4JOEa.js";import"./Layer-BhF1jnMq.js";import"./Curve-BUxHy5Qu.js";import"./types-DTpymSEM.js";import"./step-nA2mZAE0.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B4BJ9g9K.js";import"./dataEntryStyles-Cc_I-tb-.js";import"./Label-CeNdlwLb.js";import"./Text-gQ-ASo_x.js";import"./ZIndexLayer-Cm56qJDy.js";import"./ActivePoints-B54iT7zp.js";import"./Dot-DxEuLtTu.js";import"./activeStyles-Su-J3YcR.js";import"./Symbols-B6-cm_g-.js";import"./symbol-BK5Ivqau.js";import"./ErrorBarContext-BsRAGUqL.js";import"./SetGraphicalItem-B7hLF6LH.js";import"./ActiveShapeUtils-RDbIeMvZ.js";import"./useEffectiveDataKey-Cvqt_JPz.js";import"./XAxis-CyB2FqKv.js";import"./CartesianAxis-Cz_2AWCN.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CWYAKWWV.js";import"./Legend-CPUo2zFv.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
