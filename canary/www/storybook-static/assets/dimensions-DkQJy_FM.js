import{u as n,j as e}from"./index-BRfw4X3b.js";import{M as o,C as h}from"./blocks-CTqGLtv5.js";import{C as d,W as s}from"./dimensions.stories-DlIktV75.js";import"./iframe-_oN8qlaB.js";import"./preload-helper-Dp1pzeXC.js";import"./index-b23Wh1EV.js";import"./index-0gpxMmIP.js";import"./index-CW_ENX0d.js";import"./ChartSizeDimensions-CAIFLYsW.js";import"./zIndexSlice-LAgLZdiR.js";import"./resolveDefaultProps-DocPyE7Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CwZe3eP1.js";import"./ComposedChart-Cap1zUfG.js";import"./RechartsWrapper-DT2oHoSx.js";import"./axisSelectors-CLEpDDXY.js";import"./polarAxisSelectors-BPAvvJzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cr7xkzwZ.js";import"./renderedTicksSlice-B3Zxu1sT.js";import"./index-BVSr5jNx.js";import"./fillDefinitions-DkeiImhb.js";import"./CartesianChart-CJOENLQc.js";import"./chartDataContext-HwIfxLnI.js";import"./CategoricalChart-BT2t0eFf.js";import"./Page-Cj8EiXz7.js";import"./Line-7IC-1-RK.js";import"./getMaxDotSize-CeDcLJgh.js";import"./dataEntryStyles-DgLzIJCz.js";import"./Label-BVTTU7QA.js";import"./Text-CakVWRzC.js";import"./ZIndexLayer-CY1z7_7O.js";import"./Layer-CIBOJv0k.js";import"./Curve-BhaN-skt.js";import"./types-DFuaj5TJ.js";import"./step-DH6x52OP.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DjQ-Y_M9.js";import"./ActivePoints-BIYLXNHh.js";import"./Dot-BPdSwiz_.js";import"./Symbols-Bvjy6RRl.js";import"./symbol-JpOCX-wa.js";import"./activeStyles-BSYtPPK3.js";import"./ErrorBarContext-KHQ1W4ZS.js";import"./SetGraphicalItem-CGbnwWOp.js";import"./ActiveShapeUtils-DarHKRA6.js";import"./useEffectiveDataKey-G-UwKv1Q.js";import"./XAxis-ChzXB6tm.js";import"./CartesianAxis-DyB1Prdt.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CpMl2luH.js";import"./Legend-B3Hxwa6g.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
