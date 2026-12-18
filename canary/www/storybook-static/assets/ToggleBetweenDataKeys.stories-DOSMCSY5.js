import{r as p,R as t}from"./iframe-CEDAM_OW.js";import{L as m}from"./LineChart-D8ysD8gl.js";import{R as s}from"./zIndexSlice-DUvt0908.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CfKBexq5.js";import{X as d}from"./XAxis-BUElD5q2.js";import{Y as y}from"./YAxis-D5w221WG.js";import{L as u}from"./Legend-BPvCRh78.js";import{L as h}from"./Line-D7u0Y4wa.js";import{T as g}from"./Tooltip-CZho5F6w.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dzo2Y5Fn.js";import"./resolveDefaultProps-CwrLkfpR.js";import"./get-DkFe6FfX.js";import"./axisSelectors-pcMUuXJx.js";import"./redux-toolkit.esm-D6EPPgnO.js";import"./index-BYUN4rDX.js";import"./index-adxZvUT6.js";import"./polarAxisSelectors-CkTTsWR7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BdLHdyCo.js";import"./index-Dz06u99i.js";import"./renderedTicksSlice-BWblgyTL.js";import"./index-DAXjGHJ9.js";import"./fillDefinitions-8KuVGW6F.js";import"./CartesianChart-DKxQvnux.js";import"./chartDataContext-GKY-aOqG.js";import"./CategoricalChart-CWg98kt3.js";import"./CartesianAxis-BhQd_Ml9.js";import"./tags-1ets24TJ.js";import"./Layer-DMhnn03c.js";import"./Text-DnvPUf2T.js";import"./ZIndexLayer-DAS3_ORk.js";import"./Label-CFPndJbr.js";import"./types-eJ8ViW_u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BTqIZlOH.js";import"./symbol-CVxmN9mb.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-C9uca2IH.js";import"./dataEntryStyles-9HYcITcs.js";import"./Curve-C1To5Do6.js";import"./step-D2Eq9Vf_.js";import"./useAnimationId-CX4FsxfV.js";import"./ActivePoints-QYxdIlsy.js";import"./Dot-wDWpRDfn.js";import"./activeStyles-DcrVcg1A.js";import"./ErrorBarContext-BYAZ02Cu.js";import"./SetGraphicalItem-D9MiaKKb.js";import"./ActiveShapeUtils-D5RrendE.js";import"./useEffectiveDataKey-26l42tJg.js";import"./Cross-CfHTyQiY.js";import"./Rectangle-BwiUXSbR.js";import"./util-Dxo8gN5i.js";import"./Sector-Cmd7pTxI.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
