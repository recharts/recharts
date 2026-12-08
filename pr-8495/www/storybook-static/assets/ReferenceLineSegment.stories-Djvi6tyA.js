import{R as e}from"./iframe-BXl_81OY.js";import{R as i}from"./zIndexSlice-Ce6ZxjCv.js";import{C as n}from"./ComposedChart-aGxFG1DN.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BIkVSTRR.js";import{X as s}from"./XAxis-D002BYdE.js";import{Y as c}from"./YAxis-qJ_cwqdh.js";import{L as d}from"./Line-zL_83iOv.js";import{R as g}from"./ReferenceLine-4q_5PJmW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B72ogqoE.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bq4_LG-o.js";import"./index-j2LVoBD-.js";import"./index-lX-TpieS.js";import"./RechartsWrapper-BhSb2_6r.js";import"./axisSelectors-0kKFzIda.js";import"./polarAxisSelectors-DZNyqU6p.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2dCNPt6.js";import"./index-CQsr-j4F.js";import"./index-CxFVHvzb.js";import"./renderedTicksSlice-k_cSE0Zx.js";import"./index-Bxvi2pkw.js";import"./fillDefinitions-BChsH9dj.js";import"./CartesianChart-CgaqYGi2.js";import"./chartDataContext-BZPnLicn.js";import"./CategoricalChart-cEFlTf56.js";import"./CartesianAxis-BjEiDHSO.js";import"./Layer-DDVCUvU7.js";import"./Text-C-_IW7r9.js";import"./ZIndexLayer-Dqgp35Oc.js";import"./Label-Cxl8YhV9.js";import"./types-Bu8gRljY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-NpuwKqq5.js";import"./Curve-FYdRVvx6.js";import"./step-BMGV6p97.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BRIfRnzt.js";import"./dataEntryStyles-B7bP0NMT.js";import"./ActivePoints-Bav6SQeB.js";import"./Dot-CFrlpu_P.js";import"./activeStyles-CjNfNMRt.js";import"./useAnimationId-BDdxgv_1.js";import"./Symbols-CmJa7GDo.js";import"./symbol-MZRFSfNf.js";import"./ErrorBarContext-CiMHOrUv.js";import"./SetGraphicalItem-C5UVEAZG.js";import"./ActiveShapeUtils-B402cA10.js";import"./useEffectiveDataKey-Dl719bV2.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
