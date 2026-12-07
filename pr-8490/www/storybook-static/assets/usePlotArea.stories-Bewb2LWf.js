import{R as t}from"./iframe-DV7-KJSx.js";import{x as a}from"./RechartsWrapper-B_NxzQRx.js";import{R as p}from"./zIndexSlice-BX-FNFKo.js";import{C as n}from"./ComposedChart-ualIQLuo.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CApTR9wR.js";import{X as l}from"./XAxis-CWg10vwF.js";import{Y as h}from"./YAxis-CaW_QLvv.js";import{L as c}from"./Legend-DPAyAkMB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9KwF8z6.js";import"./get-cmkoey9f.js";import"./axisSelectors-D6iD5DXq.js";import"./redux-toolkit.esm-CTvN3wE2.js";import"./index-plkk5vgN.js";import"./index-DhnASElW.js";import"./polarAxisSelectors-rRjvEIYq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dk7V-rFc.js";import"./index-DtVVjHqx.js";import"./index-BOJpi634.js";import"./renderedTicksSlice-DNVUfpXw.js";import"./index-C7d3wQaH.js";import"./fillDefinitions-CKTX8Tg1.js";import"./CartesianChart-B-A2zarN.js";import"./chartDataContext-CWZz3HuY.js";import"./CategoricalChart-BS2Sd1SW.js";import"./getRadiusAndStrokeWidthFromDot-Dy_APaZE.js";import"./Layer-WnYy3uL7.js";import"./Curve-BTdYZY5e.js";import"./types-B40HeHlZ.js";import"./step-CFKiNRYt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-lC40LMy4.js";import"./dataEntryStyles-S7Caorka.js";import"./Label-B9gyEyJe.js";import"./Text-DE_W-Fa1.js";import"./ZIndexLayer-BHa7X-10.js";import"./ActivePoints-JZYnSVcK.js";import"./Dot-BbTJ-Ckj.js";import"./activeStyles-C-aYWAFP.js";import"./useAnimationId-BJnVgzhV.js";import"./Symbols--PLDsx3C.js";import"./symbol-Clm1PgNH.js";import"./ErrorBarContext-D75ubHHR.js";import"./SetGraphicalItem-B50L_B__.js";import"./ActiveShapeUtils-BostS4sA.js";import"./useEffectiveDataKey-DNc5fRdV.js";import"./CartesianAxis-DJMFNrOM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CoFXUqrN.js";import"./uniqBy-BLirxoNh.js";import"./iteratee-Db5Ik611.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
