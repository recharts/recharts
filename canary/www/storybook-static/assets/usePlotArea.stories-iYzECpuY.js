import{R as t}from"./iframe-DTfEeFto.js";import{E as a}from"./RechartsWrapper-DYxjjx4V.js";import{R as p}from"./zIndexSlice-Cg58obLu.js";import{C as n}from"./ComposedChart-C7mYLKOG.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BYqhErMM.js";import{X as l}from"./XAxis-Cgg5d0C5.js";import{Y as h}from"./YAxis-C2Nmyrdm.js";import{L as c}from"./Legend-L6ifoWod.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQy8XUn1.js";import"./get-DkFe6FfX.js";import"./axisSelectors-9xBTEbUf.js";import"./redux-toolkit.esm-CT0s6WDP.js";import"./index-CUNUsLQT.js";import"./index-gcdgHaA2.js";import"./viewport-O-ppI94m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BgS77ON4.js";import"./index-Be0hkgwO.js";import"./renderedTicksSlice-DWNqa6FP.js";import"./index-BGMOGEBk.js";import"./fillDefinitions-DMeigv86.js";import"./CartesianChart-CRda_dbL.js";import"./chartDataContext-CNX-5YIi.js";import"./CategoricalChart-nQRLx7mo.js";import"./once-Cymp7K-m.js";import"./Layer-Bqy9erto.js";import"./Curve-BBnenkL0.js";import"./types-BlJhfur3.js";import"./step-Cppt8peE.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CbmQW6bh.js";import"./useAnimationId-fW3QnV2t.js";import"./dataEntryStyles-DGL1kSzA.js";import"./Label-BE9uO_KR.js";import"./Text-BbWp-Dz1.js";import"./ZIndexLayer-DxZJWm-z.js";import"./ActivePoints-CSYsQAt0.js";import"./Dot-B8R0u8bv.js";import"./Symbols-JPxVz4xq.js";import"./symbol-BerARNV5.js";import"./activeStyles-BpODipD5.js";import"./ErrorBarContext-D-YfKugZ.js";import"./SetGraphicalItem-Nd5hWh7W.js";import"./useIsDotOffScreen-DBzrcjho.js";import"./ActiveShapeUtils-lWO2HS4V.js";import"./useEffectiveDataKey-CPvKL9u8.js";import"./CartesianAxis-BhxLPPuz.js";import"./tags-1ets24TJ.js";import"./getTicks-TNNrF0sa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
