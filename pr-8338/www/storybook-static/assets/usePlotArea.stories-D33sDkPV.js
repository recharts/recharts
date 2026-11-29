import{R as t}from"./iframe-DfSnZvuz.js";import{z as a}from"./RechartsWrapper-CJ2HrhZ4.js";import{R as p}from"./zIndexSlice-DurhdZTT.js";import{C as n}from"./ComposedChart-BFs9fa_1.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C-Qrs3iR.js";import{X as l}from"./XAxis-OD8l1KYP.js";import{Y as h}from"./YAxis-DLWMwNMW.js";import{L as c}from"./Legend-BXicRdoM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dvw24XjR.js";import"./get-CjriyByo.js";import"./axisSelectors-D5wubfzI.js";import"./redux-toolkit.esm-BieXJFIZ.js";import"./index-BMXxWAp8.js";import"./index-CzLjO5NR.js";import"./polarAxisSelectors-C0Yk5CNd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Q01JIjvs.js";import"./index-CcJVkiYx.js";import"./index-CGWrVlCd.js";import"./renderedTicksSlice-VvBzwVKH.js";import"./index-B9mWq4io.js";import"./fillDefinitions-X7OEgOmG.js";import"./CartesianChart-DzAxZRQI.js";import"./chartDataContext-C7yJWCEM.js";import"./CategoricalChart-BCsSt40e.js";import"./getRadiusAndStrokeWidthFromDot-_TrPRMVh.js";import"./Layer-B-unh7Kl.js";import"./Curve-BO_C5kan.js";import"./types-Dn5bkPEL.js";import"./step-DVr4hcMm.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dvfl961h.js";import"./Label-3pb1MKpo.js";import"./Text-BE5iEJF9.js";import"./ZIndexLayer-DtkhB6nX.js";import"./ActivePoints-CKTK2rKr.js";import"./Dot-DurokvX_.js";import"./activeStyles-CyR7j75i.js";import"./useAnimationId-7U84hqlj.js";import"./Symbols-CYYvGMRm.js";import"./symbol-5uIg1SL5.js";import"./ErrorBarContext-BhdHzI23.js";import"./SetGraphicalItem-Bhb7bUO5.js";import"./ActiveShapeUtils-D-aCjSw5.js";import"./useEffectiveDataKey-W_yl2y27.js";import"./CartesianAxis-CBlfC8_C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BBJdxyrj.js";import"./uniqBy-WG6Jcx-m.js";import"./iteratee-CokmgVZA.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
