import{u as n,j as e}from"./index-CzZhqNmb.js";import{M as o,C as h}from"./blocks-CYTYlvMV.js";import{C as d,W as s}from"./dimensions.stories-DKebg8vp.js";import"./iframe-D7h_Z_ht.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CFyNdwoc.js";import"./index-Cc0w0nkG.js";import"./index-CGfMGVR1.js";import"./ChartSizeDimensions-D0xgiF4A.js";import"./zIndexSlice-BUAQQWe7.js";import"./resolveDefaultProps-5YcygvNu.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZwfrWqz.js";import"./ComposedChart-BKeHqjVD.js";import"./RechartsWrapper-CyS-IfNI.js";import"./axisSelectors-CjAHlDKA.js";import"./polarAxisSelectors-OaqRT5wJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CgAc3wko.js";import"./renderedTicksSlice-DMY97LEA.js";import"./index-CEyZxilJ.js";import"./fillDefinitions-BuTK_EUu.js";import"./CartesianChart-RMGafVa_.js";import"./chartDataContext-BXrR5q5s.js";import"./CategoricalChart-DIKVAXtb.js";import"./Page-Cj8EiXz7.js";import"./Line-CCBsqJUI.js";import"./useIsDotOffScreen-7dIOFjZ5.js";import"./dataEntryStyles-NTgeWeh4.js";import"./Label-DiRGns98.js";import"./Text-CfLM8vWI.js";import"./ZIndexLayer-ChB-7KyC.js";import"./Layer-CfCsBtVj.js";import"./Curve-CEgayIHl.js";import"./types-Dr2q8w79.js";import"./step-D98C0ftq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DPOUMplt.js";import"./ActivePoints-BJR9i3kt.js";import"./Dot-a2WoAui-.js";import"./Symbols-DmM_6TIV.js";import"./symbol-1ga8E9gZ.js";import"./activeStyles-DP355ZS2.js";import"./ErrorBarContext-BkkQ4wxk.js";import"./SetGraphicalItem-DUUdsTB-.js";import"./ActiveShapeUtils-7b8jK7rB.js";import"./useEffectiveDataKey-DrLN8Pz_.js";import"./XAxis-BO1YbX5l.js";import"./CartesianAxis-J6_-Ib0M.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-B7z0ELT6.js";import"./Legend-DVw0tDV0.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
