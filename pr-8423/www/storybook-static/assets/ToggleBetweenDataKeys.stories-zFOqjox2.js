import{r as p,R as t}from"./iframe-h794G4Sj.js";import{L as n}from"./LineChart-D979y5fK.js";import{R as s}from"./zIndexSlice-fa8JD1c9.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Bg7wPc0r.js";import{X as d}from"./XAxis-B9e4GSpX.js";import{Y as y}from"./YAxis-Oaf1urWW.js";import{L as u}from"./Legend-DJBtnV0l.js";import{L as h}from"./Line-CE3hWgpI.js";import{T as g}from"./Tooltip-BKXagAT-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-m6iQ7cUB.js";import"./resolveDefaultProps-De7ErHWO.js";import"./get-cmkoey9f.js";import"./axisSelectors-SSDbeytH.js";import"./redux-toolkit.esm-BFpNA_gk.js";import"./index-BZ0Ccd3G.js";import"./index-DBGzGKlO.js";import"./polarAxisSelectors-BMHHxtCy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqT7rVOj.js";import"./index-CUkUjyeS.js";import"./index-Q5WUkjul.js";import"./renderedTicksSlice-D373awOc.js";import"./index-DD1DHM3v.js";import"./fillDefinitions-C6k7Ztsx.js";import"./CartesianChart-TpkrowFj.js";import"./chartDataContext-DAXHxWmA.js";import"./CategoricalChart-Cl_ShRLp.js";import"./CartesianAxis-DEns_wVK.js";import"./Layer-op-XsDsj.js";import"./Text-D1POLMSv.js";import"./ZIndexLayer-DZTbsFii.js";import"./Label-Cmvz8pQK.js";import"./types-DUcX0zXJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-D0gQs-bd.js";import"./symbol-BTcFaYQk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B5euwL7Q.js";import"./uniqBy-DwccZsX1.js";import"./iteratee-CouMBgJB.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-PQYduJc7.js";import"./Curve-C2yn6o_B.js";import"./step-vZRgJBmN.js";import"./useZoomAwareAnimation-DJ8ZkwK1.js";import"./dataEntryStyles-D-UKgLz5.js";import"./ActivePoints-EndlbhNH.js";import"./Dot-l0LL_Usk.js";import"./activeStyles-D-M9lTY0.js";import"./useAnimationId-B8KuKJI3.js";import"./ErrorBarContext-fL-metzF.js";import"./SetGraphicalItem-CKGXrCVU.js";import"./ActiveShapeUtils-iO6Nil77.js";import"./useEffectiveDataKey-DNsSTqkn.js";import"./Cross-D1B54bXX.js";import"./Rectangle-BBTH01Ch.js";import"./util-Dxo8gN5i.js";import"./Sector-BweeIVHd.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
