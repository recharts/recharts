import{R as t}from"./iframe-CEDAM_OW.js";import{R as m}from"./zIndexSlice-DUvt0908.js";import{L as a}from"./LineChart-D8ysD8gl.js";import{C as n}from"./CartesianGrid-CfKBexq5.js";import{X as p}from"./XAxis-BUElD5q2.js";import{Y as s}from"./YAxis-D5w221WG.js";import{T as d}from"./Tooltip-CZho5F6w.js";import{L as v}from"./Line-D7u0Y4wa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CwrLkfpR.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D6EPPgnO.js";import"./index-BYUN4rDX.js";import"./index-adxZvUT6.js";import"./RechartsWrapper-Dzo2Y5Fn.js";import"./axisSelectors-pcMUuXJx.js";import"./polarAxisSelectors-CkTTsWR7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BdLHdyCo.js";import"./index-Dz06u99i.js";import"./renderedTicksSlice-BWblgyTL.js";import"./index-DAXjGHJ9.js";import"./fillDefinitions-8KuVGW6F.js";import"./CartesianChart-DKxQvnux.js";import"./chartDataContext-GKY-aOqG.js";import"./CategoricalChart-CWg98kt3.js";import"./CartesianAxis-BhQd_Ml9.js";import"./tags-1ets24TJ.js";import"./Layer-DMhnn03c.js";import"./Text-DnvPUf2T.js";import"./ZIndexLayer-DAS3_ORk.js";import"./Label-CFPndJbr.js";import"./types-eJ8ViW_u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useAnimationId-CX4FsxfV.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Curve-C1To5Do6.js";import"./step-D2Eq9Vf_.js";import"./path-BBMZd4YL.js";import"./Cross-CfHTyQiY.js";import"./Rectangle-BwiUXSbR.js";import"./util-Dxo8gN5i.js";import"./Sector-Cmd7pTxI.js";import"./getMaxDotSize-C9uca2IH.js";import"./dataEntryStyles-9HYcITcs.js";import"./ActivePoints-QYxdIlsy.js";import"./Dot-wDWpRDfn.js";import"./Symbols-BTqIZlOH.js";import"./symbol-CVxmN9mb.js";import"./activeStyles-DcrVcg1A.js";import"./ErrorBarContext-BYAZ02Cu.js";import"./SetGraphicalItem-D9MiaKKb.js";import"./ActiveShapeUtils-D5RrendE.js";import"./useEffectiveDataKey-26l42tJg.js";const Et={title:"Examples/EquidistantPreserveEnd"},l=[{name:"Page A",uv:4e3},{name:"Page B",uv:3e3},{name:"Page C",uv:2e3},{name:"Page D",uv:2780},{name:"Page E",uv:1890},{name:"Page F",uv:2390},{name:"Page G",uv:3490},{name:"Page H",uv:2e3},{name:"Page I",uv:2780},{name:"Page J",uv:1890}],e=()=>t.createElement("div",{style:{width:"100%",height:300}},t.createElement(m,null,t.createElement(a,{data:l,margin:{top:5,right:30,left:20,bottom:5}},t.createElement(n,{strokeDasharray:"3 3"}),t.createElement(p,{dataKey:"name",interval:"equidistantPreserveEnd"}),t.createElement(s,null),t.createElement(d,null),t.createElement(v,{type:"monotone",dataKey:"uv",stroke:"#8884d8",activeDot:{r:8}})))),gt=["PreserveEndInterval"];var r,o,i;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`() => <div style={{
  width: '100%',
  height: 300
}}>
    <ResponsiveContainer>
      <LineChart data={data} margin={{
      top: 5,
      right: 30,
      left: 20,
      bottom: 5
    }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" interval="equidistantPreserveEnd" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="uv" stroke="#8884d8" activeDot={{
        r: 8
      }} />
      </LineChart>
    </ResponsiveContainer>
  </div>`,...(i=(o=e.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{e as PreserveEndInterval,gt as __namedExportsOrder,Et as default};
