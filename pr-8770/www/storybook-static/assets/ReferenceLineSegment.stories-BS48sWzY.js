import{R as e}from"./iframe-DlWB1v4k.js";import{R as i}from"./zIndexSlice-BRW5onMq.js";import{C as n}from"./ComposedChart-DztJoRav.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DsIUX5mB.js";import{X as s}from"./XAxis-DW-1l9SP.js";import{Y as c}from"./YAxis-CIhpyfjg.js";import{L as d}from"./Line-CKzxWq3Y.js";import{R as g}from"./ReferenceLine-CJBvvV1o.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQqGtGbV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_mv3BIc.js";import"./index-BY59mnn_.js";import"./index-OojxuZAt.js";import"./RechartsWrapper-BcQ5RZhY.js";import"./axisSelectors-BuGm_Gcs.js";import"./polarAxisSelectors-Bdt5c_Fz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BJ-bgUEk.js";import"./index-BeFf8sxG.js";import"./renderedTicksSlice-CAZggi0K.js";import"./index-BHienPro.js";import"./fillDefinitions-C9GNyTIe.js";import"./CartesianChart-Dw8ax5lo.js";import"./chartDataContext-DosgYC3P.js";import"./CategoricalChart-yQszKfhx.js";import"./CartesianAxis-CV8naIyJ.js";import"./tags-1ets24TJ.js";import"./Layer-Dpv8k6Uw.js";import"./Text-DStVJ364.js";import"./ZIndexLayer-BJwYy5bj.js";import"./Label-BEUUbKBP.js";import"./types-O4HgPabc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CJ9tktdp.js";import"./step-BlyAd3VL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B9fIukM1.js";import"./dataEntryStyles-CFE5M_iT.js";import"./ActivePoints-D89up-O2.js";import"./Dot-B9nIFCv7.js";import"./Symbols-ChLBD17Z.js";import"./symbol-pmpC0Uy8.js";import"./activeStyles-CP861KzQ.js";import"./ErrorBarContext-COf0ZHLB.js";import"./SetGraphicalItem-BCBs6IJg.js";import"./useIsDotOffScreen-Ku8qrP_L.js";import"./ActiveShapeUtils-Bjr47VyY.js";import"./useEffectiveDataKey-BdOr0LIr.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
