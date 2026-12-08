import{u as n,j as e}from"./index-BlzxdHlG.js";import{M as o,C as h}from"./blocks-BN9Igr0x.js";import{C as d,W as s}from"./dimensions.stories-a8wHKl0J.js";import"./iframe-DGesmhLi.js";import"./preload-helper-Dp1pzeXC.js";import"./index-hY8pduU5.js";import"./index-CEMfRbsx.js";import"./index-CpWqBKqt.js";import"./ChartSizeDimensions-DZe0bXuK.js";import"./zIndexSlice-WuNjvjek.js";import"./resolveDefaultProps-CEKtfOWH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhIt5nlR.js";import"./ComposedChart-BPncvIAe.js";import"./RechartsWrapper-C0jc85JR.js";import"./axisSelectors-CEpT93IM.js";import"./polarAxisSelectors-Dt-jj8ap.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bvmqcy9P.js";import"./index-CwRH-X28.js";import"./renderedTicksSlice-wvRQJYtr.js";import"./index-DpNCySaW.js";import"./fillDefinitions-CE5IcQMI.js";import"./CartesianChart-Y_f8yENe.js";import"./chartDataContext-DOrZuxrk.js";import"./CategoricalChart-nY6bCqlS.js";import"./Page-Cj8EiXz7.js";import"./Line-BK0IEXvY.js";import"./getRadiusAndStrokeWidthFromDot-mTuaDtHz.js";import"./Layer-CPYZrzD6.js";import"./Curve-JUMG91ut.js";import"./types-jZYkQkaf.js";import"./step-Cu4ohVzv.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CVroMSoJ.js";import"./dataEntryStyles-rTX-_Dkp.js";import"./Label-LoCymn4l.js";import"./Text-BT8urEin.js";import"./ZIndexLayer-DomeMTFM.js";import"./ActivePoints-BaaJvc47.js";import"./Dot-B6xgGl_I.js";import"./activeStyles-B6Nt-Y1f.js";import"./useAnimationId-DHsBjQAD.js";import"./Symbols-B0oWqiWv.js";import"./symbol-CBox61pO.js";import"./ErrorBarContext-B_oOI55X.js";import"./SetGraphicalItem-e65eUKz6.js";import"./ActiveShapeUtils-AFOwwj6S.js";import"./useEffectiveDataKey-B2XIFEPP.js";import"./XAxis-ks4DrKgB.js";import"./CartesianAxis-CPAn6YxS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DyAEooqe.js";import"./Legend-BjrjY_Y2.js";import"./getUniqPayload-BZEtILgr.js";import"./uniqBy-BibiG6RX.js";import"./iteratee-BfokSBjM.js";import"./isArguments-CIy8WeK-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
