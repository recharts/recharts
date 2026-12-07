import{u as n,j as e}from"./index-C_bSIDuN.js";import{M as o,C as h}from"./blocks-N1KTEoES.js";import{C as d,W as s}from"./dimensions.stories-DJZuYNG-.js";import"./iframe-BYUfLjyj.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BkCJFHPz.js";import"./index-C-yXQy62.js";import"./index-rV_ke-HA.js";import"./ChartSizeDimensions-CI-NHZi3.js";import"./zIndexSlice-DHUcW_0z.js";import"./resolveDefaultProps-CLpVehjd.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CTW9FCWn.js";import"./ComposedChart-aOT2h0kh.js";import"./RechartsWrapper-z_y-i9Pw.js";import"./axisSelectors-DdUPMYju.js";import"./polarAxisSelectors-C4OGkbm_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJIVmE5T.js";import"./index-LpMmYhHB.js";import"./renderedTicksSlice-CsQ0kVd-.js";import"./index-BI3cGBnK.js";import"./fillDefinitions-B_honxpH.js";import"./CartesianChart-DTytTUQb.js";import"./chartDataContext-iBSGJXlN.js";import"./CategoricalChart-BljC2ufw.js";import"./Page-Cj8EiXz7.js";import"./Line-GHlKhskC.js";import"./getRadiusAndStrokeWidthFromDot-Be68CDte.js";import"./Layer-BPXormFX.js";import"./Curve-B7MOpXYA.js";import"./types-h3-36z1l.js";import"./step-CgVatbTV.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BvzuNGgF.js";import"./dataEntryStyles-Drv34zzT.js";import"./Label-NNVlpoJR.js";import"./Text-CSeuahba.js";import"./ZIndexLayer-CvItCfrE.js";import"./ActivePoints-DGV42ruu.js";import"./Dot-CbRs47BR.js";import"./activeStyles-D9OlQ61l.js";import"./useAnimationId-D2UAMXXJ.js";import"./Symbols-AtdqkDXX.js";import"./symbol-BXoSTjhG.js";import"./ErrorBarContext-B_Jlz-d2.js";import"./SetGraphicalItem-DjtqkGQ0.js";import"./ActiveShapeUtils-76HuZeFc.js";import"./useEffectiveDataKey-BF4Mp5PQ.js";import"./XAxis-DdsgX-yN.js";import"./CartesianAxis-D9iC_vBI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-CtaOS6vh.js";import"./Legend-Fax4Y27d.js";import"./getUniqPayload-CBNXSx_Q.js";import"./uniqBy-C37Ll_6r.js";import"./iteratee-DRqNqpl1.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
