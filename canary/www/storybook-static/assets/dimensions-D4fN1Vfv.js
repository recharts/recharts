import{u as n,j as e}from"./index-Bjdh3XjL.js";import{M as o,C as h}from"./blocks-D6wiTjTT.js";import{C as d,W as s}from"./dimensions.stories-D0xzIRA0.js";import"./iframe-BzgKEwhb.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C_4xm7Mp.js";import"./index-FLxcZdvu.js";import"./index-CmderH_m.js";import"./ChartSizeDimensions-7Pe_QLDk.js";import"./zIndexSlice-CWAGUkAq.js";import"./resolveDefaultProps-CE1_p5bd.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D1ndK_cd.js";import"./ComposedChart-Dux7szts.js";import"./RechartsWrapper-DVJr0j6P.js";import"./axisSelectors-Rszag51z.js";import"./polarAxisSelectors-BHIxFa51.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-NrMlH5KJ.js";import"./renderedTicksSlice-CLT4b79e.js";import"./index-DVvPtIbM.js";import"./fillDefinitions-B96j-4J2.js";import"./CartesianChart-D3CuJ1n9.js";import"./chartDataContext-C8SLl799.js";import"./CategoricalChart-CSSBCepN.js";import"./Page-Cj8EiXz7.js";import"./Line-C4z58TYp.js";import"./getRadiusAndStrokeWidthFromDot-BBg_JKPb.js";import"./Layer-D6M9gH1C.js";import"./Curve-CbxZBeaH.js";import"./types-zcwJZOiV.js";import"./step-ldFD3-jw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CB2saSGJ.js";import"./dataEntryStyles-CG9I44gj.js";import"./Label-CfOV_puI.js";import"./Text-B09C92r2.js";import"./ZIndexLayer-Cx3U76Ry.js";import"./ActivePoints-CdwPfVKk.js";import"./Dot-TtvTI-qO.js";import"./activeStyles-DENN3CJP.js";import"./Symbols-B2BEC6Na.js";import"./symbol-B0m3QoYH.js";import"./ErrorBarContext-JqEUacO_.js";import"./SetGraphicalItem--9vUxmSu.js";import"./ActiveShapeUtils-D-kmlPHy.js";import"./useEffectiveDataKey-D7pMUO0s.js";import"./XAxis-De6FTZ2y.js";import"./CartesianAxis-BPnO_eol.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DcuHJEGT.js";import"./Legend-6_Gi--XC.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
