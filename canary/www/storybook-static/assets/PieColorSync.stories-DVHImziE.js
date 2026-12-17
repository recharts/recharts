import{R as r}from"./iframe-CRI-s_VR.js";import{P as a,a as n}from"./PieChart-BeT9nfJK.js";import{R as s}from"./zIndexSlice-CJzYzqLB.js";import{L as l}from"./Legend-BvgGq6W2.js";import{T as c}from"./Tooltip-BCObJbF1.js";import{S as d}from"./Sector-Bfpbfjpi.js";import"./preload-helper-Dp1pzeXC.js";import"./redux-toolkit.esm-BzQOVD1R.js";import"./index-DLAWzDzB.js";import"./index-zSOqWWK2.js";import"./get-DkFe6FfX.js";import"./fillDefinitions-ffn-gQpo.js";import"./resolveDefaultProps-DBm1VC2l.js";import"./Layer-CMrZgKdn.js";import"./Curve-ClZaq8Q9.js";import"./types-Dvxlu7HY.js";import"./step-B9HuswIc.js";import"./path-BBMZd4YL.js";import"./Text-DjEFEp56.js";import"./ZIndexLayer-DRo4lx2e.js";import"./tooltipContext-C0RRwKb0.js";import"./RechartsWrapper-DY5dWwM1.js";import"./axisSelectors-B6M5cAZT.js";import"./polarAxisSelectors-CSY-T7HB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmJsjmjz.js";import"./index-BbybdsZK.js";import"./renderedTicksSlice-DdaMGCAN.js";import"./index-GMlzOelA.js";import"./activeStyles-SpEaJlaZ.js";import"./useAnimationId-uy-uN1ve.js";import"./dataEntryStyles-CgoTqq9P.js";import"./Label-t7W1aGp0.js";import"./ActiveShapeUtils-hg8Z2hVZ.js";import"./SetGraphicalItem-Ct0JVK5M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./polarSelectors-Cn6WzpsS.js";import"./PolarChart-B0n8IpsH.js";import"./chartDataContext-DySLBeNR.js";import"./CategoricalChart-DbImi5Ml.js";import"./Symbols-BdClyXBc.js";import"./symbol-BYIkr6hg.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-_R1rEwfv.js";import"./Rectangle-Cdxpiyn3.js";import"./util-Dxo8gN5i.js";const u=[{name:"Group A",value:400,fill:"#0088FE"},{name:"Group B",value:300,fill:"#00C49F"},{name:"Group C",value:300,fill:"#FFBB28"},{name:"Group D",value:200,fill:"#FF8042"}],h=({payload:e,...p})=>r.createElement(d,{...p,fill:e.fill}),sr={component:a},t={render:e=>r.createElement(s,{width:"100%",height:500},r.createElement(n,{width:400,height:400},r.createElement(a,{data:u,dataKey:"value",nameKey:"name",...e,shape:h}),r.createElement(l,null),r.createElement(c,null))),args:{cx:"50%",cy:"50%",fill:"#8884d8",innerRadius:60,outerRadius:80}},lr=["PieColorSync"];var o,i,m;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={500}>
        <PieChart width={400} height={400}>
          <Pie data={data} dataKey="value" nameKey="name" {...args} shape={renderSectorWithCustomShapeColor} />
          <Legend />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>;
  },
  args: {
    cx: '50%',
    cy: '50%',
    fill: '#8884d8',
    innerRadius: 60,
    outerRadius: 80
  }
}`,...(m=(i=t.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{t as PieColorSync,lr as __namedExportsOrder,sr as default};
