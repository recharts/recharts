import{R as e}from"./iframe-DMakdxM6.js";import{R as i}from"./zIndexSlice-DeJ7FYpI.js";import{C as n}from"./ComposedChart-CQO4yAki.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-QcdaU7w6.js";import{X as s}from"./XAxis-DFsSEinm.js";import{Y as c}from"./YAxis-BwLFi944.js";import{L as d}from"./Line-Cbb25NFD.js";import{R as g}from"./ReferenceLine-CZqXfCn-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BuhghYSj.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CyUdSqiu.js";import"./index-BQRSkjZp.js";import"./index-D2qlnCo4.js";import"./RechartsWrapper-Q5H2VfGH.js";import"./axisSelectors-WENo5QRp.js";import"./polarAxisSelectors-B5SFTKLF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BtrbAHDc.js";import"./index-B6sUmlMp.js";import"./index-BOWB3x8a.js";import"./renderedTicksSlice-ChPqYYEo.js";import"./index-h0lwOxU2.js";import"./fillDefinitions-CM3HltFv.js";import"./CartesianChart-D3X3ztKr.js";import"./chartDataContext-CKUis0wb.js";import"./CategoricalChart-CMDkm3bl.js";import"./CartesianAxis-DryXgfbf.js";import"./Layer-BJWww1dk.js";import"./Text-t0zdh4mb.js";import"./ZIndexLayer-BqYQk_Ku.js";import"./Label-ClCST0FP.js";import"./types-CgcVjWWX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CB5UzGXw.js";import"./Curve-CVhUD5lD.js";import"./step-BrS8ovYF.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bf1ZBEbX.js";import"./dataEntryStyles-CEhvDXDn.js";import"./ActivePoints-B5uaTGMk.js";import"./Dot-B4UYRBmx.js";import"./activeStyles-Dxlfootc.js";import"./useAnimationId-b11mOlDh.js";import"./Symbols-DZt94rYS.js";import"./symbol-vAuKqaSP.js";import"./ErrorBarContext-CwXVfrT9.js";import"./SetGraphicalItem-DjsQrZIo.js";import"./ActiveShapeUtils-Bo4Aw0tR.js";import"./useEffectiveDataKey-ChzkFvqQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
