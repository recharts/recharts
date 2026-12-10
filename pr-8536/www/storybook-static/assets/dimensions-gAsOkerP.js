import{u as n,j as e}from"./index-Cjip1UsK.js";import{M as o,C as h}from"./blocks-CH-BWBiM.js";import{C as d,W as s}from"./dimensions.stories-D1oxT0QE.js";import"./iframe-DdNTVySf.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BZt-x17V.js";import"./index-ChwFoEmJ.js";import"./index-Bg9H7kj0.js";import"./ChartSizeDimensions-DxXQmmJJ.js";import"./zIndexSlice-B75EmlFU.js";import"./resolveDefaultProps-BWh86op4.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-vaxQUMJJ.js";import"./ComposedChart-DABe_sxy.js";import"./RechartsWrapper-DDcnYx5T.js";import"./axisSelectors-DWS6TQ7j.js";import"./polarAxisSelectors-nyF1VozD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnapfXhe.js";import"./renderedTicksSlice-BCUQiGlZ.js";import"./index-or_NA0NR.js";import"./fillDefinitions-Cqc1Y-sB.js";import"./CartesianChart-B7LcaA2Z.js";import"./chartDataContext-DHAEZ5am.js";import"./CategoricalChart-j-CZBfiB.js";import"./Page-Cj8EiXz7.js";import"./Line-BwH9dXWz.js";import"./getRadiusAndStrokeWidthFromDot-BRMccIrf.js";import"./Layer-CJYG2dm4.js";import"./Curve-RGQkZn57.js";import"./types--KO_cG4f.js";import"./step-NhWkRdQk.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CWtjqqtC.js";import"./dataEntryStyles-CWGipcp_.js";import"./Label-dP-Z6EDH.js";import"./Text-B4QiGuBt.js";import"./ZIndexLayer-D-YL8Oac.js";import"./ActivePoints-CJiUnYfw.js";import"./Dot-CIIFl6qt.js";import"./activeStyles-Be80dC9R.js";import"./Symbols-DHwQ53Sh.js";import"./symbol-XaAd_tJ6.js";import"./ErrorBarContext-DJ8t2Fpn.js";import"./SetGraphicalItem-BEN8N4-p.js";import"./ActiveShapeUtils-C87CFS_M.js";import"./useEffectiveDataKey-BhwIma1g.js";import"./XAxis-CC_E6ZTb.js";import"./CartesianAxis-YapXOHVW.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CCONlRzD.js";import"./Legend-Sf4E-ui8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
