import{R as e}from"./iframe-DxueFOGf.js";import{R as i}from"./zIndexSlice-Cc4PJ5PC.js";import{C as n}from"./ComposedChart-DPNOStYJ.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-C-r7hM1H.js";import{X as s}from"./XAxis-BeYUpTIk.js";import{Y as c}from"./YAxis-CynHH8rn.js";import{L as d}from"./Line-Dli0rYqW.js";import{R as g}from"./ReferenceLine-oqLMRmqb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dGTS_NM8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B3vjW9_r.js";import"./index-BhOW4VvA.js";import"./index-DwtifDJV.js";import"./RechartsWrapper-C0AqXh33.js";import"./axisSelectors-BfqgbZix.js";import"./polarAxisSelectors-D4n0Qded.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-dDUsBNMm.js";import"./index-CwVGQ3OD.js";import"./renderedTicksSlice-Buzp1Ywv.js";import"./index-Zwpjsjb3.js";import"./fillDefinitions-qX0j1OWM.js";import"./CartesianChart-DB7WY-Tf.js";import"./chartDataContext-w8EGld68.js";import"./CategoricalChart-M7bVg0ey.js";import"./CartesianAxis-DG5AnAAx.js";import"./tags-1ets24TJ.js";import"./Layer-BMeBsdHd.js";import"./Text-CuCkdQbw.js";import"./ZIndexLayer-E_NshR2F.js";import"./Label-Cur1ZNyz.js";import"./types-8zdsZkSA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Cc2OFww3.js";import"./Curve-BZoMxkIa.js";import"./step-CnV8SYzy.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DS28wYtT.js";import"./dataEntryStyles-BwQmeYJb.js";import"./ActivePoints-DU8neU_-.js";import"./Dot-Dk2xv7zP.js";import"./activeStyles-C-rP0oA5.js";import"./Symbols-D_-_WP7E.js";import"./symbol-C9C84BGk.js";import"./ErrorBarContext-08N6Cu9c.js";import"./SetGraphicalItem-CZLa_QK8.js";import"./ActiveShapeUtils-817KIXNs.js";import"./useEffectiveDataKey-UoSNt5Vy.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
