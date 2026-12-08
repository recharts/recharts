import{R as e}from"./iframe-BY-iREL8.js";import{R as i}from"./zIndexSlice-DWJwVw3x.js";import{C as n}from"./ComposedChart-_W1BRvXr.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DjfzNARn.js";import{X as s}from"./XAxis-Bznp-rOV.js";import{Y as c}from"./YAxis-D0Q18cXE.js";import{L as d}from"./Line-Xe3Z3ZWE.js";import{R as g}from"./ReferenceLine-DNs5m3Id.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_v_fIZB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DsWzmxjJ.js";import"./index-D1TVccWr.js";import"./index-BwxvpEs-.js";import"./RechartsWrapper-CVSSc6go.js";import"./axisSelectors-DKxacYqX.js";import"./polarAxisSelectors-it8dXnl7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ChUVg4ZN.js";import"./index-Bs7uQamf.js";import"./index-lkmwGu-q.js";import"./renderedTicksSlice-xitdyvdR.js";import"./index-DCLVyw2F.js";import"./fillDefinitions-WNOz3HcK.js";import"./CartesianChart-DI3ayuUf.js";import"./chartDataContext-BBdhu34f.js";import"./CategoricalChart-BJKGKOmi.js";import"./CartesianAxis-BLiVZy7X.js";import"./Layer-CV7l8J0l.js";import"./Text-CoG881tD.js";import"./ZIndexLayer-WXrNRI4J.js";import"./Label-3s5u3DKH.js";import"./types-CDyfbEas.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Dca651Th.js";import"./Curve-DaqILGpI.js";import"./step-BhfNkSpL.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BSbleA2W.js";import"./useAnimationId-CclqBAIZ.js";import"./dataEntryStyles-C2iRDb4X.js";import"./ActivePoints-BV_Vfv3d.js";import"./Dot-D3P_1waQ.js";import"./activeStyles-C1_ayVYl.js";import"./Symbols-BcYxK7Qo.js";import"./symbol-CK_dTTBU.js";import"./ErrorBarContext-BSqqxi5n.js";import"./SetGraphicalItem-c8D51SkF.js";import"./ActiveShapeUtils-HR8S_f_j.js";import"./useEffectiveDataKey-vfvgQa3d.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
