import{u as n,j as e}from"./index-B9OToyjQ.js";import{M as o,C as h}from"./blocks-D0fh9AMR.js";import{C as d,W as s}from"./dimensions.stories-o4X94fM6.js";import"./iframe-CyXca7uZ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DDW9Caoa.js";import"./index-1pt2_A0w.js";import"./index--RuheH4G.js";import"./ChartSizeDimensions-Da0pblve.js";import"./zIndexSlice-cBNp_1Al.js";import"./resolveDefaultProps-oLZPiW0R.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHSXzuIJ.js";import"./ComposedChart-BEc9pa6W.js";import"./RechartsWrapper-DWaKDzz1.js";import"./axisSelectors-ZYxGY_UC.js";import"./polarAxisSelectors-dBEbGTcU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B7qC11tx.js";import"./renderedTicksSlice-BKpumRIA.js";import"./index-BN9vrIg3.js";import"./fillDefinitions-CeSRIWKA.js";import"./CartesianChart-CMSSiAQ5.js";import"./chartDataContext-zjdnhRJX.js";import"./CategoricalChart-Bh_Ie5Da.js";import"./Page-Cj8EiXz7.js";import"./Line-DWHu3I4m.js";import"./once-Cymp7K-m.js";import"./Layer-DvQ9Ianf.js";import"./Curve-CQg2oLWp.js";import"./types-hWD8Lya1.js";import"./step-Co_krgXv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DaIufYW7.js";import"./dataEntryStyles-CXgABA36.js";import"./Label-DPDfbe_w.js";import"./Text-G_1DxcV9.js";import"./ZIndexLayer-Bg3iQjMB.js";import"./ActivePoints-CV4njewT.js";import"./Dot-BzJc6zKJ.js";import"./Symbols-B6hJzkZp.js";import"./symbol-CfSL_ueN.js";import"./activeStyles-OBIkZwuM.js";import"./ErrorBarContext-Djnm78PX.js";import"./SetGraphicalItem-ChpZiN84.js";import"./useIsDotOffScreen-BkTvTDIC.js";import"./ActiveShapeUtils-CndXeXQ-.js";import"./useEffectiveDataKey-Bu4lYF27.js";import"./XAxis-Bp0dZpyz.js";import"./CartesianAxis-C8TxjAoV.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-C9NwZBhp.js";import"./Legend-Ddi5E432.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function pe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{pe as default};
