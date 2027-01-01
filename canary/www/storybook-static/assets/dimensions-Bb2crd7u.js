import{u as n,j as e}from"./index-BzXPRu72.js";import{M as o,C as h}from"./blocks-BRVSX0Z9.js";import{C as d,W as s}from"./dimensions.stories-D0yNyhg6.js";import"./iframe-BHLxsErv.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BjsgDy_G.js";import"./index-D7JqYC0Q.js";import"./index-BdlNd7s7.js";import"./ChartSizeDimensions-DTH4mOSL.js";import"./zIndexSlice-DuDl7J_K.js";import"./resolveDefaultProps-D9_D9oSG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CtwsjVi9.js";import"./ComposedChart-Bf1UyQri.js";import"./RechartsWrapper-DCysvE-S.js";import"./axisSelectors-C11jLlUn.js";import"./viewport-BVg74C6H.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C---9BIn.js";import"./renderedTicksSlice-BW21iHxV.js";import"./index-BOQmqhVE.js";import"./fillDefinitions-DN6vvyj6.js";import"./CartesianChart-Dy49GS_Z.js";import"./chartDataContext-CwSwdA2l.js";import"./CategoricalChart-rpCNmgFu.js";import"./Page-Cj8EiXz7.js";import"./Line-DEnfD6qd.js";import"./once-Cymp7K-m.js";import"./Layer-hnLUSUm6.js";import"./Curve-CEuyBIoi.js";import"./types-CkIphJwW.js";import"./step-C4csAETq.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-eQsvJYuJ.js";import"./useAnimationId-aE4OO7Af.js";import"./dataEntryStyles-sfY_t1NW.js";import"./Label-B_JJDc6x.js";import"./Text-uakaZCNy.js";import"./ZIndexLayer-R7LIoUs5.js";import"./ActivePoints-CPHZ-MO1.js";import"./Dot-BS0umqqY.js";import"./Symbols-DvZe4G0d.js";import"./symbol-DNw_H4SP.js";import"./activeStyles-KUjTZ6J0.js";import"./ErrorBarContext-C-RldK80.js";import"./SetGraphicalItem-Ct-_mR2V.js";import"./useIsDotOffScreen-X0gmG9Ya.js";import"./ActiveShapeUtils-CaHnkh7P.js";import"./useEffectiveDataKey-6EC-OI0a.js";import"./XAxis-DEjSL58n.js";import"./CartesianAxis-D8nBq3x0.js";import"./tags-1ets24TJ.js";import"./getTicks-D_KEvp6M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-D-hbpE9o.js";import"./Legend-PRmJVkMM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
