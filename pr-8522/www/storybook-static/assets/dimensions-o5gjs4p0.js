import{u as n,j as e}from"./index-ix5JZHmS.js";import{M as o,C as h}from"./blocks-B5B40LXT.js";import{C as d,W as s}from"./dimensions.stories-BaH1FF1c.js";import"./iframe-DRuz_5S9.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CxPkNwVz.js";import"./index-De1PvpIC.js";import"./index-CDtxZTSZ.js";import"./ChartSizeDimensions-Col07gKB.js";import"./zIndexSlice-dPMxxS1t.js";import"./resolveDefaultProps-xDAHL3jj.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-BkM-bOb2.js";import"./ComposedChart-BbSUf2Wa.js";import"./RechartsWrapper-CvGkyvNe.js";import"./axisSelectors-Dt0NtEf0.js";import"./polarAxisSelectors-Bw8zJN1K.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEHTcbr.js";import"./renderedTicksSlice-ChmoNzFm.js";import"./index-ctwz3gwJ.js";import"./fillDefinitions-CnuP0PEQ.js";import"./CartesianChart-D8N7E1XM.js";import"./chartDataContext-GsEvk2HS.js";import"./CategoricalChart-BlJx2F54.js";import"./Page-Cj8EiXz7.js";import"./Line-urH9HDxx.js";import"./getRadiusAndStrokeWidthFromDot-DnMJYhoh.js";import"./Layer-CYi9sFM7.js";import"./Curve-BuLzAeYd.js";import"./types-CajgEyaw.js";import"./step-Bo2otsNG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CWRrR48j.js";import"./useAnimationId-BeMjifZq.js";import"./dataEntryStyles-9h_1dXgi.js";import"./Label-kDaP_Pfl.js";import"./Text-C8yi2szj.js";import"./ZIndexLayer-Dt-YqAKY.js";import"./ActivePoints-C7_LwjGO.js";import"./Dot-D03HGerh.js";import"./activeStyles-H_14sjyL.js";import"./Symbols-TGSzKlhH.js";import"./symbol-CNG2ND4P.js";import"./ErrorBarContext-Br-96Tu7.js";import"./SetGraphicalItem-BRB9m572.js";import"./ActiveShapeUtils-BLcCV2LG.js";import"./useEffectiveDataKey-B7tFCXf_.js";import"./XAxis-gFCKt50V.js";import"./CartesianAxis-CaZTr-Ro.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BSAQobIq.js";import"./Legend-B-cVfygA.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
