import{R as e}from"./iframe-DaBEbw1_.js";import{R as i}from"./zIndexSlice-bzVwIklu.js";import{C as n}from"./ComposedChart-BhLtmUPl.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D3yoIOtq.js";import{X as s}from"./XAxis-6v1qINx9.js";import{Y as c}from"./YAxis-Dn_2ZDVk.js";import{L as d}from"./Line-D7ubBwsw.js";import{R as g}from"./ReferenceLine-BCQ_OhAh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bgd2AX0L.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-n4d9Uqsd.js";import"./index-BiZmm2Y1.js";import"./index-f2BJzloM.js";import"./RechartsWrapper-sYeYUXo2.js";import"./axisSelectors-B1JXGpvH.js";import"./polarAxisSelectors-DaJNCWAd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C39LI1jw.js";import"./index-a5ebXy6N.js";import"./renderedTicksSlice-Cvnb3WRT.js";import"./index-DnVI1-I9.js";import"./fillDefinitions-DIxZ55D5.js";import"./CartesianChart-BV8KwHLT.js";import"./chartDataContext-X-DlcazK.js";import"./CategoricalChart-C2SffQYK.js";import"./CartesianAxis-7mVfU_WG.js";import"./tags-1ets24TJ.js";import"./Layer-RDFSuYCX.js";import"./Text-CQH0Ck60.js";import"./ZIndexLayer-CAfVkCXZ.js";import"./Label-CMuqwkr9.js";import"./types-DxdfV9KU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Cu0vNlhC.js";import"./Curve-C_xw9hC9.js";import"./step-NiqIamx1.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DY94fO1i.js";import"./dataEntryStyles-CIMpQ1Us.js";import"./ActivePoints-BFdXJlEP.js";import"./Dot-1cF6Bx9d.js";import"./activeStyles-x7tEhHcQ.js";import"./Symbols-D8JvqGl0.js";import"./symbol-DMJMCF9K.js";import"./ErrorBarContext-Bq_oLi21.js";import"./SetGraphicalItem-C-Ktphp1.js";import"./ActiveShapeUtils-Da_8nJGI.js";import"./useEffectiveDataKey-BSKASNcL.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
