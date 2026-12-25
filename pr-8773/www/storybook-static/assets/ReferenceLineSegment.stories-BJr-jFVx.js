import{R as e}from"./iframe-D0D_iXrS.js";import{R as i}from"./zIndexSlice-SMQN55OD.js";import{C as n}from"./ComposedChart-CjbgAr5q.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B0H13CKu.js";import{X as s}from"./XAxis-ByxqVNCr.js";import{Y as c}from"./YAxis-DjzYNgPU.js";import{L as d}from"./Line-BHrFpZIR.js";import{R as g}from"./ReferenceLine-DLNRKjVi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CKlO2VEc.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-3ToEqKFE.js";import"./index-DqRTOHdo.js";import"./index-GSxUjyjS.js";import"./RechartsWrapper-C9zTm-SW.js";import"./axisSelectors-D5XIpYut.js";import"./polarAxisSelectors-BcoSgbmX.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dw1_4_cG.js";import"./index-Ru83-_Ir.js";import"./renderedTicksSlice-zUQq7F1x.js";import"./index-eR-k7jvF.js";import"./fillDefinitions-9B_sE2Tn.js";import"./CartesianChart-Bg4L0j1Z.js";import"./chartDataContext-Cl2_KnRN.js";import"./CategoricalChart-BU6bKDC9.js";import"./CartesianAxis-BwfaX4x2.js";import"./tags-1ets24TJ.js";import"./Layer-BxmFr4ho.js";import"./Text-BVbEtUWW.js";import"./ZIndexLayer-BPFqDWvH.js";import"./Label-B1jlxjMn.js";import"./types-DrDA_eMh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-D94j1s81.js";import"./dataEntryStyles-DFMJTKMj.js";import"./Curve-ChCoE1EN.js";import"./step-DvENTGRF.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BMtuM1n8.js";import"./ActivePoints-BOte6N28.js";import"./Dot-BhUlBK7R.js";import"./Symbols-T_21Eg6I.js";import"./symbol-DaN6_Eu0.js";import"./activeStyles-wGF8E_aH.js";import"./ErrorBarContext-Bu4s1o1F.js";import"./SetGraphicalItem-CRCrbdmo.js";import"./ActiveShapeUtils-Dr098AZ2.js";import"./useEffectiveDataKey-2w_7o8wM.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
