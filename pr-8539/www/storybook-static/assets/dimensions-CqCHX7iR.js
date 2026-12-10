import{u as n,j as e}from"./index-D1BfDyUy.js";import{M as o,C as h}from"./blocks-DOTlf7gr.js";import{C as d,W as s}from"./dimensions.stories-Cs5VhR5B.js";import"./iframe-CHQYOZhB.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C5RyAP1m.js";import"./index-_AC1cgI0.js";import"./index-D5V4FQqy.js";import"./ChartSizeDimensions-ByicuQWk.js";import"./zIndexSlice-DYwvyUJ9.js";import"./resolveDefaultProps-BSAmY9P5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQ1BRsQ8.js";import"./ComposedChart-D5L8LTXn.js";import"./RechartsWrapper-DDSrr1to.js";import"./axisSelectors-DiUNeKBY.js";import"./polarAxisSelectors-CZWMlBbD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-a_EfKxQc.js";import"./renderedTicksSlice-DwqehTJc.js";import"./index-BP0MHMpF.js";import"./fillDefinitions-w-nhoJ-g.js";import"./CartesianChart-DrFfOh32.js";import"./chartDataContext-CNw7zgIn.js";import"./CategoricalChart-C0XhcWcE.js";import"./Page-Cj8EiXz7.js";import"./Line-C4yfPcGy.js";import"./getRadiusAndStrokeWidthFromDot-BYy_jeEk.js";import"./Layer-BLrcE7t7.js";import"./Curve-BnuVu8BJ.js";import"./types-DUHJoVvR.js";import"./step-BIWBC6-w.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DGkpPcY6.js";import"./dataEntryStyles-B5XmDzV4.js";import"./Label-CcbpBu04.js";import"./Text-C5VEx6IU.js";import"./ZIndexLayer-D7Mr74e8.js";import"./ActivePoints-DCGJgBIS.js";import"./Dot-DuTIlmYi.js";import"./activeStyles-B2oUy4HP.js";import"./Symbols-BoLUGCZd.js";import"./symbol-ASjWEMxh.js";import"./ErrorBarContext-9sxaDoXt.js";import"./SetGraphicalItem-C6YiEFyx.js";import"./ActiveShapeUtils-DcroZtMY.js";import"./useEffectiveDataKey-Cl-pRJ7R.js";import"./XAxis-BEL3RkR5.js";import"./CartesianAxis-D_jCvz0S.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-fJ1IrP1r.js";import"./Legend-WN_qrLAT.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
