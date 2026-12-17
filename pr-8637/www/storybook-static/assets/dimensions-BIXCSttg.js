import{u as n,j as e}from"./index-Cdrk8qwC.js";import{M as o,C as h}from"./blocks-DfxRk5sf.js";import{C as d,W as s}from"./dimensions.stories-DKuoi7DU.js";import"./iframe-C_ZUne4V.js";import"./preload-helper-Dp1pzeXC.js";import"./index-a0zwYhLC.js";import"./index--p-T6IM2.js";import"./index-COJ8zEZY.js";import"./ChartSizeDimensions-DXBoFg6t.js";import"./zIndexSlice-ByAxs1Yb.js";import"./resolveDefaultProps-BRFHphrT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVtzO5Sm.js";import"./ComposedChart-CEuTKruJ.js";import"./RechartsWrapper-C7Q7BuWb.js";import"./axisSelectors-CNgyiH1g.js";import"./polarAxisSelectors-BRku_jks.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CocGB4Zy.js";import"./renderedTicksSlice-BHG_3LuD.js";import"./index-CDhpWuVq.js";import"./fillDefinitions-qnoIK05q.js";import"./CartesianChart-D8Cu5wcr.js";import"./chartDataContext-BP29Nc8l.js";import"./CategoricalChart-XpZF_hg5.js";import"./Page-Cj8EiXz7.js";import"./Line-U3avtz27.js";import"./getMaxDotSize-l27KwiuR.js";import"./dataEntryStyles-JN573F-v.js";import"./Label-DABxAoYM.js";import"./Text-DGJQ_Huo.js";import"./ZIndexLayer-BB9Eb-qs.js";import"./Layer-qUe5c4Pw.js";import"./Curve-GXhok_Ac.js";import"./types-C8emQewL.js";import"./step-D16a3x70.js";import"./path-BBMZd4YL.js";import"./useAnimationId-8B_SvI0K.js";import"./ActivePoints-BdKpsxMs.js";import"./Dot-BQPzYhWr.js";import"./Symbols-CtgLBLpj.js";import"./symbol-8THK6fzq.js";import"./activeStyles-9gEEK7mz.js";import"./ErrorBarContext-DsVssA69.js";import"./SetGraphicalItem-DMQfeoRH.js";import"./ActiveShapeUtils-C6Hg8XVC.js";import"./useEffectiveDataKey-BAw5iZDT.js";import"./XAxis-KYJyRJ9V.js";import"./CartesianAxis-dXL7UU3D.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-COvp4J-4.js";import"./Legend-kjlJEB9q.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
