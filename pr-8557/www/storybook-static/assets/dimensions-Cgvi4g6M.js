import{u as n,j as e}from"./index-BpevsKrn.js";import{M as o,C as h}from"./blocks-ubP5e8nN.js";import{C as d,W as s}from"./dimensions.stories-Bd06YKBg.js";import"./iframe-BolOLLeG.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcqPOhkV.js";import"./index-Dn8uRLEU.js";import"./index-BxOR-aQN.js";import"./ChartSizeDimensions-Gn0AR2tL.js";import"./zIndexSlice-QOs94_CR.js";import"./resolveDefaultProps-DmzY2Ux5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DeOB0Bvk.js";import"./ComposedChart-FAoEqWoK.js";import"./RechartsWrapper-DZzXQygx.js";import"./axisSelectors-DaG8gU40.js";import"./polarAxisSelectors-BFO7qubN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-hBAnySH5.js";import"./renderedTicksSlice-DboKefxg.js";import"./index-DIlzQS6S.js";import"./fillDefinitions-Xt5hZ9Rp.js";import"./CartesianChart-Cm4hG8e7.js";import"./chartDataContext-DJN6YwXn.js";import"./CategoricalChart-DkvidNqd.js";import"./Page-Cj8EiXz7.js";import"./Line-CDVpXIUG.js";import"./getRadiusAndStrokeWidthFromDot-Cs82gnTe.js";import"./Layer-D3qv75IC.js";import"./Curve-DB9NQ1Dz.js";import"./types-CoWrQwE8.js";import"./step-CSlOLLEs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-hohNbZxP.js";import"./dataEntryStyles-C_WOYYQY.js";import"./Label-DWG1xa-I.js";import"./Text-BLE6izu3.js";import"./ZIndexLayer-Ciq5irxS.js";import"./ActivePoints-D7UyjOyk.js";import"./Dot-DYUb1JwM.js";import"./activeStyles-DIwzImz2.js";import"./Symbols-BNforFvn.js";import"./symbol-B3C74wkj.js";import"./ErrorBarContext-CpLc34-o.js";import"./SetGraphicalItem-CPypnAa3.js";import"./ActiveShapeUtils-DfHfBvD5.js";import"./useEffectiveDataKey-DxguCrlz.js";import"./XAxis-DCUTrsPG.js";import"./CartesianAxis-CvkO8fBn.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BcStUS7S.js";import"./Legend-Y5BWX49E.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
