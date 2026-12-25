import{u as n,j as e}from"./index-Cnqmswbq.js";import{M as o,C as h}from"./blocks-CKH2y271.js";import{C as d,W as s}from"./dimensions.stories-5gkN5k7v.js";import"./iframe-C0RgW427.js";import"./preload-helper-Dp1pzeXC.js";import"./index-J38JHZG4.js";import"./index-BEJrFt9k.js";import"./index-DtWG8i4l.js";import"./ChartSizeDimensions-wFJ8FSrc.js";import"./zIndexSlice-CDxFT96B.js";import"./resolveDefaultProps-Bm9EDPrF.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CX7cMtzg.js";import"./ComposedChart-Cd7Gy0-5.js";import"./RechartsWrapper-_XGaZafQ.js";import"./axisSelectors-BPs_fBGM.js";import"./polarAxisSelectors-C8yAfnrv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CaHZ8VSp.js";import"./renderedTicksSlice-BP1heSxi.js";import"./index-9duckaeO.js";import"./fillDefinitions-DNI4gM3d.js";import"./CartesianChart-BSMK4rjf.js";import"./chartDataContext-GTrDyuVZ.js";import"./CategoricalChart-DRp3tvbW.js";import"./Page-Cj8EiXz7.js";import"./Line-4UH2iqHJ.js";import"./useIsDotOffScreen-DoBAHQ3_.js";import"./dataEntryStyles-DFlupJa-.js";import"./Label-q7zZakHd.js";import"./Text-B9VEHgzO.js";import"./ZIndexLayer-GycduJBq.js";import"./Layer-CMaqN6uA.js";import"./Curve-D-QKRAyl.js";import"./types-2epqA8Gf.js";import"./step-BtH6EWzr.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BXEBwY9z.js";import"./ActivePoints-DCXE1CY9.js";import"./Dot-4c3k0KJ5.js";import"./Symbols-DXIUVT2i.js";import"./symbol-CemGHbzk.js";import"./activeStyles-DtBJDYEF.js";import"./ErrorBarContext-90NCsIn-.js";import"./SetGraphicalItem-DilKp3fX.js";import"./ActiveShapeUtils-CB2Yi_0P.js";import"./useEffectiveDataKey-6UU6eLtC.js";import"./XAxis-HeWl-utb.js";import"./CartesianAxis-DODlcWXy.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-zVZFXc0c.js";import"./Legend-BWvsa8X_.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
