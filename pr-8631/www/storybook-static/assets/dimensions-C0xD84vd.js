import{u as n,j as e}from"./index-Cup2dMIN.js";import{M as o,C as h}from"./blocks-DfNQoSw3.js";import{C as d,W as s}from"./dimensions.stories-CRlYlNMq.js";import"./iframe-CMgWuG5o.js";import"./preload-helper-Dp1pzeXC.js";import"./index-umjJUOKA.js";import"./index-H1liPWUn.js";import"./index-Ctf-h0uP.js";import"./ChartSizeDimensions-Bu2OWtOm.js";import"./zIndexSlice-DPV77uGV.js";import"./resolveDefaultProps-B1w2pSNC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CROfrdH2.js";import"./ComposedChart-DfMIWfXV.js";import"./RechartsWrapper-D6nUhMKf.js";import"./axisSelectors-CxEkDYUk.js";import"./polarAxisSelectors-CUM6vVkz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BF23ZtNP.js";import"./renderedTicksSlice-COfNDnVj.js";import"./index-D89kGAbZ.js";import"./fillDefinitions-KNt11l42.js";import"./CartesianChart-BzvurQRP.js";import"./chartDataContext-BHkOk9-2.js";import"./CategoricalChart-D4tEdBfQ.js";import"./Page-Cj8EiXz7.js";import"./Line-xePeJQk8.js";import"./getRadiusAndStrokeWidthFromDot-Cb6TOGel.js";import"./Layer-DFSmJ7gE.js";import"./Curve-CPXFvmcu.js";import"./types-BEG6rAjA.js";import"./step-BgrDou5W.js";import"./path-BBMZd4YL.js";import"./useAnimationId-AsQTRg6n.js";import"./dataEntryStyles-D_M9v0WP.js";import"./Label-CWaUQSWw.js";import"./Text-8p0yBSah.js";import"./ZIndexLayer-Bd4ZLqKb.js";import"./ActivePoints-kUdoE4xR.js";import"./Dot-B0RqxzM6.js";import"./activeStyles-DnYskYKf.js";import"./Symbols-CFI3BHgp.js";import"./symbol-CVTclEEu.js";import"./ErrorBarContext-ZL4zOdfp.js";import"./SetGraphicalItem-DfXB_crh.js";import"./ActiveShapeUtils-DRIiC2F6.js";import"./useEffectiveDataKey-DlOdJhIo.js";import"./XAxis-jMcaALF_.js";import"./CartesianAxis-B8_aERd0.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CkFKIZZp.js";import"./Legend-DmYbVJWh.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
