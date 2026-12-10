import{R as e}from"./iframe-BolOLLeG.js";import{R as i}from"./zIndexSlice-QOs94_CR.js";import{C as n}from"./ComposedChart-FAoEqWoK.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BDVxgvS9.js";import{X as s}from"./XAxis-DCUTrsPG.js";import{Y as c}from"./YAxis-BcStUS7S.js";import{L as d}from"./Line-CDVpXIUG.js";import{R as g}from"./ReferenceLine-B_ik8eyE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmzY2Ux5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DeOB0Bvk.js";import"./index-CcqPOhkV.js";import"./index-Dn8uRLEU.js";import"./RechartsWrapper-DZzXQygx.js";import"./axisSelectors-DaG8gU40.js";import"./polarAxisSelectors-BFO7qubN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-hBAnySH5.js";import"./index-BxOR-aQN.js";import"./renderedTicksSlice-DboKefxg.js";import"./index-DIlzQS6S.js";import"./fillDefinitions-Xt5hZ9Rp.js";import"./CartesianChart-Cm4hG8e7.js";import"./chartDataContext-DJN6YwXn.js";import"./CategoricalChart-DkvidNqd.js";import"./CartesianAxis-CvkO8fBn.js";import"./tags-1ets24TJ.js";import"./Layer-D3qv75IC.js";import"./Text-BLE6izu3.js";import"./ZIndexLayer-Ciq5irxS.js";import"./Label-DWG1xa-I.js";import"./types-CoWrQwE8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Cs82gnTe.js";import"./Curve-DB9NQ1Dz.js";import"./step-CSlOLLEs.js";import"./path-BBMZd4YL.js";import"./useAnimationId-hohNbZxP.js";import"./dataEntryStyles-C_WOYYQY.js";import"./ActivePoints-D7UyjOyk.js";import"./Dot-DYUb1JwM.js";import"./activeStyles-DIwzImz2.js";import"./Symbols-BNforFvn.js";import"./symbol-B3C74wkj.js";import"./ErrorBarContext-CpLc34-o.js";import"./SetGraphicalItem-CPypnAa3.js";import"./ActiveShapeUtils-DfHfBvD5.js";import"./useEffectiveDataKey-DxguCrlz.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
