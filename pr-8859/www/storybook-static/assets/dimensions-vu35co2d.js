import{u as n,j as e}from"./index-DWQWf6Xn.js";import{M as o,C as h}from"./blocks-C8SBt38e.js";import{C as d,W as s}from"./dimensions.stories-BdYY785L.js";import"./iframe-DY0cab1n.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DOFGIufZ.js";import"./index-3hk24qS7.js";import"./index-R6Nxc9Ds.js";import"./ChartSizeDimensions-JTJdvskp.js";import"./zIndexSlice-u6wS7RoV.js";import"./resolveDefaultProps-CxsggmJ9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-dKkD9Z5R.js";import"./ComposedChart-CYXTAunr.js";import"./RechartsWrapper-CAIaUiJ6.js";import"./axisSelectors-BlqDqP4K.js";import"./viewport-BD9dW03t.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DJvkqKrB.js";import"./renderedTicksSlice-D-RW7Qgb.js";import"./index-C2_wYHP0.js";import"./fillDefinitions-lGOyA7Ua.js";import"./CartesianChart-7dLs5XKn.js";import"./chartDataContext-BhIvk1Uz.js";import"./CategoricalChart-CVjvgKoX.js";import"./Page-Cj8EiXz7.js";import"./Line-CiFB2CEd.js";import"./once-Cymp7K-m.js";import"./Layer-CsDevnM-.js";import"./Curve--1m9e-ya.js";import"./types-DiEhtpIb.js";import"./step-vvJsijkm.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-B4s5ATPV.js";import"./useAnimationId-CBmBcdVN.js";import"./dataEntryStyles-B4iKC0SC.js";import"./Label-B6d5tSz2.js";import"./Text-DY_PIRYT.js";import"./ZIndexLayer-Cg8C5_HA.js";import"./ActivePoints-DTbYeLHl.js";import"./Dot-LEjCj3Cn.js";import"./Symbols-inzHy8iT.js";import"./symbol-DUTbga3W.js";import"./activeStyles-CgwPzNcT.js";import"./ErrorBarContext-noxEElCD.js";import"./SetGraphicalItem-BXB5q6wi.js";import"./useIsDotOffScreen-Dzr0f1Fa.js";import"./ActiveShapeUtils-CYihIWyy.js";import"./useEffectiveDataKey-lgH-Pndi.js";import"./XAxis-l3egJzT5.js";import"./CartesianAxis-BV3e1D9D.js";import"./tags-1ets24TJ.js";import"./getTicks-BwDyCP0h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BP-NEMMh.js";import"./Legend-C3uBcWgs.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
