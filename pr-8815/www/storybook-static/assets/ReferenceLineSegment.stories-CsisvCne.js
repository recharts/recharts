import{R as e}from"./iframe-B5wG1DGO.js";import{R as i}from"./zIndexSlice-BM200zDc.js";import{C as n}from"./ComposedChart-BUOSs-hr.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BZTTHPY2.js";import{X as s}from"./XAxis-C8Db6NYA.js";import{Y as c}from"./YAxis-BdgW7t21.js";import{L as d}from"./Line-BY6F4lc8.js";import{R as g}from"./ReferenceLine-CVco0for.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaSANxdI.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtOZLqQ0.js";import"./index-Qhu_1pLA.js";import"./index-bUMrhyZ4.js";import"./RechartsWrapper-CL9iIAay.js";import"./axisSelectors-CKO7CUbO.js";import"./polarAxisSelectors-BXQ1dtKL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CBsBZjPB.js";import"./index-D1_TVXRM.js";import"./renderedTicksSlice-C36e-KjR.js";import"./index-BOrYv3rA.js";import"./fillDefinitions-CcG4_QtB.js";import"./CartesianChart-D29VpMv5.js";import"./chartDataContext-CieJVtGw.js";import"./CategoricalChart-CEIAQh29.js";import"./CartesianAxis-35m535Pc.js";import"./tags-1ets24TJ.js";import"./Layer-BPxUxepr.js";import"./Text-eWp_mWh1.js";import"./ZIndexLayer-BSNLlyjO.js";import"./Label-CaNWQqC0.js";import"./types-6k351zsd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CR_t1Vdr.js";import"./step-DuTFZaa4.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CHBHgBrD.js";import"./useAnimationId-CAkIchYa.js";import"./dataEntryStyles-DO9xqNSu.js";import"./ActivePoints-Dro5yJcA.js";import"./Dot-CqUJJDaz.js";import"./Symbols-Ba0r_Io5.js";import"./symbol-Ditm2VKR.js";import"./activeStyles-CyAFJtGg.js";import"./ErrorBarContext-BQhomEbq.js";import"./SetGraphicalItem-B2v-n5Ay.js";import"./useIsDotOffScreen-9fbH7tCR.js";import"./ActiveShapeUtils-zKj-fEko.js";import"./useEffectiveDataKey-DGa-17PP.js";import"./CartesianScaleHelper-C9Oze4oB.js";const fe={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},he=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,he as __namedExportsOrder,fe as default};
