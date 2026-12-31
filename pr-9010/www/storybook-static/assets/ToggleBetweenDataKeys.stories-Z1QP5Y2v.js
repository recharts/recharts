import{r as p,R as t}from"./iframe-CSijFwV3.js";import{L as n}from"./LineChart-DtuqMXls.js";import{R as s}from"./zIndexSlice-Dw-7aQJV.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BxAsiWSD.js";import{X as d}from"./XAxis-CHM91RyJ.js";import{Y as y}from"./YAxis-7JbDs8sP.js";import{L as u}from"./Legend-BSzi-GHF.js";import{L as h}from"./Line-DPEvrBN9.js";import{T as g}from"./Tooltip-CBwHN62f.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-nejAiWbv.js";import"./resolveDefaultProps-tis3psYp.js";import"./get-DkFe6FfX.js";import"./axisSelectors-3wJu5_mf.js";import"./redux-toolkit.esm-Du81hOmP.js";import"./index-BhyJh3s1.js";import"./index-Dbs69KU0.js";import"./viewport-BDfKbzUs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-AkOdXOtE.js";import"./index-B-1k-TXL.js";import"./renderedTicksSlice-CIXDMRBi.js";import"./index-CBV8dz36.js";import"./fillDefinitions-C4k5lcg5.js";import"./CartesianChart-Cy8AIt4g.js";import"./chartDataContext-Bp2CTJcs.js";import"./CategoricalChart-nnDLH4mW.js";import"./getTicks-BD3evxjE.js";import"./Text-Aekqp0QS.js";import"./ZIndexLayer-BPGJn1pO.js";import"./CartesianAxis-Bh1sABIM.js";import"./tags-1ets24TJ.js";import"./Layer-CVCk8XjY.js";import"./Label-JYxfgNKl.js";import"./types-RsWW5nZc.js";import"./zoomAnimationRegistry-DPNbWwa9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-mNbbYfQx.js";import"./symbol-D7FSjnae.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DMF_6zyx.js";import"./step-DVOc2YFW.js";import"./useAnimationId-DpeMZ_G-.js";import"./dataEntryStyles-IuV3p9JX.js";import"./ActivePoints-Basf0CBe.js";import"./Dot-DxWPZ0Ck.js";import"./activeStyles-DQncVUeJ.js";import"./ErrorBarContext-DTzss2qQ.js";import"./SetGraphicalItem-DzEyt2KM.js";import"./useIsDotOffScreen-DlLs3s-j.js";import"./ActiveShapeUtils-Dqvagd2a.js";import"./useEffectiveDataKey-CX-CEsuD.js";import"./Cross-pKvJX3o0.js";import"./Rectangle-Bn5ttyn-.js";import"./util-Dxo8gN5i.js";import"./Sector-yqsArQdY.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
