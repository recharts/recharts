import{u as n,j as e}from"./index-Chi1ljZL.js";import{M as o,C as h}from"./blocks-ChDK-MJ6.js";import{C as d,W as s}from"./dimensions.stories-DoqyrABW.js";import"./iframe-DviogMKB.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B7dkNW4a.js";import"./index-Cng6wJLI.js";import"./index-Du-miC6E.js";import"./ChartSizeDimensions-DHLh3iJn.js";import"./zIndexSlice-CIQJZycG.js";import"./resolveDefaultProps-BRcSfUcr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-IfQmV3ys.js";import"./ComposedChart-CWJLix_O.js";import"./RechartsWrapper-CZC8uJbT.js";import"./axisSelectors-DUPglXWe.js";import"./polarAxisSelectors-Crytrz71.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DUNSEfKz.js";import"./renderedTicksSlice-CppX5BDg.js";import"./index-B3AWg-XH.js";import"./fillDefinitions-CviWQqjX.js";import"./CartesianChart-B0OOKbgd.js";import"./chartDataContext-LrpNzvr0.js";import"./CategoricalChart-CIZZj6vw.js";import"./Page-Cj8EiXz7.js";import"./Line-jI9xfCM3.js";import"./once-Cymp7K-m.js";import"./Layer-Uwi-NTLv.js";import"./Curve-DOZg8ibW.js";import"./types-s-_U5DNB.js";import"./step-IrKvWmt1.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BcCJqMm-.js";import"./useAnimationId-ZCVQOrEA.js";import"./dataEntryStyles-Dt_oDx4q.js";import"./Label-FBpnB7C9.js";import"./Text-BEYxoemc.js";import"./ZIndexLayer-DlYBvHZG.js";import"./ActivePoints-BPRR9hb0.js";import"./Dot-BjdQ2oVt.js";import"./Symbols-DNO41DWz.js";import"./symbol-q5dOZH7Y.js";import"./activeStyles-C1Vtsj1f.js";import"./ErrorBarContext-CUXSQ41n.js";import"./SetGraphicalItem-D-xcRoO3.js";import"./useIsDotOffScreen-I3sCURGg.js";import"./ActiveShapeUtils-B4ns1LoB.js";import"./useEffectiveDataKey-cBmIT6dV.js";import"./XAxis-CyqMskJ2.js";import"./CartesianAxis-BYIFZmGs.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-tD2IcDN6.js";import"./Legend-DDQcXrK5.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
