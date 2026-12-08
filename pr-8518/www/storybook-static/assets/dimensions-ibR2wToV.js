import{u as n,j as e}from"./index-CzyF-3xv.js";import{M as o,C as h}from"./blocks-DFEo--0i.js";import{C as d,W as s}from"./dimensions.stories-Dav6K0a2.js";import"./iframe-xDBaokCP.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CSPAqILl.js";import"./index-lLFH5vYP.js";import"./index-B_Drr7Vk.js";import"./ChartSizeDimensions-CdFVqDnw.js";import"./zIndexSlice-BrM1mO7F.js";import"./resolveDefaultProps-8__2qJ7N.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BxZuSM33.js";import"./ComposedChart-CIErSCPf.js";import"./RechartsWrapper-CFQwLCoz.js";import"./axisSelectors-DFwpXvWA.js";import"./polarAxisSelectors-y5vIoozE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Umeuj8ys.js";import"./index-DUsveqUC.js";import"./renderedTicksSlice-B5Qmdeme.js";import"./index-JA2y0-tk.js";import"./fillDefinitions-BVY1iMGE.js";import"./CartesianChart-DzXrqEz9.js";import"./chartDataContext-CYrRpDaa.js";import"./CategoricalChart-DYCc_6a4.js";import"./Page-Cj8EiXz7.js";import"./Line-CislrlHb.js";import"./getRadiusAndStrokeWidthFromDot-DQwZp6rz.js";import"./Layer-Dm7-BIr7.js";import"./Curve-BMA4wWe-.js";import"./types-CwYUXJcI.js";import"./step-BqY7N9BB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C3uV5GXl.js";import"./useAnimationId-CYcau3ig.js";import"./dataEntryStyles-BnI4doyJ.js";import"./Label-BDkBpRjV.js";import"./Text-CBcnwdOV.js";import"./ZIndexLayer-Dp1AD7sx.js";import"./ActivePoints-BDnieeeA.js";import"./Dot-J4eYK64f.js";import"./activeStyles-D8FynWSc.js";import"./Symbols-x4-MlYZ7.js";import"./symbol-DaWlGG8K.js";import"./ErrorBarContext-83UWue5C.js";import"./SetGraphicalItem-D_xU8PyW.js";import"./ActiveShapeUtils-ktgdE7WL.js";import"./useEffectiveDataKey-DxiYPFkw.js";import"./XAxis-DIameJdd.js";import"./CartesianAxis-CTzruFJP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BtnD0pdr.js";import"./Legend-xlATljG_.js";import"./getUniqPayload-5uhs3SNV.js";import"./uniqBy-Bsc-uHSd.js";import"./iteratee-B28bXiKO.js";import"./isArguments-Bym8ysrP.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
