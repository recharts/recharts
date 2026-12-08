import{u as n,j as e}from"./index-CKv43sxt.js";import{M as o,C as h}from"./blocks-BNp_vpfY.js";import{C as d,W as s}from"./dimensions.stories-BOJLQP-x.js";import"./iframe-CvifQDQa.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CMpQ1vlw.js";import"./index-CrPCct7N.js";import"./index-CB9zcqbk.js";import"./ChartSizeDimensions-Ckn8b3GF.js";import"./zIndexSlice-74eU9NoM.js";import"./resolveDefaultProps-DvPHE4d3.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-E3yut_6-.js";import"./ComposedChart-B05SXfSm.js";import"./RechartsWrapper-BsWbf1kN.js";import"./axisSelectors-DIsV9_Vo.js";import"./polarAxisSelectors-sRSZFFXk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dp9n7DnG.js";import"./renderedTicksSlice-BfJFkb10.js";import"./index-BaZE-q13.js";import"./fillDefinitions-DYDI8_8a.js";import"./CartesianChart-BS1sWc5K.js";import"./chartDataContext-D61CwNQ4.js";import"./CategoricalChart-nDgxYejw.js";import"./Page-Cj8EiXz7.js";import"./Line-OgwabYku.js";import"./getRadiusAndStrokeWidthFromDot-DOR7qPOM.js";import"./Layer-C6rakRxB.js";import"./Curve-BEPOSM9I.js";import"./types-BDNY6RKp.js";import"./step-CebboFBM.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-wbIrS5Yx.js";import"./useAnimationId-BBxDrCxb.js";import"./dataEntryStyles-CxuIHReC.js";import"./Label-BF_MPhc4.js";import"./Text-g59fmG5K.js";import"./ZIndexLayer-B5w1Wv10.js";import"./ActivePoints-K1d_AK54.js";import"./Dot-DAQ6mSBh.js";import"./activeStyles-DGNWfWbg.js";import"./Symbols-CulKfJwl.js";import"./symbol-DmU1Aifd.js";import"./ErrorBarContext-DdNKW845.js";import"./SetGraphicalItem-DAg0iXRd.js";import"./ActiveShapeUtils-CloLlVOZ.js";import"./useEffectiveDataKey-Bgmku48_.js";import"./XAxis-oUSHurYG.js";import"./CartesianAxis-D0RV0HdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CJaX5UL8.js";import"./Legend-BfuenMjq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
