import{u as n,j as e}from"./index-BDvbpXUR.js";import{M as o,C as h}from"./blocks-C5qtd_Y4.js";import{C as d,W as s}from"./dimensions.stories-C7Ul5z-Q.js";import"./iframe-C045b97_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Co97z7da.js";import"./index-BLdZTOCx.js";import"./index-BEa3bH68.js";import"./ChartSizeDimensions-Ca_PWxI2.js";import"./zIndexSlice-CUGTgTRL.js";import"./resolveDefaultProps-C2Cw5hPn.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BAf6EHAk.js";import"./ComposedChart-r4Mk1O-U.js";import"./RechartsWrapper-BRblSMFy.js";import"./axisSelectors-B1vzaFTB.js";import"./polarAxisSelectors-Cih1s9j3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CB3dQIh5.js";import"./renderedTicksSlice-DFxxuamw.js";import"./index-CgzoDGXe.js";import"./fillDefinitions-D4D1ctI8.js";import"./CartesianChart-D06Ksf-z.js";import"./chartDataContext-C_48pjhs.js";import"./CategoricalChart-DvdJLOEG.js";import"./Page-Cj8EiXz7.js";import"./Line-B1buS1w2.js";import"./getRadiusAndStrokeWidthFromDot-CuchiQM2.js";import"./Layer-Dhd6qB_4.js";import"./Curve-BHwcHsn4.js";import"./types-vgBtEILQ.js";import"./step-CaF2SAdP.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D26d14i4.js";import"./dataEntryStyles-D8gmWJAH.js";import"./Label-Bki_M3De.js";import"./Text-DScYN5Jc.js";import"./ZIndexLayer-DBn4yI0J.js";import"./ActivePoints-D70qAi7-.js";import"./Dot-BVrwjp3Z.js";import"./activeStyles-fEbFyB0x.js";import"./Symbols-DlWu-Eq9.js";import"./symbol-EE7LIu8N.js";import"./ErrorBarContext-j4ZXD7UD.js";import"./SetGraphicalItem-CM7EV7p8.js";import"./ActiveShapeUtils-DStI7q4C.js";import"./useEffectiveDataKey-Cr_1usDh.js";import"./XAxis-CTG_vPGs.js";import"./CartesianAxis-BwACzoht.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-0rWQzQ9_.js";import"./Legend-Cm8PdB6J.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
