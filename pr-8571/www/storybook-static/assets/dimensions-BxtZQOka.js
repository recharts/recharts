import{u as n,j as e}from"./index-BQfH7_m1.js";import{M as o,C as h}from"./blocks-BqYyvk1d.js";import{C as d,W as s}from"./dimensions.stories-D2Bs_Qo1.js";import"./iframe--UuyRERj.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BHU3mp2Z.js";import"./index-D5U73YV_.js";import"./index-C6sD-Z8z.js";import"./ChartSizeDimensions-DCfhiBn9.js";import"./zIndexSlice-B5n7GjQ-.js";import"./resolveDefaultProps-CbucHmTZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BOZ4Wwfx.js";import"./ComposedChart-Do3uc3kR.js";import"./RechartsWrapper-D5rdYYeG.js";import"./axisSelectors-CtRXKw0L.js";import"./polarAxisSelectors-CvKBFLic.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnA5D13D.js";import"./renderedTicksSlice-CoQvOnOx.js";import"./index-Bh-D7Ol0.js";import"./fillDefinitions-66E_OzaM.js";import"./CartesianChart-DZcyOivp.js";import"./chartDataContext-B73dBLeh.js";import"./CategoricalChart-D0rty2h-.js";import"./Page-Cj8EiXz7.js";import"./Line-DmHUcpWm.js";import"./getRadiusAndStrokeWidthFromDot-CDoTOIkr.js";import"./Layer-BZn3XUZm.js";import"./Curve-CEROmeTv.js";import"./types-B9590-h_.js";import"./step-Bit9X0qo.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DXNvmcM1.js";import"./dataEntryStyles-DC99ItmK.js";import"./Label-D0d-GNkI.js";import"./Text-CIQ7w_ge.js";import"./ZIndexLayer-D3kvkm1s.js";import"./ActivePoints-D80NdqEr.js";import"./Dot-uqYrhB04.js";import"./activeStyles-DbNOpgUx.js";import"./Symbols-DurbBfCE.js";import"./symbol-VdMZWKfM.js";import"./ErrorBarContext-CIf-x85_.js";import"./SetGraphicalItem-BLJpGRph.js";import"./ActiveShapeUtils-C72gh34d.js";import"./useEffectiveDataKey-BiW6GRzU.js";import"./XAxis-DFbZo59S.js";import"./CartesianAxis-Bkzglt8X.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-D9Z4KRKb.js";import"./Legend-DH9gfrjf.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
