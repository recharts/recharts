import{r as p,R as t}from"./iframe-BJqYs9KD.js";import{L as m}from"./LineChart-z1P_agW-.js";import{R as s}from"./zIndexSlice-Cfc5DjQx.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Blkeqiw4.js";import{X as d}from"./XAxis-D0itBAqf.js";import{Y as y}from"./YAxis-D3Y-h_kt.js";import{L as u}from"./Legend-e5tVbug3.js";import{L as h}from"./Line-BNvFHAVL.js";import{T as g}from"./Tooltip-BW55Jaix.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C2_7wUKT.js";import"./resolveDefaultProps-rMU6JGvK.js";import"./get-DkFe6FfX.js";import"./axisSelectors-8V0jxBjE.js";import"./redux-toolkit.esm-BhKY8ifX.js";import"./index-DxINvD8Q.js";import"./index-C4unXbZ2.js";import"./polarAxisSelectors-CzO4HLr6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DJ0TDKfF.js";import"./index-CHuzT07H.js";import"./renderedTicksSlice-BS9P47a8.js";import"./index-BM7A8Uwf.js";import"./fillDefinitions-BBAU9Rs0.js";import"./CartesianChart-S_VePw7G.js";import"./chartDataContext-B1hGBz76.js";import"./CategoricalChart-BRk9L581.js";import"./CartesianAxis-BuSng7Ss.js";import"./tags-1ets24TJ.js";import"./Layer-C5oO7W6I.js";import"./Text-4_p9qnSa.js";import"./ZIndexLayer-BzGo66fh.js";import"./Label-vQls_-Wo.js";import"./types-DDowzU7b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DL8JQhnV.js";import"./symbol-DnMLwxgq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-B8dHGiPP.js";import"./dataEntryStyles-DTdnSlQ7.js";import"./Curve-DfcFzxul.js";import"./step-CJjPoMQx.js";import"./useAnimationId-COfsNFIs.js";import"./ActivePoints-qQRIdAMy.js";import"./Dot-pYlUfqDL.js";import"./activeStyles-CNJm9eGL.js";import"./ErrorBarContext-CYD_mVFV.js";import"./SetGraphicalItem-BI4RdWLq.js";import"./ActiveShapeUtils-ClRiZmpf.js";import"./useEffectiveDataKey-CIxwXC8v.js";import"./Cross-DGF7CqFb.js";import"./Rectangle-sjzzaa_5.js";import"./util-Dxo8gN5i.js";import"./Sector-Nd6uHPra.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
