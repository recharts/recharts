import{R as e}from"./iframe-AN9rxDAo.js";import{R as i}from"./zIndexSlice-Df8gEcpn.js";import{C as n}from"./ComposedChart-DqP6i45K.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-qrks3DIR.js";import{X as s}from"./XAxis-Rnn54-NY.js";import{Y as c}from"./YAxis-CP-Vb0VL.js";import{L as d}from"./Line-BRzN7yNm.js";import{R as g}from"./ReferenceLine-Zq5N71UP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQcrAVdH.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CeYjFd7c.js";import"./index-Cfub4SVQ.js";import"./index-CiNNA308.js";import"./RechartsWrapper-Bv7PL4_f.js";import"./axisSelectors-B85p7f-a.js";import"./polarAxisSelectors-Ba010Waw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BgIEoHiD.js";import"./index-DIirTIe_.js";import"./renderedTicksSlice-CrA7a7SB.js";import"./index-wIAWX7EZ.js";import"./fillDefinitions-DNSief44.js";import"./CartesianChart-SHV32fB1.js";import"./chartDataContext-fS8B1f_A.js";import"./CategoricalChart-BjE3j6Nz.js";import"./CartesianAxis-BbvqgS8Z.js";import"./tags-1ets24TJ.js";import"./Layer-D3asOj1o.js";import"./Text-CnH7mPJ6.js";import"./ZIndexLayer-Co_tqLnJ.js";import"./Label-BM2nLRZK.js";import"./types-BdLRymEZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CXG2M_eM.js";import"./step-BATXYkju.js";import"./path-BBMZd4YL.js";import"./useAnimationId-orR8lJXI.js";import"./dataEntryStyles-BOHueQz5.js";import"./ActivePoints-Bt81d37c.js";import"./Dot-DbVV0YOE.js";import"./Symbols-BUcVVSkT.js";import"./symbol-B0y3Cz6M.js";import"./activeStyles-uCKXEs8_.js";import"./ErrorBarContext-DEaJ9aiw.js";import"./SetGraphicalItem-BDs3ejXG.js";import"./useIsDotOffScreen-ChLGV0Eo.js";import"./ActiveShapeUtils-CFB3xa9y.js";import"./useEffectiveDataKey-X0EIuRHa.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
