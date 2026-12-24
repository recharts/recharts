import{R as e}from"./iframe-CZw24FHI.js";import{R as i}from"./zIndexSlice-XrH-dXno.js";import{C as n}from"./ComposedChart-CH9gJTCa.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CioXwHPg.js";import{X as s}from"./XAxis-6qoDNZOt.js";import{Y as c}from"./YAxis-Bdm2MZFd.js";import{L as d}from"./Line-DIsVEjoP.js";import{R as g}from"./ReferenceLine-xGcxtVfH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBaByzMn.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BfB1iGZR.js";import"./index-Ue7oBKAk.js";import"./index-B-NX6mDl.js";import"./RechartsWrapper-BrsU9Twb.js";import"./axisSelectors-CvXWEn0M.js";import"./polarAxisSelectors-Cj_VvEw-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BmjiEoSP.js";import"./index-C7YNfX2A.js";import"./renderedTicksSlice-BH6NXx1k.js";import"./index-BsfRgsS_.js";import"./fillDefinitions-BOli4YNQ.js";import"./CartesianChart-DQdrpOiH.js";import"./chartDataContext-BntEDVTD.js";import"./CategoricalChart-r7zqt1rl.js";import"./CartesianAxis-itjzTfDX.js";import"./tags-1ets24TJ.js";import"./Layer-YJyryjEz.js";import"./Text-C7yl8wxw.js";import"./ZIndexLayer-DdXFDX3M.js";import"./Label-DkgoR_VZ.js";import"./types-QLboTdYP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-oBzG51YN.js";import"./dataEntryStyles-Cm9mnguI.js";import"./Curve-CJsqYt4S.js";import"./step-B11s0tAj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dne7x5-N.js";import"./ActivePoints-D8sjUfJS.js";import"./Dot-BFcuYJTL.js";import"./Symbols-C4EGKqpQ.js";import"./symbol-kB3GLO4y.js";import"./activeStyles-VtPW1Sgf.js";import"./ErrorBarContext-CPUMO87I.js";import"./SetGraphicalItem-Ca5nEhTB.js";import"./ActiveShapeUtils-CPSFQnvL.js";import"./useEffectiveDataKey-C2bRTWZY.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
