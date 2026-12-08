import{u as n,j as e}from"./index-DIXu3Gm6.js";import{M as o,C as h}from"./blocks-BeXL1dYS.js";import{C as d,W as s}from"./dimensions.stories-_wYk-_bC.js";import"./iframe-BY-iREL8.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D1TVccWr.js";import"./index-BwxvpEs-.js";import"./index-lkmwGu-q.js";import"./ChartSizeDimensions-YifWODcZ.js";import"./zIndexSlice-DWJwVw3x.js";import"./resolveDefaultProps-D_v_fIZB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DsWzmxjJ.js";import"./ComposedChart-_W1BRvXr.js";import"./RechartsWrapper-CVSSc6go.js";import"./axisSelectors-DKxacYqX.js";import"./polarAxisSelectors-it8dXnl7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ChUVg4ZN.js";import"./index-Bs7uQamf.js";import"./renderedTicksSlice-xitdyvdR.js";import"./index-DCLVyw2F.js";import"./fillDefinitions-WNOz3HcK.js";import"./CartesianChart-DI3ayuUf.js";import"./chartDataContext-BBdhu34f.js";import"./CategoricalChart-BJKGKOmi.js";import"./Page-Cj8EiXz7.js";import"./Line-Xe3Z3ZWE.js";import"./getRadiusAndStrokeWidthFromDot-Dca651Th.js";import"./Layer-CV7l8J0l.js";import"./Curve-DaqILGpI.js";import"./types-CDyfbEas.js";import"./step-BhfNkSpL.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BSbleA2W.js";import"./useAnimationId-CclqBAIZ.js";import"./dataEntryStyles-C2iRDb4X.js";import"./Label-3s5u3DKH.js";import"./Text-CoG881tD.js";import"./ZIndexLayer-WXrNRI4J.js";import"./ActivePoints-BV_Vfv3d.js";import"./Dot-D3P_1waQ.js";import"./activeStyles-C1_ayVYl.js";import"./Symbols-BcYxK7Qo.js";import"./symbol-CK_dTTBU.js";import"./ErrorBarContext-BSqqxi5n.js";import"./SetGraphicalItem-c8D51SkF.js";import"./ActiveShapeUtils-HR8S_f_j.js";import"./useEffectiveDataKey-vfvgQa3d.js";import"./XAxis-Bznp-rOV.js";import"./CartesianAxis-BLiVZy7X.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-D0Q18cXE.js";import"./Legend-CGvz8NMQ.js";import"./getUniqPayload-DEliQXf4.js";import"./uniqBy-DLqJ2uGx.js";import"./iteratee-D9gYN8c1.js";import"./isArguments-C7VSHx9T.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
