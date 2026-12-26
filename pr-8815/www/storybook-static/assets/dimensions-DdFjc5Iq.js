import{u as n,j as e}from"./index-BP6SCnuL.js";import{M as o,C as h}from"./blocks-UTncFBDc.js";import{C as d,W as s}from"./dimensions.stories-ChgD4Xeo.js";import"./iframe-yAMwKFAL.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DbK1kh0x.js";import"./index-2o_a8RvH.js";import"./index-4cNXvez4.js";import"./ChartSizeDimensions-DIGU2320.js";import"./zIndexSlice-0O1khizf.js";import"./resolveDefaultProps-BsQDtgdr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-S-JQ95vU.js";import"./ComposedChart-DQHHJrNA.js";import"./RechartsWrapper-BqBODq4w.js";import"./axisSelectors-B-ucrrh5.js";import"./polarAxisSelectors-sTuksrXG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Caj-8mkI.js";import"./renderedTicksSlice-6prZkBPI.js";import"./index-BQwGApNX.js";import"./fillDefinitions-BdeChNG4.js";import"./CartesianChart-BOonDnhg.js";import"./chartDataContext-CNF4Rmtv.js";import"./CategoricalChart-C5LYTVub.js";import"./Page-Cj8EiXz7.js";import"./Line-C-lxh6NG.js";import"./once-Cymp7K-m.js";import"./Layer-DlB3ubue.js";import"./Curve-BqPByBma.js";import"./types-D2ICZOA2.js";import"./step-BvkVbMTb.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-v0bt0Zqb.js";import"./useAnimationId-DkqtBH4C.js";import"./dataEntryStyles-C9gy5_-S.js";import"./Label-Dvm2sYkh.js";import"./Text-JqCGxyFX.js";import"./ZIndexLayer-Cw5UDhAM.js";import"./ActivePoints-DPErRhL3.js";import"./Dot-FbUbr8hw.js";import"./Symbols-D_4P5wSJ.js";import"./symbol-B88LoLOR.js";import"./activeStyles-BK2toEUx.js";import"./ErrorBarContext-BNA2tIdv.js";import"./SetGraphicalItem-DDTA3TVP.js";import"./useIsDotOffScreen-DY5iDyDE.js";import"./ActiveShapeUtils-Bk5ckile.js";import"./useEffectiveDataKey-DiJU7Xc-.js";import"./XAxis-C7fIxb3S.js";import"./CartesianAxis-Dwv4Knue.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BySvucSa.js";import"./Legend-QG0BMDNR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
