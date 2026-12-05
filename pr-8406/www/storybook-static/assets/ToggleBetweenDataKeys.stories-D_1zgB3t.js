import{r as p,R as t}from"./iframe-CKzpIcaA.js";import{L as n}from"./LineChart-BDCfSwUy.js";import{R as s}from"./zIndexSlice-BFFvrBEM.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C5EADgPw.js";import{X as d}from"./XAxis-CM15sz2l.js";import{Y as y}from"./YAxis-Q81Vk6Q4.js";import{L as u}from"./Legend-DQOeWmxe.js";import{L as h}from"./Line-C1puzY8A.js";import{T as g}from"./Tooltip-Cm2qYTwc.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bta207QB.js";import"./resolveDefaultProps-C80Vs8Qx.js";import"./get-cmkoey9f.js";import"./axisSelectors-4uuCgAHd.js";import"./redux-toolkit.esm-BteBST18.js";import"./index-BZHCDgPF.js";import"./index-C6IfummJ.js";import"./polarAxisSelectors-D2dMCdvi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B9zk4HP5.js";import"./index-c2HGr-uU.js";import"./index-DSrXLYXD.js";import"./renderedTicksSlice-C4Kq3qDt.js";import"./index-SnkriB8B.js";import"./fillDefinitions-DfGtLTtT.js";import"./CartesianChart-CVyQCBLw.js";import"./chartDataContext-B6E4yQd8.js";import"./CategoricalChart-Ccv8h0HF.js";import"./CartesianAxis-2qrL6_3C.js";import"./Layer-BrjAzaMC.js";import"./Text-FNxvR9n-.js";import"./ZIndexLayer-xJ_rTZjk.js";import"./Label-jDe5xnIx.js";import"./types-Du8LyIVi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-urKgSk_C.js";import"./symbol-B1_mjVY4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CWleXd-1.js";import"./uniqBy-Djmc-4Kz.js";import"./iteratee-BZtvES_T.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DtvhZ3gq.js";import"./Curve-BXsRFBMP.js";import"./step-AkxXsWGC.js";import"./useZoomAwareAnimation-DnGGN54g.js";import"./dataEntryStyles-CnrOLu9_.js";import"./ActivePoints-Cu7yE7ke.js";import"./Dot-8YBRLO2M.js";import"./activeStyles-Dd1FTbNU.js";import"./useAnimationId-CSsyanRF.js";import"./ErrorBarContext-DTPM2tkl.js";import"./SetGraphicalItem-CxHAAqFH.js";import"./ActiveShapeUtils-CzjgSYrX.js";import"./useEffectiveDataKey-opxeNu_m.js";import"./Cross-CEPkBPq_.js";import"./Rectangle-C-HNPEyi.js";import"./util-Dxo8gN5i.js";import"./Sector-QXP-Y03A.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
