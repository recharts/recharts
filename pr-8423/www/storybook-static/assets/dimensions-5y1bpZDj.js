import{u as n,j as e}from"./index-BIqYpOCP.js";import{M as o,C as h}from"./blocks-OmD_dUSr.js";import{C as d,W as s}from"./dimensions.stories-DUF4rr01.js";import"./iframe-DhqV9gzv.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BzivVu23.js";import"./index-DMeoVQ7A.js";import"./index-BJWo88xO.js";import"./ChartSizeDimensions-BA0HoCER.js";import"./zIndexSlice-BhSFPFDD.js";import"./resolveDefaultProps-SRSzQmrH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BMPwvYrK.js";import"./ComposedChart-Cwm7O7pi.js";import"./RechartsWrapper-Cjz9HYn3.js";import"./axisSelectors-DzjEyhHy.js";import"./polarAxisSelectors-CVXMRb-7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CeY19Axu.js";import"./index-KO7RjVC1.js";import"./renderedTicksSlice-C0npLeuS.js";import"./index-4RSRugqe.js";import"./fillDefinitions-tGmg8hiY.js";import"./CartesianChart-0xIjC6fF.js";import"./chartDataContext-i2oHg9bg.js";import"./CategoricalChart--RpEgqDL.js";import"./Page-Cj8EiXz7.js";import"./Line-B6Fp_pIm.js";import"./getRadiusAndStrokeWidthFromDot-MMeKeUbl.js";import"./Layer-DKYE9eq6.js";import"./Curve-B71uvI4m.js";import"./types-BI-73Iye.js";import"./step-Xm2MI_oB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CAKZnMwt.js";import"./dataEntryStyles-QfBl_nmf.js";import"./Label-vvPW8dR-.js";import"./Text-o_a5Yh88.js";import"./ZIndexLayer-Dsj6a1zr.js";import"./ActivePoints-aep698xt.js";import"./Dot-C8uq3bIO.js";import"./activeStyles-IP6YB37F.js";import"./useAnimationId-Lvr85IUX.js";import"./Symbols-DrJqL7xv.js";import"./symbol-DnsBdN2V.js";import"./ErrorBarContext-BkfS7f99.js";import"./SetGraphicalItem-B7S5-U1k.js";import"./ActiveShapeUtils-D_peyJwU.js";import"./useEffectiveDataKey-SNy5LTjQ.js";import"./XAxis-BpQGxk52.js";import"./CartesianAxis-ZNR-DmOJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-D5_Akf7W.js";import"./Legend-VCBeSB8U.js";import"./getUniqPayload-hRTII99Q.js";import"./uniqBy-1y9XYxtC.js";import"./iteratee-Cb4RQX5e.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
