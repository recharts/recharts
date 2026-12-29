import{r as p,R as t}from"./iframe-Cvb-7qmV.js";import{L as n}from"./LineChart-BCjzlcae.js";import{R as s}from"./zIndexSlice-5C_LEdbX.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B5rbAsvs.js";import{X as d}from"./XAxis-D3zxez8J.js";import{Y as y}from"./YAxis-CFsgkZps.js";import{L as u}from"./Legend-DphZAXuk.js";import{L as h}from"./Line-CpZDxvTG.js";import{T as g}from"./Tooltip-DQFSyo0T.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CgJnzxEa.js";import"./resolveDefaultProps-B1H2il2N.js";import"./get-DkFe6FfX.js";import"./axisSelectors-ClBiNkeQ.js";import"./redux-toolkit.esm-sqfWwUEV.js";import"./index-BcnPUqUK.js";import"./index-BdgYbvtw.js";import"./viewport-Pifz1nkw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BdWepkKW.js";import"./index-BmcFgcvE.js";import"./renderedTicksSlice-CFwhKV3Q.js";import"./index-9vcxrw3z.js";import"./fillDefinitions-Cwkhc3dw.js";import"./CartesianChart-BD4PIoFF.js";import"./chartDataContext-faYvzpBu.js";import"./CategoricalChart-DPCeU0Bt.js";import"./getTicks-DVTZ12z2.js";import"./Text-BEyNjL1l.js";import"./ZIndexLayer-CUVWB4SS.js";import"./CartesianAxis-CUkEc8pA.js";import"./tags-1ets24TJ.js";import"./Layer-B96gTxtW.js";import"./Label-4jteheQD.js";import"./types-BzGiUGqG.js";import"./zoomAnimationRegistry-BgGeg-EW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CUYWH5BT.js";import"./symbol-Dx197Z3K.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CZsStuno.js";import"./step-DFsV82JI.js";import"./useAnimationId-DcVKBMHE.js";import"./dataEntryStyles-vh27zNGZ.js";import"./ActivePoints-Br2Cr6L9.js";import"./Dot-sxtp_11h.js";import"./activeStyles-CziqO8X6.js";import"./ErrorBarContext-Bbwc4Ati.js";import"./SetGraphicalItem-5Mgj02sM.js";import"./useIsDotOffScreen-DAqXRj28.js";import"./ActiveShapeUtils-DkaIF8Tc.js";import"./useEffectiveDataKey-CfnHfOlZ.js";import"./Cross-DlQMn70t.js";import"./Rectangle-UcuHrf-k.js";import"./util-Dxo8gN5i.js";import"./Sector-DDH7XZfN.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
