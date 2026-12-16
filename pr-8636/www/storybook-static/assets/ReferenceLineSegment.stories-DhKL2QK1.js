import{R as e}from"./iframe-s0_rf7DW.js";import{R as i}from"./zIndexSlice-ClQZSm01.js";import{C as n}from"./ComposedChart-BFuKQUQi.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-57zQcBuQ.js";import{X as s}from"./XAxis-CQT3AvFN.js";import{Y as c}from"./YAxis-8CVfsKcU.js";import{L as d}from"./Line-aflU60U1.js";import{R as g}from"./ReferenceLine-Bi4kt9M7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMPAgU1Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BFCeX3_I.js";import"./index-BDRz3qNv.js";import"./index-Cxc_-QFc.js";import"./RechartsWrapper-DO0f9c_t.js";import"./axisSelectors-BoLTL0gn.js";import"./polarAxisSelectors-RRafStiz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CrYwCV7U.js";import"./index-mZIS-i6P.js";import"./renderedTicksSlice-CFVNfHf6.js";import"./index-DxxcpnVi.js";import"./fillDefinitions-BMcMykjQ.js";import"./CartesianChart-ILYAqc1h.js";import"./chartDataContext-DQuRaVoy.js";import"./CategoricalChart-CFh0YvgB.js";import"./CartesianAxis-Cz9CVMKx.js";import"./tags-1ets24TJ.js";import"./Layer-BI3ZjebK.js";import"./Text-C2IxLeCO.js";import"./ZIndexLayer-7z1IFK8v.js";import"./Label-BeCHlpuy.js";import"./types-DU8iLrzR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-CAjc9k3p.js";import"./dataEntryStyles-BxMnQaaZ.js";import"./Curve-DRZECk9a.js";import"./step-Bgc8metr.js";import"./path-BBMZd4YL.js";import"./useAnimationId-I-VaF6qS.js";import"./ActivePoints-BIkOUXmn.js";import"./Dot-CmpL73fK.js";import"./Symbols-B7D9V_vJ.js";import"./symbol-BDIP0fYt.js";import"./activeStyles-B_hFqDL2.js";import"./ErrorBarContext-2Y3zQM6q.js";import"./SetGraphicalItem-ZGG7Le43.js";import"./ActiveShapeUtils-CY3-kOUW.js";import"./useEffectiveDataKey-DaDHvW15.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
