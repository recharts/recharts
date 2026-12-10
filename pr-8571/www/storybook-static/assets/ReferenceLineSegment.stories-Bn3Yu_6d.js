import{R as e}from"./iframe-SOmUiS_4.js";import{R as i}from"./zIndexSlice-BoyOteJG.js";import{C as n}from"./ComposedChart-y10D9hUi.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DPEjNbT8.js";import{X as s}from"./XAxis-BL4ni-Eg.js";import{Y as c}from"./YAxis-C7l6zKhX.js";import{L as d}from"./Line--BIZTWPx.js";import{R as g}from"./ReferenceLine-GrEkm-FW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gFlQTkNy.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Ds4wsl0w.js";import"./index-DetEJWCz.js";import"./index-BPx-Vy7G.js";import"./RechartsWrapper-DxnFAvVf.js";import"./axisSelectors-CGGrnvMa.js";import"./polarAxisSelectors-CopwLb-N.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cym-5_Gb.js";import"./index-FuBW7uLg.js";import"./renderedTicksSlice-Dn4KgAOW.js";import"./index-CM7OXALZ.js";import"./fillDefinitions-pWzq3syx.js";import"./CartesianChart-ubI02mge.js";import"./chartDataContext-tmGKq8EH.js";import"./CategoricalChart-DoewSmnD.js";import"./CartesianAxis-BIhtQs-6.js";import"./tags-1ets24TJ.js";import"./Layer-BKWUMVlc.js";import"./Text-DjMren6O.js";import"./ZIndexLayer-Cu3ZyPxF.js";import"./Label-B3_vIMp5.js";import"./types-XYJ6NqPi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CfMLbyye.js";import"./Curve-BS_Rx8f2.js";import"./step-MY92uwM-.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Du-su0ej.js";import"./dataEntryStyles-Crwrn9Ud.js";import"./ActivePoints-BgzPm35O.js";import"./Dot-D0Olz8pG.js";import"./activeStyles-CXbHAgQl.js";import"./Symbols-gH688tk6.js";import"./symbol-Cgh6FoKl.js";import"./ErrorBarContext-DdYEpfmg.js";import"./SetGraphicalItem-D88lw2-7.js";import"./ActiveShapeUtils-DF6NooOx.js";import"./useEffectiveDataKey-BosvItZ-.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
