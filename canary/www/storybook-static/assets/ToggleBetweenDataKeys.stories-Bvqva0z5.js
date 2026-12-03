import{r as p,R as t}from"./iframe-BUCaaPwV.js";import{L as n}from"./LineChart-Br-6VWCt.js";import{R as s}from"./zIndexSlice-DhTIWN_q.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-j9hfqTxd.js";import{X as d}from"./XAxis-dm4lZsU9.js";import{Y as y}from"./YAxis-DX0_kuT_.js";import{L as u}from"./Legend-B1RJchj-.js";import{L as h}from"./Line-y5Nu9nNB.js";import{T as g}from"./Tooltip-DNTfHIiS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CGEVyI3L.js";import"./resolveDefaultProps-D-IX_e05.js";import"./get-cmkoey9f.js";import"./axisSelectors-DLpUDzzi.js";import"./redux-toolkit.esm-PMI8xjNM.js";import"./index-BaxmhJKU.js";import"./index-C7dgTIL3.js";import"./polarAxisSelectors-BY038PlH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CjJv0Pvn.js";import"./index-Cr3Wxoqe.js";import"./index-C9AsCQ_G.js";import"./renderedTicksSlice-DldHbocl.js";import"./index-B59ujjCG.js";import"./fillDefinitions-DvPuhSGg.js";import"./CartesianChart-qPCjrcs_.js";import"./chartDataContext-DDSeeurb.js";import"./CategoricalChart-C0woF-xG.js";import"./CartesianAxis-BgRe4vm_.js";import"./Layer-GAfpz1rX.js";import"./Text-nbccyvPv.js";import"./ZIndexLayer-Bz-3rI6H.js";import"./Label-BxD6yuJn.js";import"./types-By6VhsdR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-5qe0FIQQ.js";import"./symbol-CTKvvtw8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bw4VBuTZ.js";import"./uniqBy-B6NfA7mP.js";import"./iteratee-B-oEC0wI.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DiZX1Epf.js";import"./Curve-C-i1JEvJ.js";import"./step-M4NNv8gf.js";import"./useZoomAwareAnimation-DcDDLgyI.js";import"./dataEntryStyles-CnvWZMMW.js";import"./ActivePoints-DraILuDn.js";import"./Dot-CVniAgbW.js";import"./activeStyles-CjjQsZxQ.js";import"./useAnimationId-Br1QCPeJ.js";import"./ErrorBarContext-u7ewWb3i.js";import"./SetGraphicalItem-BuUJ-Yta.js";import"./ActiveShapeUtils-73ig06lN.js";import"./useEffectiveDataKey-Bu1JGuRw.js";import"./Cross-DUc6WDKX.js";import"./Rectangle-UlLxfJdQ.js";import"./util-Dxo8gN5i.js";import"./Sector-CRTKAbE8.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
