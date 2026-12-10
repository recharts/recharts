import{R as e}from"./iframe-DEas6fpS.js";import{R as i}from"./zIndexSlice-MWESn9F9.js";import{C as n}from"./ComposedChart-DIa4SVq8.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DEXm4m4T.js";import{X as s}from"./XAxis-xQGCAZMi.js";import{Y as c}from"./YAxis-CpP_0VCQ.js";import{L as d}from"./Line-BRCYlnSd.js";import{R as g}from"./ReferenceLine-DqaUCx_H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-F8NpnDfT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CLvJL74a.js";import"./index-BLOJjINQ.js";import"./index-CRUbp58Y.js";import"./RechartsWrapper-JMLvsWU7.js";import"./axisSelectors-NbZ0EkNE.js";import"./polarAxisSelectors-BgFespJI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6GwJ24H.js";import"./index-8YEN9l83.js";import"./renderedTicksSlice-DEEW7Ay9.js";import"./index-BcSQZI0w.js";import"./fillDefinitions-DtE_sLjz.js";import"./CartesianChart-Bj8A3B_5.js";import"./chartDataContext-DXdFnmu9.js";import"./CategoricalChart-DOA4oiwv.js";import"./CartesianAxis-BiopOSfW.js";import"./tags-1ets24TJ.js";import"./Layer-CSqO-U2P.js";import"./Text-BeNLb5cx.js";import"./ZIndexLayer-ndpfW6su.js";import"./Label-CH3KyuvF.js";import"./types-BYe0rVIi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C6zsxAyz.js";import"./Curve-DDMZ7kik.js";import"./step-3CULmV0h.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BAJiujkJ.js";import"./dataEntryStyles-E0swztJE.js";import"./ActivePoints-DHif6F6Q.js";import"./Dot-0GNSiwda.js";import"./activeStyles-yW4FInR4.js";import"./Symbols-Gur_Howp.js";import"./symbol-C5vU9y1j.js";import"./ErrorBarContext-OQb7SVK3.js";import"./SetGraphicalItem-BLCQsxdG.js";import"./ActiveShapeUtils-BA4f5oTZ.js";import"./useEffectiveDataKey-9KXZzITw.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
