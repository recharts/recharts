import{R as e}from"./iframe-B0vB2GFr.js";import{R as i}from"./zIndexSlice-8LVCbFld.js";import{C as n}from"./ComposedChart-BgWQqNRF.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DcmIV-J_.js";import{X as s}from"./XAxis-BaF5Yvee.js";import{Y as c}from"./YAxis-D4Y-01BW.js";import{L as d}from"./Line-XqeX0g8z.js";import{R as g}from"./ReferenceLine-lhuHSfGD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVy6H5Mt.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C4TS4EUA.js";import"./index-BpTV6Z6e.js";import"./index-B-gE_MHi.js";import"./RechartsWrapper-D1pwYSxC.js";import"./axisSelectors-Bx73eD81.js";import"./polarAxisSelectors-xYgq6_b8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CCAJ90hN.js";import"./index-C-hg7tso.js";import"./renderedTicksSlice-B1acdyka.js";import"./index-CS3JiSPA.js";import"./fillDefinitions-DFB8gCl-.js";import"./CartesianChart-C7lOCfkD.js";import"./chartDataContext-DMfgXr4D.js";import"./CategoricalChart-C8vDCul_.js";import"./CartesianAxis-D_P_kF_d.js";import"./tags-1ets24TJ.js";import"./Layer-EI-c3BN7.js";import"./Text-BJPWTulq.js";import"./ZIndexLayer-Dwo66ks6.js";import"./Label-Y7ntQSZI.js";import"./types-f5CHZZse.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-B6uB1pSX.js";import"./step-D8zVBPrS.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-D8HdMfk2.js";import"./useAnimationId-CDFZrKwl.js";import"./dataEntryStyles-ArRJ0hqR.js";import"./ActivePoints-BDbv6h-5.js";import"./Dot-G8z0diYH.js";import"./Symbols-BxpefH4i.js";import"./symbol-BaVgvfVY.js";import"./activeStyles-CZHp5ANF.js";import"./ErrorBarContext-CLtQNq9r.js";import"./SetGraphicalItem-Ctw_26P0.js";import"./useIsDotOffScreen-DiaH4ay3.js";import"./ActiveShapeUtils-I0cOe8uZ.js";import"./useEffectiveDataKey-CZ60B-aK.js";import"./CartesianScaleHelper-C9Oze4oB.js";const fe={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},he=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,he as __namedExportsOrder,fe as default};
