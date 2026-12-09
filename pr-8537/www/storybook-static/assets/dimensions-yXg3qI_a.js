import{u as n,j as e}from"./index-T0JC4C-M.js";import{M as o,C as h}from"./blocks-2I-rEyIm.js";import{C as d,W as s}from"./dimensions.stories-BMSoWTGI.js";import"./iframe-yFxndowK.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DAPunmsO.js";import"./index-BLFldjyt.js";import"./index-tBYA-U_2.js";import"./ChartSizeDimensions-25x9zfLw.js";import"./zIndexSlice-BBIWN-GI.js";import"./resolveDefaultProps-W3OMmxod.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-B7HtNu47.js";import"./ComposedChart-O2qiSKL6.js";import"./RechartsWrapper-COlhSi04.js";import"./axisSelectors-4hDmUW9A.js";import"./polarAxisSelectors-DmfQnUKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DwKCI3nQ.js";import"./renderedTicksSlice-Cmb2WjEW.js";import"./index-2JF6q8ml.js";import"./fillDefinitions-Bu72MxTp.js";import"./CartesianChart-40N3rhwO.js";import"./chartDataContext-C0IICFYt.js";import"./CategoricalChart-Ba_3mGtM.js";import"./Page-Cj8EiXz7.js";import"./Line-PS1UeKrJ.js";import"./getRadiusAndStrokeWidthFromDot-Bs8RKCAO.js";import"./Layer-IjQ2Gg7z.js";import"./Curve-gd6n7raO.js";import"./types-DfM4SGLD.js";import"./step-D7nps890.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CdBniuIs.js";import"./dataEntryStyles-BnmJifg4.js";import"./Label-uHM-iDtn.js";import"./Text-CoXyO2pF.js";import"./ZIndexLayer-DLVFilzh.js";import"./ActivePoints-Dchhf8TC.js";import"./Dot-8xECrmlG.js";import"./activeStyles-DWrYPpWR.js";import"./Symbols-D4tQZZo2.js";import"./symbol-Bl_0yEbX.js";import"./ErrorBarContext-CqT2yI1P.js";import"./SetGraphicalItem-CzbkjPEY.js";import"./ActiveShapeUtils-Dc8EXbfO.js";import"./useEffectiveDataKey-D0X-dGIu.js";import"./XAxis-Bu-3v3cL.js";import"./CartesianAxis-C4loAsQ6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./YAxis-CT_KQe7-.js";import"./Legend-CaL8ONmQ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
