import{R as e}from"./iframe-CeBSPN2k.js";import{R as i}from"./zIndexSlice-CNF7LnS9.js";import{C as n}from"./ComposedChart-BvDnlxZ1.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DqHxw6Zh.js";import{X as s}from"./XAxis-Ip5X4z8P.js";import{Y as c}from"./YAxis-BkpbR7ri.js";import{L as d}from"./Line-JIDOCR9o.js";import{R as g}from"./ReferenceLine-BdS3CU8i.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DwKaKvMY.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DdTJZi84.js";import"./index-Bl54J6EG.js";import"./index-De1j8qoC.js";import"./RechartsWrapper-5HwbiqPa.js";import"./axisSelectors-C_RL99PO.js";import"./polarAxisSelectors-CFnsOqNj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BgO_6jTK.js";import"./index-hQo36zuL.js";import"./index-DFlSSHrO.js";import"./renderedTicksSlice-Cw4G7JA2.js";import"./index-DORPo9Ku.js";import"./fillDefinitions-CUF6CvXR.js";import"./CartesianChart-facdaC6T.js";import"./chartDataContext-CXqWIfVb.js";import"./CategoricalChart-CRNa2_fh.js";import"./CartesianAxis-BFsOrEW5.js";import"./Layer-BRPsRbiC.js";import"./Text-CqPKqPuy.js";import"./ZIndexLayer-C_tCT1Fa.js";import"./Label-CjqfcY4K.js";import"./types-CGZ84FAo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-C0aatvX4.js";import"./Curve-DpMOikYH.js";import"./step-c-sV3qMf.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B4ZCveqy.js";import"./ActivePoints-CXcOqVqZ.js";import"./Dot-6J0_Tavd.js";import"./activeStyles-BwJNqIGI.js";import"./useAnimationId-DJF3lGVU.js";import"./Symbols-BLqGiype.js";import"./symbol-CMqzKNCe.js";import"./ErrorBarContext-DSFQjAKN.js";import"./SetGraphicalItem-II_A6bNU.js";import"./ActiveShapeUtils-hVusciCH.js";import"./useEffectiveDataKey-De-0gloK.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
