import{r as p,R as t}from"./iframe-CVQ9eNqF.js";import{L as n}from"./LineChart-ClOE3hQl.js";import{R as s}from"./zIndexSlice-DSqj9G_1.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DoH1K6O-.js";import{X as d}from"./XAxis-BrFzHzDZ.js";import{Y as y}from"./YAxis-BkrkIosi.js";import{L as u}from"./Legend-B_XQLdgJ.js";import{L as h}from"./Line-BoIDaYXS.js";import{T as g}from"./Tooltip-Dk5Tt5nu.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Kw_HxguG.js";import"./resolveDefaultProps-m0dFQ-Jg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DEShhqrd.js";import"./redux-toolkit.esm-D4P5sVck.js";import"./index-u_FAiMHJ.js";import"./index-CVRp6iGI.js";import"./viewport-CLAz-p7X.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DejrbJZI.js";import"./index-Cgz4q_KN.js";import"./renderedTicksSlice-B9uP2AGR.js";import"./index--WlNkyyn.js";import"./fillDefinitions-DHAcs43A.js";import"./CartesianChart-CBH5RD6w.js";import"./chartDataContext-apoSiHOY.js";import"./CategoricalChart-bksRM-dT.js";import"./getTicks-Cqf3jOJA.js";import"./Text-Dj-idpOS.js";import"./ZIndexLayer-BpXyru2J.js";import"./CartesianAxis-Bp1iOHkL.js";import"./tags-1ets24TJ.js";import"./Layer-DRGGMU5M.js";import"./Label-Y_aN1eMW.js";import"./types-CjJoEMRK.js";import"./zoomAnimationRegistry-kln_kgbv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D8pDp4Yt.js";import"./symbol-BuwMa2U2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-D3Ym5piR.js";import"./step-DSRgrht1.js";import"./useAnimationId-EJzR5yif.js";import"./dataEntryStyles-C65CH74q.js";import"./ActivePoints-BSDHrcgJ.js";import"./Dot-D73dhZhF.js";import"./activeStyles-D3znnRTx.js";import"./ErrorBarContext-gUc8tj5N.js";import"./SetGraphicalItem-DG-TPVMb.js";import"./useIsDotOffScreen-C45ifKhl.js";import"./ActiveShapeUtils-CS6tiI2R.js";import"./useEffectiveDataKey-C9nsfAbf.js";import"./Cross-CPxfQF1W.js";import"./Rectangle-Dr7N6QRR.js";import"./util-Dxo8gN5i.js";import"./Sector-CHnn-rOa.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
