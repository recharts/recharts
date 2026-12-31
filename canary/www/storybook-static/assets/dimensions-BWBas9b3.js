import{u as n,j as e}from"./index-CqlP3bqL.js";import{M as o,C as h}from"./blocks-jEE3pzb6.js";import{C as d,W as s}from"./dimensions.stories-BCwCO29d.js";import"./iframe-DVHNH_9t.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DttaZbKy.js";import"./index-ourwjRFB.js";import"./index-BXYvuTJ-.js";import"./ChartSizeDimensions-CEcxfMHn.js";import"./zIndexSlice-DjKaxuLr.js";import"./resolveDefaultProps-CArz_tjw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dal9RDNK.js";import"./ComposedChart-CH_17MTX.js";import"./RechartsWrapper-D5afEVSc.js";import"./axisSelectors-O8bzzVMi.js";import"./viewport-BUUV-fzw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CNMSNhvD.js";import"./renderedTicksSlice-B75rcGpx.js";import"./index-BwessGsk.js";import"./fillDefinitions-DLjZ4D9_.js";import"./CartesianChart-CxSvN8VV.js";import"./chartDataContext-BkGaf-TV.js";import"./CategoricalChart-CJpY9W2a.js";import"./Page-Cj8EiXz7.js";import"./Line-Bd2AVeqb.js";import"./once-Cymp7K-m.js";import"./Layer-lp1fsi48.js";import"./Curve-CbG53i1p.js";import"./types-BJLW_rzL.js";import"./step-1QL6u4wZ.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-q9ChwoZM.js";import"./useAnimationId-BKXvFxxC.js";import"./dataEntryStyles-BosyEFUi.js";import"./Label-CBF_DNlt.js";import"./Text-57LUGmIy.js";import"./ZIndexLayer-BCa_z_yn.js";import"./ActivePoints-IipZOLwZ.js";import"./Dot-CsopHNvu.js";import"./Symbols-DD-r6ro7.js";import"./symbol-CHbj-WqO.js";import"./activeStyles-B0QJjdw1.js";import"./ErrorBarContext-K_axYbiL.js";import"./SetGraphicalItem-TVWNw0dQ.js";import"./useIsDotOffScreen-D7GSXDb6.js";import"./ActiveShapeUtils-CcPiBZik.js";import"./useEffectiveDataKey-DKysoTwp.js";import"./XAxis-CuKxdN_P.js";import"./CartesianAxis-CeQDHZRt.js";import"./tags-1ets24TJ.js";import"./getTicks-CrM5znhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CZB6yBTj.js";import"./Legend-Bk-d77Cz.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
