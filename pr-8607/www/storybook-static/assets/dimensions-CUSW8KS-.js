import{u as n,j as e}from"./index-DEp49sB1.js";import{M as o,C as h}from"./blocks-aNdg8CZl.js";import{C as d,W as s}from"./dimensions.stories-BhctErei.js";import"./iframe-QX-bQRsU.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DsljJ1a8.js";import"./index-CHJp3GS-.js";import"./index-BlDslW80.js";import"./ChartSizeDimensions-BmtUDy1P.js";import"./zIndexSlice-DEGv2dDo.js";import"./resolveDefaultProps-uHapTr83.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CHCSlcbQ.js";import"./ComposedChart-DFniAMXk.js";import"./RechartsWrapper-BxThTVOI.js";import"./axisSelectors-CwCpZfMO.js";import"./polarAxisSelectors-nw-DU_r8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XYgcbepz.js";import"./renderedTicksSlice-BgUDZIn1.js";import"./index-Cni-jCcN.js";import"./fillDefinitions-DB49e9J3.js";import"./CartesianChart-DYrwJXPl.js";import"./chartDataContext-GGEwBszj.js";import"./CategoricalChart-9il-ZWIq.js";import"./Page-Cj8EiXz7.js";import"./Line-3meFECOO.js";import"./getMaxDotSize-B4pJYeks.js";import"./dataEntryStyles-CkLM9C4Q.js";import"./Label-6akp9AwF.js";import"./Text-3yCeb6WP.js";import"./ZIndexLayer-BLROuyEU.js";import"./Layer-PG0n9F4U.js";import"./Curve-PtRZAwqi.js";import"./types-B4tkb_c1.js";import"./step-BfYUg_Ub.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D9GnBv9l.js";import"./ActivePoints-ptprUIK7.js";import"./Dot-BhsrTl53.js";import"./Symbols-Bt0W_aga.js";import"./symbol-CDa_0UUA.js";import"./activeStyles-CLOKCw78.js";import"./ErrorBarContext-CZIKqM99.js";import"./SetGraphicalItem-CXoqBTFe.js";import"./ActiveShapeUtils-CDIa3G6s.js";import"./useEffectiveDataKey-CVP1cgNe.js";import"./XAxis-CqzKjEa9.js";import"./CartesianAxis-C1ydxxop.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CRFN8kf0.js";import"./Legend-zIErKcXh.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
