import{R as e}from"./iframe-B4yh2FVs.js";import{R as i}from"./zIndexSlice-DPAduVPK.js";import{C as n}from"./ComposedChart-DJe9V403.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Bc4S70Gb.js";import{X as s}from"./XAxis-DHrzZyZA.js";import{Y as c}from"./YAxis-Cp2tf7lh.js";import{L as d}from"./Line-r_Ls25Tr.js";import{R as g}from"./ReferenceLine-BU4sBJ64.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUFt5jwo.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C8j-R-QU.js";import"./index-Cju0Bgk5.js";import"./index-CTDQp-o3.js";import"./RechartsWrapper-DAZ0AKJC.js";import"./axisSelectors-D1v0TlAL.js";import"./polarAxisSelectors-Vc_o3rPc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CbNldee1.js";import"./index-D0qX2dpI.js";import"./index-zz9ICnW3.js";import"./renderedTicksSlice-ByQNEs7U.js";import"./index-WAeiQzN4.js";import"./fillDefinitions-DKzCkUjs.js";import"./CartesianChart-DJw9V3Z_.js";import"./chartDataContext-CnnCxC6r.js";import"./CategoricalChart-CK-fUtCL.js";import"./CartesianAxis-CEqW0X3z.js";import"./Layer-B4HJyDhX.js";import"./Text-BIIgAYof.js";import"./ZIndexLayer-CSyJzwDR.js";import"./Label-BXmCYCHN.js";import"./types-DN-y5iUS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-2bpdQjDD.js";import"./Curve-DS008VMl.js";import"./step-BPg95oj7.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Ct8xIiWc.js";import"./ActivePoints-CFh2V9aS.js";import"./Dot-C4vc7wkh.js";import"./activeStyles-DU539XNG.js";import"./useAnimationId-DERU0F1l.js";import"./Symbols-CZjAFS7h.js";import"./symbol-CEcHBDzR.js";import"./ErrorBarContext-PoHEGpB4.js";import"./SetGraphicalItem-DxF7v8_o.js";import"./ActiveShapeUtils-Baoqfb9F.js";import"./useEffectiveDataKey-CjPbl6iy.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
