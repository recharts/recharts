import{R as e}from"./iframe-DLdkDnCo.js";import{R as i}from"./zIndexSlice-Dkxmzuly.js";import{C as n}from"./ComposedChart-BDHVx-2C.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Bpm-X18W.js";import{X as s}from"./XAxis-DiMSl5Xr.js";import{Y as c}from"./YAxis-0ZMEJ-x-.js";import{L as d}from"./Line-D9WQO2QI.js";import{R as g}from"./ReferenceLine-CB0VHeT4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-waWfWq.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CqYd7dE-.js";import"./index-C5h5c_0Q.js";import"./index-BAya1W3M.js";import"./RechartsWrapper-svEf-cqP.js";import"./axisSelectors--PkBx_9V.js";import"./polarAxisSelectors-JOYQy9ew.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DE8IlF0-.js";import"./index-BFMZA2NY.js";import"./index-AMMkQQTt.js";import"./renderedTicksSlice-CkKaQujs.js";import"./index-HO_UXn7o.js";import"./fillDefinitions-HZHSpTxS.js";import"./CartesianChart-igCvUYhL.js";import"./chartDataContext-GiBhSgwG.js";import"./CategoricalChart-D-XAn0iW.js";import"./CartesianAxis-O8_cpzUv.js";import"./Layer-BNobHra9.js";import"./Text-Ch06TSio.js";import"./ZIndexLayer-HC7k9Zo4.js";import"./Label-BJDHvkpg.js";import"./types-Ck9_oUHR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DVzuFemX.js";import"./Curve-B9qEJMve.js";import"./step-vmui0ACo.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation--mmaRD6B.js";import"./dataEntryStyles-BamHPgQi.js";import"./ActivePoints-DAECKCKy.js";import"./Dot-BcbZiXMd.js";import"./activeStyles-DBnmA3U5.js";import"./useAnimationId-BX-KYjYl.js";import"./Symbols-LOqBwCyL.js";import"./symbol-Cld_M3tj.js";import"./ErrorBarContext-CjTWPL8a.js";import"./SetGraphicalItem-CxQOfdKS.js";import"./ActiveShapeUtils-BKQhu6ya.js";import"./useEffectiveDataKey-DSw7KNlT.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
