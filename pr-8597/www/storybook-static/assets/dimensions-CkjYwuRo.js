import{u as n,j as e}from"./index-BL880U6G.js";import{M as o,C as h}from"./blocks-DnmrqCl2.js";import{C as d,W as s}from"./dimensions.stories-D-_F-SRc.js";import"./iframe-Coh2daSF.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CaEEjYO8.js";import"./index-BU-uV1-i.js";import"./index-D5ZLIUCc.js";import"./ChartSizeDimensions-D0I4liPl.js";import"./zIndexSlice-CTLgbOx6.js";import"./resolveDefaultProps-CNkz4q-Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B4f-Bf_D.js";import"./ComposedChart-Dsfz1IlF.js";import"./RechartsWrapper--R8UUSkf.js";import"./axisSelectors-CcSSoEnm.js";import"./polarAxisSelectors-C-PPvHM4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-ChPDgilY.js";import"./renderedTicksSlice-DB3aPB9s.js";import"./index-BE1XMJXq.js";import"./fillDefinitions-B4BnHVAu.js";import"./CartesianChart-_9LUC2wB.js";import"./chartDataContext-X4s7SDTi.js";import"./CategoricalChart-C04tMoOL.js";import"./Page-Cj8EiXz7.js";import"./Line-lrs9zyNY.js";import"./getRadiusAndStrokeWidthFromDot-BlbbG9LI.js";import"./Layer-BbW8LBgd.js";import"./Curve-4zTV4yUo.js";import"./types-C0CyjA0L.js";import"./step-BwB6tEEq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B3rBQwEv.js";import"./dataEntryStyles-B_JgB1d8.js";import"./Label-CYnOQcQw.js";import"./Text-C6Yz5blP.js";import"./ZIndexLayer-J7jvdPQ_.js";import"./ActivePoints-DU6jHj-3.js";import"./Dot-BuAMXy92.js";import"./activeStyles-PRuRk4Ir.js";import"./Symbols-BLrxLbQj.js";import"./symbol-o4Ndfbwm.js";import"./ErrorBarContext-Obldb5fG.js";import"./SetGraphicalItem-k9H-cwHX.js";import"./ActiveShapeUtils-j5a4dvfO.js";import"./useEffectiveDataKey-BgEBuEvt.js";import"./XAxis-CKiMWaea.js";import"./CartesianAxis-B1L2lcsS.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Db2hBpla.js";import"./Legend-g3MtZX3J.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
