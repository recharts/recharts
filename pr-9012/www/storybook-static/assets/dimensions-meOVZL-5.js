import{u as n,j as e}from"./index-Daye5B6V.js";import{M as o,C as h}from"./blocks-EuyRTeK0.js";import{C as d,W as s}from"./dimensions.stories-INdOofIm.js";import"./iframe-z-N5FoTh.js";import"./preload-helper-Dp1pzeXC.js";import"./index-uluSU5qz.js";import"./index-xznGYiZW.js";import"./index-daAmCX3d.js";import"./ChartSizeDimensions-Dr2RT4k_.js";import"./zIndexSlice-C01ufXbS.js";import"./resolveDefaultProps-Cxar2PrJ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C2bbwy96.js";import"./ComposedChart-dUjbhBHE.js";import"./RechartsWrapper-BMOsw3sA.js";import"./axisSelectors-Bcy7yY99.js";import"./viewport-CJxG_eJ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D7S2SSTY.js";import"./renderedTicksSlice-Db6KQLyb.js";import"./index-MlA4Cygu.js";import"./fillDefinitions-lvOx3vCk.js";import"./CartesianChart-rDCX1P23.js";import"./chartDataContext-DijUh24x.js";import"./CategoricalChart-iXtuf1N1.js";import"./Page-Cj8EiXz7.js";import"./Line-B0uOfhsk.js";import"./once-Cymp7K-m.js";import"./Layer-CIpNfUEi.js";import"./Curve-CsUGq8km.js";import"./types-Cj_bNAEi.js";import"./step-COIDW1W6.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BOsEYKF_.js";import"./useAnimationId-C5dYQlM4.js";import"./dataEntryStyles-BzgRpWJx.js";import"./Label-D0imgaHU.js";import"./Text-QVoGuFaE.js";import"./ZIndexLayer-BO0QbjDj.js";import"./ActivePoints-cNW3_IiF.js";import"./Dot-DQTzBgg2.js";import"./Symbols-BLfSDU5U.js";import"./symbol-CFBz9_fI.js";import"./activeStyles-B6VM__F-.js";import"./ErrorBarContext-DysfarXS.js";import"./SetGraphicalItem-DlkcxE41.js";import"./useIsDotOffScreen-CdUbKNc-.js";import"./ActiveShapeUtils-DMrd_lC8.js";import"./useEffectiveDataKey-XdPiB0hJ.js";import"./XAxis-Cq2fogIG.js";import"./CartesianAxis-D9PeAp4D.js";import"./tags-1ets24TJ.js";import"./getTicks-Cl8N3B9a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DIyuiFSD.js";import"./Legend-CQ7hsfs7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function xe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{xe as default};
