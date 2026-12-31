import{u as n,j as e}from"./index-B3nAXI0c.js";import{M as o,C as h}from"./blocks-Dy4T0KEX.js";import{C as d,W as s}from"./dimensions.stories-CsT1DOK_.js";import"./iframe-BvLUXgKZ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Ch75ml2R.js";import"./index-Dp5_V057.js";import"./index-DS8M_OC2.js";import"./ChartSizeDimensions-Dvsi87cR.js";import"./zIndexSlice-CqlmacNm.js";import"./resolveDefaultProps-no6nVUZA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bafknuc0.js";import"./ComposedChart-D-gz6kVM.js";import"./RechartsWrapper-DNDwea1v.js";import"./axisSelectors-DpfXO36q.js";import"./viewport-DdMX9sNQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-0w28Ldah.js";import"./renderedTicksSlice-Cx0aVDXr.js";import"./index-CHTibdx5.js";import"./fillDefinitions-CjX3-cc0.js";import"./CartesianChart-Dqq-xfqH.js";import"./chartDataContext-b1jcT_QD.js";import"./CategoricalChart-yaOHLe8E.js";import"./Page-Cj8EiXz7.js";import"./Line-DrH3yZvD.js";import"./once-Cymp7K-m.js";import"./Layer-JIyfL-BB.js";import"./Curve-DJ7Tb-U3.js";import"./types-BXVpiWZ_.js";import"./step-CAEB3793.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BT91Wzqi.js";import"./useAnimationId-CDKGFLbS.js";import"./dataEntryStyles-D-AKvGw4.js";import"./Label-D1jbloXc.js";import"./Text-D3ty6elK.js";import"./ZIndexLayer-CcgcfUah.js";import"./ActivePoints-BNLlulZq.js";import"./Dot-CtD0RX8V.js";import"./Symbols-Dbd8mLMO.js";import"./symbol-Bdrsxll3.js";import"./activeStyles-CQzlekkc.js";import"./ErrorBarContext-CG0WuBoW.js";import"./SetGraphicalItem-bjnkb8xr.js";import"./useIsDotOffScreen-CexT-jLg.js";import"./ActiveShapeUtils-CuddOF3Q.js";import"./useEffectiveDataKey-D7IhkBQB.js";import"./XAxis-D3SE_fx9.js";import"./CartesianAxis-Dmdbnas0.js";import"./tags-1ets24TJ.js";import"./getTicks-BU1Fo3lx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-wmgJVbzZ.js";import"./Legend-rg54tRJd.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
