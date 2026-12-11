import{u as n,j as e}from"./index-C4kjm8Hy.js";import{M as o,C as h}from"./blocks-B5cKi5uw.js";import{C as d,W as s}from"./dimensions.stories-CxB088pY.js";import"./iframe-Dyt_QbkA.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DDeEtdT1.js";import"./index-BVxPVNDb.js";import"./index-CGMCBYBl.js";import"./ChartSizeDimensions-Clq1V74C.js";import"./zIndexSlice-DNxkzd79.js";import"./resolveDefaultProps-DEUFXFpP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DDiQhSLi.js";import"./ComposedChart-BNpdryK0.js";import"./RechartsWrapper-40v_iH86.js";import"./axisSelectors-sKzdmKaU.js";import"./polarAxisSelectors-BBUS-fCO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DrYbbaru.js";import"./renderedTicksSlice-bnzsxvbl.js";import"./index-CV3VEnRW.js";import"./fillDefinitions-DvXcEfYo.js";import"./CartesianChart-C1va3cOc.js";import"./chartDataContext-c59IpMHB.js";import"./CategoricalChart-oVW5zCI5.js";import"./Page-Cj8EiXz7.js";import"./Line-BqheZBoF.js";import"./getRadiusAndStrokeWidthFromDot-BGRA7K3y.js";import"./Layer-B4EOol-W.js";import"./Curve-BSqB1_PG.js";import"./types-DbFCsF4M.js";import"./step-D-wSg3ld.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bf4fdX0M.js";import"./dataEntryStyles-CHYNEsgq.js";import"./Label-CJ4GZIlc.js";import"./Text-kSJ17DqL.js";import"./ZIndexLayer-Buy5B2c2.js";import"./ActivePoints-DhVxQilR.js";import"./Dot-CWMLEmFl.js";import"./activeStyles-DfIK1zsw.js";import"./Symbols-BYYTdVJT.js";import"./symbol-f7WYSxOv.js";import"./ErrorBarContext-CBg5taTe.js";import"./SetGraphicalItem-D9IzQ4no.js";import"./ActiveShapeUtils-BD-XIS_J.js";import"./useEffectiveDataKey-BBsNh3E2.js";import"./XAxis-Dj9VPzsX.js";import"./CartesianAxis-B5Q1DENx.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BYtD6eSc.js";import"./Legend-CGSe-RUc.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
