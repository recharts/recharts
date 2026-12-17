import{R as e}from"./iframe-ClfZGAGh.js";import{R as i}from"./zIndexSlice-DzENNL4S.js";import{C as n}from"./ComposedChart-C1nAIbT1.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DeR_jF7q.js";import{X as s}from"./XAxis-DCjGjlyK.js";import{Y as c}from"./YAxis-ia1be_9Y.js";import{L as d}from"./Line-Cdn6bplE.js";import{R as g}from"./ReferenceLine-nFEdv0Au.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DZoHM_QC.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BylWotDw.js";import"./index--vDfkxhL.js";import"./index-BaLTIQJe.js";import"./RechartsWrapper-BPh3g9zC.js";import"./axisSelectors-D6JpzjkB.js";import"./polarAxisSelectors-DL9zz0kC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BsiJjJfG.js";import"./index-BSFR9wmR.js";import"./renderedTicksSlice-BLhop1xE.js";import"./index-Bm7DGHMG.js";import"./fillDefinitions-BVFAy2S9.js";import"./CartesianChart-CMrkHmmG.js";import"./chartDataContext-DbOyPIln.js";import"./CategoricalChart-D1bJuJK8.js";import"./CartesianAxis-DLsZwyxR.js";import"./tags-1ets24TJ.js";import"./Layer-D3LppnWB.js";import"./Text-QHAWJGml.js";import"./ZIndexLayer-B08esXM-.js";import"./Label-D_6lcXmE.js";import"./types-BFL--gMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-DtcP7uwa.js";import"./dataEntryStyles-VkQ1aJIR.js";import"./Curve-DBJGg72b.js";import"./step-GPbOK6PF.js";import"./path-BBMZd4YL.js";import"./useAnimationId-4aAS0O00.js";import"./ActivePoints-C1jTqLsA.js";import"./Dot-De6zQyGd.js";import"./Symbols-CdMWOvUM.js";import"./symbol-DczwyY8m.js";import"./activeStyles-WEVo2V_H.js";import"./ErrorBarContext-DLeIDzIf.js";import"./SetGraphicalItem-DoDjfM1g.js";import"./ActiveShapeUtils-BSWFCS3p.js";import"./useEffectiveDataKey-C0CJACFE.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
