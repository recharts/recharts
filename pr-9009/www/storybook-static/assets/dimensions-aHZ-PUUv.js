import{u as n,j as e}from"./index-nZmoIBgx.js";import{M as o,C as h}from"./blocks-DmtvVDy3.js";import{C as d,W as s}from"./dimensions.stories-CTrq58Q1.js";import"./iframe-TePIxSql.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BX-0FK-z.js";import"./index-DnU7MC24.js";import"./index-ClMsjAiF.js";import"./ChartSizeDimensions-CbLMjd8b.js";import"./zIndexSlice-mXjMd11W.js";import"./resolveDefaultProps-B40xLmoh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BoeXorXw.js";import"./ComposedChart-DasW_H1J.js";import"./RechartsWrapper-CHCTk-FV.js";import"./axisSelectors-Bl1Uvdyp.js";import"./viewport-CoUNEuAt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPnoGM86.js";import"./renderedTicksSlice-BvmhM-hi.js";import"./index-DPXaj-Ns.js";import"./fillDefinitions-DSiKr5Yq.js";import"./CartesianChart-CZNN-sEH.js";import"./chartDataContext-BkBYCvjE.js";import"./CategoricalChart-Dkos94GK.js";import"./Page-Cj8EiXz7.js";import"./Line-C1fHQa1J.js";import"./once-Cymp7K-m.js";import"./Layer-BmT2zrpG.js";import"./Curve-DNt5XYHW.js";import"./types-Bx3wykIu.js";import"./step-Cz87JRMM.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BR7Hstvk.js";import"./useAnimationId-DFCTbVkA.js";import"./dataEntryStyles-BCnlLyFm.js";import"./Label-Cwa8APwi.js";import"./Text-Cza809Kh.js";import"./ZIndexLayer-CLqUXpql.js";import"./ActivePoints-CNA0QD3r.js";import"./Dot-DnTwrhSy.js";import"./Symbols-BdarnX1D.js";import"./symbol-D-hoXxMK.js";import"./activeStyles-BGV4sqyK.js";import"./ErrorBarContext-Cjl1VgU6.js";import"./SetGraphicalItem-dp8pD0-w.js";import"./useIsDotOffScreen-C8hfFLGO.js";import"./ActiveShapeUtils-DMHAcSYP.js";import"./useEffectiveDataKey-CFL4MbsO.js";import"./XAxis-BSDS5UU6.js";import"./CartesianAxis-6xEcO28-.js";import"./tags-1ets24TJ.js";import"./getTicks-CNisimwa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DFLkgane.js";import"./Legend-D_-8s3NX.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
