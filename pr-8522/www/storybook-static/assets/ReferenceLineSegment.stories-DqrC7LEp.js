import{R as e}from"./iframe-_619MQoL.js";import{R as i}from"./zIndexSlice-0Wgro5qm.js";import{C as n}from"./ComposedChart-Bmt51NRJ.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-eJHU1WJw.js";import{X as s}from"./XAxis-CUDSmxNw.js";import{Y as c}from"./YAxis-FKTFlUWU.js";import{L as d}from"./Line-CcdUgLOO.js";import{R as g}from"./ReferenceLine-BaQ5-f1o.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-d_X6_hOS.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-C0COx4mJ.js";import"./index-CRr2AWtG.js";import"./index-DgKbgq-F.js";import"./RechartsWrapper-Czj-l0AI.js";import"./axisSelectors-T_MXp4xV.js";import"./polarAxisSelectors-B4N0xF4m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DIPt0DqW.js";import"./index-Iy36wSVR.js";import"./renderedTicksSlice-CegbXE81.js";import"./index-Dfy78OoQ.js";import"./fillDefinitions-B74qvHkU.js";import"./CartesianChart-uqYxk8Pd.js";import"./chartDataContext-D-stDyLw.js";import"./CategoricalChart-COzx3kDq.js";import"./CartesianAxis-DgHzegCx.js";import"./Layer-Bc6a_8zS.js";import"./Text-YG_kA-y7.js";import"./ZIndexLayer-Vo5Vbenn.js";import"./Label-DTsnTEZW.js";import"./types-CbiWO33b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BOpZo2ZK.js";import"./Curve-DPEHt6iV.js";import"./step-B6l83ptZ.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DJ0-TxPX.js";import"./useAnimationId-dODg-PgW.js";import"./dataEntryStyles-BEXId1m3.js";import"./ActivePoints-B6yR98F2.js";import"./Dot-CKFDT33f.js";import"./activeStyles-f1P4Co38.js";import"./Symbols-D4nr887C.js";import"./symbol-C9Ml5zjg.js";import"./ErrorBarContext-CkEQFzha.js";import"./SetGraphicalItem-wFzLArLf.js";import"./ActiveShapeUtils-3dmcFZ10.js";import"./useEffectiveDataKey-lK0_sfzh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
