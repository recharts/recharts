import{r as p,R as t}from"./iframe-D7h_Z_ht.js";import{L as m}from"./LineChart-D0jkK8pH.js";import{R as s}from"./zIndexSlice-BUAQQWe7.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CwhBaDrm.js";import{X as d}from"./XAxis-BO1YbX5l.js";import{Y as y}from"./YAxis-B7z0ELT6.js";import{L as u}from"./Legend-DVw0tDV0.js";import{L as h}from"./Line-CCBsqJUI.js";import{T as g}from"./Tooltip-DqqUIcNQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CyS-IfNI.js";import"./resolveDefaultProps-5YcygvNu.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CjAHlDKA.js";import"./redux-toolkit.esm-DZwfrWqz.js";import"./index-CFyNdwoc.js";import"./index-Cc0w0nkG.js";import"./polarAxisSelectors-OaqRT5wJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CgAc3wko.js";import"./index-CGfMGVR1.js";import"./renderedTicksSlice-DMY97LEA.js";import"./index-CEyZxilJ.js";import"./fillDefinitions-BuTK_EUu.js";import"./CartesianChart-RMGafVa_.js";import"./chartDataContext-BXrR5q5s.js";import"./CategoricalChart-DIKVAXtb.js";import"./CartesianAxis-J6_-Ib0M.js";import"./tags-1ets24TJ.js";import"./Layer-CfCsBtVj.js";import"./Text-CfLM8vWI.js";import"./ZIndexLayer-ChB-7KyC.js";import"./Label-DiRGns98.js";import"./types-Dr2q8w79.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DmM_6TIV.js";import"./symbol-1ga8E9gZ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-7dIOFjZ5.js";import"./dataEntryStyles-NTgeWeh4.js";import"./Curve-CEgayIHl.js";import"./step-D98C0ftq.js";import"./useAnimationId-DPOUMplt.js";import"./ActivePoints-BJR9i3kt.js";import"./Dot-a2WoAui-.js";import"./activeStyles-DP355ZS2.js";import"./ErrorBarContext-BkkQ4wxk.js";import"./SetGraphicalItem-DUUdsTB-.js";import"./ActiveShapeUtils-7b8jK7rB.js";import"./useEffectiveDataKey-DrLN8Pz_.js";import"./Cross-Dl-PSZ0J.js";import"./Rectangle-BDidp7q7.js";import"./util-Dxo8gN5i.js";import"./Sector-Bv3PGfuw.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
