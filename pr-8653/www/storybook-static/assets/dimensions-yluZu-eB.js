import{u as n,j as e}from"./index-BCo3K1NV.js";import{M as o,C as h}from"./blocks-sDn0QNnS.js";import{C as d,W as s}from"./dimensions.stories-CD3IQbbB.js";import"./iframe-BaA2FupK.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C5m5WUYy.js";import"./index-wEVPaW7w.js";import"./index-uBS_Q0kk.js";import"./ChartSizeDimensions-Cdnv62Wv.js";import"./zIndexSlice-DFW9wZdN.js";import"./resolveDefaultProps-Br9SzO8s.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-vk41_pqK.js";import"./ComposedChart-4_kDdSiP.js";import"./RechartsWrapper-CBOmlCj0.js";import"./axisSelectors-CpsmAs32.js";import"./polarAxisSelectors-Bzrw5b0j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DScyeDu9.js";import"./renderedTicksSlice-BknCt-Ax.js";import"./index-Dkddm-QP.js";import"./fillDefinitions-C5NqRV6j.js";import"./CartesianChart-D0QrgsVw.js";import"./chartDataContext-CzgUVSkE.js";import"./CategoricalChart-DIA5g-2r.js";import"./Page-Cj8EiXz7.js";import"./Line-CoDtEm6w.js";import"./useIsDotOffScreen-OpBIzzP8.js";import"./dataEntryStyles-CZW_NQy8.js";import"./Label-BrXTZ7Qb.js";import"./Text-CXgQZN2q.js";import"./ZIndexLayer-ZK5mLpvj.js";import"./Layer-DsDnaKyG.js";import"./Curve-BsMtwODb.js";import"./types-gQkfoTHd.js";import"./step-P4z05qCj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-yw1u17DC.js";import"./ActivePoints-Cgc-frtj.js";import"./Dot-38d8GUbM.js";import"./Symbols-C0QzHDmk.js";import"./symbol-DFAU0D8w.js";import"./activeStyles-DEWqSi5Y.js";import"./ErrorBarContext-C7q-9zFF.js";import"./SetGraphicalItem-CzyDFyev.js";import"./ActiveShapeUtils-CN8ZQRCi.js";import"./useEffectiveDataKey-CCJgg9tu.js";import"./XAxis-DAFSsu6t.js";import"./CartesianAxis-B3VJkySj.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DueCeiO_.js";import"./Legend-CWZyqXit.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
