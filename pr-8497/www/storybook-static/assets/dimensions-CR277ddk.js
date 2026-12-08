import{u as n,j as e}from"./index-DxAim84s.js";import{M as o,C as h}from"./blocks-CCe9DB4X.js";import{C as d,W as s}from"./dimensions.stories-CV9Xa9EW.js";import"./iframe-CGs80pCS.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BtDHKgZB.js";import"./index-CvRUdXvH.js";import"./index-BUv11hwR.js";import"./ChartSizeDimensions-DW5m9IYT.js";import"./zIndexSlice-DEyeiDMi.js";import"./resolveDefaultProps-swxVbM46.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CDjQbCRi.js";import"./ComposedChart-BZBFZTS5.js";import"./RechartsWrapper-BIGuByqD.js";import"./axisSelectors-DJCFMj8s.js";import"./polarAxisSelectors-DKl4gruQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BohpNmMC.js";import"./index-BuRYu_Fl.js";import"./renderedTicksSlice-CTtSFtfd.js";import"./index-C0v2GYE6.js";import"./fillDefinitions-qROIicZH.js";import"./CartesianChart-rPxH_WTd.js";import"./chartDataContext-lb52kDsO.js";import"./CategoricalChart-B5XVdtyH.js";import"./Page-Cj8EiXz7.js";import"./Line-C7CKZlJ2.js";import"./getRadiusAndStrokeWidthFromDot-SPkJrp1_.js";import"./Layer-DEw5ZKEv.js";import"./Curve-Wq00fG0Q.js";import"./types-BH2OR6Ix.js";import"./step-CP2p-reP.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bt821auy.js";import"./dataEntryStyles-C7RTP3VC.js";import"./Label-BpPoOZgK.js";import"./Text-CEUpqOog.js";import"./ZIndexLayer-DKL_NVIm.js";import"./ActivePoints-CNrS4Du9.js";import"./Dot-djFbJuav.js";import"./activeStyles-DLwuS5s5.js";import"./useAnimationId-D-47MHs4.js";import"./Symbols-DAn-2NDT.js";import"./symbol-DtqeRBwF.js";import"./ErrorBarContext-9wKp8w6X.js";import"./SetGraphicalItem-DBc8ut8w.js";import"./ActiveShapeUtils-Ck5sLF94.js";import"./useEffectiveDataKey-BWsFaNIW.js";import"./XAxis-CSl9URwm.js";import"./CartesianAxis-42gomfHr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CZaMvbP8.js";import"./Legend-DM09N3SM.js";import"./getUniqPayload-ByNBm4sm.js";import"./uniqBy-Co2CXFsi.js";import"./iteratee-DlWdZSBQ.js";import"./isArguments-DtOz2lZU.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
