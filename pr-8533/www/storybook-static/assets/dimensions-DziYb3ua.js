import{u as n,j as e}from"./index-Bj4oQ9do.js";import{M as o,C as h}from"./blocks-BaY98h-n.js";import{C as d,W as s}from"./dimensions.stories-BPv59w2K.js";import"./iframe-B-V58is5.js";import"./preload-helper-Dp1pzeXC.js";import"./index-GVNtTVVW.js";import"./index-BFXpDljf.js";import"./index-Bq6spHqV.js";import"./ChartSizeDimensions-DW7NOkZh.js";import"./zIndexSlice-CAV3oWw7.js";import"./resolveDefaultProps-Btxs2YTM.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-Cp9IX2Zg.js";import"./ComposedChart-C2v7FanK.js";import"./RechartsWrapper-UiBj3DHa.js";import"./axisSelectors-BfBDUKvf.js";import"./polarAxisSelectors-miXdMj3J.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BMVmFOX5.js";import"./renderedTicksSlice-BsCZstQ_.js";import"./index-Bjw6iaOh.js";import"./fillDefinitions-CG9jMRiW.js";import"./CartesianChart-CewrGy0w.js";import"./chartDataContext-CsQLPS3w.js";import"./CategoricalChart-DgVbShgo.js";import"./Page-Cj8EiXz7.js";import"./Line-DaZS6no-.js";import"./getRadiusAndStrokeWidthFromDot-B-sc7QrB.js";import"./Layer-C_cS4bYV.js";import"./Curve-B87m-Sz0.js";import"./types-Cflv2m62.js";import"./step-CYo3k1eb.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CCYGuuR0.js";import"./useAnimationId-seCtbb7_.js";import"./dataEntryStyles-BRQlwXs9.js";import"./Label-DGDfwhds.js";import"./Text-Ts1WnO2x.js";import"./ZIndexLayer-rQY6Uf3k.js";import"./ActivePoints-DVaOKY0s.js";import"./Dot-CQGVQx69.js";import"./activeStyles-Bi2q7YwG.js";import"./Symbols-BBqAkQU2.js";import"./symbol-DUmGgNXq.js";import"./ErrorBarContext-PaS8LAiF.js";import"./SetGraphicalItem-CS_QjJgg.js";import"./ActiveShapeUtils-DL5-XE7B.js";import"./useEffectiveDataKey-Bzmv3ucO.js";import"./XAxis-lvsf776u.js";import"./CartesianAxis-O2-fFzcH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./YAxis-CJDQjdtJ.js";import"./Legend-Cm96wtWi.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function pe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{pe as default};
