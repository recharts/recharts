import{u as n,j as e}from"./index-CW81wZQa.js";import{M as o,C as h}from"./blocks-dfvN8vgk.js";import{C as d,W as s}from"./dimensions.stories-C2KiEuHb.js";import"./iframe-CmdtfSxF.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BTuufi2k.js";import"./index-CjZI12ez.js";import"./index-yLyu8Mwj.js";import"./ChartSizeDimensions-9M3ZDu-d.js";import"./zIndexSlice-B7nHmp7F.js";import"./resolveDefaultProps-CbVLJ7KW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BMxSG3Ts.js";import"./ComposedChart-CUhOkXfk.js";import"./RechartsWrapper-uIybAb9_.js";import"./axisSelectors-BGnrHXj8.js";import"./polarAxisSelectors-BizYIE1U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-QAii66GR.js";import"./renderedTicksSlice-et7gj3Ru.js";import"./index-iXW-eopO.js";import"./fillDefinitions-DLm6Myd-.js";import"./CartesianChart-BkCZBlbt.js";import"./chartDataContext-BB7Y6Hc5.js";import"./CategoricalChart-BGgzeeeF.js";import"./Page-Cj8EiXz7.js";import"./Line-8fhWar3-.js";import"./useIsDotOffScreen-DvenGfEQ.js";import"./dataEntryStyles-BNB4xCN7.js";import"./Label-C46cvg88.js";import"./Text-BSHjffKa.js";import"./ZIndexLayer-D3G_kSRO.js";import"./Layer-hm_j8yyZ.js";import"./Curve-I5BLWehe.js";import"./types-DcX7e7d_.js";import"./step-DRAzM98N.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BIcXngWo.js";import"./ActivePoints-CFs7WLyc.js";import"./Dot-AT3lv_mL.js";import"./Symbols-D_6myWQq.js";import"./symbol-DeNbmQ_x.js";import"./activeStyles-BBG0u_JV.js";import"./ErrorBarContext-CCR3CXjG.js";import"./SetGraphicalItem-Mvv1sWG6.js";import"./ActiveShapeUtils-BJAdjzYj.js";import"./useEffectiveDataKey-BjnRQnnF.js";import"./XAxis-CrexkxJF.js";import"./CartesianAxis-D1ffiz9_.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CDmAXNsM.js";import"./Legend-DdwfPhi5.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
