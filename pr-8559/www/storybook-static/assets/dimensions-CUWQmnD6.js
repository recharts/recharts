import{u as n,j as e}from"./index-EtJoRGDi.js";import{M as o,C as h}from"./blocks-Bq2BIsKd.js";import{C as d,W as s}from"./dimensions.stories-C81H1e_W.js";import"./iframe-CRcOPndz.js";import"./preload-helper-Dp1pzeXC.js";import"./index-ynIGpIVr.js";import"./index-B6Is_bap.js";import"./index-D6JbMjpb.js";import"./ChartSizeDimensions-BZPHZLch.js";import"./zIndexSlice-E-NBtWRb.js";import"./resolveDefaultProps-CiALNuAM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cz8fGDm0.js";import"./ComposedChart-Bh1tKAZP.js";import"./RechartsWrapper-Cs9HoAt_.js";import"./axisSelectors-Cdumai8d.js";import"./polarAxisSelectors-Ds_-SnIZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DVicNxsl.js";import"./renderedTicksSlice-ClxUjj1q.js";import"./index-DckI20Gt.js";import"./fillDefinitions-BoOg7abR.js";import"./CartesianChart-BU9PZ8gK.js";import"./chartDataContext-CkgdWxLy.js";import"./CategoricalChart-CqCoIvYa.js";import"./Page-Cj8EiXz7.js";import"./Line-4Kq5tcwt.js";import"./getRadiusAndStrokeWidthFromDot-DQ0xMcUd.js";import"./Layer-z1eH24_r.js";import"./Curve-BibLWTYT.js";import"./types-DFkFDlHZ.js";import"./step-CVD9dObu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-mJKbDU_l.js";import"./dataEntryStyles-CL-kIqqf.js";import"./Label-Bgob1Obc.js";import"./Text-CI_IsRtu.js";import"./ZIndexLayer-DzHyeAlv.js";import"./ActivePoints-B7YpUsQW.js";import"./Dot-Dxb7HHde.js";import"./activeStyles-DTcfMcOX.js";import"./Symbols-BXENQ6zr.js";import"./symbol-DY4ENszU.js";import"./ErrorBarContext-BcJ-oHVN.js";import"./SetGraphicalItem-BGNdcXkB.js";import"./ActiveShapeUtils-uwWTF8k5.js";import"./useEffectiveDataKey-YfX4cK1J.js";import"./XAxis-BZ8YWTvn.js";import"./CartesianAxis-C2WTVWDc.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CF8LERvk.js";import"./Legend-DswDfJ2N.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
