import{u as n,j as e}from"./index-CalUlO9K.js";import{M as o,C as h}from"./blocks-D7NDCEYf.js";import{C as d,W as s}from"./dimensions.stories-D1I9BhdS.js";import"./iframe-B4VaDLo7.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DFNh3km4.js";import"./index-Cmv5wrmC.js";import"./index-p-9XVVvU.js";import"./ChartSizeDimensions-B0lrghtq.js";import"./zIndexSlice-Bazk8ZMh.js";import"./resolveDefaultProps-6Hri0rmP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-6WEJQ0Ak.js";import"./ComposedChart-B7SQrXoG.js";import"./RechartsWrapper-6gobJBhS.js";import"./axisSelectors-Df4OKw-z.js";import"./polarAxisSelectors-DVrhcgKF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CHToGO6S.js";import"./renderedTicksSlice-B-5rRkbA.js";import"./index-CtlU75i6.js";import"./fillDefinitions-DmLcJXof.js";import"./CartesianChart-BCrTHizp.js";import"./chartDataContext-iHVBmXM2.js";import"./CategoricalChart-wla3esYU.js";import"./Page-Cj8EiXz7.js";import"./Line-Cq-tBg75.js";import"./getRadiusAndStrokeWidthFromDot-DTRGEJq0.js";import"./Layer-CqRf6enH.js";import"./Curve-h_weDfID.js";import"./types-NHnJbH7d.js";import"./step-DQesIPKW.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BFssd95Z.js";import"./dataEntryStyles-CZ505khy.js";import"./Label-B6aV7KtY.js";import"./Text-DpXmF8v7.js";import"./ZIndexLayer-_yh5gUIz.js";import"./ActivePoints-CNNnsTgJ.js";import"./Dot-Ddl7hJLu.js";import"./activeStyles-cMcUsuRo.js";import"./Symbols-cNvqKZpS.js";import"./symbol-CmDu2cpo.js";import"./ErrorBarContext-Dh3KFoxM.js";import"./SetGraphicalItem-CV67XRAC.js";import"./ActiveShapeUtils-DfxMDZs-.js";import"./useEffectiveDataKey-AecVoexH.js";import"./XAxis--b8Ez9nY.js";import"./CartesianAxis-DNvPG37n.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-D_H5RAR_.js";import"./Legend-DfVv0HBK.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
