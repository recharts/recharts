import{u as n,j as e}from"./index-Cc66_Xvy.js";import{M as o,C as h}from"./blocks-sNh1BVVt.js";import{C as d,W as s}from"./dimensions.stories-DlITVpNP.js";import"./iframe-CtKDf9gk.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C1QX9NCG.js";import"./index-Cw_nk4pS.js";import"./index-DvAZ-0xk.js";import"./ChartSizeDimensions-CJfEAFQu.js";import"./zIndexSlice-Dc910ahe.js";import"./resolveDefaultProps-Bxi_Erl9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BwCOsLkU.js";import"./ComposedChart-C2FPNekg.js";import"./RechartsWrapper-DHFI_VpD.js";import"./axisSelectors-r6whePwW.js";import"./polarAxisSelectors-DtdUqSXJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dg-WEc2u.js";import"./renderedTicksSlice-AUUKkw4k.js";import"./index-CPlbUzZW.js";import"./fillDefinitions-XtS08d0f.js";import"./CartesianChart-B-rI_RQh.js";import"./chartDataContext-BlWMGBQe.js";import"./CategoricalChart-Br1XjfS4.js";import"./Page-Cj8EiXz7.js";import"./Line-CRCIOZ9c.js";import"./once-Cymp7K-m.js";import"./Layer-CC40YXS2.js";import"./Curve-_h9D1-JW.js";import"./types-BOFysFyM.js";import"./step-BVOZg_97.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-B2Zc8Co8.js";import"./useAnimationId-aUZ3vA87.js";import"./dataEntryStyles-COd-jwJM.js";import"./Label-DNlEYC3d.js";import"./Text-CmZn3p4y.js";import"./ZIndexLayer-DeL8uJDd.js";import"./ActivePoints-BBbgFMMY.js";import"./Dot-DUvk4AsF.js";import"./Symbols-CydEQ2wF.js";import"./symbol-exh0EjHV.js";import"./activeStyles-p66YbNbd.js";import"./ErrorBarContext-533rci1Z.js";import"./SetGraphicalItem-fwPUAd15.js";import"./useIsDotOffScreen-V6mJKqRq.js";import"./ActiveShapeUtils-CsLqfc8w.js";import"./useEffectiveDataKey-Crdl2isZ.js";import"./XAxis-DGBgS73Z.js";import"./CartesianAxis-Csgn11wr.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-w4bVpzG-.js";import"./Legend-Cr7qKDSP.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
