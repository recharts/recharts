import{u as n,j as e}from"./index-c8Lj1e7r.js";import{M as o,C as h}from"./blocks-BDetkPkw.js";import{C as d,W as s}from"./dimensions.stories-C_b2wXNr.js";import"./iframe-BAilciex.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BTpHZZHI.js";import"./index-rt_BXmUi.js";import"./index-2do9ICXy.js";import"./ChartSizeDimensions-DD9Hp8R2.js";import"./zIndexSlice-DagSSiT-.js";import"./resolveDefaultProps-4_A0BeTs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BbFboiwb.js";import"./ComposedChart-ChurZtSX.js";import"./RechartsWrapper-Ch2bY16d.js";import"./axisSelectors-BIMdhP6o.js";import"./polarAxisSelectors-BWVFm6Y9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-rj494WGw.js";import"./renderedTicksSlice-ZsSqWkMc.js";import"./index-B6N9NHmq.js";import"./fillDefinitions-GKwOxyJa.js";import"./CartesianChart-CnP5fDJA.js";import"./chartDataContext-BaZsxMlW.js";import"./CategoricalChart-DBX4V5HS.js";import"./Page-Cj8EiXz7.js";import"./Line-Pv8ThPMI.js";import"./getRadiusAndStrokeWidthFromDot-CanULvsb.js";import"./Layer-h2utceO2.js";import"./Curve-DNcl_wEa.js";import"./types-C_jzl5sl.js";import"./step-DWSQNUIm.js";import"./path-BBMZd4YL.js";import"./useAnimationId-u3kBmndQ.js";import"./dataEntryStyles-C8M6KYbM.js";import"./Label-BRWGHm4N.js";import"./Text-BAL9Oa3Y.js";import"./ZIndexLayer-B31eQkBx.js";import"./ActivePoints-6Q9NbKdw.js";import"./Dot-Dp9tC8bv.js";import"./activeStyles-C2AfbbZK.js";import"./Symbols-BqWtxczl.js";import"./symbol-BCMnP-XD.js";import"./ErrorBarContext-Dmj3H5P6.js";import"./SetGraphicalItem-B3JqC3t7.js";import"./ActiveShapeUtils-TL72HLVZ.js";import"./useEffectiveDataKey-Clr8vJ8w.js";import"./XAxis-B9WkwPLf.js";import"./CartesianAxis-BWU9TioS.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-dELoDLNe.js";import"./Legend-B3h_5KN6.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
