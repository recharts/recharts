import{u as n,j as e}from"./index-BELRDUyO.js";import{M as o,C as h}from"./blocks-Cs3lM9q1.js";import{C as d,W as s}from"./dimensions.stories-Dvs3zTpW.js";import"./iframe-Dj_jyNx9.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BBhTvt05.js";import"./index-Bidi0iQG.js";import"./index-BHWWOqam.js";import"./ChartSizeDimensions-BdAX8Uqy.js";import"./zIndexSlice-BweGKyOq.js";import"./resolveDefaultProps-NorcM_GI.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BXB3QDcS.js";import"./ComposedChart-Br7mScJv.js";import"./RechartsWrapper-D-0V28Kd.js";import"./axisSelectors-CQ2jeVxW.js";import"./polarAxisSelectors-iA3nfkjA.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B3wD0meM.js";import"./index-XDyR4fYS.js";import"./renderedTicksSlice-38i3FiGS.js";import"./index-ILBBlly6.js";import"./fillDefinitions-DjC1gCEn.js";import"./CartesianChart-Bl1ubf3R.js";import"./chartDataContext-lvssOc74.js";import"./CategoricalChart-D5xZKRjA.js";import"./Page-Cj8EiXz7.js";import"./Line-CXKzK9Ob.js";import"./getRadiusAndStrokeWidthFromDot-B5OseHYW.js";import"./Layer-0zn_caeS.js";import"./Curve-CUbJnxiZ.js";import"./types-Bs21hPlZ.js";import"./step-Bzut3sQT.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dz8G3Bk5.js";import"./dataEntryStyles-B7bAlb4j.js";import"./Label-Ch_p7Wue.js";import"./Text-C6uNocyP.js";import"./ZIndexLayer-CBArRGuY.js";import"./ActivePoints-BO1j-2mo.js";import"./Dot-CT-diDX8.js";import"./activeStyles-DKAjBg0h.js";import"./useAnimationId-Cj56bE-D.js";import"./Symbols-DpUhSFS5.js";import"./symbol-DlGq23zT.js";import"./ErrorBarContext-C3q5QobQ.js";import"./SetGraphicalItem-Bc-2e3rW.js";import"./ActiveShapeUtils-w3zl02UW.js";import"./useEffectiveDataKey-Bpited_n.js";import"./XAxis-B7D7geMR.js";import"./CartesianAxis-Bb3Y-RiS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-5AX3__xU.js";import"./Legend-Du4c3wka.js";import"./getUniqPayload-DYGxnNFK.js";import"./uniqBy-B_z58sRf.js";import"./iteratee-BECqPkZ3.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
