import{r as p,R as t}from"./iframe-BaA2FupK.js";import{L as m}from"./LineChart-v3WB9Y-d.js";import{R as s}from"./zIndexSlice-DFW9wZdN.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B1hNuoQB.js";import{X as d}from"./XAxis-DAFSsu6t.js";import{Y as y}from"./YAxis-DueCeiO_.js";import{L as u}from"./Legend-CWZyqXit.js";import{L as h}from"./Line-CoDtEm6w.js";import{T as g}from"./Tooltip-B5fe3FKY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CBOmlCj0.js";import"./resolveDefaultProps-Br9SzO8s.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CpsmAs32.js";import"./redux-toolkit.esm-vk41_pqK.js";import"./index-C5m5WUYy.js";import"./index-wEVPaW7w.js";import"./polarAxisSelectors-Bzrw5b0j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DScyeDu9.js";import"./index-uBS_Q0kk.js";import"./renderedTicksSlice-BknCt-Ax.js";import"./index-Dkddm-QP.js";import"./fillDefinitions-C5NqRV6j.js";import"./CartesianChart-D0QrgsVw.js";import"./chartDataContext-CzgUVSkE.js";import"./CategoricalChart-DIA5g-2r.js";import"./CartesianAxis-B3VJkySj.js";import"./tags-1ets24TJ.js";import"./Layer-DsDnaKyG.js";import"./Text-CXgQZN2q.js";import"./ZIndexLayer-ZK5mLpvj.js";import"./Label-BrXTZ7Qb.js";import"./types-gQkfoTHd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-C0QzHDmk.js";import"./symbol-DFAU0D8w.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-OpBIzzP8.js";import"./dataEntryStyles-CZW_NQy8.js";import"./Curve-BsMtwODb.js";import"./step-P4z05qCj.js";import"./useAnimationId-yw1u17DC.js";import"./ActivePoints-Cgc-frtj.js";import"./Dot-38d8GUbM.js";import"./activeStyles-DEWqSi5Y.js";import"./ErrorBarContext-C7q-9zFF.js";import"./SetGraphicalItem-CzyDFyev.js";import"./ActiveShapeUtils-CN8ZQRCi.js";import"./useEffectiveDataKey-CCJgg9tu.js";import"./Cross-CCEI1jwZ.js";import"./Rectangle-UPPYvlhp.js";import"./util-Dxo8gN5i.js";import"./Sector-CN9lES_N.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
