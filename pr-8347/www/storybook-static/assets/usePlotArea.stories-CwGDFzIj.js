import{R as t}from"./iframe-CFL1Fk_k.js";import{z as a}from"./RechartsWrapper-hBUULpd3.js";import{R as p}from"./zIndexSlice-CKDljKzV.js";import{C as n}from"./ComposedChart-DH7LKnrH.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-SEu_K-Df.js";import{X as l}from"./XAxis-C1xkCw7X.js";import{Y as h}from"./YAxis-Uz8-gB7r.js";import{L as c}from"./Legend-DV2kZwNd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pJMTNBpQ.js";import"./get-CjriyByo.js";import"./axisSelectors-EXuw7N60.js";import"./redux-toolkit.esm-D7zLpPx8.js";import"./index-umABQ3jW.js";import"./index-DYNevy27.js";import"./polarAxisSelectors-D8wCBJqu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-G5N0c8Eh.js";import"./index-DsV4D07u.js";import"./index-D5ZgDqdF.js";import"./renderedTicksSlice-DRmGFd_F.js";import"./index-CkQf8W9S.js";import"./fillDefinitions-CTBzd_r0.js";import"./CartesianChart-BuNe7cZ9.js";import"./chartDataContext-DgwAglyD.js";import"./CategoricalChart-Dbzz1PT7.js";import"./getRadiusAndStrokeWidthFromDot--YIywLIo.js";import"./Layer-B8X62ydZ.js";import"./Curve-Dzvz9fcR.js";import"./types-Dm5MiaO6.js";import"./step-bdsSRhdc.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dx0Jw4_O.js";import"./Label-BrSQqCox.js";import"./Text-tFf-f9ZE.js";import"./ZIndexLayer-BGFxr7P5.js";import"./ActivePoints-RgQRp8pv.js";import"./Dot-DHBJ3ppt.js";import"./activeStyles-BFjvthGj.js";import"./useAnimationId-C0oYzXNE.js";import"./Symbols-D-dFz4bt.js";import"./symbol-Dl68kvaC.js";import"./ErrorBarContext-D28u5R7_.js";import"./SetGraphicalItem-DeWBjRiH.js";import"./ActiveShapeUtils-FNrt3Wim.js";import"./useEffectiveDataKey-CGEhBy_z.js";import"./CartesianAxis-Brq-Yqlg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-Dw8EAe8f.js";import"./uniqBy-CiL90nVr.js";import"./iteratee-g6FGlWKN.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
