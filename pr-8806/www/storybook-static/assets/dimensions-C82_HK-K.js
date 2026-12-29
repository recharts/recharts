import{u as n,j as e}from"./index-DTA0N-Dv.js";import{M as o,C as h}from"./blocks-BZt7KsNP.js";import{C as d,W as s}from"./dimensions.stories-BsaHA3O6.js";import"./iframe-Cvb-7qmV.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BcnPUqUK.js";import"./index-BdgYbvtw.js";import"./index-BmcFgcvE.js";import"./ChartSizeDimensions-DIPphMM8.js";import"./zIndexSlice-5C_LEdbX.js";import"./resolveDefaultProps-B1H2il2N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-sqfWwUEV.js";import"./ComposedChart-CgejK_xq.js";import"./RechartsWrapper-CgJnzxEa.js";import"./axisSelectors-ClBiNkeQ.js";import"./viewport-Pifz1nkw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BdWepkKW.js";import"./renderedTicksSlice-CFwhKV3Q.js";import"./index-9vcxrw3z.js";import"./fillDefinitions-Cwkhc3dw.js";import"./CartesianChart-BD4PIoFF.js";import"./chartDataContext-faYvzpBu.js";import"./CategoricalChart-DPCeU0Bt.js";import"./Page-Cj8EiXz7.js";import"./Line-CpZDxvTG.js";import"./once-Cymp7K-m.js";import"./Layer-B96gTxtW.js";import"./Curve-CZsStuno.js";import"./types-BzGiUGqG.js";import"./step-DFsV82JI.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BgGeg-EW.js";import"./useAnimationId-DcVKBMHE.js";import"./dataEntryStyles-vh27zNGZ.js";import"./Label-4jteheQD.js";import"./Text-BEyNjL1l.js";import"./ZIndexLayer-CUVWB4SS.js";import"./ActivePoints-Br2Cr6L9.js";import"./Dot-sxtp_11h.js";import"./Symbols-CUYWH5BT.js";import"./symbol-Dx197Z3K.js";import"./activeStyles-CziqO8X6.js";import"./ErrorBarContext-Bbwc4Ati.js";import"./SetGraphicalItem-5Mgj02sM.js";import"./useIsDotOffScreen-DAqXRj28.js";import"./ActiveShapeUtils-DkaIF8Tc.js";import"./useEffectiveDataKey-CfnHfOlZ.js";import"./XAxis-D3zxez8J.js";import"./CartesianAxis-CUkEc8pA.js";import"./tags-1ets24TJ.js";import"./getTicks-DVTZ12z2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CFsgkZps.js";import"./Legend-DphZAXuk.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
