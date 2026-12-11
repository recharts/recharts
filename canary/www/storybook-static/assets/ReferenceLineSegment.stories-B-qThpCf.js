import{R as e}from"./iframe-ZTG7ap6n.js";import{R as i}from"./zIndexSlice-BssF6Gob.js";import{C as n}from"./ComposedChart-qjHcsaec.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CoyLrBHQ.js";import{X as s}from"./XAxis-B4AFT88x.js";import{Y as c}from"./YAxis-CJGq3p4M.js";import{L as d}from"./Line-BcRxdV7-.js";import{R as g}from"./ReferenceLine-Bnpv71_0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JYWrMGEv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RZJtF3TN.js";import"./index-DLufCLUO.js";import"./index-CEAUz9EW.js";import"./RechartsWrapper-CCyE-Kce.js";import"./axisSelectors-BN_YjZJc.js";import"./polarAxisSelectors-BYGASpwF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BA6iOq-6.js";import"./index-CdzbMHYg.js";import"./renderedTicksSlice-CTmc1A8J.js";import"./index-CK8RYgqQ.js";import"./fillDefinitions-hRAMu3Kw.js";import"./CartesianChart-vv4_9jbw.js";import"./chartDataContext-DQr541se.js";import"./CategoricalChart-CVjMb7Bk.js";import"./CartesianAxis-DOYTs9_U.js";import"./tags-1ets24TJ.js";import"./Layer-hwCODUu4.js";import"./Text-CG0LXfsh.js";import"./ZIndexLayer-DGzcFmx5.js";import"./Label-CB9Rl9MT.js";import"./types-TnVxg3ou.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DkU5eemH.js";import"./Curve-Dry5U0vR.js";import"./step-CDYtnyIC.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CdBnyWtP.js";import"./dataEntryStyles-B80Jugb1.js";import"./ActivePoints-DFRGKqZm.js";import"./Dot-Cod5GJXJ.js";import"./activeStyles-CPT5cIRD.js";import"./Symbols-MHhATWkf.js";import"./symbol-DssWsUDU.js";import"./ErrorBarContext-CAPKajp4.js";import"./SetGraphicalItem-CBkNWGyy.js";import"./ActiveShapeUtils-DZMg2xLd.js";import"./useEffectiveDataKey-CHp3vEbs.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
