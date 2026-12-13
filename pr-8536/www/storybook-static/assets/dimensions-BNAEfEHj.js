import{u as n,j as e}from"./index-KQy8Oyo4.js";import{M as o,C as h}from"./blocks-DQFiG8GS.js";import{C as d,W as s}from"./dimensions.stories-B_wba5QZ.js";import"./iframe-Cb7Mkq8W.js";import"./preload-helper-Dp1pzeXC.js";import"./index-4ebFy11q.js";import"./index-Df8Cga2D.js";import"./index-CzXc9h0Q.js";import"./ChartSizeDimensions-xgKd6U3S.js";import"./zIndexSlice-CSdoaVBT.js";import"./resolveDefaultProps-DQUJPKbh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RzOBsbd6.js";import"./ComposedChart-DYXUiVRz.js";import"./RechartsWrapper-BNJd9SbC.js";import"./axisSelectors-Ca3xpnbC.js";import"./polarAxisSelectors-Dj3lkON6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dl2r2U76.js";import"./renderedTicksSlice-f4t3V7lb.js";import"./index-CqVTJMMM.js";import"./fillDefinitions-0_wYJQ-t.js";import"./CartesianChart-Dyz63vFW.js";import"./chartDataContext-BpP08VEj.js";import"./CategoricalChart-MzBhXYoN.js";import"./Page-Cj8EiXz7.js";import"./Line-DdnJ2sG9.js";import"./getRadiusAndStrokeWidthFromDot-DwOJxR9r.js";import"./Layer-DYmH3SPx.js";import"./Curve-DD9n-VC_.js";import"./types-BI3mHa-Q.js";import"./step-Vzv9zZsc.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BYlZf0Xd.js";import"./dataEntryStyles-2SxaZEI8.js";import"./Label-CfSAUQrN.js";import"./Text-BmZlxIld.js";import"./ZIndexLayer-BngsCIi7.js";import"./ActivePoints-DruKoVrz.js";import"./Dot-D_TaEbXM.js";import"./activeStyles-m3BkcTfe.js";import"./Symbols-q9xsgStS.js";import"./symbol-d2D90S5G.js";import"./ErrorBarContext-BgRI_nYC.js";import"./SetGraphicalItem-DbB9wu3p.js";import"./ActiveShapeUtils-CIXaYPh1.js";import"./useEffectiveDataKey-BeRiDmfQ.js";import"./XAxis-CV7Ry7OF.js";import"./CartesianAxis-BXae1ZIK.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DHDfeuvu.js";import"./Legend-BH1TJKP0.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
