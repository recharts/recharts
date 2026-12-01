import{u as n,j as e}from"./index-DXWvwbVD.js";import{M as o,C as h}from"./blocks-C7RjZYvW.js";import{C as d,W as s}from"./dimensions.stories-DhpXt8db.js";import"./iframe-CRrtfLb2.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BWgMsIID.js";import"./index-B86t54Lb.js";import"./index-B2xiNQZx.js";import"./ChartSizeDimensions-BUGbSVqK.js";import"./zIndexSlice-DTennfb0.js";import"./resolveDefaultProps-CZliy3Eh.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CBmRjKgy.js";import"./ComposedChart-CMQRHV5q.js";import"./RechartsWrapper-BkrK1w_b.js";import"./axisSelectors-BbN-aiTN.js";import"./polarAxisSelectors-T7pm0ai7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJ9xiaff.js";import"./index-BXaRdbp6.js";import"./renderedTicksSlice-BI2r8plP.js";import"./index-CEtFUDdL.js";import"./fillDefinitions-B31WjzfM.js";import"./CartesianChart-Dr5R05_5.js";import"./chartDataContext-DBrzHQCk.js";import"./CategoricalChart-AheZGmKc.js";import"./Page-Cj8EiXz7.js";import"./Line-DDjtoMhi.js";import"./getRadiusAndStrokeWidthFromDot-C1CdNQ9M.js";import"./Layer-DX22OSDY.js";import"./Curve-CZ443dfh.js";import"./types-LHbqd5Q6.js";import"./step-QK9Rgwb-.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dq-wLSxL.js";import"./Label-D_JyEHev.js";import"./Text-B9Feafql.js";import"./ZIndexLayer-CzeZzYU2.js";import"./ActivePoints-CCRJ746F.js";import"./Dot-Cg0HXY4S.js";import"./activeStyles-yGRqoWaX.js";import"./useAnimationId-sW8ssOqG.js";import"./Symbols-D74qAl5E.js";import"./symbol-CJ0F7eu2.js";import"./ErrorBarContext-ye2If_3x.js";import"./SetGraphicalItem-DTO0B6c9.js";import"./ActiveShapeUtils-D6PZYCSO.js";import"./useEffectiveDataKey-CnDZGNm2.js";import"./XAxis-C2XqqMvF.js";import"./CartesianAxis-BWyYVp5_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-BuPeFTcG.js";import"./Legend-BYe7gS-9.js";import"./getUniqPayload-C0mbc2iN.js";import"./uniqBy-DEWK_Qep.js";import"./iteratee-ysgXis6-.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
