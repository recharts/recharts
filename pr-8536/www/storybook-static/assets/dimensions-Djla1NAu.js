import{u as n,j as e}from"./index-BFqG9y99.js";import{M as o,C as h}from"./blocks-O-kyRwmr.js";import{C as d,W as s}from"./dimensions.stories-CLIPrRnT.js";import"./iframe-B9x98kyL.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DWxNT4rm.js";import"./index-DQJJZw9v.js";import"./index-BuKkro4N.js";import"./ChartSizeDimensions-OIFFCeDW.js";import"./zIndexSlice-C9Sg6RIZ.js";import"./resolveDefaultProps-BtYbnG7z.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DvZd1xfT.js";import"./ComposedChart-4c5unyDD.js";import"./RechartsWrapper-DWtqnRJ2.js";import"./axisSelectors-2ZDkEPaY.js";import"./polarAxisSelectors-CnZYiLEJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CGmLsEBA.js";import"./renderedTicksSlice-gzfTiBsi.js";import"./index-D83kaZO4.js";import"./fillDefinitions-B5uzyCsA.js";import"./CartesianChart-BEzGjUgi.js";import"./chartDataContext-qlW3vvXs.js";import"./CategoricalChart-TGSsvZ0G.js";import"./Page-Cj8EiXz7.js";import"./Line-D3RTOBR6.js";import"./getRadiusAndStrokeWidthFromDot-Y5i7jvMp.js";import"./Layer-BziRfAE6.js";import"./Curve-B1xfaxZq.js";import"./types-CGWWmsr6.js";import"./step-BB4Dnb2P.js";import"./path-BBMZd4YL.js";import"./useAnimationId-zUFXxFqW.js";import"./dataEntryStyles-DLjv2mDm.js";import"./Label-C0E0SyCP.js";import"./Text-ChZFacHW.js";import"./ZIndexLayer-B3kcx2fw.js";import"./ActivePoints-CtN9Y23S.js";import"./Dot-BEN0VgEd.js";import"./activeStyles-I2iwW0q9.js";import"./Symbols-DQtjnrZe.js";import"./symbol-a0Y6Qwbl.js";import"./ErrorBarContext-CquevCrp.js";import"./SetGraphicalItem-BZ8p_Cpj.js";import"./ActiveShapeUtils-BTBlecMw.js";import"./useEffectiveDataKey-0mySRWHN.js";import"./XAxis-5jH3OitH.js";import"./CartesianAxis-zbfi4IIV.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Bu6uRj69.js";import"./Legend-BkJtRBYj.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
