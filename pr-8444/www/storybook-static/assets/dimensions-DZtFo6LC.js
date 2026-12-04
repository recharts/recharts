import{u as n,j as e}from"./index-BIud7q7b.js";import{M as o,C as h}from"./blocks-BMl_zKDG.js";import{C as d,W as s}from"./dimensions.stories-CnB2WzJ5.js";import"./iframe-WYSJ9bia.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C2C4RDID.js";import"./index-CTl9NIhQ.js";import"./index-DshqwfsU.js";import"./ChartSizeDimensions-fnrdhJ-X.js";import"./zIndexSlice-CnN3D3GI.js";import"./resolveDefaultProps-CU6OFE-Z.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C4d_7vbZ.js";import"./ComposedChart-D45IJhkj.js";import"./RechartsWrapper-4zbmDVBs.js";import"./axisSelectors-B_IGqS8z.js";import"./polarAxisSelectors-DMN-Cedq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dk8hrBJD.js";import"./index-CG7lzNeI.js";import"./renderedTicksSlice-CCZ4FoNc.js";import"./index-D5wupcAF.js";import"./fillDefinitions-C7s3Z_Pd.js";import"./CartesianChart-CJJdIfCy.js";import"./chartDataContext-D5Xc0yc5.js";import"./CategoricalChart-BL3JjEPx.js";import"./Page-Cj8EiXz7.js";import"./Line-B2BLJowg.js";import"./getRadiusAndStrokeWidthFromDot-Dodw4mbr.js";import"./Layer-Dw9sFHlh.js";import"./Curve-DCrk_djg.js";import"./types-DYNtjAcZ.js";import"./step-Byy2YlEp.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CaWKNtBg.js";import"./dataEntryStyles-DTAxQ-ET.js";import"./Label-DU5UJjdw.js";import"./Text-CmGpxMHa.js";import"./ZIndexLayer-BbC25w-J.js";import"./ActivePoints-DFd-_MFq.js";import"./Dot-Be5GixPc.js";import"./activeStyles-KAUMzBHJ.js";import"./useAnimationId-C12Jz33I.js";import"./Symbols-ClgbMv_Y.js";import"./symbol-DURdSrP0.js";import"./ErrorBarContext-C7Ph0WCl.js";import"./SetGraphicalItem-CIk1VDpr.js";import"./ActiveShapeUtils-A8PuUCYz.js";import"./useEffectiveDataKey-1Ifbffdh.js";import"./XAxis-BlNIYg6R.js";import"./CartesianAxis-BQUCrPX6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-B1jKAbFD.js";import"./Legend-B-m1ov-b.js";import"./getUniqPayload-C36Z_uEg.js";import"./uniqBy-D7MBAUvX.js";import"./iteratee-DjBW6WZz.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
