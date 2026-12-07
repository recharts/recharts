import{u as n,j as e}from"./index-WMi33D9e.js";import{M as o,C as h}from"./blocks-CPdOBoZb.js";import{C as d,W as s}from"./dimensions.stories-C3Lh6pUO.js";import"./iframe-9dimDRbs.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DqxT69DU.js";import"./index-BWZU5y1p.js";import"./index-B8BKS_R7.js";import"./ChartSizeDimensions-0UTQXQ58.js";import"./zIndexSlice-CA52WGCM.js";import"./resolveDefaultProps-BZQcNEp_.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-WucTIvFS.js";import"./ComposedChart-CdArQhYe.js";import"./RechartsWrapper-PIHj1eKH.js";import"./axisSelectors-Dv_RMi7D.js";import"./polarAxisSelectors-CUOHaukS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DDnCjfm7.js";import"./index-JH9eFS48.js";import"./renderedTicksSlice-DynDjm_6.js";import"./index-VIR2RY1v.js";import"./fillDefinitions-22Eepq5d.js";import"./CartesianChart-BaVZPph9.js";import"./chartDataContext-D37zcvdO.js";import"./CategoricalChart-9WF0woqc.js";import"./Page-Cj8EiXz7.js";import"./Line-BjLqTFS3.js";import"./getRadiusAndStrokeWidthFromDot-DtkCC_Rq.js";import"./Layer-CGb1Oe4R.js";import"./Curve-DXztL6Hy.js";import"./types-Bs-PbNKN.js";import"./step-BNKJ9g7I.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-q8aUBeoU.js";import"./dataEntryStyles-B-kQefHO.js";import"./Label-S0vx2FEe.js";import"./Text-BApyLlaL.js";import"./ZIndexLayer-3W01pfce.js";import"./ActivePoints-B2mRqbFZ.js";import"./Dot-DjctHpkj.js";import"./activeStyles-C35eZFll.js";import"./useAnimationId-CzFlcZg8.js";import"./Symbols-DyHYLF0v.js";import"./symbol-Ct_kXecO.js";import"./ErrorBarContext-mNLdTt0r.js";import"./SetGraphicalItem-DWzlLDtC.js";import"./ActiveShapeUtils-D1I1WOfB.js";import"./useEffectiveDataKey-DgH2wrFm.js";import"./XAxis-DChM2wxA.js";import"./CartesianAxis-Dex3VUHs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-DlR-IBRz.js";import"./Legend-Cez2Qhih.js";import"./getUniqPayload-zvfKWOzB.js";import"./uniqBy-B91X2Ph7.js";import"./iteratee-D-Wb5O3T.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
