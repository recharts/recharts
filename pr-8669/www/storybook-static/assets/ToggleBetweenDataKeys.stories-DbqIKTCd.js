import{r as p,R as t}from"./iframe-onB1np7J.js";import{L as m}from"./LineChart-0cIY8ekB.js";import{R as s}from"./zIndexSlice-5Gas_rI7.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D7wP3rGn.js";import{X as d}from"./XAxis-Cw5gMa2X.js";import{Y as y}from"./YAxis-BSFeRNC-.js";import{L as u}from"./Legend-CZfnli43.js";import{L as h}from"./Line-WeM-2-so.js";import{T as g}from"./Tooltip-CM3bNfoF.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DyLMcEh3.js";import"./resolveDefaultProps-DPuRLb2Q.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BmXKXKG_.js";import"./redux-toolkit.esm-IW2FJQ1j.js";import"./index-BC5TVvnJ.js";import"./index-Cgudwudw.js";import"./polarAxisSelectors-xGnkqyer.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B1g8FNOV.js";import"./index-DK7-Y6bH.js";import"./renderedTicksSlice-DgWCjD8S.js";import"./index-BRABWzEp.js";import"./fillDefinitions-BxM3uN7u.js";import"./CartesianChart-DFSswSdA.js";import"./chartDataContext-DaJC_VaS.js";import"./CategoricalChart-BdRHBa4I.js";import"./CartesianAxis-EXZWBAS8.js";import"./tags-1ets24TJ.js";import"./Layer-CUsu_2j9.js";import"./Text-Bq8E0Pil.js";import"./ZIndexLayer-C4AfchXU.js";import"./Label-Cfnk2W3H.js";import"./types-BRTHR7SU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B9nB6fAR.js";import"./symbol-D8MdEfaS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-BWTuErRR.js";import"./dataEntryStyles-BONXU8AP.js";import"./Curve-C2mc5coF.js";import"./step-Ca_rmgF4.js";import"./useAnimationId-BIRH074a.js";import"./ActivePoints-C9Deswt3.js";import"./Dot-BO3VEWdU.js";import"./activeStyles-WHgACugh.js";import"./ErrorBarContext-Fzl2_tWS.js";import"./SetGraphicalItem-BEelELEg.js";import"./ActiveShapeUtils-CASSF5Ub.js";import"./useEffectiveDataKey-Dbce5Dam.js";import"./Cross-BU8xkafV.js";import"./Rectangle-DPdsF3BM.js";import"./util-Dxo8gN5i.js";import"./Sector-DfBjhffa.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
