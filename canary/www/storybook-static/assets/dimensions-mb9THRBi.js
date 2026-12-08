import{u as n,j as e}from"./index-D0LKYaCh.js";import{M as o,C as h}from"./blocks-DcT1au3j.js";import{C as d,W as s}from"./dimensions.stories-DhYiNHvn.js";import"./iframe-B9m2Iz7A.js";import"./preload-helper-Dp1pzeXC.js";import"./index-bQKS3wQi.js";import"./index-g2AztlRL.js";import"./index-DOBQCFAu.js";import"./ChartSizeDimensions-Dv9VsL8l.js";import"./zIndexSlice-FvTaWOHa.js";import"./resolveDefaultProps-BDvvGxIx.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-Wrs5NIoK.js";import"./ComposedChart-CS9sksx6.js";import"./RechartsWrapper-BjxGvtn_.js";import"./axisSelectors-H5phqgna.js";import"./polarAxisSelectors-C47qH3gO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B0-wO70p.js";import"./renderedTicksSlice-NtNct4c1.js";import"./index-B-xpGHNj.js";import"./fillDefinitions-lSV3dAwh.js";import"./CartesianChart-DEmm_dBl.js";import"./chartDataContext-Z54YJtwd.js";import"./CategoricalChart--Ix8CiH-.js";import"./Page-Cj8EiXz7.js";import"./Line-DLBUgq29.js";import"./getRadiusAndStrokeWidthFromDot-BLkIY3Dk.js";import"./Layer-B2dydQU4.js";import"./Curve-CyCcJ3kH.js";import"./types-Ch8LlB0o.js";import"./step-VgklYUtt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D-BPdXGE.js";import"./useAnimationId-BX8efTy9.js";import"./dataEntryStyles-C5Mrx4-O.js";import"./Label-Bxc6jaDQ.js";import"./Text-qotCEX6s.js";import"./ZIndexLayer-DAyIWMeP.js";import"./ActivePoints-4g8s5O0W.js";import"./Dot-zsD3f83X.js";import"./activeStyles-DHVO37BV.js";import"./Symbols-BrjeQde4.js";import"./symbol-46650KDy.js";import"./ErrorBarContext-mSesIbVW.js";import"./SetGraphicalItem-BevHar7t.js";import"./ActiveShapeUtils-QxUZZH1N.js";import"./useEffectiveDataKey-fZjEMFyq.js";import"./XAxis-DHnFj2y3.js";import"./CartesianAxis-DXyh77bs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CZCYkdZL.js";import"./Legend-NMKgHX9T.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
