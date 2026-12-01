import{u as n,j as e}from"./index-DKAyasDd.js";import{M as o,C as h}from"./blocks-kJ31zwkv.js";import{C as d,W as s}from"./dimensions.stories-D0d_iAco.js";import"./iframe-u1xCTAW2.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Cg0cU_uw.js";import"./index-C6DwbUyl.js";import"./index-92KwmuRc.js";import"./ChartSizeDimensions-NQCaEfIz.js";import"./zIndexSlice-BuBApvkl.js";import"./resolveDefaultProps-Cw7JMETi.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BgVjGbC9.js";import"./ComposedChart-DADK0PYi.js";import"./RechartsWrapper-DwrQi-1d.js";import"./axisSelectors-Bp7MKrku.js";import"./polarAxisSelectors-DPnnWi84.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BOsEBQmo.js";import"./index-RzvIT3DF.js";import"./renderedTicksSlice-CsT9hj6E.js";import"./index-BGvo_Mkz.js";import"./fillDefinitions-qbJJd4kg.js";import"./CartesianChart-B-KwrFm1.js";import"./chartDataContext-ClF65Mmp.js";import"./CategoricalChart-y76Q3jeo.js";import"./Page-Cj8EiXz7.js";import"./Line-DSPBC2pl.js";import"./getRadiusAndStrokeWidthFromDot-Do0we-vZ.js";import"./Layer-CaQKJFkG.js";import"./Curve-B8qUWD5P.js";import"./types-CUKKA6L7.js";import"./step-DWKfUSYT.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BKu6fE8y.js";import"./dataEntryStyles-WstE-dSO.js";import"./Label-CxV6AjGt.js";import"./Text-CWLns9Dt.js";import"./ZIndexLayer-Do12BoKr.js";import"./ActivePoints-DIy9IpG7.js";import"./Dot-0eUAQZVH.js";import"./activeStyles-in0opgbm.js";import"./useAnimationId-BTQzrLH6.js";import"./Symbols-sMIlV0cB.js";import"./symbol-Bk6FPoQI.js";import"./ErrorBarContext-Cy665MFW.js";import"./SetGraphicalItem-BbxXO6a3.js";import"./ActiveShapeUtils-R88qMPyv.js";import"./useEffectiveDataKey-DL1rIyOy.js";import"./XAxis-DtuVrTc_.js";import"./CartesianAxis-Mj97baEt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-DONpnTyB.js";import"./Legend-DdVHOK-k.js";import"./getUniqPayload-DwxYRAl6.js";import"./uniqBy-C7tCd9PP.js";import"./iteratee-QhEAgeIw.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
