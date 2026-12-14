import{u as n,j as e}from"./index-DGyZozsM.js";import{M as o,C as h}from"./blocks-p6cAnf4T.js";import{C as d,W as s}from"./dimensions.stories-C7Pa6EYg.js";import"./iframe-BQKUQBRr.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D-AWhft_.js";import"./index-D0tiVMZS.js";import"./index-DxEYA_dZ.js";import"./ChartSizeDimensions-BJma2O3l.js";import"./zIndexSlice-cgrxxEE0.js";import"./resolveDefaultProps-DnGLZXk8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dhl7-g4R.js";import"./ComposedChart-CXr8rJ8c.js";import"./RechartsWrapper-CLL0bacI.js";import"./axisSelectors-Cs0RZMpP.js";import"./polarAxisSelectors-CdhMHOgg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DTvAmmd9.js";import"./renderedTicksSlice-Dw7HEx0w.js";import"./index-CGOnF6t6.js";import"./fillDefinitions-BLuGGfHc.js";import"./CartesianChart-BL2-bj8Z.js";import"./chartDataContext-BPrQEp6M.js";import"./CategoricalChart-qSsJZGDs.js";import"./Page-Cj8EiXz7.js";import"./Line-DUXHTlBq.js";import"./getRadiusAndStrokeWidthFromDot-BZGobZ4f.js";import"./Layer-7eIAYeNB.js";import"./Curve-CdkFaOey.js";import"./types-PmyWxycK.js";import"./step-B0SOC6W9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Y4BAcTu2.js";import"./dataEntryStyles-wY4UcvXh.js";import"./Label-9xj3NMQq.js";import"./Text-D0qaqy31.js";import"./ZIndexLayer-BVFRCDop.js";import"./ActivePoints-DOkltuuW.js";import"./Dot-CDYRYjJG.js";import"./activeStyles-BKT1e8hi.js";import"./Symbols-BW1POkEF.js";import"./symbol-N0nbrJGg.js";import"./ErrorBarContext-CyssqYyv.js";import"./SetGraphicalItem-CCk5tv3-.js";import"./ActiveShapeUtils-BYrUODOI.js";import"./useEffectiveDataKey-DLEX0Y9K.js";import"./XAxis-BWHRPopI.js";import"./CartesianAxis-B_AwBNdk.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BEAvMFwu.js";import"./Legend-D-YYyD-W.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
