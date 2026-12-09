import{u as n,j as e}from"./index-BQ2fI-dN.js";import{M as o,C as h}from"./blocks-CPoDoSrL.js";import{C as d,W as s}from"./dimensions.stories-DSJH1Ei_.js";import"./iframe-Duadgy9c.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DsC9h8b6.js";import"./index-Jcz6kq28.js";import"./index-OFZZUq-6.js";import"./ChartSizeDimensions-D6sbRkJR.js";import"./zIndexSlice-YHdPWa9w.js";import"./resolveDefaultProps-BSpXD4j9.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CkK4qGpA.js";import"./ComposedChart-Cr0K6mYb.js";import"./RechartsWrapper-CixAe_6G.js";import"./axisSelectors-DIbPO2e0.js";import"./polarAxisSelectors-BlToL2c4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BDbIJgRO.js";import"./renderedTicksSlice-bNvKWVUW.js";import"./index-C3FiRBfF.js";import"./fillDefinitions-C6HgwBxT.js";import"./CartesianChart-Dt1f-FZ7.js";import"./chartDataContext-CCGeQZby.js";import"./CategoricalChart-D7ydXVNb.js";import"./Page-Cj8EiXz7.js";import"./Line-C9DwVe50.js";import"./getRadiusAndStrokeWidthFromDot-CEqcZiXl.js";import"./Layer-TtE_hWzj.js";import"./Curve-B_OSE1oW.js";import"./types-kQh3k8Ci.js";import"./step-DfDGhLBD.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CZ4aGbd6.js";import"./dataEntryStyles-k1rJNBZr.js";import"./Label-DrrbQ9Xt.js";import"./Text-B0bNrRmT.js";import"./ZIndexLayer-DY_BdW3X.js";import"./ActivePoints-DjxEH_MG.js";import"./Dot-ow2zJlOn.js";import"./activeStyles-CKyQssgK.js";import"./Symbols-72MNJRq_.js";import"./symbol-XB7btxz8.js";import"./ErrorBarContext-B6-Jun_Z.js";import"./SetGraphicalItem-Buw32p1P.js";import"./ActiveShapeUtils-DPbkBMae.js";import"./useEffectiveDataKey-B-Wt_SqC.js";import"./XAxis-DmA6oJYl.js";import"./CartesianAxis-BWGy6psR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./YAxis-B26dJ3W0.js";import"./Legend-DYfRkFWW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
