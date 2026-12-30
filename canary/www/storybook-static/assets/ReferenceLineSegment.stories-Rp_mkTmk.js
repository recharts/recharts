import{R as e}from"./iframe-CU5nsyqM.js";import{R as i}from"./zIndexSlice-DVnMkz-c.js";import{C as n}from"./ComposedChart-DBDb3jMw.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-d2IyY-Ti.js";import{X as s}from"./XAxis-DlPZbLMB.js";import{Y as c}from"./YAxis-BwRlA3XP.js";import{L as d}from"./Line-Boa_3TRb.js";import{R as g}from"./ReferenceLine-CVN8zVXC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DSKtdfZB.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CC_1QuUM.js";import"./index-DBxfR7aX.js";import"./index-CwCmMSmn.js";import"./RechartsWrapper-DW5rarFW.js";import"./axisSelectors-Ce6G_bZq.js";import"./viewport-CDyasren.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-O4O7-udP.js";import"./index-CoZKBeqo.js";import"./renderedTicksSlice-iWwIX_ZR.js";import"./index-Co59G4Mz.js";import"./fillDefinitions-DCFtuGHY.js";import"./CartesianChart-COTjKIJd.js";import"./chartDataContext-DaNwEthG.js";import"./CategoricalChart-mB9sbr8L.js";import"./getTicks-CbOlofoo.js";import"./Text-BcgdaiiD.js";import"./ZIndexLayer-C0Wj8kPR.js";import"./CartesianAxis-B7giTbzL.js";import"./tags-1ets24TJ.js";import"./Layer-B9yQtoEO.js";import"./Label-YoWZdKlv.js";import"./types-DJiHeotk.js";import"./zoomAnimationRegistry-CuWmjr8j.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-PTht170f.js";import"./step-SZLjtZFH.js";import"./path-BBMZd4YL.js";import"./useAnimationId-0eMnfK1g.js";import"./dataEntryStyles-6XMucK_8.js";import"./ActivePoints-j_37YkCT.js";import"./Dot-BJllcpYa.js";import"./Symbols-DOdnxXoj.js";import"./symbol-Dah_HMsn.js";import"./activeStyles-CyQs7ON-.js";import"./ErrorBarContext-DXXe2sjU.js";import"./SetGraphicalItem-hQrY0laX.js";import"./useIsDotOffScreen-C4wR22ui.js";import"./ActiveShapeUtils-CMMb8lQa.js";import"./useEffectiveDataKey-wmMDT1ox.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
