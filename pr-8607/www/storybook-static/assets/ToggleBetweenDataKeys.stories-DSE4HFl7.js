import{r as p,R as t}from"./iframe-XS4B2g3a.js";import{L as m}from"./LineChart-zp4lW0nc.js";import{R as s}from"./zIndexSlice-C4iywRmo.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CkQ0fwZV.js";import{X as d}from"./XAxis-DI5iCR6E.js";import{Y as y}from"./YAxis-CehL9gsc.js";import{L as u}from"./Legend-BPL_tYjh.js";import{L as h}from"./Line-BAts3yfj.js";import{T as g}from"./Tooltip-DjOLmNEp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ZyHaY6GT.js";import"./resolveDefaultProps-Cd_RTWlE.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bdp0vA1p.js";import"./redux-toolkit.esm-D_-egrGa.js";import"./index-Y9Rhs6rh.js";import"./index-BtgSxlWd.js";import"./polarAxisSelectors-bpLVCk5r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8c5WlgpL.js";import"./index-h2bMB0Xn.js";import"./renderedTicksSlice-B7bzkb46.js";import"./index-iJW0u1vq.js";import"./fillDefinitions-BCkgSkxb.js";import"./CartesianChart-CziFnfJ6.js";import"./chartDataContext-wKuF9BEO.js";import"./CategoricalChart-CMqVDopo.js";import"./CartesianAxis-yib7gb_K.js";import"./tags-1ets24TJ.js";import"./Layer-lpzpwqMR.js";import"./Text-Jqds_VhH.js";import"./ZIndexLayer-CQ-T75kk.js";import"./Label-eY9KIBG0.js";import"./types-C0SV9NMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BxLDHhHW.js";import"./symbol-IVdEWpxK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-oQYfiLsA.js";import"./dataEntryStyles-NTIbzpIj.js";import"./Curve-CxtfRtNX.js";import"./step-BHLmQqSW.js";import"./useAnimationId-SPTr1Zip.js";import"./ActivePoints-CuCk68SB.js";import"./Dot-Ci2IfaZW.js";import"./activeStyles-BEIHVCM-.js";import"./ErrorBarContext-BmcUYtrH.js";import"./SetGraphicalItem-DfwV87hQ.js";import"./ActiveShapeUtils-YfgdNiZD.js";import"./useEffectiveDataKey-GetV5F6X.js";import"./Cross-3YiKyArD.js";import"./Rectangle-BqAu19EB.js";import"./util-Dxo8gN5i.js";import"./Sector-CAz3O7vk.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
