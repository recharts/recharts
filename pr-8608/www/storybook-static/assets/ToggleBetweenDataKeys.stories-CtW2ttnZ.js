import{r as p,R as t}from"./iframe-l25xA_-Q.js";import{L as m}from"./LineChart-C6sSzxv6.js";import{R as s}from"./zIndexSlice-DJs9DZNb.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DyJFmOHq.js";import{X as d}from"./XAxis-BgFpB8C_.js";import{Y as y}from"./YAxis-CgJAv6An.js";import{L as u}from"./Legend-ChpvG3jY.js";import{L as h}from"./Line-DnKh0mAD.js";import{T as g}from"./Tooltip-dkNmT6Vl.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-RLsDUIUB.js";import"./resolveDefaultProps-C9ppjGXT.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BdX5h_6K.js";import"./redux-toolkit.esm-B-ty8LzY.js";import"./index-B63a9zC6.js";import"./index-Dkz29XxM.js";import"./polarAxisSelectors-CRl2OgMo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D_VKHUi1.js";import"./index-CdaL8ncn.js";import"./renderedTicksSlice-1SMqkP4B.js";import"./index-BrmzQ4Qj.js";import"./fillDefinitions-BMX_xVYv.js";import"./CartesianChart-D71nIOnh.js";import"./chartDataContext-DysbXwxM.js";import"./CategoricalChart-BKySSQmv.js";import"./CartesianAxis-BTl06NAI.js";import"./tags-1ets24TJ.js";import"./Layer-BTKKQllw.js";import"./Text-B7Zh-jnW.js";import"./ZIndexLayer-Brg8baS6.js";import"./Label-B2JfdqQ4.js";import"./types-DGciVoIG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-L8HsEYFO.js";import"./symbol-DAvGlOoB.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-CErGnpfH.js";import"./dataEntryStyles-D-IcUvbx.js";import"./Curve-5ulxLA78.js";import"./step-DWP2FplN.js";import"./useAnimationId-C9cVYVIX.js";import"./ActivePoints-BiFcNyj_.js";import"./Dot-a6E9kAbn.js";import"./activeStyles-CCbPGDhH.js";import"./ErrorBarContext-qkfxyG9y.js";import"./SetGraphicalItem-BZEiu7l3.js";import"./ActiveShapeUtils-CkepyH_t.js";import"./useEffectiveDataKey-DSz1yUNk.js";import"./Cross-B6U2v1Vc.js";import"./Rectangle-IkXxJMq_.js";import"./util-Dxo8gN5i.js";import"./Sector-ENPjrih9.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
