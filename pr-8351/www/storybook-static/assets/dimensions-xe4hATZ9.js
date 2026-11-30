import{u as n,j as e}from"./index-DfWM60XE.js";import{M as o,C as h}from"./blocks-Bk6imbLT.js";import{C as d,W as s}from"./dimensions.stories-Ksprxn4V.js";import"./iframe-CoitemY9.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D9vgxtqy.js";import"./index-BoizFSs8.js";import"./index-BW-0-kFC.js";import"./ChartSizeDimensions-CXSA0D4v.js";import"./zIndexSlice-tSDLafkP.js";import"./resolveDefaultProps-DIfTy_0H.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DZjEBF5g.js";import"./ComposedChart-B-8PPNaI.js";import"./RechartsWrapper-CUMuZT67.js";import"./axisSelectors-DvGeTgsS.js";import"./polarAxisSelectors-DgTVb8H8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DY8MEJ3W.js";import"./index-Cch4gJP6.js";import"./renderedTicksSlice-oXncjmTa.js";import"./index-CGidpMI0.js";import"./fillDefinitions-BAxmERRy.js";import"./CartesianChart-BAYM4uAm.js";import"./chartDataContext-B1wB3rCZ.js";import"./CategoricalChart-CKmtT13F.js";import"./Page-Cj8EiXz7.js";import"./Line-bHaBqcgr.js";import"./getRadiusAndStrokeWidthFromDot-CbB1sU8t.js";import"./Layer-C7w6qAUm.js";import"./Curve-Dq1Zs_0U.js";import"./types-DtNF1SDq.js";import"./step-CckGKeb7.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dl6sLzUC.js";import"./Label-CJbnRIeC.js";import"./Text-gTFPdgLI.js";import"./ZIndexLayer-CpQbGgp4.js";import"./ActivePoints-Dh_OTYdF.js";import"./Dot-B98tfRt3.js";import"./activeStyles-Bw-q77XM.js";import"./useAnimationId-Dv-mOEbt.js";import"./Symbols-CS5ddPem.js";import"./symbol-BF1UWUpm.js";import"./ErrorBarContext-BdqcvXes.js";import"./SetGraphicalItem-B3EieuKO.js";import"./ActiveShapeUtils-Da7ss05M.js";import"./useEffectiveDataKey-Cz7i30oV.js";import"./XAxis-C9zQaaGH.js";import"./CartesianAxis-BjDoh6Nd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-s-mqlIr3.js";import"./Legend-DrGCwxkg.js";import"./getUniqPayload-5zI6vlfc.js";import"./uniqBy-B34E6Zfq.js";import"./iteratee-BV9XKhEl.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function me(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{me as default};
