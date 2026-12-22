import{r as p,R as t}from"./iframe-D5Xr33AB.js";import{L as m}from"./LineChart-9BBYteca.js";import{R as s}from"./zIndexSlice-C23qqkJF.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BN--0u_c.js";import{X as d}from"./XAxis-w9jTGMzC.js";import{Y as y}from"./YAxis-CeeKodZS.js";import{L as u}from"./Legend-hBt-oxsx.js";import{L as h}from"./Line-Blgi41KN.js";import{T as g}from"./Tooltip-CxBQ6feh.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CG5Gdu3N.js";import"./resolveDefaultProps-qgS4s7qC.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DI1Vmp99.js";import"./redux-toolkit.esm-aMuwYEcr.js";import"./index-51tLNLJi.js";import"./index-Dv5-urMY.js";import"./polarAxisSelectors-BoLn90oE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DbIyYOR2.js";import"./index-DvxtR3sU.js";import"./renderedTicksSlice-DbpONdo6.js";import"./index-rpcnA_GR.js";import"./fillDefinitions-hFWucCTx.js";import"./CartesianChart-CS8HNAqv.js";import"./chartDataContext-BI-Kfxc3.js";import"./CategoricalChart-kmiFSmQm.js";import"./CartesianAxis-DEr48Rrt.js";import"./tags-1ets24TJ.js";import"./Layer-BINpexgP.js";import"./Text-BU7fSMOR.js";import"./ZIndexLayer-DOb4iFUm.js";import"./Label-B9ejAx1F.js";import"./types-Bd3x6ln9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BsHLwXqO.js";import"./symbol-Br5CinO9.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-pi7LAg0H.js";import"./dataEntryStyles-CPE4VmFD.js";import"./Curve-B_EfMbKb.js";import"./step-CU9IFdxy.js";import"./useAnimationId-DhontOU2.js";import"./ActivePoints-DwkR3V_8.js";import"./Dot--jXTetW_.js";import"./activeStyles-DOg70f_t.js";import"./ErrorBarContext-m5WHk6BI.js";import"./SetGraphicalItem-DFifARCd.js";import"./ActiveShapeUtils-DCzRx26c.js";import"./useEffectiveDataKey-1rXZhOZX.js";import"./Cross-B123Eo4t.js";import"./Rectangle-CGyS2ZyV.js";import"./util-Dxo8gN5i.js";import"./Sector-Bx42O6wC.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
