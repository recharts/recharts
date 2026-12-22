import{r as p,R as t}from"./iframe-CK6J3DkB.js";import{L as m}from"./LineChart-Cp_vkzAv.js";import{R as s}from"./zIndexSlice-CDU2g-J8.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DASMdkDi.js";import{X as d}from"./XAxis-Dq_2p1Sm.js";import{Y as y}from"./YAxis-CL_ooGzj.js";import{L as u}from"./Legend-CETrytKR.js";import{L as h}from"./Line-BjIR0UOT.js";import{T as g}from"./Tooltip-Bjs5KqKc.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-8mHwza0p.js";import"./resolveDefaultProps-Bvi7PCRd.js";import"./get-DkFe6FfX.js";import"./axisSelectors-NPoY8o7t.js";import"./redux-toolkit.esm-r6Bt4QIf.js";import"./index-C2Hxn2WF.js";import"./index-DFIOV45B.js";import"./polarAxisSelectors-Dyb3PDap.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D6oCB_qg.js";import"./index-Coc82TAL.js";import"./renderedTicksSlice-D34KxqIF.js";import"./index-B2e2fhts.js";import"./fillDefinitions-nOnxqWQt.js";import"./CartesianChart-xeQb9qNC.js";import"./chartDataContext-YbukMX8X.js";import"./CategoricalChart-K7Dl-cVC.js";import"./CartesianAxis--W5N3-WJ.js";import"./tags-1ets24TJ.js";import"./Layer--cx2b8LL.js";import"./Text-D9xnruMQ.js";import"./ZIndexLayer-NTSiUcO9.js";import"./Label-CEQH-NTy.js";import"./types-T1FRzLLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Edskb8L2.js";import"./symbol-DsHcTQ77.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-D4L4hzEw.js";import"./dataEntryStyles-SS_MKm9G.js";import"./Curve-BqtPLZcQ.js";import"./step-DmmuLl7n.js";import"./useAnimationId-k-btf-5V.js";import"./ActivePoints-GYfdK5mO.js";import"./Dot-BBheJR0U.js";import"./activeStyles-D5flR2ro.js";import"./ErrorBarContext-DlLQUbhU.js";import"./SetGraphicalItem-B9_5dUVx.js";import"./ActiveShapeUtils-Dg70uLyi.js";import"./useEffectiveDataKey-B39MIBbM.js";import"./Cross-C2Zoh8JH.js";import"./Rectangle-BGV4tKwu.js";import"./util-Dxo8gN5i.js";import"./Sector-H-rJjJJ5.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
