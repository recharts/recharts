import{u as n,j as e}from"./index-CXLiDTFG.js";import{M as o,C as h}from"./blocks-BR9R0cjZ.js";import{C as d,W as s}from"./dimensions.stories-B63aGG01.js";import"./iframe-dYBgO_Iy.js";import"./preload-helper-Dp1pzeXC.js";import"./index-tCA4JWly.js";import"./index-Dpkpeymp.js";import"./index-Ck7NfUXp.js";import"./ChartSizeDimensions-BmZ0hE08.js";import"./zIndexSlice-4p5HS_po.js";import"./resolveDefaultProps-CpwkwYaZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DlKHFfAs.js";import"./ComposedChart-DKX7gXla.js";import"./RechartsWrapper-C5Z_Ve5q.js";import"./axisSelectors-BmbZpWyf.js";import"./polarAxisSelectors-DK3fntwS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CRnwRvMx.js";import"./renderedTicksSlice-BLz9KJXB.js";import"./index-BgtsyIa6.js";import"./fillDefinitions-Cy1dzaTX.js";import"./CartesianChart-D8YWhH9w.js";import"./chartDataContext-D2GHFbyt.js";import"./CategoricalChart-BjfwnvJF.js";import"./Page-Cj8EiXz7.js";import"./Line-DkiSMZXh.js";import"./getRadiusAndStrokeWidthFromDot-DQjkBp5f.js";import"./Layer-D_bWLTgy.js";import"./Curve-DnMj-gtD.js";import"./types-DADdezU5.js";import"./step-gByv0TVF.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dxis5mv-.js";import"./dataEntryStyles-BK0Vct4E.js";import"./Label-CePTqmoN.js";import"./Text-CjNn0E8m.js";import"./ZIndexLayer-D5uR-9FC.js";import"./ActivePoints-NjzjdAXK.js";import"./Dot-CUH-1p4t.js";import"./activeStyles-BKgL6wrs.js";import"./Symbols-Xz84Mwab.js";import"./symbol-sUDWFv_L.js";import"./ErrorBarContext-DFSRcx8V.js";import"./SetGraphicalItem-DnjScGZk.js";import"./ActiveShapeUtils-DW7w4DS9.js";import"./useEffectiveDataKey-CJN-7_jr.js";import"./XAxis-DsX4ZXhM.js";import"./CartesianAxis-CnjRJJMy.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-C9v02C4j.js";import"./Legend-9H4JBWOw.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
