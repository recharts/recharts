import{r as p,R as t}from"./iframe-BEdxeNR1.js";import{L as n}from"./LineChart-BT7BQ4dS.js";import{R as s}from"./zIndexSlice-DDBiKURv.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-MyDMG9qS.js";import{X as d}from"./XAxis-CMBJ_Rr0.js";import{Y as y}from"./YAxis-D8yzzd67.js";import{L as u}from"./Legend-7ij96hPt.js";import{L as h}from"./Line-CH0AyEyb.js";import{T as g}from"./Tooltip-DP2vqA-y.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DR57Yk_3.js";import"./resolveDefaultProps-BrVt4X75.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Ci9sTi73.js";import"./redux-toolkit.esm-D5pCEbRs.js";import"./index-M06gAv5l.js";import"./index-DpFcUOED.js";import"./viewport-DqPyAe7s.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-oAbr_vBu.js";import"./index-SRuVGOI3.js";import"./renderedTicksSlice-BA0vKjuw.js";import"./index-DQdpgzOH.js";import"./fillDefinitions-CWfDHveR.js";import"./CartesianChart-BdEAOGBW.js";import"./chartDataContext-Ce7je4LC.js";import"./CategoricalChart-B2vMotsb.js";import"./getTicks-B2b4qqIR.js";import"./Text-CySIQFSI.js";import"./ZIndexLayer-D5lpyzTQ.js";import"./CartesianAxis-CvYSAEkL.js";import"./tags-1ets24TJ.js";import"./Layer-D5dMoPtW.js";import"./Label-xLdHe4lB.js";import"./types-B8fVb1M9.js";import"./zoomAnimationRegistry-D5UhrL8B.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-0a7M70NZ.js";import"./symbol-Ctk7xwyJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BHWTN6F7.js";import"./step-DnYL7yKj.js";import"./useAnimationId-DEI1ZO7S.js";import"./dataEntryStyles-CIdvnNu_.js";import"./ActivePoints-DfOgw5VZ.js";import"./Dot-De6QmpoJ.js";import"./activeStyles-D7tzppYN.js";import"./ErrorBarContext-BSA4S9L7.js";import"./SetGraphicalItem-CIKMZn6-.js";import"./useIsDotOffScreen-Dvqy5dX2.js";import"./ActiveShapeUtils-CyploL3g.js";import"./useEffectiveDataKey-Bg29oSM3.js";import"./Cross-BSdjDBNL.js";import"./Rectangle-DI6nNUKp.js";import"./util-Dxo8gN5i.js";import"./Sector-CRKhLkDH.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
