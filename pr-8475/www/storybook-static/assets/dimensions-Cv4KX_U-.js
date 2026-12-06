import{u as n,j as e}from"./index-D5pfuBjs.js";import{M as o,C as h}from"./blocks-CEHpz6ep.js";import{C as d,W as s}from"./dimensions.stories-pvmOKhq2.js";import"./iframe-C-rkHSNG.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B_ciz8ca.js";import"./index-DDvfF1eZ.js";import"./index-4HzP58Yk.js";import"./ChartSizeDimensions-BVLHPqjn.js";import"./zIndexSlice-C0uhX5X3.js";import"./resolveDefaultProps-pRXkyr8-.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DdlZuRlH.js";import"./ComposedChart-BgVG8jh4.js";import"./RechartsWrapper-IfbJs7ei.js";import"./axisSelectors-D_M7O9nA.js";import"./polarAxisSelectors-wQ4sXOrN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJGtw0c3.js";import"./index-Dz8kH4L6.js";import"./renderedTicksSlice-C7vb8IB5.js";import"./index-D-7-FjpG.js";import"./fillDefinitions-CmzII_yn.js";import"./CartesianChart-CoBRLJ9N.js";import"./chartDataContext-BxWoZgLL.js";import"./CategoricalChart-CsQSlAS_.js";import"./Page-Cj8EiXz7.js";import"./Line-CHAzuVil.js";import"./getRadiusAndStrokeWidthFromDot-CvmI36zY.js";import"./Layer-DTGZxjrM.js";import"./Curve-CiECqlKB.js";import"./types-BVLh6r84.js";import"./step-BXknQvVS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CQM63W_5.js";import"./dataEntryStyles-CnhXm-Tk.js";import"./Label-D_1pfrMh.js";import"./Text-BvbeztGN.js";import"./ZIndexLayer-BmB6a_lv.js";import"./ActivePoints-BFlL5srP.js";import"./Dot-CiJmC0NG.js";import"./activeStyles-BHE4nD3d.js";import"./useAnimationId-DJmYVfYg.js";import"./Symbols-DfVHXw67.js";import"./symbol-paEqajQH.js";import"./ErrorBarContext-D7R4dZof.js";import"./SetGraphicalItem-Dmt0vMo-.js";import"./ActiveShapeUtils-DQSFEHz7.js";import"./useEffectiveDataKey-CKBwE42x.js";import"./XAxis-D5g9-wFc.js";import"./CartesianAxis-DW0t_9NS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-DJmsssk1.js";import"./Legend-D8p_DShK.js";import"./getUniqPayload-C3mX-qmi.js";import"./uniqBy-BVtNi6Sl.js";import"./iteratee-BEhF_r-q.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
