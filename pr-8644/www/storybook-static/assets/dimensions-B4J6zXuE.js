import{u as n,j as e}from"./index-Ci8MrA6i.js";import{M as o,C as h}from"./blocks-C3RFmkjR.js";import{C as d,W as s}from"./dimensions.stories-DVeSEWCu.js";import"./iframe-DeebgLal.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C-4pVl2r.js";import"./index-CMgEyQvv.js";import"./index-CEQe_rUR.js";import"./ChartSizeDimensions-BZeJ5N1D.js";import"./zIndexSlice-COx_6zQ2.js";import"./resolveDefaultProps-BF_Ik0EN.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-yVAqzkvl.js";import"./ComposedChart-PPS-t17b.js";import"./RechartsWrapper-Zs5ASBRm.js";import"./axisSelectors-BgHuXk5E.js";import"./polarAxisSelectors-dSOWPi2z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BzqwJfmv.js";import"./renderedTicksSlice-BLMkyz5A.js";import"./index-BEfqcz7H.js";import"./fillDefinitions-CchhGDS9.js";import"./CartesianChart-CSp4WA40.js";import"./chartDataContext-k836aLI8.js";import"./CategoricalChart-BOYsLQ6Y.js";import"./Page-Cj8EiXz7.js";import"./Line-C2PeRWeT.js";import"./getMaxDotSize-D4-Fmya1.js";import"./dataEntryStyles-CwnZy3uF.js";import"./Label-DP6mEX__.js";import"./Text-B5JiLPeR.js";import"./ZIndexLayer-Csp3jnXC.js";import"./Layer-C1H2TXeb.js";import"./Curve-Ce7fegGX.js";import"./types-Cw4oBOhT.js";import"./step-kQeiipgd.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ae5r3jJ8.js";import"./ActivePoints-CFlawSLv.js";import"./Dot-BYvoHKcM.js";import"./Symbols-cyDK3CYW.js";import"./symbol-CF9iXX5d.js";import"./activeStyles-CqFYDsPv.js";import"./ErrorBarContext-DMX713TJ.js";import"./SetGraphicalItem-x0m_S020.js";import"./ActiveShapeUtils-D9AoOZWQ.js";import"./useEffectiveDataKey-CtjZAtMe.js";import"./XAxis-CXwC9fK5.js";import"./CartesianAxis-DNY8_xEI.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-xEAGR5MB.js";import"./Legend-DVCH_awp.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
