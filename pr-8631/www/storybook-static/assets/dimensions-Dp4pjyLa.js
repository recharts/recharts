import{u as n,j as e}from"./index-DUFZALcS.js";import{M as o,C as h}from"./blocks-Tohl_6ip.js";import{C as d,W as s}from"./dimensions.stories-1wM3_SQu.js";import"./iframe-BYkl-q3t.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DNA7qG4O.js";import"./index-DrIs3gtX.js";import"./index-D4bmVYCT.js";import"./ChartSizeDimensions-BZnQRHnO.js";import"./zIndexSlice-CIRIW5jI.js";import"./resolveDefaultProps-B-sHwmlK.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-pYAGJl3D.js";import"./ComposedChart-zNvbabPr.js";import"./RechartsWrapper-YI2uttr9.js";import"./axisSelectors-W_ykSXZ_.js";import"./polarAxisSelectors-DvyO_1Ms.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmZ3MaYV.js";import"./renderedTicksSlice-C5cSAYBt.js";import"./index-DEGRAyTS.js";import"./fillDefinitions-BdwYBwdo.js";import"./CartesianChart-BiA0h5_n.js";import"./chartDataContext-BpgeUgn8.js";import"./CategoricalChart-CWirh4rq.js";import"./Page-Cj8EiXz7.js";import"./Line-ByMwA8av.js";import"./getRadiusAndStrokeWidthFromDot-CQqt064w.js";import"./Layer-GMws9D_8.js";import"./Curve-DfCBHKH1.js";import"./types-D2jXLj7X.js";import"./step-Do7EAYmO.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BC7UY558.js";import"./dataEntryStyles-CBO4PeiP.js";import"./Label-C1CRqp6E.js";import"./Text-3IHzhwaL.js";import"./ZIndexLayer-CDP4nt0A.js";import"./ActivePoints-DdQ2GoOi.js";import"./Dot-C1eFxEVJ.js";import"./activeStyles-CqK77Q75.js";import"./Symbols-B7riXMoP.js";import"./symbol-CU_jl2Fv.js";import"./ErrorBarContext-DrV2MS2R.js";import"./SetGraphicalItem-cIWILo4T.js";import"./ActiveShapeUtils-Cq92URph.js";import"./useEffectiveDataKey-Dzc8yERK.js";import"./XAxis-C_NH6w_w.js";import"./CartesianAxis-C19pPBF3.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-an66cUXK.js";import"./Legend-V63yi3FW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
