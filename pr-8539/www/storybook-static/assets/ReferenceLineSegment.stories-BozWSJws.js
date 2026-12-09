import{R as e}from"./iframe-kr0LkBgU.js";import{R as i}from"./zIndexSlice-i2i9rpVo.js";import{C as n}from"./ComposedChart-BYlnYXuN.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DX_abXYR.js";import{X as s}from"./XAxis-Tn3qz8Zb.js";import{Y as c}from"./YAxis-Db-PfoKY.js";import{L as d}from"./Line-sL-lYEXg.js";import{R as g}from"./ReferenceLine-Dd5OSm0n.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Buqalxji.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D1t5hLeq.js";import"./index-DqvUgKFb.js";import"./index-CPMl80wu.js";import"./RechartsWrapper-U9wU2JCE.js";import"./axisSelectors-3phwB3pN.js";import"./polarAxisSelectors-DUvrwbdR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DkEbRUA_.js";import"./index-Cg7BdCv_.js";import"./renderedTicksSlice-By2_kCZt.js";import"./index-BR2kXp1w.js";import"./fillDefinitions-DA3rzRtw.js";import"./CartesianChart-Bm5qi5qr.js";import"./chartDataContext-CpfY5xRc.js";import"./CategoricalChart-9bIOSGhK.js";import"./CartesianAxis-CDok15Nj.js";import"./tags-1ets24TJ.js";import"./Layer-CELZ4qB5.js";import"./Text-ghtRXVrh.js";import"./ZIndexLayer-MnlitPsG.js";import"./Label-BCvaCb_C.js";import"./types-BC5h4g4S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CqZ1V_fy.js";import"./Curve-B3MWm83w.js";import"./step-SwE7ly3E.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CfqiN5Uy.js";import"./dataEntryStyles-D6MWseci.js";import"./ActivePoints-BP5TUMDX.js";import"./Dot-yny0zXsh.js";import"./activeStyles-DhcrpzI1.js";import"./Symbols-B7yaX---.js";import"./symbol-m1LW3Z4S.js";import"./ErrorBarContext-DfHuhb1q.js";import"./SetGraphicalItem-CJTbqdeI.js";import"./ActiveShapeUtils-CJmg0nVs.js";import"./useEffectiveDataKey-DcCHiSsy.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
