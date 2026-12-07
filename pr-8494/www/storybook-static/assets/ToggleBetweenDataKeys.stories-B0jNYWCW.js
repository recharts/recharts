import{r as p,R as t}from"./iframe-DhLkIINr.js";import{L as n}from"./LineChart-DNmMY8rv.js";import{R as s}from"./zIndexSlice-CRW6kUDG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Cb4hQl_w.js";import{X as d}from"./XAxis-Bhn70JOW.js";import{Y as y}from"./YAxis-CfoZdO_m.js";import{L as u}from"./Legend-kBMTTFrW.js";import{L as h}from"./Line-DFR4I82e.js";import{T as g}from"./Tooltip-DfLnIkpV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-zCb-Z1Mr.js";import"./resolveDefaultProps-CjZjtw0M.js";import"./get-cmkoey9f.js";import"./axisSelectors-DU5b2af2.js";import"./redux-toolkit.esm-EWBb2bDZ.js";import"./index-BE7rigoo.js";import"./index-BkAlU_WQ.js";import"./polarAxisSelectors-B1ukqLQV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DwIlL0zZ.js";import"./index-Cuwgaq-N.js";import"./index-CAYdN67n.js";import"./renderedTicksSlice-BhMguaYi.js";import"./index-D7D7vWUP.js";import"./fillDefinitions-BxXPVjVn.js";import"./CartesianChart-DXPM1F2A.js";import"./chartDataContext-BzBv3BD9.js";import"./CategoricalChart-CnkE9Cro.js";import"./CartesianAxis-Bh3d9Lh0.js";import"./Layer-D3pC06bl.js";import"./Text-KIsFrPBE.js";import"./ZIndexLayer-BvkxdUWX.js";import"./Label-C7mlgAOB.js";import"./types-W_oE5NIh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-B678ksig.js";import"./symbol-BBIpG_kd.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CydzcjuA.js";import"./uniqBy-D7UN6SaX.js";import"./iteratee-Byg5y730.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BUpvZVf1.js";import"./Curve-CsabU62J.js";import"./step-dnUrcW3G.js";import"./useZoomAwareAnimation-Ds8THU3B.js";import"./dataEntryStyles-DqSCvqWn.js";import"./ActivePoints-BAPC2-77.js";import"./Dot-Bn18WJ_K.js";import"./activeStyles-BO4zexDH.js";import"./useAnimationId-DDNjxJC8.js";import"./ErrorBarContext-BR-xoyXl.js";import"./SetGraphicalItem-DlQk46ZF.js";import"./ActiveShapeUtils-CYVY1IMT.js";import"./useEffectiveDataKey-DIblHjOn.js";import"./Cross-BNzrs7_g.js";import"./Rectangle-B5uIW9PX.js";import"./util-Dxo8gN5i.js";import"./Sector-DlbecqnP.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
