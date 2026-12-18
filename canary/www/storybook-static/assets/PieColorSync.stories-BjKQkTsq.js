import{R as r}from"./iframe-CEDAM_OW.js";import{P as a,a as n}from"./PieChart-tBoyFe87.js";import{R as s}from"./zIndexSlice-DUvt0908.js";import{L as l}from"./Legend-BPvCRh78.js";import{T as c}from"./Tooltip-CZho5F6w.js";import{S as d}from"./Sector-Cmd7pTxI.js";import"./preload-helper-Dp1pzeXC.js";import"./redux-toolkit.esm-D6EPPgnO.js";import"./index-BYUN4rDX.js";import"./index-adxZvUT6.js";import"./get-DkFe6FfX.js";import"./fillDefinitions-8KuVGW6F.js";import"./resolveDefaultProps-CwrLkfpR.js";import"./Layer-DMhnn03c.js";import"./Curve-C1To5Do6.js";import"./types-eJ8ViW_u.js";import"./step-D2Eq9Vf_.js";import"./path-BBMZd4YL.js";import"./Text-DnvPUf2T.js";import"./ZIndexLayer-DAS3_ORk.js";import"./tooltipContext-CaO44_xX.js";import"./index-BdLHdyCo.js";import"./index-Dz06u99i.js";import"./RechartsWrapper-Dzo2Y5Fn.js";import"./axisSelectors-pcMUuXJx.js";import"./polarAxisSelectors-CkTTsWR7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./renderedTicksSlice-BWblgyTL.js";import"./index-DAXjGHJ9.js";import"./ActiveShapeUtils-D5RrendE.js";import"./dataEntryStyles-9HYcITcs.js";import"./Label-CFPndJbr.js";import"./activeStyles-DcrVcg1A.js";import"./useAnimationId-CX4FsxfV.js";import"./SetGraphicalItem-D9MiaKKb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./polarSelectors-CX9oC5KR.js";import"./PolarChart-D2DUsX6K.js";import"./chartDataContext-GKY-aOqG.js";import"./CategoricalChart-CWg98kt3.js";import"./Symbols-BTqIZlOH.js";import"./symbol-CVxmN9mb.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CfHTyQiY.js";import"./Rectangle-BwiUXSbR.js";import"./util-Dxo8gN5i.js";const u=[{name:"Group A",value:400,fill:"#0088FE"},{name:"Group B",value:300,fill:"#00C49F"},{name:"Group C",value:300,fill:"#FFBB28"},{name:"Group D",value:200,fill:"#FF8042"}],h=({payload:e,...p})=>r.createElement(d,{...p,fill:e.fill}),sr={component:a},t={render:e=>r.createElement(s,{width:"100%",height:500},r.createElement(n,{width:400,height:400},r.createElement(a,{data:u,dataKey:"value",nameKey:"name",...e,shape:h}),r.createElement(l,null),r.createElement(c,null))),args:{cx:"50%",cy:"50%",fill:"#8884d8",innerRadius:60,outerRadius:80}},lr=["PieColorSync"];var o,i,m;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
