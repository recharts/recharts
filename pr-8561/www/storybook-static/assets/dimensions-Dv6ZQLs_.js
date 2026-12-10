import{u as n,j as e}from"./index-BhE_Dz8J.js";import{M as o,C as h}from"./blocks-DsRNdMex.js";import{C as d,W as s}from"./dimensions.stories-BRlGU6Wg.js";import"./iframe-CPhXR0mw.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Bfd3CYZq.js";import"./index-C_K0GKZD.js";import"./index-DcJjDuiQ.js";import"./ChartSizeDimensions-DkKC_b0l.js";import"./zIndexSlice-rrmPFue3.js";import"./resolveDefaultProps-PtR2TwBj.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ds-cwI2_.js";import"./ComposedChart-DN4blQWO.js";import"./RechartsWrapper-3IxUmF7R.js";import"./axisSelectors-Cvxg0ey0.js";import"./polarAxisSelectors-CavfQdJa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-w2yrw1Ni.js";import"./renderedTicksSlice-BM9HVwKV.js";import"./index-BgS-8WLm.js";import"./fillDefinitions-BhEi-l0F.js";import"./CartesianChart-fpdFf-E-.js";import"./chartDataContext-DYZpCZlP.js";import"./CategoricalChart-BeNh1c6R.js";import"./Page-Cj8EiXz7.js";import"./Line-TpNhhgSR.js";import"./getRadiusAndStrokeWidthFromDot-DXOefdXB.js";import"./Layer-DSLJUWEE.js";import"./Curve-JsbWhbkE.js";import"./types-XeRmsAYa.js";import"./step-CfscYZ0K.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DyCjx2O9.js";import"./dataEntryStyles-Cb6H9GxL.js";import"./Label-4sZexEiB.js";import"./Text-CQw9mgoQ.js";import"./ZIndexLayer-D12AcUij.js";import"./ActivePoints-C0OQCkuE.js";import"./Dot-m_uTbIti.js";import"./activeStyles-Beq8xxyD.js";import"./Symbols-BUvSzFEp.js";import"./symbol-IJEQXDdy.js";import"./ErrorBarContext-hB8hoZ_h.js";import"./SetGraphicalItem-BHdQiHmu.js";import"./ActiveShapeUtils-wRoVsyBH.js";import"./useEffectiveDataKey-Dghn6CIU.js";import"./XAxis-Cn8-lIES.js";import"./CartesianAxis-ool21JhF.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BeN_sqzA.js";import"./Legend-BiwxmGFz.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
