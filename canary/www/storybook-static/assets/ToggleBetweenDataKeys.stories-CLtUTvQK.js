import{r as p,R as t}from"./iframe-P4KFXABU.js";import{L as n}from"./LineChart-m9e5lzLQ.js";import{R as s}from"./zIndexSlice-BXhKp_Ai.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C700v5jM.js";import{X as d}from"./XAxis-D8SNrmJe.js";import{Y as y}from"./YAxis-nPe1qvGz.js";import{L as u}from"./Legend-FYAvZvCl.js";import{L as h}from"./Line-zxXBBNAL.js";import{T as g}from"./Tooltip-Pc2jlUDA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-_yCqroiB.js";import"./resolveDefaultProps-Crdbdo9h.js";import"./get-cmkoey9f.js";import"./axisSelectors-BFvAv0q1.js";import"./redux-toolkit.esm-9SsREWPw.js";import"./index-CmkoR7Yc.js";import"./index-O6jbeajV.js";import"./polarAxisSelectors-DnZpyA9f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CjLlI7hZ.js";import"./index-6HbXqLvn.js";import"./index-BHkoo-9_.js";import"./renderedTicksSlice-RvU1PIZ8.js";import"./index-DlATTI91.js";import"./fillDefinitions-Beg8v_fb.js";import"./CartesianChart-Ds8I_08r.js";import"./chartDataContext-DKtHIiQW.js";import"./CategoricalChart-B1i_Zoj3.js";import"./CartesianAxis-Brxha9vl.js";import"./Layer-1EpWe9ie.js";import"./Text-DY177FJw.js";import"./ZIndexLayer-CjU9s5Xr.js";import"./Label-DFf3c-vi.js";import"./types-BAdQdgLE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DM0zu1E3.js";import"./symbol-DyY9f8Ag.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B-EtvY5i.js";import"./uniqBy-v1dLxggi.js";import"./iteratee-7DQqZJl2.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-D-Zbnddv.js";import"./Curve-BgvaLGn2.js";import"./step-UzISgoqo.js";import"./useZoomAwareAnimation-B7M_5HOt.js";import"./dataEntryStyles-CYmo1HFg.js";import"./ActivePoints-DmZGkAsl.js";import"./Dot-CuEZkW3K.js";import"./activeStyles-B0Y4zwN8.js";import"./useAnimationId-TVlUsCGS.js";import"./ErrorBarContext-Cm-nBs0u.js";import"./SetGraphicalItem-Gb8nOyAj.js";import"./ActiveShapeUtils-4GSwBK5N.js";import"./useEffectiveDataKey-wMwORz4a.js";import"./Cross-BNxgBJux.js";import"./Rectangle-mOnl9Qas.js";import"./util-Dxo8gN5i.js";import"./Sector-BR9OQWRw.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
