import{r as p,R as t}from"./iframe-ssB97VFy.js";import{L as n}from"./LineChart-aqoftpSa.js";import{R as s}from"./zIndexSlice-BkO4yXRr.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-kwOH49HA.js";import{X as d}from"./XAxis-DXICTPjs.js";import{Y as y}from"./YAxis-pi51liIP.js";import{L as u}from"./Legend-rcihW9h6.js";import{L as h}from"./Line-0ThHo4IP.js";import{T as g}from"./Tooltip-WMnJDMdS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-qpoBbeFm.js";import"./resolveDefaultProps-DcB6GwQ6.js";import"./get-cmkoey9f.js";import"./axisSelectors-B0pxib0x.js";import"./redux-toolkit.esm-Ds3ReRGE.js";import"./index-Bsi0CGWt.js";import"./index-Gd4s83dS.js";import"./polarAxisSelectors-yumvlOGB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLxxagxu.js";import"./index-CW4bITkp.js";import"./index-D7LyjAzI.js";import"./renderedTicksSlice-BWDMZWGR.js";import"./index-B0XWVeAJ.js";import"./fillDefinitions-CH-m7UPh.js";import"./CartesianChart-DS-UIAog.js";import"./chartDataContext-C04wYlJL.js";import"./CategoricalChart-Dh8e4vAZ.js";import"./CartesianAxis-GzhIEFj6.js";import"./Layer-D_lzSiMM.js";import"./Text-E0iqMDcP.js";import"./ZIndexLayer-BuQWJSVb.js";import"./Label-qRv1ypnL.js";import"./types-z0NGm46m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-D_2zklx5.js";import"./symbol-CQ1aJk3H.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dkmna_kS.js";import"./uniqBy-p6M3qZpq.js";import"./iteratee-CbgUdRWp.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-m3CWnTkh.js";import"./Curve-DXB4rF10.js";import"./step-C-eDu2Lk.js";import"./useZoomAwareAnimation-C-dun3rJ.js";import"./dataEntryStyles-CVmW7y1P.js";import"./ActivePoints-BFhNfsRA.js";import"./Dot-C26fYuiT.js";import"./activeStyles-QTzZtqU-.js";import"./useAnimationId-70lPX6YO.js";import"./ErrorBarContext-DKewM9a9.js";import"./SetGraphicalItem-81L1GKna.js";import"./ActiveShapeUtils-7rjTbeaE.js";import"./useEffectiveDataKey-BoqzQC4u.js";import"./Cross-C90Vz36B.js";import"./Rectangle-D85du6Ul.js";import"./util-Dxo8gN5i.js";import"./Sector-CDAJ-ZVc.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
