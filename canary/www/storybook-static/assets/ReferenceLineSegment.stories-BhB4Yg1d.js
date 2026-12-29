import{R as e}from"./iframe-BaRx6ZwK.js";import{R as i}from"./zIndexSlice-BN87_-2t.js";import{C as n}from"./ComposedChart-DonGi1Je.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-BMtCdRvG.js";import{X as s}from"./XAxis-mI0sj2og.js";import{Y as c}from"./YAxis-ZMR7EMsE.js";import{L as d}from"./Line-A3If_sXp.js";import{R as g}from"./ReferenceLine-C1o2qIDW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qm-ezMFS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RrZdwRSy.js";import"./index-CunurLVZ.js";import"./index-BLn5Si7Y.js";import"./RechartsWrapper-D_TIVfdx.js";import"./axisSelectors-DyIylT0q.js";import"./viewport-CJ9WkdAr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDZzFUFe.js";import"./index-xzMTSm_G.js";import"./renderedTicksSlice-DxvTxaw4.js";import"./index-Bfupvw30.js";import"./fillDefinitions-BzufqRlG.js";import"./CartesianChart-c-uAMO8E.js";import"./chartDataContext-DZq14Ug2.js";import"./CategoricalChart-DN5jUtqv.js";import"./getTicks-Bn41qLfT.js";import"./Text-DcEbS7pH.js";import"./ZIndexLayer-Byk6c16N.js";import"./CartesianAxis-Dlb6eFeH.js";import"./tags-1ets24TJ.js";import"./Layer-bSMHThbB.js";import"./Label-dNitBKq2.js";import"./types-BnsDMhmR.js";import"./zoomAnimationRegistry-DsOlRBPG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CuBHxpnV.js";import"./step-EC3vJNue.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DIS18GUB.js";import"./dataEntryStyles-BFN6GuGX.js";import"./ActivePoints-Dark_1FK.js";import"./Dot-_86Ewb5u.js";import"./Symbols-CI-Zi1gx.js";import"./symbol-pAyW8xjT.js";import"./activeStyles-DFN_lzsr.js";import"./ErrorBarContext-Cja4CLCq.js";import"./SetGraphicalItem-wfbPTRER.js";import"./useIsDotOffScreen-P8HQuxNt.js";import"./ActiveShapeUtils-BHVC7TUR.js";import"./useEffectiveDataKey-CyObeTNQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
