import{r as p,R as t}from"./iframe-BJZhRsyv.js";import{L as n}from"./LineChart-BiNzFIx5.js";import{R as s}from"./zIndexSlice-C36yjPLH.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Ck-wt9U3.js";import{X as d}from"./XAxis-Ci-fO--U.js";import{Y as y}from"./YAxis-CxMrTe1N.js";import{L as u}from"./Legend-UVQGzbKd.js";import{L as h}from"./Line-LTOAQ_GH.js";import{T as g}from"./Tooltip-BfcjIyoM.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BfO54eN0.js";import"./resolveDefaultProps-BdQysUw-.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CJ9ekwVw.js";import"./redux-toolkit.esm-CVlviJTJ.js";import"./index-B2VYQxGA.js";import"./index-DUgek9zJ.js";import"./viewport-D0uYmcel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D_rHVzk7.js";import"./index-CmWgBNAu.js";import"./renderedTicksSlice-D-CVZSFd.js";import"./index-CS5MT2bH.js";import"./fillDefinitions-Bd9iCntV.js";import"./CartesianChart-BjBr9hQD.js";import"./chartDataContext-DMvCyWgw.js";import"./CategoricalChart-DahoFsJL.js";import"./getTicks-Bw0pKRoe.js";import"./Text-BxdeqI6U.js";import"./ZIndexLayer-CkUF7nW3.js";import"./CartesianAxis-b49qkUUs.js";import"./tags-1ets24TJ.js";import"./Layer-CjPbiK0t.js";import"./Label-CrIJNSNW.js";import"./types-DsUcbWsm.js";import"./zoomAnimationRegistry-a6o5zbrv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Bdt7pA3g.js";import"./symbol-vRnFI3FC.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BBOoFadH.js";import"./step-6TQ9rSno.js";import"./useAnimationId-CY4FKmMP.js";import"./dataEntryStyles-B7murptv.js";import"./ActivePoints-E5iKfVPa.js";import"./Dot-wYYtqTU_.js";import"./activeStyles-CXQDFgPL.js";import"./ErrorBarContext-D9KKlgpL.js";import"./SetGraphicalItem-B4qtj8f1.js";import"./useIsDotOffScreen-CtsanVZj.js";import"./ActiveShapeUtils-CD0ahvdE.js";import"./useEffectiveDataKey-B0AzYyqH.js";import"./Cross-OgSEMIkX.js";import"./Rectangle-BpvwCxkC.js";import"./util-Dxo8gN5i.js";import"./Sector-DFG79Lm-.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
