import{R as e}from"./iframe-Ci7fIxTq.js";import{R as i}from"./zIndexSlice-CYNvekQq.js";import{C as n}from"./ComposedChart-DgYLHG9s.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Bi3kp4rX.js";import{X as s}from"./XAxis-DJt_Ekm-.js";import{Y as c}from"./YAxis-WBxINV4G.js";import{L as d}from"./Line-CUG0Zcgq.js";import{R as g}from"./ReferenceLine-BfXeL2ub.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtnaj5Ih.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CBe3F4L0.js";import"./index-Do0BB5dj.js";import"./index-CLPTl5Fh.js";import"./RechartsWrapper-C_8syDAU.js";import"./axisSelectors-DJW2bLVP.js";import"./polarAxisSelectors-B_K-RsL-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DoU6mfz_.js";import"./index-DRSwwpe0.js";import"./index-BW12FFlL.js";import"./renderedTicksSlice-B59zXgNl.js";import"./index-BecRH1aD.js";import"./fillDefinitions-D_wQjOqF.js";import"./CartesianChart-tzYybs0q.js";import"./chartDataContext-0GYN-Vld.js";import"./CategoricalChart-D-LeNM4t.js";import"./CartesianAxis-De5ZquE4.js";import"./Layer-bJvDZT-a.js";import"./Text-C2OEIonf.js";import"./ZIndexLayer-DzQeQLJT.js";import"./Label-hftUR_om.js";import"./types-CA6XBQnJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-C476XuPi.js";import"./Curve-C7wIREAW.js";import"./step-bcryI1f-.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DP6gRdA9.js";import"./dataEntryStyles-D9YwH6sM.js";import"./ActivePoints-QvLvbE2L.js";import"./Dot-yQefiGhu.js";import"./activeStyles-Bt3nODt3.js";import"./useAnimationId-6uIGqk-u.js";import"./Symbols-83CmWoMh.js";import"./symbol-C-AS8PIG.js";import"./ErrorBarContext-CTad6QQl.js";import"./SetGraphicalItem-BrDFDDMX.js";import"./ActiveShapeUtils-D6jtIfaa.js";import"./useEffectiveDataKey-Cz-ai00Z.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
