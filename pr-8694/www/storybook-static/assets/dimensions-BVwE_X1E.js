import{u as n,j as e}from"./index-CoxVsJzY.js";import{M as o,C as h}from"./blocks-DEVjfcqf.js";import{C as d,W as s}from"./dimensions.stories-CvVNQ9C4.js";import"./iframe-D5Xr33AB.js";import"./preload-helper-Dp1pzeXC.js";import"./index-51tLNLJi.js";import"./index-Dv5-urMY.js";import"./index-DvxtR3sU.js";import"./ChartSizeDimensions-DG5J-6O9.js";import"./zIndexSlice-C23qqkJF.js";import"./resolveDefaultProps-qgS4s7qC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-aMuwYEcr.js";import"./ComposedChart-BxvT4WTx.js";import"./RechartsWrapper-CG5Gdu3N.js";import"./axisSelectors-DI1Vmp99.js";import"./polarAxisSelectors-BoLn90oE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DbIyYOR2.js";import"./renderedTicksSlice-DbpONdo6.js";import"./index-rpcnA_GR.js";import"./fillDefinitions-hFWucCTx.js";import"./CartesianChart-CS8HNAqv.js";import"./chartDataContext-BI-Kfxc3.js";import"./CategoricalChart-kmiFSmQm.js";import"./Page-Cj8EiXz7.js";import"./Line-Blgi41KN.js";import"./useIsDotOffScreen-pi7LAg0H.js";import"./dataEntryStyles-CPE4VmFD.js";import"./Label-B9ejAx1F.js";import"./Text-BU7fSMOR.js";import"./ZIndexLayer-DOb4iFUm.js";import"./Layer-BINpexgP.js";import"./Curve-B_EfMbKb.js";import"./types-Bd3x6ln9.js";import"./step-CU9IFdxy.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DhontOU2.js";import"./ActivePoints-DwkR3V_8.js";import"./Dot--jXTetW_.js";import"./Symbols-BsHLwXqO.js";import"./symbol-Br5CinO9.js";import"./activeStyles-DOg70f_t.js";import"./ErrorBarContext-m5WHk6BI.js";import"./SetGraphicalItem-DFifARCd.js";import"./ActiveShapeUtils-DCzRx26c.js";import"./useEffectiveDataKey-1rXZhOZX.js";import"./XAxis-w9jTGMzC.js";import"./CartesianAxis-DEr48Rrt.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CeeKodZS.js";import"./Legend-hBt-oxsx.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
