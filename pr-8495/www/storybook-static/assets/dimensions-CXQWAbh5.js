import{u as n,j as e}from"./index-Depmk71n.js";import{M as o,C as h}from"./blocks-BNVjmeye.js";import{C as d,W as s}from"./dimensions.stories-D5Nblh6w.js";import"./iframe-BXl_81OY.js";import"./preload-helper-Dp1pzeXC.js";import"./index-j2LVoBD-.js";import"./index-lX-TpieS.js";import"./index-CxFVHvzb.js";import"./ChartSizeDimensions-VZad9OyA.js";import"./zIndexSlice-Ce6ZxjCv.js";import"./resolveDefaultProps-B72ogqoE.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bq4_LG-o.js";import"./ComposedChart-aGxFG1DN.js";import"./RechartsWrapper-BhSb2_6r.js";import"./axisSelectors-0kKFzIda.js";import"./polarAxisSelectors-DZNyqU6p.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2dCNPt6.js";import"./index-CQsr-j4F.js";import"./renderedTicksSlice-k_cSE0Zx.js";import"./index-Bxvi2pkw.js";import"./fillDefinitions-BChsH9dj.js";import"./CartesianChart-CgaqYGi2.js";import"./chartDataContext-BZPnLicn.js";import"./CategoricalChart-cEFlTf56.js";import"./Page-Cj8EiXz7.js";import"./Line-zL_83iOv.js";import"./getRadiusAndStrokeWidthFromDot-NpuwKqq5.js";import"./Layer-DDVCUvU7.js";import"./Curve-FYdRVvx6.js";import"./types-Bu8gRljY.js";import"./step-BMGV6p97.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BRIfRnzt.js";import"./dataEntryStyles-B7bP0NMT.js";import"./Label-Cxl8YhV9.js";import"./Text-C-_IW7r9.js";import"./ZIndexLayer-Dqgp35Oc.js";import"./ActivePoints-Bav6SQeB.js";import"./Dot-CFrlpu_P.js";import"./activeStyles-CjNfNMRt.js";import"./useAnimationId-BDdxgv_1.js";import"./Symbols-CmJa7GDo.js";import"./symbol-MZRFSfNf.js";import"./ErrorBarContext-CiMHOrUv.js";import"./SetGraphicalItem-C5UVEAZG.js";import"./ActiveShapeUtils-B402cA10.js";import"./useEffectiveDataKey-Dl719bV2.js";import"./XAxis-D002BYdE.js";import"./CartesianAxis-BjEiDHSO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-qJ_cwqdh.js";import"./Legend-Cuin288S.js";import"./getUniqPayload-DIIsuy7y.js";import"./uniqBy-DU6n0RSH.js";import"./iteratee-zFKISd6k.js";import"./isArguments-zymKnsAs.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
