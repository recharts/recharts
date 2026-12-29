import{u as n,j as e}from"./index-_ntxf3iS.js";import{M as o,C as h}from"./blocks-CMktGulz.js";import{C as d,W as s}from"./dimensions.stories-BwPxq3bw.js";import"./iframe-DKHvUdoo.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DjMRhHSR.js";import"./index-Ct3VeI2H.js";import"./index-04Yn_JrK.js";import"./ChartSizeDimensions-7BSO9pWY.js";import"./zIndexSlice-Dqc8ejOg.js";import"./resolveDefaultProps-D8A4RDoi.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BN5qzxzM.js";import"./ComposedChart-CzLjwplh.js";import"./RechartsWrapper-CtcNwQtM.js";import"./axisSelectors-n76b2JY1.js";import"./viewport-D_gjDqDo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CwuQLx6h.js";import"./renderedTicksSlice-68GQ9tSi.js";import"./index--YR6MJbv.js";import"./fillDefinitions-BEh7Z2kv.js";import"./CartesianChart-dqrmwCbb.js";import"./chartDataContext-VyTg330r.js";import"./CategoricalChart-CHYKyhXr.js";import"./Page-Cj8EiXz7.js";import"./Line-IhvL1hNT.js";import"./once-Cymp7K-m.js";import"./Layer-9DOU7S1-.js";import"./Curve-Dpff-F4o.js";import"./types-DXlEpXQg.js";import"./step-oXDK_IO0.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Cl01_Agu.js";import"./useAnimationId-BaAuwR9k.js";import"./dataEntryStyles-BpJ6m5nT.js";import"./Label-VuGrtqZg.js";import"./Text-C4u3QOcr.js";import"./ZIndexLayer-BFlquoP7.js";import"./ActivePoints-D-pnh7tE.js";import"./Dot-D0kHgRbp.js";import"./Symbols-BVVdmBB_.js";import"./symbol-DTDPHrPA.js";import"./activeStyles-Dk15vKRI.js";import"./ErrorBarContext-BWbLXZL0.js";import"./SetGraphicalItem-BAY-wXNw.js";import"./useIsDotOffScreen-BynIG1L_.js";import"./ActiveShapeUtils-CUIY_ln-.js";import"./useEffectiveDataKey-Vn8zYJlC.js";import"./XAxis-s4tpgkls.js";import"./CartesianAxis-UE_degwi.js";import"./tags-1ets24TJ.js";import"./getTicks-qUU0jrDV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BGfcY9b6.js";import"./Legend-Civ3-gMR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
