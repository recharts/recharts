import{u as n,j as e}from"./index-BIT-MUIz.js";import{M as o,C as h}from"./blocks-Ms0ijLDt.js";import{C as d,W as s}from"./dimensions.stories-BTkyNoUb.js";import"./iframe-D8-NoLfA.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CKP0M0WH.js";import"./index-BMEe_Jbl.js";import"./index-Dd1ew0UR.js";import"./ChartSizeDimensions-BABfmsm6.js";import"./zIndexSlice-D4UYHgTK.js";import"./resolveDefaultProps-BPQNM_lT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bh6FWz6K.js";import"./ComposedChart-CFBD4ikw.js";import"./RechartsWrapper-t6vWDGyW.js";import"./axisSelectors-v64iLs1f.js";import"./polarAxisSelectors-Bz-ZjeEH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSH26sAu.js";import"./renderedTicksSlice-DykF-zBD.js";import"./index-JGaH97ss.js";import"./fillDefinitions-EJ1t1JN2.js";import"./CartesianChart-BmbO6eiD.js";import"./chartDataContext-TZ7X9j7T.js";import"./CategoricalChart-D_EBsSjI.js";import"./Page-Cj8EiXz7.js";import"./Line-gt5mKtTD.js";import"./getRadiusAndStrokeWidthFromDot-C3x3a5Zw.js";import"./Layer-DlLwf0vl.js";import"./Curve-I3DfLCQs.js";import"./types-DdtgXTNE.js";import"./step-CCgac1TN.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Cs7BJOBV.js";import"./dataEntryStyles-D7gcyEx8.js";import"./Label-GSNzgST3.js";import"./Text-Bot-ypy3.js";import"./ZIndexLayer-C2cgjmhu.js";import"./ActivePoints-LivapC9j.js";import"./Dot-DWR36qY_.js";import"./activeStyles-BymAE98Y.js";import"./Symbols-T84HC9R2.js";import"./symbol-CIj8Ws36.js";import"./ErrorBarContext-DtThOKDI.js";import"./SetGraphicalItem-BaBdCUUX.js";import"./ActiveShapeUtils-Bgzg-bZl.js";import"./useEffectiveDataKey-pBdSpckq.js";import"./XAxis-B5nJnFsU.js";import"./CartesianAxis-CxAQQbqB.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-6JxQn51X.js";import"./Legend-DiLp5XBo.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
