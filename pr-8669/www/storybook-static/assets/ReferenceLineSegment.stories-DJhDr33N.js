import{R as e}from"./iframe-CwsNxmqp.js";import{R as i}from"./zIndexSlice-Bet5-533.js";import{C as n}from"./ComposedChart-DiqMLOvv.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DSYA_SjM.js";import{X as s}from"./XAxis-kKshXMy2.js";import{Y as c}from"./YAxis-DhwDMNAF.js";import{L as d}from"./Line-WIBNnRXe.js";import{R as g}from"./ReferenceLine-C4Nd5Ggk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BEGYkCFm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CSX9O_lf.js";import"./index-CW9TbRYx.js";import"./index-DCwtMkIS.js";import"./RechartsWrapper-DJ0P2tTj.js";import"./axisSelectors-Bu-3ZX6A.js";import"./polarAxisSelectors-D_4dMlMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DUGRH3z5.js";import"./index-DnvgSXjb.js";import"./renderedTicksSlice-D9foTX8b.js";import"./index-CCwEp19N.js";import"./fillDefinitions-BdDgrdoh.js";import"./CartesianChart-CUWXOcvB.js";import"./chartDataContext-qPuo3vAH.js";import"./CategoricalChart-BXXl57wF.js";import"./CartesianAxis-Do7B4yow.js";import"./tags-1ets24TJ.js";import"./Layer-Bg0vYxu6.js";import"./Text-DGU9orW5.js";import"./ZIndexLayer-Dy_CANhi.js";import"./Label-DMOA6Iyl.js";import"./types-D6UJqyje.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-vBqfqfug.js";import"./dataEntryStyles-z69TdEBw.js";import"./Curve-DWqCfJ8H.js";import"./step-BZ3SiQKt.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B4HEqzid.js";import"./ActivePoints-adm9R9Wu.js";import"./Dot-BW7UQRIy.js";import"./Symbols-CqTf_PmT.js";import"./symbol-XPWVkGlk.js";import"./activeStyles-C1bgIfGu.js";import"./ErrorBarContext-CXxAPTUO.js";import"./SetGraphicalItem-DaKZDFzT.js";import"./ActiveShapeUtils-Rw7S46wD.js";import"./useEffectiveDataKey-D4zvs68Z.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
