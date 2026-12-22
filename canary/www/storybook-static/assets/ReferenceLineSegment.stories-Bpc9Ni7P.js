import{R as e}from"./iframe-YRojpZqR.js";import{R as i}from"./zIndexSlice-C20P4L2e.js";import{C as n}from"./ComposedChart-CIRaA4kK.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D6zjO5uR.js";import{X as s}from"./XAxis-DI0j-jOY.js";import{Y as c}from"./YAxis-zW7gn8JR.js";import{L as d}from"./Line-Nf7xxrs-.js";import{R as g}from"./ReferenceLine-COIcJJyp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-62OOc4tm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbPOJJUV.js";import"./index-LE_G74Dm.js";import"./index-DMtkOqsZ.js";import"./RechartsWrapper-D6B26lYu.js";import"./axisSelectors-DV1nqNCS.js";import"./polarAxisSelectors-BB7oyKCT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DzwK9z8g.js";import"./index-C1EpU2z9.js";import"./renderedTicksSlice-Cq7MKuhQ.js";import"./index-BzNY-Tqq.js";import"./fillDefinitions-CCPPDIrh.js";import"./CartesianChart-DnGBX6H5.js";import"./chartDataContext-CU9qSJKX.js";import"./CategoricalChart-Cu4HRQIR.js";import"./CartesianAxis-D8D1leHC.js";import"./tags-1ets24TJ.js";import"./Layer-Ddt4mTvE.js";import"./Text-Cm_kI-Yz.js";import"./ZIndexLayer-Cb1Gwljt.js";import"./Label-DiiYbg1x.js";import"./types-B9Giey3p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-Ch50YSux.js";import"./dataEntryStyles-D8J8GxMT.js";import"./Curve-CA622VxQ.js";import"./step-D5MSHlQh.js";import"./path-BBMZd4YL.js";import"./useAnimationId-lGFMVgfQ.js";import"./ActivePoints-BFpWsmfj.js";import"./Dot-CTR8QQIE.js";import"./Symbols-PTLpi4vb.js";import"./symbol-C1oZW_6V.js";import"./activeStyles-sHrhIgSt.js";import"./ErrorBarContext-CjDlL4FN.js";import"./SetGraphicalItem-Blmfronm.js";import"./ActiveShapeUtils-DADG7K7-.js";import"./useEffectiveDataKey-Ce-kydxo.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
