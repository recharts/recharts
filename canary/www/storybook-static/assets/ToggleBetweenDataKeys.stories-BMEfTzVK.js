import{r as p,R as t}from"./iframe-BETZ-4D7.js";import{L as n}from"./LineChart-C-wrjBco.js";import{R as s}from"./zIndexSlice-BOeEsBnV.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CYMoG3a-.js";import{X as d}from"./XAxis-BTWvYAqE.js";import{Y as y}from"./YAxis-jq8bb0Db.js";import{L as u}from"./Legend-BIyjgwcY.js";import{L as h}from"./Line-BKrnAdRS.js";import{T as g}from"./Tooltip-BfymMNUa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Cjcenyeu.js";import"./resolveDefaultProps-DqedlNHT.js";import"./get-cmkoey9f.js";import"./axisSelectors-Boajpc54.js";import"./redux-toolkit.esm-Cd7PqgS1.js";import"./index-DaRVNCLt.js";import"./index-RT45CNzV.js";import"./polarAxisSelectors-C8XZUEjR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-g4so6C3-.js";import"./index-CBBoO21h.js";import"./index-BKRWBsbj.js";import"./renderedTicksSlice-BcBUcGqA.js";import"./index-CWRBidZ4.js";import"./fillDefinitions-BdxUoody.js";import"./CartesianChart-CEUOVzVo.js";import"./chartDataContext-C9hBMRwd.js";import"./CategoricalChart-vVN2z9as.js";import"./CartesianAxis-ZWydlSpG.js";import"./Layer-C-T6VoOK.js";import"./Text-gQtP3sNl.js";import"./ZIndexLayer-C12PxuCQ.js";import"./Label-CftczS_2.js";import"./types-Bd0hww1r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DrwBLf5H.js";import"./symbol-BRunmGDx.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DnzsmcEu.js";import"./uniqBy-Db6rs8R9.js";import"./iteratee-GqV7xrrs.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-jphEXmAy.js";import"./Curve-CpMTRXJ0.js";import"./step-DExBlXFX.js";import"./useZoomAwareAnimation-v1jHfdpn.js";import"./dataEntryStyles-hiBXH3OP.js";import"./ActivePoints-BlRMrI1X.js";import"./Dot-C2wwt_Jh.js";import"./activeStyles-BsKjF71r.js";import"./useAnimationId-Drd9Mgqp.js";import"./ErrorBarContext-4IKFVXbf.js";import"./SetGraphicalItem-CQPdGBRE.js";import"./ActiveShapeUtils-f-k8sU8F.js";import"./useEffectiveDataKey-4xwfHtbi.js";import"./Cross-BxTl3boG.js";import"./Rectangle-ChTNBHyT.js";import"./util-Dxo8gN5i.js";import"./Sector-D1vRb7IX.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
