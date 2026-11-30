import{R as t}from"./iframe-BEvvgW77.js";import{z as a}from"./RechartsWrapper-DD1Un3lm.js";import{R as p}from"./zIndexSlice-C7DadGjn.js";import{C as n}from"./ComposedChart-CuvHFAPN.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CY2PFNuB.js";import{X as l}from"./XAxis-HZzVxfoX.js";import{Y as h}from"./YAxis-CeTM1DzN.js";import{L as c}from"./Legend-DkvMsJQv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GJAS_6lV.js";import"./get-CjriyByo.js";import"./axisSelectors-y3MwpLwA.js";import"./redux-toolkit.esm-BClGuuwJ.js";import"./index-DO96BVV9.js";import"./index-BJpzC8Ql.js";import"./polarAxisSelectors-COoCAs89.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vwmZnifg.js";import"./index-CwhWBEZx.js";import"./index-5Yw0zaPq.js";import"./renderedTicksSlice-YvEDv1OQ.js";import"./index-CIVU0P08.js";import"./fillDefinitions-CUgJClzH.js";import"./CartesianChart-DzTcOtgV.js";import"./chartDataContext-DEyqtYhC.js";import"./CategoricalChart-CPSZi1o4.js";import"./getRadiusAndStrokeWidthFromDot-B216TZO3.js";import"./Layer-BMvuTKBf.js";import"./Curve-BX-_E85U.js";import"./types-BJGsOevm.js";import"./step-Cvn-97Az.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BxOgVJxF.js";import"./dataEntryStyles-FOLRUB_1.js";import"./Label-CSayUAcR.js";import"./Text-BD-3gfAx.js";import"./ZIndexLayer-NLzQr2jY.js";import"./ActivePoints-DBwTyqIf.js";import"./Dot-BYoIbX10.js";import"./activeStyles-CmeOjfp6.js";import"./useAnimationId-qKZc1l-V.js";import"./Symbols-0KjMUvbw.js";import"./symbol-Cz9g06jV.js";import"./ErrorBarContext-BcWZYT20.js";import"./SetGraphicalItem-C-OxU9Zn.js";import"./ActiveShapeUtils-B7MT0h-b.js";import"./useEffectiveDataKey-C7L66YM4.js";import"./CartesianAxis-CZ0nu7PW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-q3_1OYB5.js";import"./uniqBy-B-pV2tJf.js";import"./iteratee-CQc4Whex.js";import"./isArguments-yB-y1yaH.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
