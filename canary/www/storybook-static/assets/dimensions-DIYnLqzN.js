import{u as n,j as e}from"./index-BajBHlS1.js";import{M as o,C as h}from"./blocks-D-ywED6l.js";import{C as d,W as s}from"./dimensions.stories-DXPDyAxr.js";import"./iframe-DCVTFYX_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CydQ8SA1.js";import"./index-DDM0-uz0.js";import"./index-IM1f3JEB.js";import"./ChartSizeDimensions-BD9hyYHN.js";import"./zIndexSlice-BGW7ELz4.js";import"./resolveDefaultProps-D4YZDvsh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-GaI_7wGt.js";import"./ComposedChart-BW9Nz9rN.js";import"./RechartsWrapper-DKWj7cOh.js";import"./axisSelectors-DQdNc5Ep.js";import"./polarAxisSelectors-DHy8mAKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D5MxPDZI.js";import"./renderedTicksSlice-CtoriLfj.js";import"./index-CFPSPo6u.js";import"./fillDefinitions-D6ib6rmC.js";import"./CartesianChart-RtP0XheY.js";import"./chartDataContext-zOl_1KDK.js";import"./CategoricalChart-GGy14c_q.js";import"./Page-Cj8EiXz7.js";import"./Line-DCPikoj0.js";import"./useIsDotOffScreen-tw1hn-rH.js";import"./dataEntryStyles-T_ECBS90.js";import"./Label-DycR5tST.js";import"./Text-DU35r4FW.js";import"./ZIndexLayer-Cwvl0H9i.js";import"./Layer-Cq90MSfn.js";import"./Curve-CfY04pZ3.js";import"./types-ftZUL_0K.js";import"./step-DzdGxhCs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CWHETSvI.js";import"./ActivePoints-CsIqMRXe.js";import"./Dot-DIgE5-7w.js";import"./Symbols-DI6aMleZ.js";import"./symbol-JfJ10Ek7.js";import"./activeStyles-M_G675d7.js";import"./ErrorBarContext-ChMiWx1U.js";import"./SetGraphicalItem-CRWy_iHk.js";import"./ActiveShapeUtils-DQLLwCB9.js";import"./useEffectiveDataKey-arRSMm60.js";import"./XAxis-B0Hs5FVf.js";import"./CartesianAxis-DSv7ghDs.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CkUSjgth.js";import"./Legend-H5ZjRT9S.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
