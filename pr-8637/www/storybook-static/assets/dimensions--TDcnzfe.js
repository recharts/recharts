import{u as n,j as e}from"./index-iRu1wvJ7.js";import{M as o,C as h}from"./blocks-COEBqAZq.js";import{C as d,W as s}from"./dimensions.stories-BdKAnNRk.js";import"./iframe-pw1FC4AW.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B-UuDP3s.js";import"./index-BDzaDQ2v.js";import"./index-DirF9xsC.js";import"./ChartSizeDimensions-tMVrkBYA.js";import"./zIndexSlice-iAouLKh8.js";import"./resolveDefaultProps-D83-ev0V.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CvVIelmo.js";import"./ComposedChart-BcwSn8Br.js";import"./RechartsWrapper-DXvCsTCA.js";import"./axisSelectors-DNfBD5-_.js";import"./polarAxisSelectors-9nfBHfNI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-wR-m90Nl.js";import"./renderedTicksSlice-BId3UrBn.js";import"./index-BhjOxBE8.js";import"./fillDefinitions-C1zvqsVP.js";import"./CartesianChart-7BllOkG7.js";import"./chartDataContext-fimPRh_C.js";import"./CategoricalChart-CjiVRipi.js";import"./Page-Cj8EiXz7.js";import"./Line-BWjYNLwe.js";import"./getMaxDotSize-BrIjeC6x.js";import"./dataEntryStyles-BEqJ4T0U.js";import"./Label-CA2xSrLT.js";import"./Text-DuGs21c0.js";import"./ZIndexLayer-D8k3nAZu.js";import"./Layer-okuTi_Y_.js";import"./Curve-DTKUWXHj.js";import"./types-CfIWvhfq.js";import"./step-DlldXyjQ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DvTKiKYc.js";import"./ActivePoints-BRFSN3qA.js";import"./Dot-pX4039-K.js";import"./Symbols-D72G9oet.js";import"./symbol-dKLWsprx.js";import"./activeStyles-7Vv16Agk.js";import"./ErrorBarContext-Bmu0QTgC.js";import"./SetGraphicalItem-BYc-T66b.js";import"./ActiveShapeUtils-CydntjuP.js";import"./useEffectiveDataKey-D2K9xkrF.js";import"./XAxis-C47YMdzH.js";import"./CartesianAxis-COJWtDPl.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BhMVQFTj.js";import"./Legend-BGfr4gfI.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
