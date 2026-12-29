import{u as n,j as e}from"./index-BufV6oM0.js";import{M as o,C as h}from"./blocks-Pa5Yp8Xe.js";import{C as d,W as s}from"./dimensions.stories-DQios4VE.js";import"./iframe-BaRx6ZwK.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CunurLVZ.js";import"./index-BLn5Si7Y.js";import"./index-xzMTSm_G.js";import"./ChartSizeDimensions-B7bpBqI6.js";import"./zIndexSlice-BN87_-2t.js";import"./resolveDefaultProps-qm-ezMFS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RrZdwRSy.js";import"./ComposedChart-DonGi1Je.js";import"./RechartsWrapper-D_TIVfdx.js";import"./axisSelectors-DyIylT0q.js";import"./viewport-CJ9WkdAr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDZzFUFe.js";import"./renderedTicksSlice-DxvTxaw4.js";import"./index-Bfupvw30.js";import"./fillDefinitions-BzufqRlG.js";import"./CartesianChart-c-uAMO8E.js";import"./chartDataContext-DZq14Ug2.js";import"./CategoricalChart-DN5jUtqv.js";import"./Page-Cj8EiXz7.js";import"./Line-A3If_sXp.js";import"./once-Cymp7K-m.js";import"./Layer-bSMHThbB.js";import"./Curve-CuBHxpnV.js";import"./types-BnsDMhmR.js";import"./step-EC3vJNue.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DsOlRBPG.js";import"./useAnimationId-DIS18GUB.js";import"./dataEntryStyles-BFN6GuGX.js";import"./Label-dNitBKq2.js";import"./Text-DcEbS7pH.js";import"./ZIndexLayer-Byk6c16N.js";import"./ActivePoints-Dark_1FK.js";import"./Dot-_86Ewb5u.js";import"./Symbols-CI-Zi1gx.js";import"./symbol-pAyW8xjT.js";import"./activeStyles-DFN_lzsr.js";import"./ErrorBarContext-Cja4CLCq.js";import"./SetGraphicalItem-wfbPTRER.js";import"./useIsDotOffScreen-P8HQuxNt.js";import"./ActiveShapeUtils-BHVC7TUR.js";import"./useEffectiveDataKey-CyObeTNQ.js";import"./XAxis-mI0sj2og.js";import"./CartesianAxis-Dlb6eFeH.js";import"./tags-1ets24TJ.js";import"./getTicks-Bn41qLfT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-ZMR7EMsE.js";import"./Legend-C-xktQAz.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
