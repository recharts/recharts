import{u as n,j as e}from"./index-Bs3v297b.js";import{M as o,C as h}from"./blocks-DLooZVej.js";import{C as d,W as s}from"./dimensions.stories-DvWgBoKd.js";import"./iframe-DuGtMXo8.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DRPugDud.js";import"./index-D0pVnLPm.js";import"./index-Bo72gMnF.js";import"./ChartSizeDimensions-BpPrOdTS.js";import"./zIndexSlice-7YlMwvJ_.js";import"./resolveDefaultProps-Bc9ZY2UG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-27tDgvDs.js";import"./ComposedChart-Dl8Aculc.js";import"./RechartsWrapper-BJBUEv6C.js";import"./axisSelectors-EvKyCabM.js";import"./polarAxisSelectors-_2f1joXy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DLeuxAqO.js";import"./renderedTicksSlice-CY4mB3sa.js";import"./index-Dl9HgCjp.js";import"./fillDefinitions-BQ5RDFc9.js";import"./CartesianChart-CwuBP1_E.js";import"./chartDataContext-COiWtvxX.js";import"./CategoricalChart-D_2iADmF.js";import"./Page-Cj8EiXz7.js";import"./Line-xAI0Ij0q.js";import"./useIsDotOffScreen-LoAIFQGy.js";import"./dataEntryStyles-i_TLo9ST.js";import"./Label-DFYFvgCA.js";import"./Text-Cx-gqgg0.js";import"./ZIndexLayer-D_u4lgi8.js";import"./Layer-Bc4rQnea.js";import"./Curve-BRfEAaRI.js";import"./types-B2WQ77Fl.js";import"./step-ByUCruET.js";import"./path-BBMZd4YL.js";import"./useAnimationId-lnGfYU21.js";import"./ActivePoints-D7H6U2N7.js";import"./Dot-BuHKRqKT.js";import"./Symbols-DcQq37iA.js";import"./symbol-E3fprlUo.js";import"./activeStyles-BhY1i0AX.js";import"./ErrorBarContext-cwLCBHom.js";import"./SetGraphicalItem-8nGItig0.js";import"./ActiveShapeUtils-lB23GbPH.js";import"./useEffectiveDataKey-DUbqpPFJ.js";import"./XAxis-DgezNN4C.js";import"./CartesianAxis-B0ausRGB.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BJvltq4_.js";import"./Legend-CZeHyKZ7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
