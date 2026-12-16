import{r as p,R as t}from"./iframe-CZyZ8wS_.js";import{L as m}from"./LineChart-ncRQ9vLo.js";import{R as s}from"./zIndexSlice-BZ7ZFN1r.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C4cQjquW.js";import{X as d}from"./XAxis-D884mzYD.js";import{Y as y}from"./YAxis-dzogw_Yg.js";import{L as u}from"./Legend-6lHTue2u.js";import{L as h}from"./Line-YOAEQvfA.js";import{T as g}from"./Tooltip-OoHJXf5x.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bn9QTvVu.js";import"./resolveDefaultProps-BB8o3ad9.js";import"./get-DkFe6FfX.js";import"./axisSelectors-cf5IMLqy.js";import"./redux-toolkit.esm-CnmxjWJn.js";import"./index-CQlVf-sf.js";import"./index-DFKakMJO.js";import"./polarAxisSelectors-_zBnptol.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BUeMGgY9.js";import"./index-CZz26Es_.js";import"./renderedTicksSlice-Bm6dR8G8.js";import"./index-BDv1Z9K1.js";import"./fillDefinitions-C5it9Ow4.js";import"./CartesianChart-CAKMIq4G.js";import"./chartDataContext-DkSBIlVR.js";import"./CategoricalChart-BeppuVs7.js";import"./CartesianAxis-CU0a9-k6.js";import"./tags-1ets24TJ.js";import"./Layer-D-7INz5M.js";import"./Text-ni5_IXoL.js";import"./ZIndexLayer-6qNU_XYv.js";import"./Label-BaVxptQl.js";import"./types-BpRVUJRP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BEv7ZCyd.js";import"./symbol-DKe7SfrY.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-BJ34X366.js";import"./dataEntryStyles--j-KaJBe.js";import"./Curve-CgUnufh0.js";import"./step-D7m-HQWA.js";import"./useAnimationId-Wv5vnsnN.js";import"./ActivePoints-B2MP3p5G.js";import"./Dot-B4kU4ulT.js";import"./activeStyles-6VfbEI8m.js";import"./ErrorBarContext-CF6fsgIZ.js";import"./SetGraphicalItem-yRtGXzr3.js";import"./ActiveShapeUtils-CjEskD6h.js";import"./useEffectiveDataKey-C3w0DE_Q.js";import"./Cross-BY3iHZ3P.js";import"./Rectangle-BhLcpfkQ.js";import"./util-Dxo8gN5i.js";import"./Sector-C_TZE93f.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
