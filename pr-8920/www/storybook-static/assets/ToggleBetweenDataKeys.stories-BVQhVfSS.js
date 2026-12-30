import{r as p,R as t}from"./iframe-BN7wD5hs.js";import{L as n}from"./LineChart-BibL-Kp0.js";import{R as s}from"./zIndexSlice-D4dA3IXZ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CV-lReSG.js";import{X as d}from"./XAxis-BS3UX64C.js";import{Y as y}from"./YAxis-BeMuw8Od.js";import{L as u}from"./Legend-Dzp2MV0G.js";import{L as h}from"./Line-CR6-GUQ8.js";import{T as g}from"./Tooltip-BcJ0gRx7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C1g9ocGv.js";import"./resolveDefaultProps-Dt6X-qd0.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BeeOIKqV.js";import"./redux-toolkit.esm-DFVCzRxb.js";import"./index-CmkkOedA.js";import"./index-CjxCcM-W.js";import"./viewport-C8EEdr0i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C8Lq5t3i.js";import"./index-DNBQX9N7.js";import"./renderedTicksSlice-BlTliyMa.js";import"./index-Uc7XPhJa.js";import"./fillDefinitions-Tku9J-tY.js";import"./CartesianChart-BvJ8LFnC.js";import"./chartDataContext-1SZEkFBQ.js";import"./CategoricalChart-DdepnSNy.js";import"./getTicks-Dmtt47Fw.js";import"./Text-D9rCtmBd.js";import"./ZIndexLayer-DOh4SXN8.js";import"./CartesianAxis-BHZkA_7C.js";import"./tags-1ets24TJ.js";import"./Layer-DtgHBlqx.js";import"./Label-DrudBilM.js";import"./types-sauSDw9q.js";import"./zoomAnimationRegistry-2H-nTYD-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CpHDgMLx.js";import"./symbol-DY-D89TU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BzQYd4kL.js";import"./step-aAZZi_k3.js";import"./useAnimationId-BmQCDZJP.js";import"./dataEntryStyles-BKwjkqCe.js";import"./ActivePoints-DuyxFyrk.js";import"./Dot-CVArCTtn.js";import"./activeStyles-FSHZC1UF.js";import"./ErrorBarContext-BjElu6Ur.js";import"./SetGraphicalItem-BH2-ZyWu.js";import"./useIsDotOffScreen-BKpU7DWz.js";import"./ActiveShapeUtils-gxBRvWjD.js";import"./useEffectiveDataKey-C_8svSzN.js";import"./Cross-S-aHQT1f.js";import"./Rectangle-BBxsxqTn.js";import"./util-Dxo8gN5i.js";import"./Sector-B-n8c94Q.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
