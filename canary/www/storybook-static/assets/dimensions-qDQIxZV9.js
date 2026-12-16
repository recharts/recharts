import{u as n,j as e}from"./index-BH3M2hsq.js";import{M as o,C as h}from"./blocks-DxOOfyq9.js";import{C as d,W as s}from"./dimensions.stories-B3zigaHy.js";import"./iframe-BIhbIIO3.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C-qtlBRV.js";import"./index-Bdt5goKR.js";import"./index-ARnUtcwK.js";import"./ChartSizeDimensions-BQChIeLX.js";import"./zIndexSlice-K47-P8dZ.js";import"./resolveDefaultProps-BWmQZNrv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B90ydxYX.js";import"./ComposedChart-CXLfpl9s.js";import"./RechartsWrapper-Bk4tSFUi.js";import"./axisSelectors-VVXvaH2V.js";import"./polarAxisSelectors-Cfc7Lsrm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-O2M0RtZP.js";import"./renderedTicksSlice-B6krMquY.js";import"./index-B4iZSpQo.js";import"./fillDefinitions-wWdzyFCn.js";import"./CartesianChart-CxFW__ov.js";import"./chartDataContext-Bj5QoBPw.js";import"./CategoricalChart-Dd9Rh9JI.js";import"./Page-Cj8EiXz7.js";import"./Line-C9H1pJ8X.js";import"./getRadiusAndStrokeWidthFromDot-CZ4oCJc8.js";import"./Layer-Dbsvg8Tr.js";import"./Curve-Cqae-5a2.js";import"./types-BoCec363.js";import"./step-BK8iabkU.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B5oZ9mXS.js";import"./dataEntryStyles--WVJL8K6.js";import"./Label-D3wp83bo.js";import"./Text-DWrrVuzo.js";import"./ZIndexLayer-B_2WS7je.js";import"./ActivePoints-B4s1zadd.js";import"./Dot-BkXMaDyA.js";import"./activeStyles-DTuJQvym.js";import"./Symbols-Crdc9ijv.js";import"./symbol-CbNZKr0m.js";import"./ErrorBarContext-DNU2Fith.js";import"./SetGraphicalItem-BKOvnvti.js";import"./ActiveShapeUtils-BBaL-e3p.js";import"./useEffectiveDataKey-D7khUh-T.js";import"./XAxis-BdLGtB_M.js";import"./CartesianAxis-D3J1TIz6.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CPf8e2EP.js";import"./Legend-5hnu1e04.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
