import{r as p,R as t}from"./iframe-BHLxsErv.js";import{L as n}from"./LineChart-CXKlqzNl.js";import{R as s}from"./zIndexSlice-DuDl7J_K.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-XER1zvc8.js";import{X as d}from"./XAxis-DEjSL58n.js";import{Y as y}from"./YAxis-D-hbpE9o.js";import{L as u}from"./Legend-PRmJVkMM.js";import{L as h}from"./Line-DEnfD6qd.js";import{T as g}from"./Tooltip-CbYdB4Ls.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DCysvE-S.js";import"./resolveDefaultProps-D9_D9oSG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C11jLlUn.js";import"./redux-toolkit.esm-CtwsjVi9.js";import"./index-BjsgDy_G.js";import"./index-D7JqYC0Q.js";import"./viewport-BVg74C6H.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C---9BIn.js";import"./index-BdlNd7s7.js";import"./renderedTicksSlice-BW21iHxV.js";import"./index-BOQmqhVE.js";import"./fillDefinitions-DN6vvyj6.js";import"./CartesianChart-Dy49GS_Z.js";import"./chartDataContext-CwSwdA2l.js";import"./CategoricalChart-rpCNmgFu.js";import"./getTicks-D_KEvp6M.js";import"./Text-uakaZCNy.js";import"./ZIndexLayer-R7LIoUs5.js";import"./CartesianAxis-D8nBq3x0.js";import"./tags-1ets24TJ.js";import"./Layer-hnLUSUm6.js";import"./Label-B_JJDc6x.js";import"./types-CkIphJwW.js";import"./zoomAnimationRegistry-eQsvJYuJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DvZe4G0d.js";import"./symbol-DNw_H4SP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CEuyBIoi.js";import"./step-C4csAETq.js";import"./useAnimationId-aE4OO7Af.js";import"./dataEntryStyles-sfY_t1NW.js";import"./ActivePoints-CPHZ-MO1.js";import"./Dot-BS0umqqY.js";import"./activeStyles-KUjTZ6J0.js";import"./ErrorBarContext-C-RldK80.js";import"./SetGraphicalItem-Ct-_mR2V.js";import"./useIsDotOffScreen-X0gmG9Ya.js";import"./ActiveShapeUtils-CaHnkh7P.js";import"./useEffectiveDataKey-6EC-OI0a.js";import"./Cross-CD6vcxBw.js";import"./Rectangle-KHE_tjWQ.js";import"./util-Dxo8gN5i.js";import"./Sector-a4p62QOp.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
