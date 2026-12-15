import{u as n,j as e}from"./index-OnPuLDIJ.js";import{M as o,C as h}from"./blocks-BwcrgzlL.js";import{C as d,W as s}from"./dimensions.stories-CtLu4lof.js";import"./iframe-BWxgDquU.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DSv_Hznu.js";import"./index-CygqkNHA.js";import"./index-CTMPsocT.js";import"./ChartSizeDimensions-BtiGqrSn.js";import"./zIndexSlice-D65TrB-z.js";import"./resolveDefaultProps-D1yE002U.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVYwXG4g.js";import"./ComposedChart-BMHb3ok6.js";import"./RechartsWrapper-CZe1xViF.js";import"./axisSelectors-C2zUtcIw.js";import"./polarAxisSelectors-CLqmoOE_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-nQLRJi3q.js";import"./renderedTicksSlice-BNw9uIed.js";import"./index-BJ9LTEem.js";import"./fillDefinitions-CydY9E-J.js";import"./CartesianChart-CnynPRWJ.js";import"./chartDataContext-r2uX4kMT.js";import"./CategoricalChart-fz0JSKQc.js";import"./Page-Cj8EiXz7.js";import"./Line-DY_xuGbb.js";import"./getRadiusAndStrokeWidthFromDot-DSAA0-cq.js";import"./Layer-DRCBnH0c.js";import"./Curve-BT-RfFuG.js";import"./types-Brg_LDb3.js";import"./step-Da3mqgJZ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CVFmVX72.js";import"./dataEntryStyles-Co_VzMGe.js";import"./Label-DTaBbQws.js";import"./Text-D-gBizvA.js";import"./ZIndexLayer-CclaEQAp.js";import"./ActivePoints-CIIeZAq8.js";import"./Dot-CkE2V3NK.js";import"./activeStyles-H1-HBSo5.js";import"./Symbols-j1Wh1IE9.js";import"./symbol-BBvqZDkm.js";import"./ErrorBarContext-8m__dB4S.js";import"./SetGraphicalItem-tE-reWPp.js";import"./ActiveShapeUtils-DHV33kPA.js";import"./useEffectiveDataKey-CeBJcU-3.js";import"./XAxis-CkOPUB0r.js";import"./CartesianAxis-DdU_C8_e.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Dm3JKWpr.js";import"./Legend-D9cMu_EP.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
