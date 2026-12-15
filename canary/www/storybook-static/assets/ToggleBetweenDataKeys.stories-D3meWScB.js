import{r as p,R as t}from"./iframe-DaBEbw1_.js";import{L as m}from"./LineChart-D0tDtVyL.js";import{R as s}from"./zIndexSlice-bzVwIklu.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D3yoIOtq.js";import{X as d}from"./XAxis-6v1qINx9.js";import{Y as y}from"./YAxis-Dn_2ZDVk.js";import{L as u}from"./Legend-B0HeiPUC.js";import{L as h}from"./Line-D7ubBwsw.js";import{T as g}from"./Tooltip-Cq02JSf_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-sYeYUXo2.js";import"./resolveDefaultProps-Bgd2AX0L.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B1JXGpvH.js";import"./redux-toolkit.esm-n4d9Uqsd.js";import"./index-BiZmm2Y1.js";import"./index-f2BJzloM.js";import"./polarAxisSelectors-DaJNCWAd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C39LI1jw.js";import"./index-a5ebXy6N.js";import"./renderedTicksSlice-Cvnb3WRT.js";import"./index-DnVI1-I9.js";import"./fillDefinitions-DIxZ55D5.js";import"./CartesianChart-BV8KwHLT.js";import"./chartDataContext-X-DlcazK.js";import"./CategoricalChart-C2SffQYK.js";import"./CartesianAxis-7mVfU_WG.js";import"./tags-1ets24TJ.js";import"./Layer-RDFSuYCX.js";import"./Text-CQH0Ck60.js";import"./ZIndexLayer-CAfVkCXZ.js";import"./Label-CMuqwkr9.js";import"./types-DxdfV9KU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D8JvqGl0.js";import"./symbol-DMJMCF9K.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Cu0vNlhC.js";import"./Curve-C_xw9hC9.js";import"./step-NiqIamx1.js";import"./useAnimationId-DY94fO1i.js";import"./dataEntryStyles-CIMpQ1Us.js";import"./ActivePoints-BFdXJlEP.js";import"./Dot-1cF6Bx9d.js";import"./activeStyles-x7tEhHcQ.js";import"./ErrorBarContext-Bq_oLi21.js";import"./SetGraphicalItem-C-Ktphp1.js";import"./ActiveShapeUtils-Da_8nJGI.js";import"./useEffectiveDataKey-BSKASNcL.js";import"./Cross-18jKp-kB.js";import"./Rectangle-DOaW18mZ.js";import"./util-Dxo8gN5i.js";import"./Sector-t_uwVoeu.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
