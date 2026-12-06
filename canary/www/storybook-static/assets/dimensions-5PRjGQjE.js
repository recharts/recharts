import{u as n,j as e}from"./index-CfKykGjo.js";import{M as o,C as h}from"./blocks-hs72mSh4.js";import{C as d,W as s}from"./dimensions.stories-DVWiIdDn.js";import"./iframe-P4KFXABU.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CmkoR7Yc.js";import"./index-O6jbeajV.js";import"./index-BHkoo-9_.js";import"./ChartSizeDimensions-DaZdM25n.js";import"./zIndexSlice-BXhKp_Ai.js";import"./resolveDefaultProps-Crdbdo9h.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-9SsREWPw.js";import"./ComposedChart-DqJsu2Az.js";import"./RechartsWrapper-_yCqroiB.js";import"./axisSelectors-BFvAv0q1.js";import"./polarAxisSelectors-DnZpyA9f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CjLlI7hZ.js";import"./index-6HbXqLvn.js";import"./renderedTicksSlice-RvU1PIZ8.js";import"./index-DlATTI91.js";import"./fillDefinitions-Beg8v_fb.js";import"./CartesianChart-Ds8I_08r.js";import"./chartDataContext-DKtHIiQW.js";import"./CategoricalChart-B1i_Zoj3.js";import"./Page-Cj8EiXz7.js";import"./Line-zxXBBNAL.js";import"./getRadiusAndStrokeWidthFromDot-D-Zbnddv.js";import"./Layer-1EpWe9ie.js";import"./Curve-BgvaLGn2.js";import"./types-BAdQdgLE.js";import"./step-UzISgoqo.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B7M_5HOt.js";import"./dataEntryStyles-CYmo1HFg.js";import"./Label-DFf3c-vi.js";import"./Text-DY177FJw.js";import"./ZIndexLayer-CjU9s5Xr.js";import"./ActivePoints-DmZGkAsl.js";import"./Dot-CuEZkW3K.js";import"./activeStyles-B0Y4zwN8.js";import"./useAnimationId-TVlUsCGS.js";import"./Symbols-DM0zu1E3.js";import"./symbol-DyY9f8Ag.js";import"./ErrorBarContext-Cm-nBs0u.js";import"./SetGraphicalItem-Gb8nOyAj.js";import"./ActiveShapeUtils-4GSwBK5N.js";import"./useEffectiveDataKey-wMwORz4a.js";import"./XAxis-D8SNrmJe.js";import"./CartesianAxis-Brxha9vl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-nPe1qvGz.js";import"./Legend-FYAvZvCl.js";import"./getUniqPayload-B-EtvY5i.js";import"./uniqBy-v1dLxggi.js";import"./iteratee-7DQqZJl2.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function xe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{xe as default};
