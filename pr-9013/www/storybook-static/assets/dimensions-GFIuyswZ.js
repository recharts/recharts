import{u as n,j as e}from"./index-Dl2F3B-m.js";import{M as o,C as h}from"./blocks-B1RbA5IA.js";import{C as d,W as s}from"./dimensions.stories-Cml_EtgQ.js";import"./iframe-wyeCW37-.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BeBZtTbz.js";import"./index-DqcukBAV.js";import"./index-CNX64Nzp.js";import"./ChartSizeDimensions-Cx19dmnj.js";import"./zIndexSlice-Cy_hmm_g.js";import"./resolveDefaultProps-DL_EkvYk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtR1lWhE.js";import"./ComposedChart-NdIeoYlA.js";import"./RechartsWrapper-Bui2_24A.js";import"./axisSelectors-DjFwaGto.js";import"./viewport-CayyG03-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-FiB27ht_.js";import"./renderedTicksSlice-bZ132K_A.js";import"./index-0bgKAvgt.js";import"./fillDefinitions-B-vL0c32.js";import"./CartesianChart-BAX7ZQD9.js";import"./chartDataContext-F6EGdVaq.js";import"./CategoricalChart-B4oMoKcL.js";import"./Page-Cj8EiXz7.js";import"./Line-AcUY0Qzn.js";import"./once-Cymp7K-m.js";import"./Layer-Cl0xt6wk.js";import"./Curve-CXlc44lv.js";import"./types-BhX68EiU.js";import"./step-BqlNI7gv.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BcpR06QC.js";import"./useAnimationId-BUP979hT.js";import"./dataEntryStyles-CpXOlxtx.js";import"./Label-DthcoK8y.js";import"./Text-Ch2CeeJ-.js";import"./ZIndexLayer-DOszyqQ5.js";import"./ActivePoints-Dc9hF1oV.js";import"./Dot-CQ_2bOzH.js";import"./Symbols-RnRHEGpR.js";import"./symbol-BRgGqg6j.js";import"./activeStyles-DcfukKw3.js";import"./ErrorBarContext-BC17PUOb.js";import"./SetGraphicalItem-jt_aafCP.js";import"./useIsDotOffScreen-DHNPJSRw.js";import"./ActiveShapeUtils-CxAChotH.js";import"./useEffectiveDataKey-BKYWJRUs.js";import"./XAxis-BaCIBWuf.js";import"./CartesianAxis-DAI-U96m.js";import"./tags-1ets24TJ.js";import"./getTicks-829hyBfr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-COhrE0nA.js";import"./Legend-CWsIkdU7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
