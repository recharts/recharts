import{r as p,R as t}from"./iframe-BAFUS_wY.js";import{L as n}from"./LineChart-CIzaX9tb.js";import{R as s}from"./zIndexSlice-QND-G94E.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BflxohVH.js";import{X as d}from"./XAxis-DjSAi5Zm.js";import{Y as y}from"./YAxis-VsVHOzgl.js";import{L as u}from"./Legend-D5vmJo_r.js";import{L as h}from"./Line-uyE1klTw.js";import{T as g}from"./Tooltip-CN81aDx-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BndIalUN.js";import"./resolveDefaultProps-C2-8ZxPn.js";import"./get-cmkoey9f.js";import"./axisSelectors-C4qKTFyt.js";import"./redux-toolkit.esm-DLOG9G-B.js";import"./index-BkgM7F0J.js";import"./index-BeynaIMj.js";import"./polarAxisSelectors-DBD__i7_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B0xn4Vh7.js";import"./index-B0p6ovJJ.js";import"./index-DrpEaFPc.js";import"./renderedTicksSlice-Cf_ikFDr.js";import"./index-BPLyBFsH.js";import"./fillDefinitions-D_g28KAH.js";import"./CartesianChart-BnIlSx62.js";import"./chartDataContext-rPbmsiMB.js";import"./CategoricalChart-BJZzE8UQ.js";import"./CartesianAxis-DZItNzMD.js";import"./Layer-B7K3XGPN.js";import"./Text-CGQ7RtGW.js";import"./ZIndexLayer-DL8i5Z4S.js";import"./Label-mgzxH2ee.js";import"./types-CjnTzCkV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CNhBdW7-.js";import"./symbol-DJWyrykc.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DbJOODdT.js";import"./uniqBy-sLM6ejkz.js";import"./iteratee-D_UhJ8ST.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-lFE0Sdiq.js";import"./Curve-D3izBD0v.js";import"./step-DCaKMN7e.js";import"./useZoomAwareAnimation-DCmaTrGd.js";import"./dataEntryStyles-6Hj-cOnp.js";import"./ActivePoints-CPdV1BuE.js";import"./Dot-Bb0fXrp4.js";import"./activeStyles-BsQLe82X.js";import"./useAnimationId-BPrpuoVM.js";import"./ErrorBarContext-BtQiw6D0.js";import"./SetGraphicalItem-DSTcatri.js";import"./ActiveShapeUtils-B6G3x3nE.js";import"./useEffectiveDataKey-Dr1hm28L.js";import"./Cross-BD_7WwUS.js";import"./Rectangle-6OgNeWw3.js";import"./util-Dxo8gN5i.js";import"./Sector-HTi6q7Vt.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
