import{u as n,j as e}from"./index-ChyqPvK8.js";import{M as o,C as h}from"./blocks-iyppXrLv.js";import{C as d,W as s}from"./dimensions.stories-BWdLhgRt.js";import"./iframe-E51vbfP9.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BrPAAOPQ.js";import"./index-DM_APMEu.js";import"./index-Cu9yjZyk.js";import"./ChartSizeDimensions-CI1F8Hsk.js";import"./zIndexSlice-SFaT65ei.js";import"./resolveDefaultProps-DQxkV0sb.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CO9VV7At.js";import"./ComposedChart-Clai3bRp.js";import"./RechartsWrapper-D99ax1dw.js";import"./axisSelectors-yQwLODTD.js";import"./polarAxisSelectors-D6LkvJTn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-zgrNKHyc.js";import"./renderedTicksSlice-D4ahpKKQ.js";import"./index-B2pcP4T0.js";import"./fillDefinitions-CiJR3PP1.js";import"./CartesianChart-TTkFGTNs.js";import"./chartDataContext-C66o1TCB.js";import"./CategoricalChart-DEXy6CGJ.js";import"./Page-Cj8EiXz7.js";import"./Line-C31X0DA_.js";import"./once-Cymp7K-m.js";import"./Layer-BCO5JkR1.js";import"./Curve-BxAsDs1n.js";import"./types-yVMC-jHe.js";import"./step-DLKsbFHL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DRu2elF0.js";import"./dataEntryStyles-DFDKGMyT.js";import"./Label-BIxT4xW_.js";import"./Text-DpteAe9c.js";import"./ZIndexLayer-sMKCwdrO.js";import"./ActivePoints-B1pay3aX.js";import"./Dot-CDXRgZyq.js";import"./Symbols-CS__4un9.js";import"./symbol-19PweQod.js";import"./activeStyles-7gEmYaeG.js";import"./ErrorBarContext-J3HgA2Gj.js";import"./SetGraphicalItem-CYf63JyF.js";import"./useIsDotOffScreen-BL-Xd7-Z.js";import"./ActiveShapeUtils-BAydyLRw.js";import"./useEffectiveDataKey-DwaQ7jR4.js";import"./XAxis-DbWRhFAp.js";import"./CartesianAxis-Bs791PAo.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CNcIkmsw.js";import"./Legend-BSp7b4nX.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function pe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{pe as default};
