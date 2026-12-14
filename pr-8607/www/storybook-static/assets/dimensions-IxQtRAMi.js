import{u as n,j as e}from"./index-BJ8cqyAj.js";import{M as o,C as h}from"./blocks-BQoXdIvM.js";import{C as d,W as s}from"./dimensions.stories-UQtWM3il.js";import"./iframe-CnhN_5Xg.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BESi7sOk.js";import"./index-2mTxyYSm.js";import"./index-CiNjHGtd.js";import"./ChartSizeDimensions-B-ipONXW.js";import"./zIndexSlice-BsKkINyr.js";import"./resolveDefaultProps-DWkWozCC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B31zEYFx.js";import"./ComposedChart-B5jj9cTf.js";import"./RechartsWrapper-xPu1lHPj.js";import"./axisSelectors-ButnN98w.js";import"./polarAxisSelectors-BRZWh1xf.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQjZQXDD.js";import"./renderedTicksSlice-CuI8xRq-.js";import"./index-pYqBHdqJ.js";import"./fillDefinitions-4IrlDpVJ.js";import"./CartesianChart-DAT6WwVc.js";import"./chartDataContext-Brp59_M1.js";import"./CategoricalChart-DWYEOFVU.js";import"./Page-Cj8EiXz7.js";import"./Line-CTdi0X3y.js";import"./getRadiusAndStrokeWidthFromDot-CqZjmW-5.js";import"./Layer-C7EuXWXQ.js";import"./Curve-DHqPinXs.js";import"./types-BKpH7ibE.js";import"./step-DYoO2tAu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-3lcmebvr.js";import"./dataEntryStyles-CTkbgciJ.js";import"./Label-DrGot7gW.js";import"./Text-D-lYkozA.js";import"./ZIndexLayer-BYJMKNHu.js";import"./ActivePoints-DEFsRJA1.js";import"./Dot-DAEtnOHq.js";import"./activeStyles-DTUC_KKJ.js";import"./Symbols-BIn4JGNQ.js";import"./symbol-BwO-c_fw.js";import"./ErrorBarContext-C9horUEP.js";import"./SetGraphicalItem-KPW2_YVO.js";import"./ActiveShapeUtils-C6-x9pdd.js";import"./useEffectiveDataKey-Cl1nu732.js";import"./XAxis-C-IcCnKd.js";import"./CartesianAxis-De9k5y3C.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-5934SOey.js";import"./Legend-DfaDY7Hg.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
