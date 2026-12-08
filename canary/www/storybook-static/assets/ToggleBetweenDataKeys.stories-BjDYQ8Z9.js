import{r as p,R as t}from"./iframe-n0R-qo-k.js";import{L as n}from"./LineChart-CekoMKjQ.js";import{R as s}from"./zIndexSlice-DpQccXB6.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DDM2ifyC.js";import{X as d}from"./XAxis-Dk9-8pzu.js";import{Y as y}from"./YAxis-SMYAPNBo.js";import{L as u}from"./Legend-moKOCAAY.js";import{L as h}from"./Line-CoaD5qcu.js";import{T as g}from"./Tooltip-DXcsVtRa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BhpwyTwf.js";import"./resolveDefaultProps-bhGDHkDr.js";import"./get-cmkoey9f.js";import"./axisSelectors-Bue7I1_Q.js";import"./redux-toolkit.esm-Cyt0sBUq.js";import"./index-DovuSZad.js";import"./index-DBYOdsOo.js";import"./polarAxisSelectors-0QLi92rR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DQYEoo1I.js";import"./index-DSWLQMKT.js";import"./index-nsvysoJC.js";import"./renderedTicksSlice-CKYYXoWn.js";import"./index-BMVSfiYa.js";import"./fillDefinitions-BtsnS8ms.js";import"./CartesianChart-BruVIgE7.js";import"./chartDataContext-Br7Eh2Fh.js";import"./CategoricalChart-BqNqwvPR.js";import"./CartesianAxis-CCgIoqS3.js";import"./Layer-BVRvFnRe.js";import"./Text-BYUE-jL5.js";import"./ZIndexLayer-B2KKnoXD.js";import"./Label-BEkyf6a2.js";import"./types-C0Qdcf98.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-ZVrgrskp.js";import"./symbol-fCs5Sno8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C4qpFTPH.js";import"./uniqBy-C9hM4Chc.js";import"./iteratee-D13Y98hF.js";import"./isArguments-vyF_Ms_Q.js";import"./getRadiusAndStrokeWidthFromDot-QTL7Cm8O.js";import"./Curve-D5BiVvLl.js";import"./step-C2f_oTK1.js";import"./useZoomAwareAnimation-Bgi3VO3M.js";import"./dataEntryStyles-B2F577YS.js";import"./ActivePoints-Dl6lfxRR.js";import"./Dot-m4jtuD0J.js";import"./activeStyles-DRXeQ7Ns.js";import"./useAnimationId-B4Tn4_vD.js";import"./ErrorBarContext-D3nQt_w3.js";import"./SetGraphicalItem-CcSWAGPM.js";import"./ActiveShapeUtils-EWh2NXLU.js";import"./useEffectiveDataKey-OLYrfqyN.js";import"./Cross-CQ34MOTv.js";import"./Rectangle-0pC1KsTs.js";import"./util-Dxo8gN5i.js";import"./Sector-DQpCaAMz.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
