import{R as e}from"./iframe-BJqYs9KD.js";import{R as i}from"./zIndexSlice-Cfc5DjQx.js";import{C as n}from"./ComposedChart-CGefXOx-.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Blkeqiw4.js";import{X as s}from"./XAxis-D0itBAqf.js";import{Y as c}from"./YAxis-D3Y-h_kt.js";import{L as d}from"./Line-BNvFHAVL.js";import{R as g}from"./ReferenceLine-DOlf22I3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-rMU6JGvK.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BhKY8ifX.js";import"./index-DxINvD8Q.js";import"./index-C4unXbZ2.js";import"./RechartsWrapper-C2_7wUKT.js";import"./axisSelectors-8V0jxBjE.js";import"./polarAxisSelectors-CzO4HLr6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DJ0TDKfF.js";import"./index-CHuzT07H.js";import"./renderedTicksSlice-BS9P47a8.js";import"./index-BM7A8Uwf.js";import"./fillDefinitions-BBAU9Rs0.js";import"./CartesianChart-S_VePw7G.js";import"./chartDataContext-B1hGBz76.js";import"./CategoricalChart-BRk9L581.js";import"./CartesianAxis-BuSng7Ss.js";import"./tags-1ets24TJ.js";import"./Layer-C5oO7W6I.js";import"./Text-4_p9qnSa.js";import"./ZIndexLayer-BzGo66fh.js";import"./Label-vQls_-Wo.js";import"./types-DDowzU7b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-B8dHGiPP.js";import"./dataEntryStyles-DTdnSlQ7.js";import"./Curve-DfcFzxul.js";import"./step-CJjPoMQx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-COfsNFIs.js";import"./ActivePoints-qQRIdAMy.js";import"./Dot-pYlUfqDL.js";import"./Symbols-DL8JQhnV.js";import"./symbol-DnMLwxgq.js";import"./activeStyles-CNJm9eGL.js";import"./ErrorBarContext-CYD_mVFV.js";import"./SetGraphicalItem-BI4RdWLq.js";import"./ActiveShapeUtils-ClRiZmpf.js";import"./useEffectiveDataKey-CIxwXC8v.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
