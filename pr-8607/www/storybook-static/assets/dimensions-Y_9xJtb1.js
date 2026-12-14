import{u as n,j as e}from"./index-8ixNmuhI.js";import{M as o,C as h}from"./blocks-rVMm6jXc.js";import{C as d,W as s}from"./dimensions.stories-t1HSFtec.js";import"./iframe-CY4Z0_RA.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Ej4RehL6.js";import"./index-DPYC6--v.js";import"./index-DMG5AlQO.js";import"./ChartSizeDimensions-CoQIuFfi.js";import"./zIndexSlice-D2pY7E4H.js";import"./resolveDefaultProps-m--B45hE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C44__jzD.js";import"./ComposedChart-CfKajTWX.js";import"./RechartsWrapper-zR0tgIma.js";import"./axisSelectors-l3Q36Ekl.js";import"./polarAxisSelectors-XDk_aKiL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DYvLCm7o.js";import"./renderedTicksSlice-CfEhw_RR.js";import"./index-CcMIWzN2.js";import"./fillDefinitions-D0U4cR6f.js";import"./CartesianChart-DKYMSPmI.js";import"./chartDataContext-BVaPhQzM.js";import"./CategoricalChart-DVYLVC76.js";import"./Page-Cj8EiXz7.js";import"./Line-CmnFA8As.js";import"./getRadiusAndStrokeWidthFromDot-D1fEq0Js.js";import"./Layer-BDBljO_L.js";import"./Curve-yv-gADZY.js";import"./types-D0q14qsf.js";import"./step-D5lM4aVV.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BIYmaS9C.js";import"./dataEntryStyles-Bk06bQ8k.js";import"./Label-RxhzHBvv.js";import"./Text-wKowEE15.js";import"./ZIndexLayer-D8ZHFKY5.js";import"./ActivePoints-DraRhgUT.js";import"./Dot-CgpZwxTJ.js";import"./activeStyles-Cf1_gtoE.js";import"./Symbols-DQmahrbq.js";import"./symbol-Dkof8Q0d.js";import"./ErrorBarContext-DbONwNqj.js";import"./SetGraphicalItem-ToXDObS1.js";import"./ActiveShapeUtils-BiaOaI_n.js";import"./useEffectiveDataKey-xMYXK2mz.js";import"./XAxis-nE41Rm65.js";import"./CartesianAxis-7L2NzYN4.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DCfi-uu7.js";import"./Legend-UxDo73H1.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
