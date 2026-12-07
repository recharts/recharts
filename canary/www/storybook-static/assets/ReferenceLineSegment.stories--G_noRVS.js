import{R as e}from"./iframe-BVdCKZku.js";import{R as i}from"./zIndexSlice-CO_nUGIK.js";import{C as n}from"./ComposedChart-Br3ZJgm_.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B9GMI0p2.js";import{X as s}from"./XAxis-BQYu94fT.js";import{Y as c}from"./YAxis-C7kcKkvu.js";import{L as d}from"./Line-Bhuf6k5K.js";import{R as g}from"./ReferenceLine-DF-huaO-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfkkG09j.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bb6Ef8LR.js";import"./index-DYdmZDxk.js";import"./index-yKtNWIn0.js";import"./RechartsWrapper-BUovC0-P.js";import"./axisSelectors-Z4cUWYO0.js";import"./polarAxisSelectors-BUFR-vLK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqgpFQsL.js";import"./index-Crdy0MWb.js";import"./index-DKIp_5IQ.js";import"./renderedTicksSlice-DiBQlYUc.js";import"./index-D_uLUPvZ.js";import"./fillDefinitions-Dx6wMrnC.js";import"./CartesianChart-DmCkMRy0.js";import"./chartDataContext-Bd8LXhAI.js";import"./CategoricalChart-BESKUr_9.js";import"./CartesianAxis-OccumB9-.js";import"./Layer-DHDG8iMv.js";import"./Text-BiT9ta0t.js";import"./ZIndexLayer-BZxW5GlQ.js";import"./Label-8YutG7Ne.js";import"./types-DuXLGCKG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-B8gow6a8.js";import"./Curve-CooBaIS8.js";import"./step-jyEXphYK.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DF9RBbWp.js";import"./dataEntryStyles-CSLewjLV.js";import"./ActivePoints-D4HYifTh.js";import"./Dot-CPVm8YRx.js";import"./activeStyles-BRIpv1V1.js";import"./useAnimationId-BpQP448V.js";import"./Symbols-B4DK3xWc.js";import"./symbol-DYkFeodC.js";import"./ErrorBarContext-C-stj6gC.js";import"./SetGraphicalItem-BnfWv_oH.js";import"./ActiveShapeUtils-BQSjjBpt.js";import"./useEffectiveDataKey-CEZsmprs.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
