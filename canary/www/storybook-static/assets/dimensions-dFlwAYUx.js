import{u as n,j as e}from"./index-BQKukBGB.js";import{M as o,C as h}from"./blocks-B610xD55.js";import{C as d,W as s}from"./dimensions.stories-D_cqumoN.js";import"./iframe-B_rbGq3-.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Cyst5W9O.js";import"./index-DewLIGi5.js";import"./index-4ccL3uxv.js";import"./ChartSizeDimensions-t2oZijJl.js";import"./zIndexSlice-DQ7pVdRR.js";import"./resolveDefaultProps-Bcmz-gMC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dt29j-0S.js";import"./ComposedChart-Co3GAvkI.js";import"./RechartsWrapper-CoC42r7C.js";import"./axisSelectors-DftMuDbh.js";import"./viewport-CGWN-1g_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-6TS4DFW2.js";import"./renderedTicksSlice-Ct7Yi_2k.js";import"./index-Dkjdih4y.js";import"./fillDefinitions-NXzVAMYj.js";import"./CartesianChart-DB7qV3_1.js";import"./chartDataContext-CdoLWt57.js";import"./CategoricalChart-D71g1yVg.js";import"./Page-Cj8EiXz7.js";import"./Line-BQRUzb8U.js";import"./once-Cymp7K-m.js";import"./Layer-Dze7eeYU.js";import"./Curve-BR5ow9bP.js";import"./types-D6OpPsGY.js";import"./step-Dq_NXhm0.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CCAWZE6T.js";import"./useAnimationId-Dk6wJ2gI.js";import"./dataEntryStyles-DgJGgeyD.js";import"./Label-D8M7JZUc.js";import"./Text-D1yI8Muj.js";import"./ZIndexLayer-Cj92Vshx.js";import"./ActivePoints-eGDUy7Iu.js";import"./Dot-Kdhbz0A1.js";import"./Symbols-CQWSMuQ8.js";import"./symbol-Ds1XFfjv.js";import"./activeStyles-CQ84n4Xu.js";import"./ErrorBarContext-Dm7Zrhli.js";import"./SetGraphicalItem-D7wzO_R7.js";import"./useIsDotOffScreen-BPwrNo6g.js";import"./ActiveShapeUtils-3GiNVE48.js";import"./useEffectiveDataKey-CdxDd6Ql.js";import"./XAxis-BB1o0prI.js";import"./CartesianAxis-BxDRCudw.js";import"./tags-1ets24TJ.js";import"./getTicks-BoiYSWqk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CDEYZxhu.js";import"./Legend-DLs5BgB2.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
