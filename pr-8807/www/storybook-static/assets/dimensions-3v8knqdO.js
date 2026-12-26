import{u as n,j as e}from"./index-BkVxJ3Ki.js";import{M as o,C as h}from"./blocks-DyvThPGE.js";import{C as d,W as s}from"./dimensions.stories-D5-Adhgn.js";import"./iframe-DPQ5UBaw.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CO5jiiMp.js";import"./index-CqO1eV2R.js";import"./index-Ca7flNpj.js";import"./ChartSizeDimensions-BZGXFz7c.js";import"./zIndexSlice-DXCU_Fn3.js";import"./resolveDefaultProps-CVX6tSIP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DWEqvRBW.js";import"./ComposedChart-BNyADgYJ.js";import"./RechartsWrapper-CzCS7Yar.js";import"./axisSelectors-CX0fNggw.js";import"./polarAxisSelectors-D5Puj_mL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-vBNHdrgG.js";import"./renderedTicksSlice-DQnYPt9i.js";import"./index-3WrUrVsC.js";import"./fillDefinitions-DVQjpH28.js";import"./CartesianChart-BjQoDz29.js";import"./chartDataContext-B7Y5R9Km.js";import"./CategoricalChart-C9_7eLkd.js";import"./Page-Cj8EiXz7.js";import"./Line-BcYSlDtU.js";import"./once-Cymp7K-m.js";import"./Layer-BlfzndS4.js";import"./Curve-B8LPUIyf.js";import"./types-ULSKGxF_.js";import"./step-2SblPhZ-.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BCiP9tmH.js";import"./useAnimationId-MG0dWfhn.js";import"./dataEntryStyles-CtMjbwbT.js";import"./Label-B4wA1PLO.js";import"./Text-D3_qv3pN.js";import"./ZIndexLayer-8dw-uoz-.js";import"./ActivePoints-ClkDGegY.js";import"./Dot-CHLkp0Qf.js";import"./Symbols-DRob8xUD.js";import"./symbol-D7ICz3LP.js";import"./activeStyles-BF5tCKzr.js";import"./ErrorBarContext-D6Sy0V8G.js";import"./SetGraphicalItem-jL-IIJjM.js";import"./useIsDotOffScreen-Bd5jZSph.js";import"./ActiveShapeUtils-qmj-rC6u.js";import"./useEffectiveDataKey-DXEV7-R-.js";import"./XAxis-7j6Laq7S.js";import"./CartesianAxis-BS7OnLnr.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-C-tDQwHV.js";import"./Legend-DWRgK3WS.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
