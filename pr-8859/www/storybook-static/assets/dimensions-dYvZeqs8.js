import{u as n,j as e}from"./index-DhRA0-_-.js";import{M as o,C as h}from"./blocks-DmyTGdm7.js";import{C as d,W as s}from"./dimensions.stories-C6kKVO5M.js";import"./iframe-CSYbsnRZ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DVj5b6P5.js";import"./index-Do1h1M-k.js";import"./index-CSzeP254.js";import"./ChartSizeDimensions-BWQy0_SJ.js";import"./zIndexSlice-BZRjrftc.js";import"./resolveDefaultProps-W4IkhYr-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-xOZQZQtP.js";import"./ComposedChart-D54tu_tT.js";import"./RechartsWrapper-C1W3xKPZ.js";import"./axisSelectors-DrxA-jMo.js";import"./viewport-DCkuO9OJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPL8ULRm.js";import"./renderedTicksSlice-8bd7mGcK.js";import"./index-BLS8yhVN.js";import"./fillDefinitions-DX0xAMMr.js";import"./CartesianChart-BSPrTgQM.js";import"./chartDataContext-D_BzBxFh.js";import"./CategoricalChart-AD8jwDFw.js";import"./Page-Cj8EiXz7.js";import"./Line-C2PaWgex.js";import"./once-Cymp7K-m.js";import"./Layer-B28sm5JX.js";import"./Curve-BdPxvokL.js";import"./types-C32iagKU.js";import"./step-CMXzN6P-.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DZLyU1hy.js";import"./useAnimationId-OZluSlqI.js";import"./dataEntryStyles-b55HGHKA.js";import"./Label-CHJq413w.js";import"./Text-DbLetFU0.js";import"./ZIndexLayer-vO6FOyeH.js";import"./ActivePoints-CHRiiXxK.js";import"./Dot-DGmPTIuk.js";import"./Symbols-DRCXuO2k.js";import"./symbol-DlqVlgjP.js";import"./activeStyles-B9bO2kC4.js";import"./ErrorBarContext-BJ-BModZ.js";import"./SetGraphicalItem-B-DVTOZs.js";import"./useIsDotOffScreen--qVYAvDw.js";import"./ActiveShapeUtils-D3ZU4ddg.js";import"./useEffectiveDataKey-CufRAcIw.js";import"./XAxis-CGWUrTA1.js";import"./CartesianAxis-DxWXv2Rr.js";import"./tags-1ets24TJ.js";import"./getTicks-DhD-bLb4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Cs-1l8fn.js";import"./Legend-CI5FY_9-.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
