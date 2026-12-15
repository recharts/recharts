import{u as n,j as e}from"./index-DH0g2kz8.js";import{M as o,C as h}from"./blocks-DhVQZeop.js";import{C as d,W as s}from"./dimensions.stories-5QsyDZi9.js";import"./iframe-ClX35Nu5.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BeswcyzT.js";import"./index-Ds1Dnrj7.js";import"./index-iN5nJ9rG.js";import"./ChartSizeDimensions-DJVUHKYT.js";import"./zIndexSlice-CUJE7nsN.js";import"./resolveDefaultProps-DlwifkcA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CacGhokq.js";import"./ComposedChart-_8_SzoJe.js";import"./RechartsWrapper-C_f3Af8f.js";import"./axisSelectors-BlwzMN7F.js";import"./polarAxisSelectors-DZeHLFMu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CdQuslZb.js";import"./renderedTicksSlice-CrZcw6wH.js";import"./index-rQt431HZ.js";import"./fillDefinitions-CvjMGEQC.js";import"./CartesianChart-DbeFDeVg.js";import"./chartDataContext-B-_r-Vbc.js";import"./CategoricalChart-DbLeSSUK.js";import"./Page-Cj8EiXz7.js";import"./Line-C8S3qjU-.js";import"./getRadiusAndStrokeWidthFromDot-vcX5aPQu.js";import"./Layer-C6C8hmBo.js";import"./Curve-DEilwZCE.js";import"./types-Tc-MF5n4.js";import"./step-DM5cAVeL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-pU69YRhs.js";import"./dataEntryStyles-CqNdPkrd.js";import"./Label-DW3k57zF.js";import"./Text-DxwfobxP.js";import"./ZIndexLayer-BIpvPnBj.js";import"./ActivePoints-W8wkme-8.js";import"./Dot-Bj3iD8-d.js";import"./activeStyles-CImhq_E_.js";import"./Symbols-BSfMVZMt.js";import"./symbol-tmM5dlMv.js";import"./ErrorBarContext-DjGroCCy.js";import"./SetGraphicalItem-DJLPo_qJ.js";import"./ActiveShapeUtils-DYUQDpCg.js";import"./useEffectiveDataKey-CArB_Ujp.js";import"./XAxis-BKoI_e0d.js";import"./CartesianAxis-DeejLAoV.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DK6anhk5.js";import"./Legend-4V_tPMo-.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
