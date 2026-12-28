import{u as n,j as e}from"./index-BmD5DLd-.js";import{M as o,C as h}from"./blocks-BQEcgft1.js";import{C as d,W as s}from"./dimensions.stories-DXIVv7I0.js";import"./iframe-CQXXqzwa.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DTvHnkQt.js";import"./index-CcbzFK7-.js";import"./index-BvtCuH3q.js";import"./ChartSizeDimensions-ClJC3aQb.js";import"./zIndexSlice-lnzk1ILe.js";import"./resolveDefaultProps-q0SdDpEG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BNT7c9Gq.js";import"./ComposedChart-CfHZCrT8.js";import"./RechartsWrapper-CMiHM1dI.js";import"./axisSelectors-C-nXOSPu.js";import"./viewport-BTG_4YTE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-_jjfwnIf.js";import"./renderedTicksSlice-SKAV8i-0.js";import"./index-BALLTw0C.js";import"./fillDefinitions-BdvR8DCG.js";import"./CartesianChart-B0M7jLkX.js";import"./chartDataContext-_8IsapUA.js";import"./CategoricalChart-BFn3iog1.js";import"./Page-Cj8EiXz7.js";import"./Line-CtNGER7Q.js";import"./once-Cymp7K-m.js";import"./Layer-DZvqIsgN.js";import"./Curve-G_CsdYUb.js";import"./types-D1mAjIQv.js";import"./step-CfNpsxTC.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CU_ZecTS.js";import"./useAnimationId-BMFN-XA3.js";import"./dataEntryStyles-BfNWHOC_.js";import"./Label-BzqK2Dyb.js";import"./Text-DsTu2oSJ.js";import"./ZIndexLayer-CEhMjBSf.js";import"./ActivePoints-Cik-xDY8.js";import"./Dot-CdFgvBZi.js";import"./Symbols-CXnjCosP.js";import"./symbol-B_4zssf9.js";import"./activeStyles-BvNIwNmA.js";import"./ErrorBarContext-BBIy98Ju.js";import"./SetGraphicalItem-Fc5D5hwr.js";import"./useIsDotOffScreen-DMSHIvlh.js";import"./ActiveShapeUtils-e2SovjuO.js";import"./useEffectiveDataKey-C7JyPgsU.js";import"./XAxis-Dn7bkSW7.js";import"./CartesianAxis-DrMTWWc0.js";import"./tags-1ets24TJ.js";import"./getTicks-DEAj1IiR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis--4FFDwX5.js";import"./Legend--3yu6LTI.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
