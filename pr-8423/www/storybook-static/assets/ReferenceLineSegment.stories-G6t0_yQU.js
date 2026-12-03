import{R as e}from"./iframe-DhqV9gzv.js";import{R as i}from"./zIndexSlice-BhSFPFDD.js";import{C as n}from"./ComposedChart-Cwm7O7pi.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-u9yffdta.js";import{X as s}from"./XAxis-BpQGxk52.js";import{Y as c}from"./YAxis-D5_Akf7W.js";import{L as d}from"./Line-B6Fp_pIm.js";import{R as g}from"./ReferenceLine-AtNohGQZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-SRSzQmrH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BMPwvYrK.js";import"./index-BzivVu23.js";import"./index-DMeoVQ7A.js";import"./RechartsWrapper-Cjz9HYn3.js";import"./axisSelectors-DzjEyhHy.js";import"./polarAxisSelectors-CVXMRb-7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CeY19Axu.js";import"./index-KO7RjVC1.js";import"./index-BJWo88xO.js";import"./renderedTicksSlice-C0npLeuS.js";import"./index-4RSRugqe.js";import"./fillDefinitions-tGmg8hiY.js";import"./CartesianChart-0xIjC6fF.js";import"./chartDataContext-i2oHg9bg.js";import"./CategoricalChart--RpEgqDL.js";import"./CartesianAxis-ZNR-DmOJ.js";import"./Layer-DKYE9eq6.js";import"./Text-o_a5Yh88.js";import"./ZIndexLayer-Dsj6a1zr.js";import"./Label-vvPW8dR-.js";import"./types-BI-73Iye.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-MMeKeUbl.js";import"./Curve-B71uvI4m.js";import"./step-Xm2MI_oB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CAKZnMwt.js";import"./dataEntryStyles-QfBl_nmf.js";import"./ActivePoints-aep698xt.js";import"./Dot-C8uq3bIO.js";import"./activeStyles-IP6YB37F.js";import"./useAnimationId-Lvr85IUX.js";import"./Symbols-DrJqL7xv.js";import"./symbol-DnsBdN2V.js";import"./ErrorBarContext-BkfS7f99.js";import"./SetGraphicalItem-B7S5-U1k.js";import"./ActiveShapeUtils-D_peyJwU.js";import"./useEffectiveDataKey-SNy5LTjQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
