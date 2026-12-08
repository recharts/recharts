import{R as e}from"./iframe-n0R-qo-k.js";import{R as i}from"./zIndexSlice-DpQccXB6.js";import{C as n}from"./ComposedChart-C-SHYm07.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DDM2ifyC.js";import{X as s}from"./XAxis-Dk9-8pzu.js";import{Y as c}from"./YAxis-SMYAPNBo.js";import{L as d}from"./Line-CoaD5qcu.js";import{R as g}from"./ReferenceLine-BbNqkX0c.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bhGDHkDr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Cyt0sBUq.js";import"./index-DovuSZad.js";import"./index-DBYOdsOo.js";import"./RechartsWrapper-BhpwyTwf.js";import"./axisSelectors-Bue7I1_Q.js";import"./polarAxisSelectors-0QLi92rR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DQYEoo1I.js";import"./index-DSWLQMKT.js";import"./index-nsvysoJC.js";import"./renderedTicksSlice-CKYYXoWn.js";import"./index-BMVSfiYa.js";import"./fillDefinitions-BtsnS8ms.js";import"./CartesianChart-BruVIgE7.js";import"./chartDataContext-Br7Eh2Fh.js";import"./CategoricalChart-BqNqwvPR.js";import"./CartesianAxis-CCgIoqS3.js";import"./Layer-BVRvFnRe.js";import"./Text-BYUE-jL5.js";import"./ZIndexLayer-B2KKnoXD.js";import"./Label-BEkyf6a2.js";import"./types-C0Qdcf98.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-QTL7Cm8O.js";import"./Curve-D5BiVvLl.js";import"./step-C2f_oTK1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bgi3VO3M.js";import"./dataEntryStyles-B2F577YS.js";import"./ActivePoints-Dl6lfxRR.js";import"./Dot-m4jtuD0J.js";import"./activeStyles-DRXeQ7Ns.js";import"./useAnimationId-B4Tn4_vD.js";import"./Symbols-ZVrgrskp.js";import"./symbol-fCs5Sno8.js";import"./ErrorBarContext-D3nQt_w3.js";import"./SetGraphicalItem-CcSWAGPM.js";import"./ActiveShapeUtils-EWh2NXLU.js";import"./useEffectiveDataKey-OLYrfqyN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
