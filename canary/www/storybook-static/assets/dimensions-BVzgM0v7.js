import{u as n,j as e}from"./index-B3apV_u7.js";import{M as o,C as h}from"./blocks-DttzTfXe.js";import{C as d,W as s}from"./dimensions.stories-C2F3VEKt.js";import"./iframe-CWjVr7l_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CpH99_Gg.js";import"./index-fE5nEKXr.js";import"./index-3SCA_rO6.js";import"./ChartSizeDimensions-7nTq2Y3b.js";import"./zIndexSlice-LUCFNnCC.js";import"./resolveDefaultProps-BgJGGReE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C70gdhA1.js";import"./ComposedChart-B-m8Gamd.js";import"./RechartsWrapper-vGNaY4Hp.js";import"./axisSelectors-DUEtrX9Q.js";import"./polarAxisSelectors-7mJ5z8zk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DmwdfZc5.js";import"./renderedTicksSlice-C2AAv-yn.js";import"./index-DWDk6xIB.js";import"./fillDefinitions-DnDJUVZY.js";import"./CartesianChart-BRFxclVy.js";import"./chartDataContext-CqJ3cnH6.js";import"./CategoricalChart-Bo-PX7e6.js";import"./Page-Cj8EiXz7.js";import"./Line-D9U8c7U6.js";import"./useIsDotOffScreen-DH7urLEB.js";import"./dataEntryStyles-DTlpnaDM.js";import"./Label-DpLIr8P3.js";import"./Text-HBgwxXhs.js";import"./ZIndexLayer-DHBlbpOr.js";import"./Layer-BoITS_QW.js";import"./Curve-B5e8-bVQ.js";import"./types-SneHRM8y.js";import"./step-BdR8RYWn.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D2AlrX-O.js";import"./ActivePoints-C6saoBqA.js";import"./Dot-Duwp9Qcj.js";import"./Symbols-DGrGF2s2.js";import"./symbol-Bufh0qwT.js";import"./activeStyles-DcW322SJ.js";import"./ErrorBarContext-C8jy3HZz.js";import"./SetGraphicalItem-CTy48YJ3.js";import"./ActiveShapeUtils-CK5zJ2OX.js";import"./useEffectiveDataKey-DDQg_H61.js";import"./XAxis-CHi5ekFs.js";import"./CartesianAxis-DFDTalf4.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-ByV81AyM.js";import"./Legend-Bnv-eGxR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
