import{u as n,j as e}from"./index-Sb87CFtS.js";import{M as o,C as h}from"./blocks-A6cEmKJr.js";import{C as d,W as s}from"./dimensions.stories-CdUUuYXK.js";import"./iframe-DzctL-io.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BvpAkJXW.js";import"./index-BgCwlXEI.js";import"./index-KwPuOxaG.js";import"./ChartSizeDimensions-DClstyKl.js";import"./zIndexSlice-C_CcjPbz.js";import"./resolveDefaultProps-CQwXoPmg.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cm_VK35t.js";import"./ComposedChart-CV_rZOAG.js";import"./RechartsWrapper-Bp7cqU54.js";import"./axisSelectors-Bv8VGyNb.js";import"./polarAxisSelectors-khRYpj_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-foMpXXTb.js";import"./index-BSgjLP64.js";import"./renderedTicksSlice-B7uu4mDL.js";import"./index-BJL6DVaV.js";import"./fillDefinitions-SOwDLjci.js";import"./CartesianChart-DaGHullx.js";import"./chartDataContext-BgUXdIod.js";import"./CategoricalChart-iAiyPvwz.js";import"./Page-Cj8EiXz7.js";import"./Line-C1awWJYe.js";import"./getRadiusAndStrokeWidthFromDot-BCXCgpnw.js";import"./Layer-BjkMlBdU.js";import"./Curve-D8f_ffJa.js";import"./types-BOyOGi4v.js";import"./step-Dy4dJX88.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dd-j8I0z.js";import"./Label-DBnD10yb.js";import"./Text-CLM2iP5Z.js";import"./ZIndexLayer-fXqm8S09.js";import"./ActivePoints-pohzBhX5.js";import"./Dot-5g872BAD.js";import"./activeStyles-Da3uI_4r.js";import"./useAnimationId-CT3wDPUa.js";import"./Symbols-C7ujwxi8.js";import"./symbol-OEsp9Yqa.js";import"./ErrorBarContext-FR7Zbupw.js";import"./SetGraphicalItem-CV8E1SeS.js";import"./ActiveShapeUtils-DNBdLUJk.js";import"./useEffectiveDataKey-B5IlNISf.js";import"./XAxis-CtmcOFYI.js";import"./CartesianAxis-CnodBHim.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-BdsbTlN6.js";import"./Legend-Cx3kZmB-.js";import"./getUniqPayload-mlR6MH0Y.js";import"./uniqBy-CC1KJNq9.js";import"./iteratee-D8FKdLVh.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
