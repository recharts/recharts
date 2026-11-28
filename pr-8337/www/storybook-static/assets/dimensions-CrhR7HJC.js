import{u as n,j as e}from"./index-C8FZHYfL.js";import{M as o,C as h}from"./blocks-DpjLH_b5.js";import{C as d,W as s}from"./dimensions.stories-D8XbMt4D.js";import"./iframe-DH3RJcHd.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BnkHnNQ8.js";import"./index-BXYaPA1-.js";import"./index-Ce9M9HA9.js";import"./ChartSizeDimensions-C07jkVAi.js";import"./zIndexSlice-CG27LI3b.js";import"./resolveDefaultProps-Dal177Zv.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DbIt4ahr.js";import"./ComposedChart-41yysdlf.js";import"./RechartsWrapper-BjTM2veI.js";import"./axisSelectors-C7ljRB99.js";import"./polarAxisSelectors-BBz2k2LV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Ddbi3Gz0.js";import"./index-BEshHnD8.js";import"./renderedTicksSlice-Dscrx8Mj.js";import"./index-Cs7MR0m0.js";import"./fillDefinitions-m4wFbHsR.js";import"./CartesianChart-HDfUEmai.js";import"./chartDataContext-CkQE2VBQ.js";import"./CategoricalChart-BVtkoOaw.js";import"./Page-Cj8EiXz7.js";import"./Line-BR4FgNxP.js";import"./getRadiusAndStrokeWidthFromDot-CxsPvYKK.js";import"./Layer-DDIEv7eb.js";import"./Curve-BgOIMJsV.js";import"./types-DLLJ5ijs.js";import"./step-DliQfGlM.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BWzcbeSc.js";import"./Label-BvpaV5nM.js";import"./Text-a0WSZrfg.js";import"./ZIndexLayer-D_1ArbH6.js";import"./ActivePoints-6h0r56k-.js";import"./Dot-D7Lu_nKv.js";import"./activeStyles-kMZiZ_xM.js";import"./useAnimationId-lRIGQtsk.js";import"./Symbols-DO0LYaQz.js";import"./symbol-CvNwPhzJ.js";import"./ErrorBarContext-C5VgpRDI.js";import"./SetGraphicalItem-tNoBMldf.js";import"./ActiveShapeUtils-fMQV70Wb.js";import"./useEffectiveDataKey-BCL5SklG.js";import"./XAxis-BVRlEKwL.js";import"./CartesianAxis-VD4BSmY1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-BQTpFtN5.js";import"./Legend-B51wIYeH.js";import"./getUniqPayload-Bza8zHMg.js";import"./uniqBy-pvvvuTyS.js";import"./iteratee-B7xClAMS.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function me(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{me as default};
