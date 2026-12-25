import{u as n,j as e}from"./index-CpXPW_Kh.js";import{M as o,C as h}from"./blocks-BDvgrtc_.js";import{C as d,W as s}from"./dimensions.stories-Cv2kSs0Y.js";import"./iframe-CdmKVKup.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CRTyiZso.js";import"./index-9s2VUEJp.js";import"./index-BjbBbt99.js";import"./ChartSizeDimensions-CmL5dzg8.js";import"./zIndexSlice-DLK93bH5.js";import"./resolveDefaultProps-C7UQS-1N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_P_-xdl.js";import"./ComposedChart-DaTvQ1KI.js";import"./RechartsWrapper-BEqP90hR.js";import"./axisSelectors-yB8PtqwF.js";import"./polarAxisSelectors-Cj8iqi9S.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BlxxfzDd.js";import"./renderedTicksSlice-CipqmnIo.js";import"./index-DZwvze5b.js";import"./fillDefinitions-BsL3Auiy.js";import"./CartesianChart-BHmVoZli.js";import"./chartDataContext-DKZK1zbk.js";import"./CategoricalChart-BZA1y9vt.js";import"./zoomAnimationRegistry-CMcA6lnY.js";import"./Page-Cj8EiXz7.js";import"./Line-ct4yttus.js";import"./useIsDotOffScreen-DWyYLhkt.js";import"./dataEntryStyles-CZVUVQtw.js";import"./Label-DI0eTTYm.js";import"./Text-D5yoEbKw.js";import"./ZIndexLayer-XEloFh4Z.js";import"./Layer-C84dHiFW.js";import"./Curve-DBhkkVTP.js";import"./types-DZtz1KCU.js";import"./step-CMoEx6fJ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DP4tYfQD.js";import"./ActivePoints-TOxDt25C.js";import"./Dot-Bt9LGwYr.js";import"./Symbols-BgcAJti4.js";import"./symbol-D1uDLqx8.js";import"./activeStyles-BpffViCp.js";import"./ErrorBarContext-ByWxfvwF.js";import"./SetGraphicalItem-BnG5bG0g.js";import"./ActiveShapeUtils-CbZrbTzA.js";import"./useEffectiveDataKey-bHgcV8N-.js";import"./XAxis-C86RG4tW.js";import"./CartesianAxis-DRC3ksf_.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-C00Td-HU.js";import"./Legend-CBI3LMfL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
