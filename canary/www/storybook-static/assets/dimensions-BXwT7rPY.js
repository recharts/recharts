import{u as n,j as e}from"./index-C6uVVezL.js";import{M as o,C as h}from"./blocks-DQTb1FuM.js";import{C as d,W as s}from"./dimensions.stories-BTF9XpoR.js";import"./iframe-CRI-s_VR.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DLAWzDzB.js";import"./index-zSOqWWK2.js";import"./index-BbybdsZK.js";import"./ChartSizeDimensions-Cx4cW0tg.js";import"./zIndexSlice-CJzYzqLB.js";import"./resolveDefaultProps-DBm1VC2l.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BzQOVD1R.js";import"./ComposedChart-ClERJUU8.js";import"./RechartsWrapper-DY5dWwM1.js";import"./axisSelectors-B6M5cAZT.js";import"./polarAxisSelectors-CSY-T7HB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmJsjmjz.js";import"./renderedTicksSlice-DdaMGCAN.js";import"./index-GMlzOelA.js";import"./fillDefinitions-ffn-gQpo.js";import"./CartesianChart-Bg4frQtm.js";import"./chartDataContext-DySLBeNR.js";import"./CategoricalChart-DbImi5Ml.js";import"./Page-Cj8EiXz7.js";import"./Line-B5-Fu_Ut.js";import"./getRadiusAndStrokeWidthFromDot-CJmldMJY.js";import"./Layer-CMrZgKdn.js";import"./Curve-ClZaq8Q9.js";import"./types-Dvxlu7HY.js";import"./step-B9HuswIc.js";import"./path-BBMZd4YL.js";import"./useAnimationId-uy-uN1ve.js";import"./dataEntryStyles-CgoTqq9P.js";import"./Label-t7W1aGp0.js";import"./Text-DjEFEp56.js";import"./ZIndexLayer-DRo4lx2e.js";import"./ActivePoints-Dc6IoQd3.js";import"./Dot-DloWDNj6.js";import"./activeStyles-SpEaJlaZ.js";import"./Symbols-BdClyXBc.js";import"./symbol-BYIkr6hg.js";import"./ErrorBarContext-P0OD53YC.js";import"./SetGraphicalItem-Ct0JVK5M.js";import"./ActiveShapeUtils-hg8Z2hVZ.js";import"./useEffectiveDataKey-Bjhswz_p.js";import"./XAxis-svif7B8f.js";import"./CartesianAxis-DigC5tO3.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-C0Z6Lieq.js";import"./Legend-BvgGq6W2.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
