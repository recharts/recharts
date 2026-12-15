import{R as e}from"./iframe-COvHCc2O.js";import{R as i}from"./zIndexSlice-CGwjEtv_.js";import{C as n}from"./ComposedChart-Ci-e5xQ6.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D2vq-GXD.js";import{X as s}from"./XAxis-CyB2FqKv.js";import{Y as c}from"./YAxis-CWYAKWWV.js";import{L as d}from"./Line-CDAZUHDg.js";import{R as g}from"./ReferenceLine-lk5XO5jS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C11nWdAW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ci3mg4j7.js";import"./index-Le_vEhfW.js";import"./index-C9ctbiCR.js";import"./RechartsWrapper-CkxRprPD.js";import"./axisSelectors-DHSFPy4x.js";import"./polarAxisSelectors-CDUO1IaN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAl1ieAH.js";import"./index-CgHmQgLz.js";import"./renderedTicksSlice-BrXRBt02.js";import"./index-C11kW9z5.js";import"./fillDefinitions-DerFioMM.js";import"./CartesianChart-DfyTwsjJ.js";import"./chartDataContext-BxtHrCAN.js";import"./CategoricalChart-BQSpzubN.js";import"./CartesianAxis-Cz_2AWCN.js";import"./tags-1ets24TJ.js";import"./Layer-BhF1jnMq.js";import"./Text-gQ-ASo_x.js";import"./ZIndexLayer-Cm56qJDy.js";import"./Label-CeNdlwLb.js";import"./types-DTpymSEM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-5qd4JOEa.js";import"./Curve-BUxHy5Qu.js";import"./step-nA2mZAE0.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B4BJ9g9K.js";import"./dataEntryStyles-Cc_I-tb-.js";import"./ActivePoints-B54iT7zp.js";import"./Dot-DxEuLtTu.js";import"./activeStyles-Su-J3YcR.js";import"./Symbols-B6-cm_g-.js";import"./symbol-BK5Ivqau.js";import"./ErrorBarContext-BsRAGUqL.js";import"./SetGraphicalItem-B7hLF6LH.js";import"./ActiveShapeUtils-RDbIeMvZ.js";import"./useEffectiveDataKey-Cvqt_JPz.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
